const $=id=>document.getElementById(id);
const pins=$('pins'), ctx=pins.getContext('2d'), dialog=document.querySelector('dialog');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let [scenario,branch,index]=location.hash.slice(1).split('-').map(Number);
if(!stories[scenario])scenario=0;
if(branch!==1)branch=0;
if(!Number.isInteger(index)||index<0||index>4)index=0;
let events,lon,lat,render,frame,drag,points=[],routes=[];
const image=new Image();
image.onload=()=>{
  try{render=createGlobe($('planet'),image)}
  catch(error){console.error(error);$('planet').style.display='none';fallback=true}
  paint();
};
let fallback=false;
image.src='earth.jpg';
function button(text,fn){
  const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b;
}
function fly(x,y){
  cancelAnimationFrame(frame);
  if(lon===undefined||reduced){lon=x;lat=y;paint();return}
  const start=performance.now(),fromX=lon,fromY=lat;
  const delta=((x-lon)%360+540)%360-180;
  function tick(now){
    const t=Math.min(1,Math.max(0,(now-start)/1100)),s=t*t*(3-2*t);
    lon=fromX+delta*s;lat=fromY+(y-fromY)*s;paint();
    if(t<1)frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}
function focusCity(){
  const [,,x,y]=events[index];fly(x+10,y-5);
}
function paint(){
  const w=pins.clientWidth,h=pins.clientHeight,d=Math.min(devicePixelRatio,2);
  if(!w||!h)return;
  const r=Math.min(w*.443,h*.434);
  render?.(lon,lat,r);
  if(pins.width!==Math.round(w*d)||pins.height!==Math.round(h*d)){
    pins.width=Math.round(w*d);pins.height=Math.round(h*d);
  }
  ctx.setTransform(d,0,0,d,w*d/2,h*d/2);
  ctx.clearRect(-w/2,-h/2,w,h);
  const circle=(x,y,size)=>{ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2)};
  for(let i=1;i<500;i++){
    const x=(Math.sin(i*17.3)*4183%1)*w/2,y=(Math.cos(i*2.6)*5801%1)*h/2;
    if(x*x+y*y>r*r*1.06){ctx.fillStyle='rgba(188,220,255,'+(i%7+1)/18+')';ctx.fillRect(x,y,i%3*.48+.4,1.1)}
  }
  if(fallback){
    ctx.save();circle(0,0,r);ctx.clip();
    const u=((lon+180)%360+360)%360/360;
    for(const shift of [-1,0,1])ctx.drawImage(image,(shift-u)*4*r,(lat/90-1)*r,4*r,2*r);
    ctx.restore();
  }
  ctx.lineWidth=1;ctx.strokeStyle='#a0d6ff25';circle(0,0,r*1.09);ctx.stroke();
  const screen=([a,b])=>{const [x,y,z]=project(a,b,lon,lat);return [x*r,y*r,z]};
  routes.forEach((route,i)=>{
    ctx.beginPath();ctx.strokeStyle=i<index?'#ffcf8a':'#eaf8ffaa';
    ctx.lineWidth=i<index?1.8:1.15;ctx.setLineDash(i<index?[]:[3,5]);
    let pen=false;
    for(const p of route){
      const [x,y,z]=screen(p);
      if(z>0){if(pen)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
      pen=z>0;
    }
    ctx.stroke();
  });
  ctx.setLineDash([]);
  points=events.map(e=>screen(e.slice(2,4)));
  points.forEach(([x,y,z],i)=>{
    if(z<=0||i===index)return;
    ctx.fillStyle=i<index?'#ffd295':'#f5fcff';circle(x,y,4);ctx.fill();
    ctx.strokeStyle='#051227';ctx.lineWidth=1.5;ctx.stroke();
  });
  const [x,y,z]=points[index];
  if(z<=0)return;
  ctx.fillStyle='#ffbd5438';ctx.strokeStyle='#ffda9d';circle(x,y,16);ctx.fill();ctx.stroke();
  ctx.shadowColor='#ff902e';ctx.shadowBlur=16;ctx.fillStyle='#ffe0ac';circle(x,y,6);ctx.fill();ctx.shadowBlur=0;
  const label=events[index][1];ctx.font='600 14px Segoe UI, sans-serif';
  const width=ctx.measureText(label).width+24,dx=Math.max(-w/2+4,Math.min(w/2-width-4,x+19)),dy=y<-h/2+55?y+16:y-46;
  ctx.fillStyle='#061220ed';ctx.beginPath();ctx.roundRect(dx,dy,width,31,6);ctx.fill();
  ctx.fillStyle='#ffe0ac';ctx.fillText(label,dx+12,dy+20);
}
pins.onpointerdown=e=>{
  cancelAnimationFrame(frame);pins.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,lon,lat};
};
pins.onpointermove=e=>{
  if(!drag)return;
  lon=drag.lon-(e.clientX-drag.x)*250/pins.clientWidth;
  lat=Math.max(-85,Math.min(85,drag.lat+(e.clientY-drag.y)*210/pins.clientHeight));paint();
};
pins.onpointerup=e=>{
  if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5){
    const i=points.findIndex(([x,y,z])=>z>0&&Math.hypot(e.offsetX-pins.clientWidth/2-x,e.offsetY-pins.clientHeight/2-y)<13);
    if(i>=0)update(i);
  }
  drag=null;
};
pins.onpointercancel=()=>drag=null;
$('center').onclick=focusCity;
window.addEventListener('resize',paint);
function update(i){
  index=i;
  dialog.classList.remove('wide');
  const s=stories[scenario];
  events=branch?[...s.events.slice(0,2),...s.alternative]:s.events;
  routes=events.slice(1).map((e,j)=>arc(events[j][2],events[j][3],e[2],e[3]));
  const [year,city,x,y,headline,story]=events[i];
  $('title').textContent='What if '+s.title.replace(/^The /,'the ')+'?';
  $('year').textContent=year;$('city').textContent=city;
  $('headline').textContent=headline;$('story').textContent=story;
  $('place').textContent=city;
  $('coords').textContent=Math.abs(y).toFixed(2)+'°'+(y<0?'S':'N')+'   '+Math.abs(x).toFixed(2)+'°'+(x<0?'W':'E');
  $('progress').textContent='0'+(index+1)+' / 05';
  $('fork').textContent='Decision in '+events[1][0]+'  ·  Choose a path';
  $('choices').replaceChildren(...s.choice.map((label,j)=>{
    const b=button(label,()=>{branch=j;update(Math.max(2,index))});
    b.setAttribute('aria-pressed',branch===j);return b;
  }));
  timeline();
  $('prev').disabled=!i;
  $('next').textContent=i===4?'Replay ↺':'Next event  →';
  history.replaceState(null,'','#'+[scenario,branch,index].join('-'));
  if(!reduced)$('dispatch').animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:400});
  focusCity();
}
$('prev').onclick=()=>update(index-1);
$('next').onclick=()=>update((index+1)%5);
document.onkeydown=e=>{
  if(dialog.open)return;
  if(e.key==='ArrowLeft'&&index>0)update(index-1);
  if(e.key==='ArrowRight'&&index<4)update(index+1);
};
function add(tag,text,parent=$('panel'),cls=''){
  const node=document.createElement(tag);node.className=cls;node.textContent=text;parent.append(node);return node;
}
function modal(label,title){
  pauseFilm();dialog.classList.remove('wide');$('panel').replaceChildren();add('div',label,$('panel'),'eyebrow');add('h2',title);
  dialog.showModal();dialog.scrollTop=0;
}
function fact(s){
  if(!s.fact)return;
  const p=add('p','In real history, '+s.fact[0]+' ');
  const a=add('a',s.fact[1]+' ↗',p);a.href=s.fact[2];a.target='_blank';a.rel='noopener noreferrer';
}
$('scenario').onclick=()=>{
  modal('Parallel Earth','Choose a turning point');
  stories.forEach((s,i)=>{
    const b=button(s.title,()=>{scenario=i;branch=0;update(0);dialog.close()});
    b.className='option';const year=document.createElement('span');year.textContent=s.year;b.prepend(year);$('panel').append(b);
  });
  if(typeof customForm==='function')customForm();
};
$('about').onclick=()=>{
  modal('Field notes','History meets fiction');
  fact(stories[scenario]);
  add('p','The dispatches are imagined outcomes, not forecasts. Select a year to visit a city, drag the globe to look around, or switch paths to see how a single decision changes the ending.');
  add('p','Built with Fireworks Nexus Auto. The curated stories were drafted with AI and edited for this atlas. The globe shows modern geography.');
  const a=add('a','Blue Marble imagery · NASA Earth Observatory ↗');a.href='https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/';a.target='_blank';a.rel='noopener';
};
$('compare').onclick=compareWorlds;
$('share').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);$('share').textContent='Copied ✓';setTimeout(()=>$('share').textContent='Copy link ↗',1500)}
  catch{prompt('Copy this link',location.href)}
};
update(index);
startCinema();
