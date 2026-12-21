const $=id=>document.getElementById(id),canvas=$('world'),c=canvas.getContext('2d',{alpha:false});
const touchScreen=matchMedia('(pointer:coarse)');
const W=2000,H=1200,quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
let scale=1,camX=0,camY=0,land,props=[];
const mapBase=document.createElement('canvas');
mapBase.width=320;mapBase.height=204;
function fit(){
  // Bound the world buffer on high-DPI screens. HUD and input stay in CSS pixels.
  const mobile=touchScreen.matches;
  const budget=mobile?1280*720:1920*1080;
  const d=Math.min(mobile?1.5:2,devicePixelRatio,Math.sqrt(budget/(innerWidth*innerHeight)));
  canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d);
  scale=Math.max(innerWidth/1650,innerHeight/1020,Math.min(innerWidth/1030,innerHeight/610),.86);
}
window.addEventListener('resize',fit);fit();
function oval(g,x,y,w,h,color){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill();
}
function glow(g,x,y,r,color){
  const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
}
function line(g,p,color,width){
  g.beginPath();p.forEach(v=>g.lineTo(...v));g.strokeStyle=color;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.stroke();
}
function palm(g,seed){
  const h=55+(seed%39),lean=16*Math.sin(seed);
  oval(g,10,4,23,9,'#06262a55');
  for(let i=0;i<10;i++){
    const x=lean*i*i/100,y=-h*i/10;
    line(g,[[x,y],[lean*(i+1)**2/100,y-h/10]],i%2?'#87502a':'#66452a',8-i*.3);
    line(g,[[x-2,y],[x-2,y-3]],'#eabe6f',2);
  }
  g.save();g.translate(lean,-h);
  for(let i=0;i<11;i++){
    const a=i*2.4+seed,x=Math.cos(a)*53,y=Math.sin(a)*27;
    g.fillStyle=['#104f40','#1c7652','#388c4b','#6cb337'][i%4];
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(x*.7,y-37,x,y+16);g.quadraticCurveTo(x*.57,y-13,0,0);g.fill();
    g.strokeStyle='#a8dc6577';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(x*.65,y-26,x,y+16);g.stroke();
  }
  g.restore();
}
function buildLand(){
  const density=touchScreen.matches?1:Math.min(2,Math.ceil(scale*canvas.width/innerWidth));
  land??=document.createElement('canvas');land.width=W*density;land.height=H*density;
  const g=land.getContext('2d',{alpha:false});g.scale(density,density);
  let seed=513+realm;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const space=realm===2,jungle=realm===0;
  g.fillStyle=space?'#171733':jungle?'#477f4c':'#688a4c';g.fillRect(0,0,W,H);
  for(let i=0;i<360;i++){
    const colors=space?['#246ab583','#7928a975','#080924b5']:jungle?['#0c5055ce','#b5c54c95','#052e38a0']:['#b8c85d99','#d9c46887','#205337b0'];
    glow(g,rand()*W,rand()*H,rand()*220+30,colors[i%3]);
  }
  if(space){
    for(let i=0;i<4500;i++)oval(g,rand()*W,rand()*H,rand()*1.1,1,'#ffffff9e');
    const p=g.createRadialGradient(315,240,14,393,285,148);
    p.addColorStop(0,'#ffc7ba');p.addColorStop(.52,'#cc658a');p.addColorStop(1,'#291850');
    glow(g,393,285,224,'#cc64db');oval(g,393,285,148,148,p);
    g.save();g.translate(393,285);g.rotate(-.24);
    for(let i=0;i<14;i++){g.beginPath();g.ellipse(0,0,215+i*3,39+i,0,0,Math.PI);g.strokeStyle='#ffcde578';g.stroke()}
    g.restore();
    for(let y=-1;y<19;y++)for(let x=-1;x<23;x++){
      const a=x*100+(y%2)*50,b=y*66;
      if(b<335||b>921)continue;
      g.beginPath();for(let j=0;j<6;j++)g.lineTo(a+57*Math.sin(j*Math.PI/3),b+44*Math.cos(j*Math.PI/3));
      g.closePath();g.fillStyle=rand()>.5?'#2c3859':'#262f51';g.fill();g.strokeStyle='#60b9cf55';g.lineWidth=1;g.stroke();
      if(rand()<.4)line(g,[[a-35,b-21],[a-5,b-34]],'#53d6e7aa',2);
    }
  }else{
    for(let i=0;i<23500;i++){
      const x=rand()*W,y=rand()*H;
      oval(g,x,y,rand()*7+1,rand()*3,i%2?'#e3f68a16':'#05313620');
      if(i%6===0)line(g,[[x-2,y-3],[x,y],[x+2,y-4]],'#d8f48355',1);
    }
    const river=[[0,430],[225,381],[490,410],[764,290],[1090,305],[1310,371],[1510,254],[1830,309],[2010,245]];
    for(const [w,col] of [[135,'#19483877'],[117,'#cbba7f'],[108,'#78ded0'],[100,'#2db5ac'],[89,'#107e8d'],[63,'#165a76']])line(g,river,col,w);
    for(let i=0;i<780;i++){
      const j=Math.floor(rand()*(river.length-1)),a=river[j],b=river[j+1],u=rand();
      const x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u+rand()*90-45;
      line(g,[[x,y],[x+rand()*14,y]],'#a2ffed44',1.4);
    }
  }
  const road=[[0,730],[270,691],[497,628],[663,628],[845,569],[1025,630],[1145,730],[1341,682],[1500,590],[1770,585],[2010,709]];
  for(const [w,col] of space?[[68,'#0b142e'],[58,'#65efff'],[54,'#253254']]:[[76,'#9e803f44'],[65,'#cfb46a66'],[54,'#d4ae6c'],[45,'#e3bd7f']])line(g,road,col,w);
  for(let i=0;i<1500;i++){
    const j=Math.floor(rand()*(road.length-1)),a=road[j],b=road[j+1],u=rand();
    const x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u+rand()*51-26;
    oval(g,x,y,rand()*5,rand()*2,i%2?'#ffffca39':'#0a1f392e');
  }
  props=[];
  for(let i=0;i<235;i++){
    const x=rand()*W,y=rand()*H;
    if(y>480&&y<820||space&&y<330)continue;
    if(!space&&y>240&&y<440&&i%4)continue;
    const k=space?(i%9?'rock':'lab'):y<230?'mountain':jungle?(i%4?'palm':'meadow'):i%4?'forest':'wheat';
    if(space&&i%3)continue;
    props.push({x,y,kind:k,seed:i+12,size:.56+rand()*.85});
  }
  for(let i=0;i<70&&!space;i++){
    const x=rand()*W,y=rand()*H;
    if(y<460||Math.abs(y-630)<76)continue;
    g.save();g.translate(x,y);g.scale(.56,.56);terrainArt(g,'meadow',i+4);g.restore();
  }
  if(!space){
    for(let i=0;i<7;i++){
      const x=210+i*255;
      props.push({x,y:490+(i%3)*20,kind:jungle?'palm':i%2?'city':'farm',seed:i*17+2,size:1.37});
    }
    if(jungle)props.push({x:325,y:555,kind:'gentle',size:1.38},{x:1245,y:482,kind:'gentle',size:1.15});
  }else{
    [245,880,1510,1900].forEach(x=>props.push({x,y:480,kind:'city',size:1.18}));
  }
  const map=mapBase.getContext('2d');
  map.drawImage(land,0,0,mapBase.width,mapBase.height);
  map.fillStyle='#06142278';map.fillRect(0,0,mapBase.width,mapBase.height);
}
// Cache only static art, keeping depth ordering and player occlusion dynamic.
function scenery(p){
  const tile=document.createElement('canvas');
  const density=touchScreen.matches?1:Math.min(2,Math.ceil(scale*p.size*canvas.width/innerWidth));
  tile.width=144*density;tile.height=180*density;
  const g=tile.getContext('2d');
  g.scale(density,density);g.translate(72,140);
  if(p.kind==='palm')palm(g,p.seed);
  else terrainArt(g,p.kind==='rock'?'ore':p.kind,p.seed);
  return tile;
}
function prop(p,t){
  c.save();c.translate(p.x,p.y);c.scale(p.size,p.size);
  if(p.y>hero.y&&Math.abs(p.x-hero.x)<62&&p.y-hero.y<110)c.globalAlpha=.32;
  if(p.kind==='gentle'){c.translate(34*Math.sin(t*.4),0);dinosaur(c,p.kind,t,true,Math.cos(t*.4)>0?1:-1,0)}
  else if(realm===2&&p.kind!=='rock')spaceArt(c,p.kind,t,false,1,0);
  else if(['city','farm'].includes(p.kind))buildingArt(c,p.kind,1,p.seed,t);
  else{
    if(p.kind==='rock')c.globalAlpha*=.6;
    p.tile??=scenery(p);
    c.drawImage(p.tile,-72,-140,144,180);
  }
  c.restore();
}
function gate(x,y,t,color){
  c.save();c.translate(x,y-47);glow(c,0,0,96,color+'cc');oval(c,0,0,27,46,'#05102edd');
  for(let j=0;j<4;j++){
    c.beginPath();c.ellipse(0,0,31+j*4,49+j*4,Math.sin(t+j)*.15,t+j,t+j+4.6);c.strokeStyle=j%2?color:'#fffad8';c.lineWidth=j+1;c.stroke();
  }
  for(let j=0;j<15;j++)oval(c,Math.sin(t+j*8)*39,58-((t*30+j*17)%121),1.7,2,color);
  c.restore();
}
function label(x,y,text,color='#ffe59e'){
  c.save();c.translate(x,y);const f=1/Math.max(.94,scale);c.scale(f,f);c.font='bold 14px Segoe UI';c.textAlign='center';
  const w=c.measureText(text).width+24;c.fillStyle='#081925e8';c.strokeStyle=color;c.lineWidth=1;
  c.beginPath();c.roundRect(-w/2,-13,w,27,8);c.fill();c.stroke();c.fillStyle=color;c.fillText(text,0,5);c.restore();
}
function draw(t){
  const right=camX+innerWidth/scale,bottom=camY+innerHeight/scale;
  c.setTransform(canvas.width/innerWidth,0,0,canvas.height/innerHeight,0,0);
  c.translate(-camX*scale,-camY*scale);c.scale(scale,scale);c.drawImage(land,0,0,W,H);
  if(realm===2){c.save();c.translate((t*74+520)%2320-150,294+Math.sin(t*.6)*27);spaceArt(c,'ship',t,false,1,0);c.restore()}
  if(realm===0&&camX<571)for(let i=0;i<28;i++){
    const x=222+(i*137+t*17)%340;line(c,[[x,405+Math.sin(i*53)*21],[x+9,405+Math.sin(i*53)*21]],'#ccffeb94',1.6);
  }
  if(right>1679)gate(1775,600,t,'#8bf6ff');
  for(const obj of [...props,hero,...npcs,...enemies].sort((a,b)=>a.y-b.y)){
    if(obj.x<camX-160||obj.x>right+160||obj.y<camY-50||obj.y>bottom+230)continue;
    if(obj.size)prop(obj,t);else character(obj,t);
  }
  if(realm!==2){
    for(let j=0;j<9;j++){
      const x=(t*19+j*287)%W;
      if(x+28<camX||x-300>right)continue;
      const beam=c.createLinearGradient(x,camY,x-200,camY+540);beam.addColorStop(0,'#fff5b026');beam.addColorStop(1,'#fffac000');
      c.fillStyle=beam;c.beginPath();c.moveTo(x,camY);c.lineTo(x+28,camY);c.lineTo(x-185,camY+540);c.lineTo(x-300,camY+540);c.fill();
    }
  }
  const motes=touchScreen.matches?80:190;
  for(let j=0;j<motes;j++){
    const x=(j*349+Math.sin(j+t)*14)%W,y=(j*107+Math.cos(j+t*.7)*14)%H;
    if(x<camX-2||x>right+2||y<camY-2||y>bottom+2)continue;
    c.globalAlpha=.45+.4*Math.cos(t*2+j);oval(c,x,y,1.7,1.7,realm===2?'#69f5ff':'#fff39d');
  }
  c.globalAlpha=1;
  for(const n of npcs)if(n.x>camX-60&&n.x<right+60)label(n.x,n.y-87+3*Math.sin(t*3),n.name+(n===goal()?'  !':''),n===goal()?'#ffdf75':'#ebffe9');
  if(right>1715)label(1775,502,'Time gate');
  effects(t);radar();
}
