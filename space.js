function spaceArt(c,kind,t,walking,facing,attack){
c.save();
const R=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
const glow=(col,blur)=>{c.shadowColor=col;c.shadowBlur=blur;};
const off=()=>{c.shadowBlur=0;c.shadowColor='transparent';};
const pan=(x0,y0,x1,y1)=>{const g2=c.createLinearGradient(x0,y0,x1,y1);return g2;};
if(kind==='city'){
  const W=100,H=155;const bob=Math.sin(t*1.2)*1.5;
  c.translate(0,bob);
  // ground platform
  let g=pan(0,-10,0,8);g.addColorStop(0,'#8a93a6');g.addColorStop(1,'#3a4256');
  c.fillStyle=g;R(-100,-12,200,20,6);c.fill();
  c.fillStyle='#232a3d';R(-96,4,192,10,4);c.fill();
  // back skyscrapers
  const bld=(x,w,h,col1,col2,win)=>{g=pan(x,-h,x+w,0);g.addColorStop(0,col1);g.addColorStop(1,col2);c.fillStyle=g;c.fillRect(x,-h,w,h);c.fillStyle=win;for(let j=-h+6;j<-6;j+=9)for(let i=x+3;i<x+w-3;i+=7){if((i*7+j*3)%13<5)c.fillRect(i,j,3,4);}};
  off();
  bld(-88,16,95,'#aab4c8','#5c677e','rgba(150,230,255,.7)');
  bld(-64,20,120,'#c3ccdd','#707c96','rgba(120,225,255,.8)');
  bld(-30,14,80,'#98a2b8','#4d576e','rgba(150,230,255,.6)');
  bld(34,18,105,'#b7c1d4','#66718a','rgba(130,235,255,.8)');
  bld(66,15,70,'#8d97ad','#434c62','rgba(150,230,255,.6)');
  // central tower
  g=pan(-12,-145,12,-6);g.addColorStop(0,'#e2e8f2');g.addColorStop(.5,'#9aa5bb');g.addColorStop(1,'#4a546c');
  c.fillStyle=g;c.beginPath();c.moveTo(-12,-6);c.lineTo(-9,-140);c.lineTo(0,-150);c.lineTo(9,-140);c.lineTo(12,-6);c.closePath();c.fill();
  c.fillStyle='#2c3purp'.replace('purp','450');c.fillStyle='#2c3450';
  for(let j=-135;j<-15;j+=11){glow('rgba(120,235,255,.9)',6);c.fillStyle='rgba(140,240,255,.9)';c.fillRect(-4,j,8,4);c.fillRect(-10,j+3,4,3);c.fillRect(6,j+3,4,3);}
  off();c.fillStyle='rgba(190,160,255,.35)';c.fillRect(-12,-40,24,3);
  // space elevator cable + ring
  c.strokeStyle='rgba(220,235,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(0,-150);c.lineTo(0,-148+Math.sin(t*.5));c.stroke();
  glow('rgba(200,160,255,.8)',10);
  c.strokeStyle='rgba(215,170,255,.85)';c.lineWidth=4;
  c.beginPath();c.ellipse(0,-150,60,12,0,0,Math.PI*2);c.stroke();
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.5;
  c.beginPath();c.ellipse(0,-150,60,12,0,t*.4,t*.4+2.4);c.stroke();
  off();
  // second orbital ring tilted
  c.strokeStyle='rgba(120,240,255,.5)';c.lineWidth=3;
  c.beginPath();c.ellipse(0,-150,38,8,.5,0,Math.PI*2);c.stroke();
  // landing pads
  for(const px of[-70,20,60]){
    glow('rgba(120,235,255,.8)',8);c.fillStyle='rgba(130,240,255,.95)';
    c.fillRect(px-1,-14,2,2);off();
  }
  // tiny animated ships
  c.fillStyle='#dfe6f2';
  const shp=(x,y,s)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x-6*s,y-2*s);c.lineTo(x-4*s,y);c.closePath();c.fill();};
  for(let i=0;i<5;i++){
    const ph=(t*.35+i*.21)%1;
    shp(-90+ph*180,-30-Math.sin(ph*6+i)*14-((i*23)%40),1);
    glow('rgba(150,220,255,.9)',5);c.fillStyle='rgba(170,235,255,.9)';
    c.fillRect(-90+ph*180-9,-31-Math.sin(ph*6+i)*14-((i*23)%40),2,1.5);off();
    c.fillStyle='#dfe6f2';
  }
}
else if(kind==='lab'){
  c.translate(0,Math.sin(t*1.1)*1);
  // platform
  let g=pan(0,-4,0,10);g.addColorStop(0,'#7a849a');g.addColorStop(1,'#333c52');
  c.fillStyle=g;R(-58,-4,116,12,4);c.fill();
  c.fillStyle='#2a3248';R(-54,6,108,6,3);c.fill();
  // support struts
  c.strokeStyle='#525d78';c.lineWidth=4;
  c.beginPath();c.moveTo(-30,12);c.lineTo(-24,24);c.moveTo(30,12);c.lineTo(24,24);c.stroke();
  // interior greenery
  g=pan(0,-38,0,-4);g.addColorStop(0,'rgba(200,255,220,.85)');g.addColorStop(1,'rgba(140,220,170,.8)');
  c.fillStyle=g;c.beginPath();c.ellipse(0,-20,44,17,0,0,Math.PI*2);c.fill();
  c.fillStyle='#3f8f5f';
  for(let i=0;i<7;i++){const x=-36+i*12;c.beginPath();c.ellipse(x,-24,5,8,Math.sin(i+t)*.2,0,Math.PI*2);c.fill();}
  glow('rgba(170,255,200,.8)',8);c.fillStyle='rgba(190,255,210,.8)';c.fillRect(-2,-30,4,4);off();
  // glass dome
  g=pan(-50,-56,50,-4);g.addColorStop(0,'rgba(190,235,255,.55)');g.addColorStop(.5,'rgba(130,200,235,.25)');g.addColorStop(1,'rgba(90,140,180,.5)');
  c.fillStyle=g;c.beginPath();c.arc(0,-8,46,Math.PI,0);c.closePath();c.fill();
  // dome frame ribs
  c.strokeStyle='rgba(225,235,250,.8)';c.lineWidth=2;
  for(const a of[-2.6,-2,-1.4,-.9,-.5,-.2]){c.beginPath();c.moveTo(0,-8);c.lineTo(Math.cos(a)*46,-8+Math.sin(a)*-46);c.stroke();}
  c.beginPath();c.arc(0,-8,46,Math.PI,0);c.stroke();
  c.beginPath();c.ellipse(0,-8,46,8,0,Math.PI,0);c.stroke();
  // moving highlight sweep
  const hx=Math.sin(t*.6)*38;
  glow('rgba(255,255,255,.9)',10);c.fillStyle='rgba(255,255,255,.35)';
  c.beginPath();c.ellipse(hx,-24,10,6,.4,0,Math.PI*2);c.fill();off();
  // cyan windows on platform
  glow('rgba(120,235,255,.9)',6);c.fillStyle='rgba(140,240,255,.9)';
  for(const x of[-44,-34,26,38])c.fillRect(x,-1,6,3);off();
  // antenna beacon
  c.strokeStyle='#c8d2e4';c.lineWidth=2;c.beginPath();c.moveTo(34,-52);c.lineTo(34,-62);c.stroke();
  glow('rgba(255,120,140,.9)',8);c.fillStyle=(Math.sin(t*4)>0)?'#ff8899':'#5a2530';c.beginPath();c.arc(34,-63,2.5,0,7);c.fill();off();
}
else if(kind==='ship'){
  c.translate(0,-30+Math.sin(t*1.6)*3);
  if(facing<0)c.scale(-1,1);
  const fk=.6+attack*.5;
  let g;
  // trails
  glow('rgba(120,230,255,.9)',12);
  for(const tx of[-52,-40,-64]){
    const tl=14+Math.sin(t*9+tx)*4;
    g=pan(tx,0,tx-tl,0);g.addColorStop(0,'rgba(160,245,255,.95)');g.addColorStop(1,'rgba(90,140,255,0)');
    c.fillStyle=g;c.beginPath();c.moveTo(tx,-3);c.lineTo(tx-tl,0);c.lineTo(tx,3);c.closePath();c.fill();
  }
  off();
  // wings
  g=pan(-20,-8,-66,10);g.addColorStop(0,'#f0f4fa');g.addColorStop(1,'#9aa6bd');
  for(const s of[-1,1]){
    c.fillStyle=g;c.beginPath();c.moveTo(-18,0);c.lineTo(-70,8*s);c.lineTo(-46,4*s);c.lineTo(-22,5*s);c.closePath();c.fill();
    glow('rgba(170,225,255,.9)',8);c.fillStyle='rgba(190,235,255,.9)';c.fillRect(-60,6*s-1,10,2);off();
  }
  // thruster pods
  for(const s of[-1,1]){
    g=pan(-30,6*s,-52,6*s);g.addColorStop(0,'#d8dee9');g.addColorStop(1,'#6a7590');
    c.fillStyle=g;R(-52,6*s-4,26,8,4);c.fill();
  }
  // main hull
  g=pan(-30,-9,60,4);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#dde4ee');g.addColorStop(1,'#8b96ad');
  c.fillStyle=g;c.beginPath();c.moveTo(72,-2);c.lineTo(48,-9);c.lineTo(-30,-9);c.lineTo(-44,-2);c.lineTo(-30,5);c.lineTo(30,5);c.lineTo(52,2);c.closePath();c.fill();
  // cockpit
  g=pan(30,-8,66,-1);g.addColorStop(0,'rgba(190,240,255,.95)');g.addColorStop(1,'rgba(120,160,230,.9)');
  c.fillStyle=g;c.beginPath();c.moveTo(64,-1.5);c.lineTo(46,-7.5);c.lineTo(30,-7);c.lineTo(28,-1.5);c.closePath();c.fill();
  // violet accent stripe
  c.fillStyle='rgba(200,140,255,.9)';c.fillRect(-28,-5,58,2);
  glow('rgba(200,140,255,.6)',8);c.fillRect(6,-5,6,2);off();
  // cyan windows
  glow('rgba(120,240,255,.95)',7);c.fillStyle='rgba(150,245,255,.95)';
  for(let i=0;i<6;i++)c.fillRect(-24+i*9,-6.5,4,2.5);off();
  // animated top highlight
  const hx=-25+((t*40)%80);
  c.fillStyle='rgba(255,255,255,.4)';c.fillRect(hx,-9,10,3);
  // fin
  g=pan(-10,-8,-2,-24);g.addColorStop(0,'#f4f7fb');g.addColorStop(1,'#7e8aa2');
  c.fillStyle=g;c.beginPath();c.moveTo(-10,-8);c.lineTo(0,-25);c.lineTo(6,-8);c.closePath();c.fill();
  glow('rgba(120,235,255,.9)',7);c.fillStyle='rgba(150,245,255,.9)';c.fillRect(-4,-20,3,8);off();
  // engine glow front-under
  glow('rgba(255,170,220,.8)',10);c.fillStyle='rgba(255,190,235,.8)';c.beginPath();c.ellipse(-46*fk,-1,4*fk,2.5,0,0,7);c.fill();off();
}
else if(kind==='enemy'){
  c.translate(0,-26+Math.sin(t*3)*2.5);
  if(facing<0)c.scale(-1,1);
  let g;
  const fl=Math.sin(t*26)*.5+.5;
  // wings
  for(const s of[-1,1]){
    g=pan(0,0,-34*s,10*s);g.addColorStop(0,'#3a2030');g.addColorStop(1,'#1c0e18');
    c.fillStyle=g;c.beginPath();c.moveTo(-4,0);c.quadraticCurveTo(-20,-12*s,-36,4*s);c.quadraticCurveTo(-20,6*s,-4,3*s);c.closePath();c.fill();
    c.fillStyle='rgba(255,60,70,'+(.4+fl*.5)+')';
    c.beginPath();c.moveTo(-6,1);c.lineTo(-26,-6*s);c.lineTo(-30,3*s);c.closePath();c.fill();
  }
  // body
  g=pan(20,-7,-24,8);g.addColorStop(0,'#5c2a3a');g.addColorStop(.5,'#38172a');g.addColorStop(1,'#180a12');
  c.fillStyle=g;c.beginPath();c.moveTo(26,0);c.quadraticCurveTo(10,-9,-14,-6);c.quadraticCurveTo(-26,-2,-22,4);c.quadraticCurveTo(-8,8,12,5);c.closePath();c.fill();
  c.fillStyle='rgba(230,240,255,.15)';c.beginPath();c.moveTo(24,-1);c.quadraticCurveTo(8,-6,-10,-5);c.quadraticCurveTo(4,-3,24,-1);c.fill();
  // red eyes
  const bl=Math.sin(t*8)>0?1:.35;
  glow('rgba(255,40,60,.95)',10*bl);c.fillStyle='rgba(255,70,80,'+bl+')';
  c.beginPath();c.ellipse(12,-3,4,2.6,0,0,7);c.fill();
  c.beginPath();c.ellipse(18,-1.5,3,2,0,0,7);c.fill();off();
  // thruster
  const tl=8+Math.sin(t*20)*3;
  g=pan(-22,0,-22-tl,0);g.addColorStop(0,'rgba(255,120,90,.95)');g.addColorStop(1,'rgba(255,50,50,0)');
  c.fillStyle=g;c.beginPath();c.moveTo(-22,-2);c.lineTo(-22-tl,0);c.lineTo(-22,2);c.closePath();c.fill();
  // stingers
  c.strokeStyle='#4a2233';c.lineWidth=2;
  c.beginPath();c.moveTo(4,5);c.lineTo(0,12);c.moveTo(-8,5);c.lineTo(-12,10);c.stroke();
}
else if(kind==='boss'){
  const bob=Math.sin(t*1.3)*4;
  c.translate(0,-52+bob);
  let g;
  const rot=t*1.4;
  // rotating laser wings
  for(let arm=0;arm<4;arm++){
    const a=rot+arm*Math.PI/2;
    c.save();c.rotate(a*.3);
    g=pan(0,-6,72,6);g.addColorStop(0,'#7a1424');g.addColorStop(1,'#2a050e');
    c.fillStyle=g;c.beginPath();c.moveTo(6,-7);c.quadraticCurveTo(45,-14,74,-2);c.quadraticCurveTo(45,4,6,6);c.closePath();c.fill();
    glow('rgba(255,60,60,.9)',12);
    c.strokeStyle='rgba(255,80,90,'+(.5+Math.sin(t*5+arm)*.4)+')';c.lineWidth=2.5;
    c.beginPath();c.moveTo(10,0);c.lineTo(70,-3+Math.sin(t*7+arm*2)*4);c.stroke();off();
    c.fillStyle='#c4455a';c.beginPath();c.arc(70,-2,3.5,0,7);c.fill();
    glow('rgba(255,200,120,.8)',8);c.fillStyle='rgba(255,220,160,.9)';c.beginPath();c.arc(70,-2,1.8,0,7);c.fill();off();
    c.restore();
  }
  // under-tentacles
  c.strokeStyle='#3a0d18';c.lineWidth=5;c.lineCap='round';
  for(let i=0;i<4;i++){
    const x=-24+i*16;
    c.beginPath();c.moveTo(x,10);c.quadraticCurveTo(x+Math.sin(t*2+i)*8,28,x+Math.sin(t*2+i)*12,40);c.stroke();
    glow('rgba(255,60,80,.7)',8);c.fillStyle='rgba(255,90,100,.8)';
    c.beginPath();c.arc(x+Math.sin(t*2+i)*12,40,3,0,7);c.fill();off();
  }
  // main hull
  g=pan(-55,-34,55,16);g.addColorStop(0,'#8c1a2c');g.addColorStop(.55,'#4a0a18');g.addColorStop(1,'#1c040b');
  c.fillStyle=g;c.beginPath();c.moveTo(0,-36);c.quadraticCurveTo(48,-28,42,-4);c.quadraticCurveTo(30,14,0,18);c.quadraticCurveTo(-30,14,-42,-4);c.quadraticCurveTo(-48,-28,0,-36);c.closePath();c.fill();
  // top ridge
  c.fillStyle='#a5303f';c.beginPath();c.moveTo(0,-36);c.lineTo(-8,-46);c.lineTo(0,-40);c.lineTo(8,-46);c.closePath();c.fill();
  // central core eye
  const pl=.6+attack*.4+Math.sin(t*6)*.2;
  glow('rgba(255,30,50,.95)',20*pl);
  c.fillStyle='#ffd9d0';c.beginPath();c.ellipse(0,-6,13,11,0,0,7);c.fill();
  c.fillStyle='rgba(255,40,60,'+Math.min(1,pl)+')';c.beginPath();c.ellipse(0,-6,9,8,0,0,7);c.fill();
  c.fillStyle='#200';c.beginPath();c.ellipse(0,-6,4,5,0,0,7);c.fill();
  off();
  // crimson windows
  glow('rgba(255,70,90,.9)',8);c.fillStyle='rgba(255,110,120,.9)';
  for(const p of[[-30,-14],[30,-14],[-38,-2],[38,-2],[-20,4],[20,4]])c.fillRect(p[0]-3,p[1],6,3);off();
  // hull highlight sweep
  const hx=-40+((t*30)%80);
  c.fillStyle='rgba(255,180,180,.18)';c.beginPath();c.ellipse(hx,-20,10,14,.5,0,7);c.fill();
  // side cannons
  for(const s of[-1,1]){
    g=pan(40*s,-14,52*s,-8);g.addColorStop(0,'#6b1220');g.addColorStop(1,'#2a050e');
    c.fillStyle=g;R(38*s-6,-14,12,7,3);c.fill();
    if(attack>0.2){glow('rgba(255,90,60,.95)',14);c.fillStyle='rgba(255,230,180,.95)';c.beginPath();c.arc(50*s,-10.5,(attack*6+2),0,7);c.fill();off();}
  }
}
c.restore();
}
