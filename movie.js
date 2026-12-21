function movie(ctx,w,h,time,world){
  const frame=Math.min(2,Math.floor(time/5)),s=scripts[world];
  const [speaker,line]=s.beats[frame];
  ctx.save();ctx.fillStyle='#04080d';ctx.fillRect(0,0,w,h);
  const art=(kind,x,y,k,face)=>{
    ctx.save();ctx.translate(x,y);ctx.scale(k,k);
    const fn=kind==='hero'||world===1?sprite:world===0?dinosaur:spaceArt;
    fn(ctx,kind,time,true,face,(1+Math.sin(time*4))*.5);ctx.restore();
  };
  cinema(ctx,w,h,time,world,art,s.beats);
  const f=Math.min(w/1920,h/1080);
  ctx.translate(w/2,h/2);ctx.scale(f,f);
  ctx.fillStyle='#04080d';ctx.fillRect(-960,-540,1920,66);ctx.fillRect(-960,406,1920,135);
  ctx.textAlign='center';ctx.globalAlpha=Math.min(1,(time%5)*3,(5-time%5)*3);
  ctx.font='bold 25px Consolas';ctx.fillStyle='#ffdb90';
  ctx.fillText('PARALLEL EARTH     /     '+s.title.toUpperCase(),0,-495);
  ctx.fillText(speaker.toUpperCase(),0,448);ctx.font='39px Georgia';ctx.fillStyle='#fffcf2';ctx.fillText(line,0,501,1780);
  ctx.restore();
}
