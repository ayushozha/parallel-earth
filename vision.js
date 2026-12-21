let view;
async function showVision(){
  const p=panel(scripts[realm].title,'3D  /  Beyond the gate');
  dialog.classList.add('vision');
  const surface=document.createElement('canvas');surface.width=960;surface.height=540;p.append(surface);
  option(p,'Enter this world',()=>{});
  const gl=surface.getContext('webgl2',{alpha:false});
  const stop=()=>{cancelAnimationFrame(view);dialog.classList.remove('vision');gl?.getExtension('WEBGL_lose_context')?.loseContext()};
  dialog.addEventListener('close',stop,{once:true});
  try{
    const code=await (await fetch('gate.frag')).text();
    if(!dialog.open)return;
    const program=gl.createProgram();
    function attach(type,src){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,src);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);
    }
    attach(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}');
    attach(gl.FRAGMENT_SHADER,code);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const uniform=name=>gl.getUniformLocation(program,name);
    gl.uniform2f(uniform('res'),surface.width,surface.height);gl.uniform1f(uniform('realm'),realm);
    const time=uniform('time'),start=performance.now();
    let prev=-100;
    function paint(ms){
      if(ms-prev>40){
        gl.uniform1f(time,(ms-start)*.001);
        gl.drawArrays(gl.TRIANGLES,0,3);prev=ms;
      }
      if(!quiet&&dialog.open)view=requestAnimationFrame(paint);
    }
    paint(start);
  }catch(err){console.error(err);surface.remove();say(p,'This preview requires WebGL 2. You can still play the full game.')}
}
