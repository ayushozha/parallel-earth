function dinosaur(c, kind, t, walking, facing, attack) {
  const boss = kind === 'boss';
  const gentle = kind === 'gentle';
  const sc = boss ? 1.7 : 1;

  let body, lt, dk, belly, stripe, line, eyeC, glow;
  if (boss) {
    body = '#1f9d5c'; lt = '#63e394'; dk = '#0a5630'; belly = '#c9f0b4';
    stripe = '#08361f'; line = '#04150c'; eyeC = '#ffe45c'; glow = '#ff5b1f';
  } else if (gentle) {
    body = '#3a86d8'; lt = '#9ad8ff'; dk = '#1b4d88'; belly = '#d6ecff';
    stripe = '#123a68'; line = '#07182c'; eyeC = '#bff4ff'; glow = '#4fc3ff';
  } else {
    body = '#e8722a'; lt = '#ffb46e'; dk = '#a8400c'; belly = '#f6d3a2';
    stripe = '#7a2c06'; line = '#2a1006'; eyeC = '#ffe45c'; glow = '#ff9a1e';
  }

  const atk = Math.max(0, Math.min(1, attack || 0));
  const phase = t * (walking ? 7.5 : 2.4);
  const swA = walking ? -Math.cos(phase) : 0;
  const lfA = walking ? Math.max(0, Math.sin(phase)) : 0;
  const swB = walking ? -Math.cos(phase + Math.PI) : 0;
  const lfB = walking ? Math.max(0, Math.sin(phase + Math.PI)) : 0;
  const bob = walking ? Math.abs(Math.sin(phase)) * 1.6 : Math.sin(t * 1.5) * 0.6;

  c.save();
  c.scale(facing * sc, sc);

  // ground shadow
  c.save();
  c.globalAlpha = 0.3;
  c.fillStyle = '#000';
  c.beginPath();
  c.ellipse(-2, 2, 42, 7, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();

  c.translate(0, -bob);

  // ---------- helpers ----------
  const limb = (x1, y1, x2, y2, w1, w2, fill, stroke, lw) => {
    const dx = x2 - x1, dy = y2 - y1;
    const L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    c.beginPath();
    c.moveTo(x1 + nx * w1, y1 + ny * w1);
    c.lineTo(x2 + nx * w2, y2 + ny * w2);
    c.lineTo(x2 - nx * w2, y2 - ny * w2);
    c.lineTo(x1 - nx * w1, y1 - ny * w1);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.2; c.stroke(); }
  };

  const tube = (x1, y1, cx, cy, x2, y2, w1, w2, fill, stroke, lw) => {
    const N = 14, L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, iu = 1 - u;
      const x = iu * iu * x1 + 2 * iu * u * cx + u * u * x2;
      const y = iu * iu * y1 + 2 * iu * u * cy + u * u * y2;
      const tx = 2 * iu * (cx - x1) + 2 * u * (x2 - cx);
      const ty = 2 * iu * (cy - y1) + 2 * u * (y2 - cy);
      const len = Math.hypot(tx, ty) || 1;
      const nx = -ty / len, ny = tx / len;
      const w = w1 + (w2 - w1) * u;
      L.push([x + nx * w, y + ny * w]);
      R.push([x - nx * w, y - ny * w]);
    }
    c.beginPath();
    c.moveTo(L[0][0], L[0][1]);
    for (let i = 1; i <= N; i++) c.lineTo(L[i][0], L[i][1]);
    for (let i = N; i >= 0; i--) c.lineTo(R[i][0], R[i][1]);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.4; c.stroke(); }
  };

  const torsoPath = () => {
    c.beginPath();
    c.moveTo(-14, -40);
    c.quadraticCurveTo(-8, -57, 8, -55);
    c.quadraticCurveTo(23, -52, 25, -40);
    c.quadraticCurveTo(24, -27, 8, -24);
    c.quadraticCurveTo(-8, -22, -14, -30);
    c.closePath();
  };

  const bodyGrad = c.createLinearGradient(0, -58, 0, 2);
  bodyGrad.addColorStop(0, lt);
  bodyGrad.addColorStop(0.4, body);
  bodyGrad.addColorStop(0.85, body);
  bodyGrad.addColorStop(1, dk);

  const legGrad = c.createLinearGradient(0, -32, 0, 4);
  legGrad.addColorStop(0, body);
  legGrad.addColorStop(1, dk);

  // ---------- leg renderer ----------
  const drawLeg = (hx, hy, sw, lf, far) => {
    const kx = hx + 5 + sw * 3, ky = hy + 13;
    const ax = hx - 3 + sw * 8, ay = hy + 23 - lf * 6;
    const tx = ax + 9 + sw * 2, ty = bob - lf * 5;

    const col = far ? dk : legGrad;
    const jointCol = far ? dk : body;

    limb(hx, hy, kx, ky, 8, 6, col, line, 1.2);
    limb(kx, ky, ax, ay, 5.5, 3.5, col, line, 1.2);
    limb(ax, ay, tx, ty, 3.5, 4.5, far ? dk : dk, line, 1.2);

    c.fillStyle = jointCol;
    c.beginPath(); c.arc(hx, hy, 6.5, 0, 7); c.fill();
    c.beginPath(); c.arc(kx, ky, 5, 0, 7); c.fill();
    c.beginPath(); c.arc(ax, ay, 3.6, 0, 7); c.fill();

    if (!far) {
      c.save();
      c.globalAlpha = 0.35;
      c.fillStyle = lt;
      c.beginPath();
      c.ellipse(hx + 2, hy + 4, 3.2, 6, 0.25, 0, 7);
      c.fill();
      c.restore();
    }

    // claws
    c.fillStyle = '#f2e8d0';
    c.strokeStyle = line; c.lineWidth = 0.8;
    for (let i = 0; i < 3; i++) {
      const bx = tx - 3.5 + i * 2.6;
      c.beginPath();
      c.moveTo(bx, ty);
      c.lineTo(bx + 3.6, ty + 1.4);
      c.lineTo(bx + 0.3, ty + 2.6);
      c.closePath();
      c.fill(); c.stroke();
    }
  };

  // far hind leg
  drawLeg(-5, -30, swB, lfB, true);

  // ---------- tail ----------
  const tailBaseX = -12, tailBaseY = -40;
  const tailTipX = gentle ? -56 : (boss ? -50 : -52);
  const tailTipY = gentle ? -22 : (boss ? -34 : -32);
  const tailCtlX = (tailBaseX + tailTipX) / 2 - 2;
  const tailCtlY = gentle ? -48 : -44;

  tube(tailBaseX, tailBaseY, tailCtlX, tailCtlY, tailTipX, tailTipY,
       gentle ? 10 : (boss ? 11 : 9), 1.5, bodyGrad, line, 1.6);

  // tail stripes
  c.save();
  c.globalAlpha = 0.5;
  c.fillStyle = stripe;
  for (let i = 0; i < 6; i++) {
    const u = i / 6;
    const x = tailBaseX + (tailTipX - tailBaseX) * u;
    const y = tailBaseY + (tailTipY - tailBaseY) * u * 0.6;
    const w = 3 * (1 - u * 0.7);
    c.beginPath();
    c.moveTo(x - w, y - 6 * (1 - u * 0.6));
    c.lineTo(x + w, y - 6 * (1 - u * 0.6));
    c.lineTo(x + w * 0.4, y + 2);
    c.closePath();
    c.fill();
  }
  c.restore();

  // ---------- torso ----------
  torsoPath();
  c.fillStyle = bodyGrad;
  c.fill();
  c.strokeStyle = line; c.lineWidth = 1.8; c.stroke();

  // belly
  c.save();
  torsoPath(); c.clip();
  c.globalAlpha = 0.55;
  c.fillStyle = belly;
  c.beginPath();
  c.ellipse(4, -22, 24, 8, 0.05, 0, Math.PI * 2);
  c.fill();
  c.restore();

  // dorsal stripes
  c.save();
  torsoPath(); c.clip();
  c.globalAlpha = 0.55;
  c.fillStyle = stripe;
  for (let i = 0; i < 7; i++) {
    const x = -14 + i * 6;
    c.beginPath();
    c.moveTo(x, -58);
    c.lineTo(x + 3.2, -58);
    c.lineTo(x + 1.6, -38);
    c.closePath();
    c.fill();
  }
  c.restore();

  // scales
  c.save();
  c.globalAlpha = 0.3;
  c.strokeStyle = dk;
  c.lineWidth = 0.9;
  for (let i = 0; i < 10; i++) {
    const x = -8 + (i % 4) * 7 + ((i / 4) | 0) * 3;
    const y = -38 + (((i / 4) | 0) % 3) * 5;
    c.beginPath();
    c.arc(x, y, 2.1, 0.25, 1.65);
    c.stroke();
  }
  c.restore();

  // ---------- near hind leg ----------
  drawLeg(1, -30, swA, lfA, false);

  // ---------- neck ----------
  const hs = gentle ? 0.62 : (boss ? 1.3 : 1);
  let headX = gentle ? 44 : (boss ? 42 : 38);
  let headY = gentle ? -52 : (boss ? -50 : -46);
  headX += atk * 5;
  headY += atk * 2;

  const neckBaseX = 18, neckBaseY = -44;
  const neckEndX = headX - 8 * hs;
  const neckEndY = headY + 3 * hs;
  const neckCtlX = gentle ? 28 : 28;
  const neckCtlY = gentle ? -62 : -52;

  tube(neckBaseX, neckBaseY, neckCtlX, neckCtlY, neckEndX, neckEndY,
       gentle ? 7.5 : (boss ? 10 : 8),
       gentle ? 3.6 : (boss ? 8 : 5),
       bodyGrad, line, 1.6);

  // ---------- arms / front legs ----------
  if (gentle) {
    for (let i = 0; i < 2; i++) {
      const fx = 13 + i * 8;
      const sw = i === 0 ? swB : swA;
      const lf = i === 0 ? lfB : lfA;
      const fxx = fx + sw * 7;
      const fyy = bob - lf * 4;
      limb(fx, -36, fxx, fyy, 5.5, 4, i === 0 ? dk : legGrad, line, 1.2);
      c.fillStyle = '#f2e8d0';
      c.strokeStyle = line; c.lineWidth = 1;
      c.beginPath();
      c.ellipse(fxx + 1, fyy, 5.5, 2.6, 0, 0, 7);
      c.fill(); c.stroke();
    }
  } else {
    const aS = boss ? 0.75 : 1;
    const ax0 = 13, ay0 = -42 + atk * 2;
    const ax1 = ax0 + (7 + atk * 4) * aS, ay1 = ay0 + 8 * aS;
    limb(ax0, ay0, ax1, ay1, 3.2 * aS, 2.2 * aS, bodyGrad, line, 1.1);
    c.fillStyle = '#f2e8d0';
    c.strokeStyle = line; c.lineWidth = 0.7;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(ax1, ay1);
      c.lineTo(ax1 + 3 + i * 0.8, ay1 + 1.2 + i * 1.1);
      c.lineTo(ax1 - 0.5, ay1 + 2.2);
      c.closePath();
      c.fill(); c.stroke();
    }
  }

  // ---------- head ----------
  const jawOpen = gentle ? 0.04 + atk * 0.15 : 0.06 + atk * 0.62;

  c.save();
  c.translate(headX, headY);
  c.rotate(gentle ? 0 : (atk * 0.22 - 0.06));
  c.scale(hs, hs);

  const headGrad = c.createLinearGradient(0, -12, 0, 5);
  headGrad.addColorStop(0, lt);
  headGrad.addColorStop(0.55, body);
  headGrad.addColorStop(1, dk);

  // lower jaw
  c.save();
  c.translate(-8, 0);
  c.rotate(jawOpen);
  c.translate(8, 0);
  c.beginPath();
  c.moveTo(-8, 0);
  c.lineTo(18, 0);
  c.quadraticCurveTo(18, 3, 14, 4.5);
  c.quadraticCurveTo(2, 5.5, -8, 3);
  c.closePath();
  c.fillStyle = dk;
  c.fill();
  c.strokeStyle = line; c.lineWidth = 1.2; c.stroke();

  if (!gentle) {
    c.fillStyle = '#fffbe8';
    for (let i = 0; i < 4; i++) {
      const x = 1 + i * 4;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + 1.2, -3);
      c.lineTo(x + 2.4, 0);
      c.closePath();
      c.fill();
    }
  }
  c.restore();

  // upper teeth
  if (!gentle) {
    c.fillStyle = '#fffbe8';
    for (let i = 0; i < 5; i++) {
      const x = -1 + i * 3.6;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + 1.3, 3.2);
      c.lineTo(x + 2.6, 0);
      c.closePath();
      c.fill();
    }
  }

  // upper head
  c.beginPath();
  c.moveTo(-10, -2);
  c.quadraticCurveTo(-6, -12, 4, -11);
  c.quadraticCurveTo(13, -10, 19, -4);
  c.lineTo(19, 0);
  c.lineTo(-10, 0);
  c.closePath();
  c.fillStyle = headGrad;
  c.fill();
  c.strokeStyle = line; c.lineWidth = 1.4; c.stroke();

  // brow ridge
  c.strokeStyle = dk; c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(-2, -8);
  c.quadraticCurveTo(3, -11.5, 8, -9);
  c.stroke();

  // nostril
  c.fillStyle = line;
  c.beginPath();
  c.ellipse(15, -3, 1.3, 0.9, 0, 0, 7);
  c.fill();

  // glowing eye
  c.save();
  c.globalAlpha = 0.6;
  const eg = c.createRadialGradient(2, -6, 0, 2, -6, 8);
  eg.addColorStop(0, glow);
  eg.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = eg;
  c.beginPath(); c.arc(2, -6, 8, 0, 7); c.fill();
  c.restore();

  c.fillStyle = eyeC;
  c.beginPath(); c.ellipse(2, -6, 2.3, 1.9, 0, 0, 7); c.fill();
  c.fillStyle = '#1a0a00';
  c.beginPath(); c.ellipse(2.7, -6, 0.85, 1.7, 0, 0, 7); c.fill();

  // cheek highlight
  c.save();
  c.globalAlpha = 0.3;
  c.fillStyle = lt;
  c.beginPath();
  c.ellipse(-3, -5, 4, 2.5, -0.3, 0, 7);
  c.fill();
  c.restore();

  c.restore(); // head
  c.restore(); // overall
}
