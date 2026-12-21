function sprite(c,kind,t,walking,facing,attack){
c.save();c.scale(facing,1);
const OUT='#141019';c.lineJoin='round';c.lineCap='round';
const w=walking?1:0,bob=w?Math.sin(t*11)*1.5:Math.sin(t*2)*0.7;
const sw=attack*attack*(3-2*attack);
const stepA=w?Math.sin(t*11):0,stepB=w?Math.sin(t*11+Math.PI):0;
const fl=Math.sin(t*5)*1.2;
function bone(x1,y1,x2,y2,wd,col){
c.strokeStyle=OUT;c.lineWidth=wd+2.4;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
c.strokeStyle=col;c.lineWidth=wd;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
}
c.fillStyle='rgba(8,6,16,0.22)';c.beginPath();c.ellipse(0,2,20,7,0,0,6.283);c.fill();
c.fillStyle='rgba(8,6,16,0.38)';c.beginPath();c.ellipse(0,2,13,4.5,0,0,6.283);c.fill();

if(kind==='hero'){
c.beginPath();c.moveTo(-5,-42);c.bezierCurveTo(-13,-36,-20-fl*3,-20,-23-fl*6,-4);c.bezierCurveTo(-17,-5,-10,-8,-6,-11);c.closePath();
c.fillStyle='#1a3fa0';c.fill();c.lineWidth=2.2;c.strokeStyle=OUT;c.stroke();
const l1=stepA*3.5,l2=stepB*3.5;
bone(-4,-16,-4-l1,-5,5,'#3b5aa8');bone(4,-16,4-l2,-5,5,'#3b5aa8');
c.fillStyle='#4a2e18';c.strokeStyle=OUT;c.lineWidth=2;
c.beginPath();c.ellipse(-4-l1,-3,4.5,3,0,0,6.283);c.fill();c.stroke();
c.beginPath();c.ellipse(4-l2,-3,4.5,3,0,0,6.283);c.fill();c.stroke();
c.beginPath();c.moveTo(-8,-32);c.lineTo(-9,-20);c.quadraticCurveTo(-9,-16,0,-16);c.quadraticCurveTo(9,-16,9,-20);c.lineTo(8,-32);c.closePath();
c.fillStyle='#2a55b8';c.fill();c.lineWidth=2.4;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-7,-31);c.lineTo(-7,-21);c.quadraticCurveTo(0,-18,7,-21);c.lineTo(7,-31);c.quadraticCurveTo(0,-33,-7,-31);c.closePath();
c.fillStyle='#c8d4e0';c.fill();c.strokeStyle='#6a7a90';c.lineWidth=1.2;c.stroke();
const hx=-9,hy=-23;
bone(-7,-30,hx,hy,4,'#c8d4e0');
c.save();c.translate(hx,hy);c.rotate(-0.75+sw*2.3);
c.beginPath();c.moveTo(-3.5,0);c.lineTo(-4,-24);c.lineTo(0,-30);c.lineTo(4,-24);c.lineTo(3.5,0);c.closePath();
c.fillStyle='#3fd4ff';c.fill();c.lineWidth=2.2;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-1.6,-2);c.lineTo(-1.6,-22);c.lineTo(0,-26);c.lineTo(1.6,-22);c.lineTo(1.6,-2);c.closePath();c.fillStyle='rgba(220,255,255,0.8)';c.fill();
c.fillStyle='#e8c860';c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.rect(-6,-2,12,4);c.fill();c.stroke();
c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(0,2);c.lineTo(0,8);c.stroke();
c.strokeStyle='#8a5a2a';c.lineWidth=2;c.beginPath();c.moveTo(0,2);c.lineTo(0,8);c.stroke();
c.beginPath();c.arc(0,9,2.6,0,6.283);c.fillStyle='#e8c860';c.fill();c.strokeStyle=OUT;c.lineWidth=1.8;c.stroke();
c.restore();
bone(6,-30,11,-24,4,'#c8d4e0');
c.save();c.translate(12,-22);c.rotate(-0.15);
c.beginPath();c.ellipse(0,0,7,8,0,0,6.283);c.fillStyle='#e8c860';c.fill();c.lineWidth=2.4;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.ellipse(0,0,5,6,0,0,6.283);c.fillStyle='#2a55b8';c.fill();c.strokeStyle='#8a6a20';c.lineWidth=1.2;c.stroke();
c.strokeStyle='#e8c860';c.lineWidth=2;c.beginPath();c.moveTo(0,-5);c.lineTo(0,5);c.moveTo(-4,0);c.lineTo(4,0);c.stroke();
c.restore();
c.save();c.translate(0,-bob);
bone(0,-33,0,-37,5,'#c8d4e0');
c.beginPath();c.moveTo(-7,-37);c.quadraticCurveTo(-9,-45,-5,-48);c.quadraticCurveTo(0,-50,5,-48);c.quadraticCurveTo(9,-45,7,-37);c.quadraticCurveTo(0,-35,-7,-37);c.closePath();
c.fillStyle='#cfd8e2';c.fill();c.lineWidth=2.4;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-5,-43);c.lineTo(5,-43);c.lineTo(4,-39);c.lineTo(-4,-39);c.closePath();c.fillStyle='#1a2030';c.fill();
c.fillStyle='#4ff0ff';c.beginPath();c.ellipse(-2,-41,1.4,1.8,0,0,6.283);c.fill();c.beginPath();c.ellipse(2,-41,1.4,1.8,0,0,6.283);c.fill();
c.fillStyle='rgba(80,240,255,0.35)';c.beginPath();c.ellipse(0,-41,5,3,0,0,6.283);c.fill();
c.beginPath();c.moveTo(-3,-47);c.quadraticCurveTo(0,-49,3,-47);c.strokeStyle='rgba(255,255,255,0.85)';c.lineWidth=1.5;c.stroke();
c.fillStyle='#f0c850';c.strokeStyle=OUT;c.lineWidth=1.8;
c.beginPath();c.moveTo(-5,-47);c.quadraticCurveTo(-13,-53,-9,-56);c.quadraticCurveTo(-6,-51,-4,-48);c.closePath();c.fill();c.stroke();
c.beginPath();c.moveTo(5,-47);c.quadraticCurveTo(13,-53,9,-56);c.quadraticCurveTo(6,-51,4,-48);c.closePath();c.fill();c.stroke();
c.beginPath();c.arc(0,-48,1.9,0,6.283);c.fillStyle='#5fe8ff';c.fill();c.stroke();
c.restore();
}
else if(kind==='enemy'){
const y0=Math.sin(t*3)*2;
for(let i=0;i<5;i++){
const ph=(t*0.6+i*0.13)%1,ex=Math.sin(i*1.7+t*0.8)*11,ey=-8-ph*34;
c.fillStyle='rgba(255,'+(120+80*(1-ph))+',60,'+(0.9*(1-ph))+')';
c.beginPath();c.arc(ex,ey,1.8*(1-ph*0.5),0,6.283);c.fill();
}
c.save();c.translate(0,y0);
c.beginPath();c.moveTo(-8,-34);c.quadraticCurveTo(-13,-26,-11,-14);
c.lineTo(-14,-6+fl);c.lineTo(-8,-10);c.lineTo(-6,-3+fl);c.lineTo(-2,-9);c.lineTo(1,-2+fl);c.lineTo(4,-9);
c.lineTo(8,-4+fl);c.lineTo(10,-11);c.lineTo(13,-6+fl);c.lineTo(11,-16);
c.quadraticCurveTo(13,-26,8,-34);c.closePath();
c.fillStyle='#3a1a55';c.fill();c.lineWidth=2.4;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-8,-34);c.quadraticCurveTo(-10,-44,-3,-47);c.quadraticCurveTo(4,-48,8,-43);c.quadraticCurveTo(10,-38,8,-34);c.quadraticCurveTo(0,-31,-8,-34);c.closePath();
c.fillStyle='#4a2270';c.fill();c.strokeStyle=OUT;c.lineWidth=2.4;c.stroke();
c.beginPath();c.moveTo(-5,-40);c.quadraticCurveTo(-6,-46,0,-46);c.quadraticCurveTo(6,-46,5,-40);c.quadraticCurveTo(3,-36,-5,-40);c.closePath();c.fillStyle='#120a1c';c.fill();
c.fillStyle='#ff3a2a';c.beginPath();c.ellipse(-2,-41,1.6,1.2,0.3,0,6.283);c.fill();c.beginPath();c.ellipse(2,-41,1.6,1.2,-0.3,0,6.283);c.fill();
c.fillStyle='rgba(255,60,40,0.4)';c.beginPath();c.ellipse(0,-41,5,2.5,0,0,6.283);c.fill();
bone(6,-30,10,-24,3.5,'#4a2270');
c.save();c.translate(10,-24);c.rotate(-0.25+sw*2.0);
c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(0,12);c.lineTo(0,-22);c.stroke();
c.strokeStyle='#2a1a30';c.lineWidth=2.2;c.beginPath();c.moveTo(0,12);c.lineTo(0,-22);c.stroke();
c.beginPath();c.moveTo(0,-22);c.quadraticCurveTo(10,-30,16,-18);c.quadraticCurveTo(8,-22,2,-18);c.closePath();
c.fillStyle='#1a1020';c.fill();c.lineWidth=2.2;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(2,-21);c.quadraticCurveTo(10,-27,14,-19);c.strokeStyle='rgba(180,120,220,0.8)';c.lineWidth=1.5;c.stroke();
c.fillStyle='rgba(255,80,40,0.7)';c.beginPath();c.arc(7,-22,1.4,0,6.283);c.fill();
c.restore();
c.restore();
}
else if(kind==='sage'){
c.beginPath();c.moveTo(-7,-38);c.quadraticCurveTo(-11,-26,-10,-4);c.quadraticCurveTo(-5,-1,0,-2);c.quadraticCurveTo(6,-1,10,-4);c.quadraticCurveTo(11,-26,7,-38);c.closePath();
c.fillStyle='#e8e0c8';c.fill();c.lineWidth=2.4;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-10,-4);c.quadraticCurveTo(0,-1,10,-4);c.strokeStyle='#c8a850';c.lineWidth=2;c.stroke();
c.fillStyle='#6a5030';c.strokeStyle=OUT;c.lineWidth=2;
c.beginPath();c.ellipse(-4,-2,3.5,2.2,0,0,6.283);c.fill();c.stroke();
c.beginPath();c.ellipse(4,-2,3.5,2.2,0,0,6.283);c.fill();c.stroke();
bone(6,-32,12,-24,3.5,'#d8d0b8');bone(-6,-32,-11,-24,3.5,'#d8d0b8');
c.save();c.translate(-13,-22);c.rotate(0.15);
c.fillStyle='#8a3a2a';c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.rect(-5,-6,10,12);c.fill();c.stroke();
c.fillStyle='#f0e8d0';c.beginPath();c.rect(-4,-5,3,10);c.fill();
c.fillStyle='#e8d8b0';c.beginPath();c.rect(1,-5,3,10);c.fill();
c.strokeStyle='#5a2018';c.lineWidth=1;c.beginPath();c.moveTo(0,-5);c.lineTo(0,5);c.stroke();
c.restore();
c.save();c.translate(12,-24);c.rotate(-0.08+sw*1.2);
c.strokeStyle=OUT;c.lineWidth=4.5;c.beginPath();c.moveTo(0,14);c.lineTo(0,-22);c.stroke();
c.strokeStyle='#d8b040';c.lineWidth=2.4;c.beginPath();c.moveTo(0,14);c.lineTo(0,-22);c.stroke();
c.beginPath();c.arc(0,-26,5,0,6.283);c.fillStyle='#30e0c8';c.fill();c.lineWidth=2.2;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.arc(-1.5,-27.5,1.8,0,6.283);c.fillStyle='rgba(255,255,255,0.8)';c.fill();
c.fillStyle='rgba(60,230,210,0.3)';c.beginPath();c.arc(0,-26,8,0,6.283);c.fill();
c.strokeStyle='#d8b040';c.lineWidth=2;
c.beginPath();c.moveTo(-4,-22);c.quadraticCurveTo(-5,-25,-3,-26);c.stroke();
c.beginPath();c.moveTo(4,-22);c.quadraticCurveTo(5,-25,3,-26);c.stroke();
c.restore();
c.save();c.translate(0,-bob);
c.beginPath();c.moveTo(-8,-38);c.quadraticCurveTo(-10,-48,-4,-50);c.quadraticCurveTo(4,-52,8,-47);c.quadraticCurveTo(10,-42,8,-38);c.quadraticCurveTo(0,-35,-8,-38);c.closePath();
c.fillStyle='#f0e8d0';c.fill();c.lineWidth=2.4;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-5,-42);c.quadraticCurveTo(-4,-47,0,-47);c.quadraticCurveTo(4,-47,5,-42);c.quadraticCurveTo(2,-38,-5,-42);c.closePath();c.fillStyle='#3a2a1a';c.fill();
c.fillStyle='#30e0c8';c.beginPath();c.arc(-2,-43,1.1,0,6.283);c.fill();c.beginPath();c.arc(2,-43,1.1,0,6.283);c.fill();
c.beginPath();c.moveTo(-4,-40);c.quadraticCurveTo(0,-34,4,-40);c.quadraticCurveTo(0,-38,-4,-40);c.closePath();c.fillStyle='#d8d0c0';c.fill();
c.beginPath();c.moveTo(-6,-49);c.quadraticCurveTo(0,-52,6,-49);c.strokeStyle='rgba(255,255,255,0.7)';c.lineWidth=1.5;c.stroke();
c.restore();
}
else if(kind==='guard'){
c.beginPath();c.moveTo(-6,-38);c.bezierCurveTo(-15,-32,-20-fl*3,-18,-19-fl*5,-6);c.bezierCurveTo(-14,-7,-9,-9,-5,-12);c.closePath();
c.fillStyle='#1a6a3a';c.fill();c.lineWidth=2.2;c.strokeStyle=OUT;c.stroke();
const l1=stepA*3.5,l2=stepB*3.5;
bone(-4,-16,-4-l1,-5,5,'#5a4a2a');bone(4,-16,4-l2,-5,5,'#5a4a2a');
c.fillStyle='#3a2a16';c.strokeStyle=OUT;c.lineWidth=2;
c.beginPath();c.ellipse(-4-l1,-3,4.5,3,0,0,6.283);c.fill();c.stroke();
c.beginPath();c.ellipse(4-l2,-3,4.5,3,0,0,6.283);c.fill();c.stroke();
c.beginPath();c.moveTo(-7,-32);c.lineTo(-8,-20);c.quadraticCurveTo(-8,-16,0,-16);c.quadraticCurveTo(8,-16,8,-20);c.lineTo(7,-32);c.closePath();
c.fillStyle='#2a7a45';c.fill();c.lineWidth=2.4;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-5,-31);c.lineTo(-5,-20);c.quadraticCurveTo(0,-18,5,-20);c.lineTo(5,-31);c.quadraticCurveTo(0,-33,-5,-31);c.closePath();
c.fillStyle='#6a4a26';c.fill();c.strokeStyle='#3a2612';c.lineWidth=1.2;c.stroke();
c.fillStyle='#c8a040';c.beginPath();c.rect(-8,-19,16,3);c.fill();c.strokeStyle=OUT;c.lineWidth=1.5;c.stroke();
bone(6,-30,11,-25,3.5,'#d8c090');
c.save();c.translate(12,-25);c.rotate(-0.1+sw*0.8);
c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(0,-18);c.quadraticCurveTo(9,0,0,18);c.stroke();
c.strokeStyle='#8a5a2a';c.lineWidth=2.2;c.beginPath();c.moveTo(0,-18);c.quadraticCurveTo(9,0,0,18);c.stroke();
c.strokeStyle='rgba(240,240,220,0.9)';c.lineWidth=1;c.beginPath();c.moveTo(0,-18);c.lineTo(0,18);c.stroke();
if(attack>0.05){
c.strokeStyle=OUT;c.lineWidth=2.5;c.beginPath();c.moveTo(-4,-1);c.lineTo(12,-1);c.stroke();
c.strokeStyle='#d8c090';c.lineWidth=1.2;c.beginPath();c.moveTo(-4,-1);c.lineTo(12,-1);c.stroke();
c.fillStyle='#c8d0d8';c.strokeStyle=OUT;c.lineWidth=1.2;c.beginPath();c.moveTo(12,-1);c.lineTo(16,-3);c.lineTo(16,1);c.closePath();c.fill();c.stroke();
}
c.restore();
bone(-6,-30,-10,-24,3.5,'#d8c090');
c.save();c.translate(0,-bob);
bone(0,-32,0,-36,4.5,'#d8b090');
c.beginPath();c.moveTo(-6,-40);c.quadraticCurveTo(-9,-34,-8,-30);c.quadraticCurveTo(-5,-33,-4,-37);c.closePath();c.fillStyle='#8a3a1a';c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();
c.beginPath();c.ellipse(0,-40,6,6.5,0,0,6.283);c.fillStyle='#e8c0a0';c.fill();c.lineWidth=2.2;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-6,-42);c.quadraticCurveTo(-7,-48,0,-49);c.quadraticCurveTo(7,-48,6,-42);c.quadraticCurveTo(3,-44,0,-44);c.quadraticCurveTo(-3,-44,-6,-42);c.closePath();
c.fillStyle='#a04a20';c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();
c.fillStyle='#2a3a2a';c.beginPath();c.arc(-2.2,-40,1,0,6.283);c.fill();c.beginPath();c.arc(2.2,-40,1,0,6.283);c.fill();
c.strokeStyle='#8a4a3a';c.lineWidth=1;c.beginPath();c.moveTo(-1.5,-36.5);c.lineTo(1.5,-36.5);c.stroke();
c.beginPath();c.moveTo(-7,-36);c.quadraticCurveTo(0,-32,7,-36);c.quadraticCurveTo(0,-34,-7,-36);c.closePath();c.fillStyle='#1a6a3a';c.fill();c.strokeStyle=OUT;c.lineWidth=1.8;c.stroke();
c.restore();
}
else if(kind==='boss'){
for(let i=0;i<5;i++){
const fx=-18+i*9+Math.sin(t*4+i)*2,fh=10+Math.sin(t*6+i*1.3)*4;
c.beginPath();c.moveTo(fx-4,-6);c.quadraticCurveTo(fx-2,-6-fh,fx,-10-fh*1.4);c.quadraticCurveTo(fx+2,-6-fh,fx+4,-6);c.closePath();
c.fillStyle='rgba(255,'+(80+i*20)+',30,0.75)';c.fill();
}
const l1=stepA*4,l2=stepB*4;
bone(-7,-22,-7-l1,-7,7,'#5a1a1a');bone(7,-22,7-l2,-7,7,'#5a1a1a');
c.fillStyle='#2a1010';c.strokeStyle=OUT;c.lineWidth=2.4;
c.beginPath();c.ellipse(-7-l1,-4,6,3.5,0,0,6.283);c.fill();c.stroke();
c.beginPath();c.ellipse(7-l2,-4,6,3.5,0,0,6.283);c.fill();c.stroke();
c.beginPath();c.moveTo(-12,-44);c.lineTo(-13,-24);c.quadraticCurveTo(-12,-19,0,-19);c.quadraticCurveTo(12,-19,13,-24);c.lineTo(12,-44);c.closePath();
c.fillStyle='#6a1a1a';c.fill();c.lineWidth=2.8;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-10,-42);c.lineTo(-10,-26);c.quadraticCurveTo(0,-22,10,-26);c.lineTo(10,-42);c.quadraticCurveTo(0,-45,-10,-42);c.closePath();
c.fillStyle='#8a2a1a';c.fill();c.strokeStyle='#3a0a0a';c.lineWidth=1.5;c.stroke();
c.strokeStyle='#ffb040';c.lineWidth=1.8;c.beginPath();c.moveTo(0,-38);c.lineTo(0,-30);c.moveTo(-3,-34);c.lineTo(3,-34);c.stroke();
c.fillStyle='#7a1a1a';c.strokeStyle=OUT;c.lineWidth=2.4;
c.beginPath();c.ellipse(-11,-42,6,5,-0.3,0,6.283);c.fill();c.stroke();
c.beginPath();c.ellipse(11,-42,6,5,0.3,0,6.283);c.fill();c.stroke();
bone(-9,-40,-14,-30,5,'#5a1a1a');
c.save();c.translate(-14,-30);c.rotate(-0.7+sw*2.2);
c.strokeStyle=OUT;c.lineWidth=5;c.beginPath();c.moveTo(0,14);c.lineTo(0,-30);c.stroke();
c.strokeStyle='#3a1a1a';c.lineWidth=2.8;c.beginPath();c.moveTo(0,14);c.lineTo(0,-30);c.stroke();
c.beginPath();c.moveTo(0,-28);c.quadraticCurveTo(12,-34,14,-22);c.quadraticCurveTo(8,-24,4,-20);c.lineTo(0,-22);c.closePath();
c.fillStyle='#2a1a1a';c.fill();c.lineWidth=2.4;c.strokeStyle=OUT;c.stroke();
c.fillStyle='#ffb040';c.beginPath();c.arc(7,-27,1.4,0,6.283);c.fill();c.beginPath();c.arc(10,-24,1.2,0,6.283);c.fill();
c.beginPath();c.moveTo(2,-27);c.quadraticCurveTo(11,-32,13,-22);c.strokeStyle='rgba(255,180,60,0.85)';c.lineWidth=1.8;c.stroke();
c.restore();
bone(9,-40,14,-30,5,'#5a1a1a');
c.fillStyle='#8a2a1a';c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.arc(15,-28,4,0,6.283);c.fill();c.stroke();
c.save();c.translate(0,-bob);
bone(0,-44,0,-50,6,'#5a1a1a');
c.beginPath();c.moveTo(-9,-50);c.quadraticCurveTo(-11,-60,-5,-64);c.quadraticCurveTo(0,-66,5,-64);c.quadraticCurveTo(11,-60,9,-50);c.quadraticCurveTo(0,-47,-9,-50);c.closePath();
c.fillStyle='#7a1a1a';c.fill();c.lineWidth=2.6;c.strokeStyle=OUT;c.stroke();
c.beginPath();c.moveTo(-7,-58);c.lineTo(7,-58);c.lineTo(5,-53);c.lineTo(-5,-53);c.closePath();c.fillStyle='#1a0808';c.fill();
c.fillStyle='#ffcc30';c.beginPath();c.ellipse(-3,-55.5,1.8,1.5,0.2,0,6.283);c.fill();c.beginPath();c.ellipse(3,-55.5,1.8,1.5,-0.2,0,6.283);c.fill();
c.fillStyle='rgba(255,180,40,0.4)';c.beginPath();c.ellipse(0,-55,7,3,0,0,6.283);c.fill();
c.fillStyle='#d8c8a0';c.strokeStyle=OUT;c.lineWidth=2.2;
c.beginPath();c.moveTo(-7,-62);c.quadraticCurveTo(-16,-70,-12,-76);c.quadraticCurveTo(-10,-70,-5,-64);c.closePath();c.fill();c.stroke();
c.beginPath();c.moveTo(7,-62);c.quadraticCurveTo(16,-70,12,-76);c.quadraticCurveTo(10,-70,5,-64);c.closePath();c.fill();c.stroke();
c.restore();
for(let i=0;i<5;i++){
const ph=(t*0.7+i*0.12)%1,ex=Math.sin(i*1.9+t*0.6)*16,ey=-10-ph*45;
c.fillStyle='rgba(255,'+(100+80*(1-ph))+',40,'+(0.9*(1-ph))+')';
c.beginPath();c.arc(ex,ey,2*(1-ph*0.5),0,6.283);c.fill();
}
}
c.restore();
}
