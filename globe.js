function createGlobe(canvas, image) {
  'use strict';

  const gl = canvas.getContext('webgl2', {
    alpha: true, premultipliedAlpha: true, antialias: false,
    depth: false, stencil: false, preserveDrawingBuffer: false
  });
  if (!gl) throw new Error('createGlobe: WebGL2 is not supported.');

  const iw = image ? (image.naturalWidth || image.videoWidth || image.width) : 0;
  const ih = image ? (image.naturalHeight || image.videoHeight || image.height) : 0;
  if (!iw || !ih) throw new Error('createGlobe: image is missing or has no dimensions.');

  /* ---------- full-screen triangle, gl_VertexID only ---------- */
  const VS = `#version 300 es
void main() {
  vec2 v = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0);
}`;

  /* ---------- inverse orthographic ray/sphere + shading ---------- */
  const FS = `#version 300 es
precision highp float;

uniform vec2  uResolution;   // drawing-buffer size (device px)
uniform float uRadius;       // globe radius (device px)
uniform vec3  uAxisX;        // earth-space dir of screen +x (right)
uniform vec3  uAxisY;        // earth-space dir of screen +y (up)
uniform vec3  uAxisZ;        // earth-space dir of +z (toward camera)
uniform sampler2D uEarth;    // equirectangular: row 0 = north, u=0 at -180 deg

out vec4 fragColor;

const float PI = 3.14159265358979;

float wrapU(float x) { return x - round(x); }

vec3 surfaceNormal(vec2 q) {
  float r2 = uRadius * uRadius;
  float d2 = dot(q, q);
  if (d2 > r2) q *= uRadius * 0.999 / sqrt(d2);   // clamp gradient probes to disk
  vec3 n = vec3(q, sqrt(max(r2 - dot(q, q), 0.0))) / uRadius;
  return uAxisX * n.x + uAxisY * n.y + uAxisZ * n.z;
}

vec2 uvFromNormal(vec3 n) {
  float lon = atan(-n.z, n.x);              // east positive, radians
  float lat = asin(clamp(n.y, -1.0, 1.0));  // north positive, radians
  return vec2(0.5 + lon / (2.0 * PI), 0.5 - lat / PI);
}

void main() {
  vec2  p = gl_FragCoord.xy - 0.5 * uResolution;
  float R = uRadius;
  float d = length(p);

  vec3  sphereC = vec3(0.0);
  float sphereA = 0.0;

  if (d < R) {
    vec3 nV = vec3(p, sqrt(R * R - d * d)) / R;    // view-space normal
    vec3 nE = uAxisX * nV.x + uAxisY * nV.y + uAxisZ * nV.z;
    vec2 uv = uvFromNormal(nE);

    // seam-safe analytic gradients (per device pixel) -> textureGrad
    vec2 uvX = uvFromNormal(surfaceNormal(p + vec2(1.0, 0.0)));
    vec2 uvY = uvFromNormal(surfaceNormal(p + vec2(0.0, 1.0)));
    vec2 gx = vec2(wrapU(uvX.x - uv.x), uvX.y - uv.y);
    vec2 gy = vec2(wrapU(uvY.x - uv.x), uvY.y - uv.y);

    vec3 alb = textureGrad(uEarth, uv, gx, gy).rgb;   // linear light (sRGB texture)

    // ---- grade: deep petrol oceans / muted green-bronze land ----
    float blueness  = alb.b - max(alb.r, alb.g);
    float oceanMask = smoothstep(0.006, 0.05, blueness);

    vec3 ocean = mix(alb, alb * vec3(0.08, 0.62, 1.05) + vec3(0.001, 0.008, 0.020),
                     0.88) * 0.85;
    vec3 land  = mix(alb, alb * vec3(1.18, 1.02, 0.52) + vec3(0.006, 0.005, 0.0),
                     0.65);
    vec3 base  = mix(land, ocean, oceanMask);
    base = max(base * 1.35 - 0.012, 0.0);            // cinematic contrast

    // ---- lighting: sun from upper-left-front (view space) ----
    vec3  L    = normalize(vec3(-0.62, 0.44, 0.65));
    float nl   = dot(nV, L);
    float diff = clamp(nl, 0.0, 1.0);
    float wrap = clamp((nl + 0.16) / 1.16, 0.0, 1.0);  // soft terminator
    vec3  light = vec3(1.0, 0.985, 0.945) * (0.05 + 0.95 * pow(wrap, 1.25));

    // ocean sun glint
    vec3  H    = normalize(L + vec3(0.0, 0.0, 1.0));
    float spec = pow(clamp(dot(nV, H), 0.0, 1.0), 110.0)
               * oceanMask * smoothstep(0.0, 0.25, nl) * 0.55;

    // limb haze, electric cyan fresnel rim, cool fill keeps shadow limb visible
    float nz   = clamp(nV.z, 0.0, 1.0);
    vec3  haze = vec3(0.10, 0.34, 0.62) * pow(1.0 - nz, 2.2)
               * (0.25 + 0.75 * wrap) * 0.55;
    vec3  rim  = vec3(0.16, 0.72, 1.0) * pow(1.0 - nz, 3.5)
               * (0.22 + 0.90 * diff) * 0.85;
    vec3  fill = vec3(0.05, 0.10, 0.18) * pow(1.0 - nz, 1.5) * 0.35;

    sphereC = base * light + vec3(1.0, 0.97, 0.90) * spec + haze + rim + fill;
    sphereA = clamp(R - d + 0.5, 0.0, 1.0);   // 1-px antialiased disk edge
  }

  // ---- subtle exterior atmosphere glow (sunlit side brighter) ----
  float glowA = 0.0;
  vec3  glowT = vec3(0.22, 0.62, 1.0);
  {
    vec3  L   = normalize(vec3(-0.62, 0.44, 0.65));
    float H0  = max(R * 0.030, 2.0);
    float e   = exp(-max(d - R, 0.0) / H0) * smoothstep(R * 0.965, R, d);
    vec2  pn  = d > 0.0 ? p / d : vec2(0.0);
    float sun = 0.45 + 0.55 * clamp(dot(vec3(pn, 0.0), L), 0.0, 1.0);
    glowA = e * 0.38 * sun;
  }

  vec3  lin = sphereC * sphereA + glowT * glowA;   // premultiplied, linear
  float a   = clamp(sphereA + glowA, 0.0, 1.0);
  fragColor = vec4(pow(max(lin, vec3(0.0)), vec3(1.0 / 2.2)), a);
}`;

  /* ---------- compile + link with error checking ---------- */
  function compile(type, src, label) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s) || '(no info log)';
      gl.deleteShader(s);
      console.error('createGlobe: ' + label + ' compile failed:\n' + log);
      throw new Error('createGlobe: ' + label + ' compile failed');
    }
    return s;
  }

  const vs = compile(gl.VERTEX_SHADER, VS, 'vertex shader');
  const fs = compile(gl.FRAGMENT_SHADER, FS, 'fragment shader');
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(prog) || '(no info log)';
    console.error('createGlobe: program link failed:\n' + log);
    throw new Error('createGlobe: program link failed');
  }

  const U = {};
  ['uResolution', 'uRadius', 'uAxisX', 'uAxisY', 'uAxisZ', 'uEarth']
    .forEach(n => { U[n] = gl.getUniformLocation(prog, n); });

  /* ---------- equirectangular texture, NO flip: row 0 (north) -> v=0 ---------- */
  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);        // seamless antimeridian
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  if (aniso) {
    gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT,
      Math.min(4, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  }

  const DEG = Math.PI / 180;

  return function render(lon, lat, radius) {

    // caller owns CSS size; drawing buffer tracks it at DPR clamped to 2
    let cssW = canvas.clientWidth, cssH = canvas.clientHeight;
    if (!cssW || !cssH) { cssW = canvas.width || 300; cssH = canvas.height || 150; }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bw = Math.max(1, Math.round(cssW * dpr));
    const bh = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    gl.viewport(0, 0, bw, bh);

    const R = Math.max(1.0, radius * dpr);   // CSS px -> device px

    // Earth-fixed frame: x -> (0N,0E), y -> north pole, z -> (0N,90W)  [right-handed]
    const lo  = lon * DEG;
    const la  = Math.max(-89.9, Math.min(89.9, lat)) * DEG;  // stable at poles
    const cph = Math.cos(la),  sph = Math.sin(la);
    const clo = Math.cos(lo),  slo = Math.sin(lo);

    // sub-camera point = view +z (faces the eye)
    const Z = [cph * clo, sph, -cph * slo];
    // view up = north pole projected onto the screen plane
    let ux = -Z[0] * Z[1], uy = 1.0 - Z[1] * Z[1], uz = -Z[2] * Z[1];
    let ul = Math.hypot(ux, uy, uz);
    if (ul < 1e-6) { ux = 0; uy = 0; uz = 1; ul = 1; }   // exact pole: any roll
    const Y = [ux / ul, uy / ul, uz / ul];
    // view right = up x forward (right-handed, east appears screen-right)
    const X = [Y[1] * Z[2] - Y[2] * Z[1],
               Y[2] * Z[0] - Y[0] * Z[2],
               Y[0] * Z[1] - Y[1] * Z[0]];

    gl.useProgram(prog);
    gl.uniform2f(U.uResolution, bw, bh);
    gl.uniform1f(U.uRadius, R);
    gl.uniform3f(U.uAxisX, X[0], X[1], X[2]);
    gl.uniform3f(U.uAxisY, Y[0], Y[1], Y[2]);
    gl.uniform3f(U.uAxisZ, Z[0], Z[1], Z[2]);
    gl.uniform1i(U.uEarth, 0);

    gl.drawArrays(gl.TRIANGLES, 0, 3);   // one full-screen triangle covers viewport
  };
}

function project(lon, lat, cameraLon, cameraLat) {
  const D = Math.PI / 180;
  const lo = lon * D, la = lat * D, clo = cameraLon * D, cla = cameraLat * D;
  const cl = Math.cos(la), sl = Math.sin(la);
  const p = [cl * Math.cos(lo), cl * Math.sin(lo), sl];
  const ccl = Math.cos(cla), scl = Math.sin(cla);
  const c = [ccl * Math.cos(clo), ccl * Math.sin(clo), scl];
  // Camera up = north pole projected onto tangent plane.
  let u = [-c[0] * c[2], -c[1] * c[2], 1 - c[2] * c[2]];
  let ul = Math.hypot(u[0], u[1], u[2]);
  if (ul < 1e-9) { // At a pole, use camera longitude as up reference.
    u = [Math.cos(clo), Math.sin(clo), 0];
    ul = 1;
  }
  u = [u[0] / ul, u[1] / ul, u[2] / ul];
  // Screen right = forward (-c) cross up.
  const r = [
    (-c[1]) * u[2] - (-c[2]) * u[1],
    (-c[2]) * u[0] - (-c[0]) * u[2],
    (-c[0]) * u[1] - (-c[1]) * u[0]
  ];
  const rl = Math.hypot(r[0], r[1], r[2]) || 1;
  r[0] /= rl; r[1] /= rl; r[2] /= rl;
  return [
    p[0] * r[0] + p[1] * r[1] + p[2] * r[2],
    -(p[0] * u[0] + p[1] * u[1] + p[2] * u[2]),
    p[0] * c[0] + p[1] * c[1] + p[2] * c[2]
  ];
}

function arc(lon1, lat1, lon2, lat2) {
  const D = Math.PI / 180, R = 180 / Math.PI;
  const vec = (lo, la) => {
    const l = lo * D, a = la * D, ca = Math.cos(a);
    return [ca * Math.cos(l), ca * Math.sin(l), Math.sin(a)];
  };
  const p = vec(lon1, lat1), q = vec(lon2, lat2);
  let dot = p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  dot = Math.max(-1, Math.min(1, dot));
  const th = Math.acos(dot);
  const out = [];
  if (th < 1e-9) { // Coincident.
    for (let i = 0; i < 81; i++) out.push([lon1, lat1]);
    return out;
  }
  // Tangent direction from p toward q.
  let u = [q[0] - p[0] * dot, q[1] - p[1] * dot, q[2] - p[2] * dot];
  let ul = Math.hypot(u[0], u[1], u[2]);
  if (ul < 1e-7) { // Near-antipodal: deterministic perpendicular.
    if (Math.abs(p[2]) < 0.9) u = [p[1], -p[0], 0];
    else u = [0, p[2], -p[1]];
    ul = Math.hypot(u[0], u[1], u[2]);
  }
  u = [u[0] / ul, u[1] / ul, u[2] / ul];
  for (let i = 0; i < 81; i++) {
    const t = i / 80, ct = Math.cos(t * th), st = Math.sin(t * th);
    let v = [
      ct * p[0] + st * u[0],
      ct * p[1] + st * u[1],
      ct * p[2] + st * u[2]
    ];
    const vl = Math.hypot(v[0], v[1], v[2]) || 1;
    v = [v[0] / vl, v[1] / vl, v[2] / vl];
    out.push([
      Math.atan2(v[1], v[0]) * R,
      Math.asin(Math.max(-1, Math.min(1, v[2]))) * R
    ]);
  }
  return out;
}
