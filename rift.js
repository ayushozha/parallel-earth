const worlds=['The Lost Cretaceous','The Silent Kingdom','Helios Station'];
const ages=['66 million years ago','1440 CE','2477 CE'];
const foes=['raptors','wraiths','drones'],bosses=['The Tyrant','The Ink King','The Mothership'];
const stages=['Speak to Mira','Recover two shards','Find Ivo','Defeat the guardian','Enter the time gate'];
const storeKey='riftwalker-earth-v1',dialog=document.querySelector('dialog');
let saves=[null,null,null],realm=0,hero,npcs,enemies,stage,kills,choice,particles=[],keys=new Set(),pointer=null,target=null,stick=[0,0],sound,score,cut=null,held=false,notice,clock=0,respawn=0;
try{const s=JSON.parse(localStorage.getItem(storeKey));if(s&&s.saves?.length===3){realm=s.realm;saves=s.saves}}catch{}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const gatePos={x:1775,y:600};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function save(){
  saves[realm]={stage,kills,choice,x:hero.x,y:hero.y};
  try{localStorage.setItem(storeKey,JSON.stringify({realm,saves}))}catch{}
}
function actor(x,y,kind,hp=100){return {x,y,sx:x,sy:y,kind,hp,max:hp,face:1,attack:0,hit:0,cool:0,walk:false}}
function enter(i,opening=true){
  realm=i;const s=saves[i];
  stage=s?.stage||0;kills=s?.kills||0;choice=s?.choice??null;
  pending=null;hero=actor(s?.x||522,s?.y||626,'hero');
  hero.dash=0;hero.boost=0;hero.magic=0;hero.roll=0;
  npcs=[{...actor(609,590,'sage'),name:'Mira'},{...actor(1200,650,'guard'),name:'Ivo'}];
  enemies=[actor(878,581,'enemy',58),actor(1010,676,'enemy',58),actor(1450,590,'boss',184)].slice(kills);
  for(const e of enemies)e.face=-1;
  particles=[];resetControls();target=null;respawn=0;
  buildLand();nextRadar=0;camera(1);hud();save();if(opening)playFilm();
}
function camera(f){
  camX+=(clamp(hero.x-innerWidth/scale*.43,0,W-innerWidth/scale)-camX)*f;
  camY+=(clamp(hero.y-innerHeight/scale*.55,0,H-innerHeight/scale)-camY)*f;
}
function goal(){
  if(stage===0)return npcs[0];
  if(stage===2)return npcs[1];
  if(stage>=4)return gatePos;
  return enemies[0];
}
function hud(){
  $('health').style.width=hero.hp+'%';$('xp').style.width=(stage*20)+'%';
  $('level').textContent='LV '+(1+kills+saves.filter(s=>s?.stage===5).length);
  $('era').textContent=worlds[realm];
  $('questLabel').textContent=ages[realm]+'  /  '+(stage===5?'Complete':'Quest '+(stage+1)+' of 5');
  $('objective').textContent=stage===5?'Timeline restored':stage===3?'Defeat '+bosses[realm]:stages[stage];
  $('detail').textContent=['Approach the gold marker',kills+' / 2  ·  Hunt the '+foes[realm],'Follow the trail east','Dodge the red warning ring','Choose who gets the shards','Travel through the gate'][stage];
  $('atlas').href='atlas.html#'+[realm+4,choice||0,stage===5?4:Math.min(stage,3)].join('-');
}
function alertText(text){
  $('alert').textContent=text;$('alert').classList.add('show');
  clearTimeout(notice);notice=setTimeout(()=>$('alert').classList.remove('show'),2200);
}
function tone(freq,duration=.2,shape='sine',to=freq*.5){
  if(!sound)return;
  const t=sound.currentTime,o=sound.createOscillator(),g=sound.createGain();
  o.type=shape;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(to,t+duration);
  g.gain.setValueAtTime(.085,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  o.connect(g).connect(sound.destination);o.start(t);o.stop(t+duration);
}
function playFilm(){
  if(dialog.open)dialog.close();
  cut=performance.now();$('skip').hidden=false;document.body.classList.add('film');
  score?.pause();score=new Audio('score'+realm+'.mp3');score.volume=.67;
  if(sound)score.play().catch(()=>{});
}
function skip(){
  if(cut===null)return;
  cut=null;score?.pause();$('skip').hidden=true;document.body.classList.remove('film');keys.clear();
  $('age').textContent=ages[realm];$('realmName').textContent=worlds[realm];
  if(!quiet)$('intro').animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.64},{opacity:0}],{duration:2300});
}
$('skip').onclick=skip;
function panel(name,caption){
  resetControls();target=null;pending=null;
  const root=$('panel');root.replaceChildren();
  const a=document.createElement('small'),b=document.createElement('h2');
  a.textContent=caption;b.textContent=name;root.append(a,b);
  if(!dialog.open)dialog.showModal();return root;
}
function say(root,text){const p=document.createElement('p');p.textContent=text;root.append(p)}
function option(root,text,fn){
  const b=document.createElement('button');b.textContent=text;b.onclick=()=>{dialog.close();fn()};root.append(b);
}
$('close').onclick=()=>dialog.close();
function interact(){
  const g=goal();
  if(stage===1||stage===3){attackNearest();return}
  if(dist(hero,g)>125){target=g;alertText('Moving to '+(g.name||'the gate'));return}
  const s=scripts[realm];
  if(stage===0||stage===2){
    const p=panel(g.name,stage?'Gatekeeper':'Chronicle keeper');
    say(p,s.beats[stage?1:0][1]);
    say(p,stage?'Break the guardian’s shield with a rift blast. Dash when the ground flashes red.':'Bring two time shards to Ivo. The '+foes[realm]+' took them east.');
    option(p,stage?'Face '+bosses[realm]:'Accept quest  →',()=>{stage++;tone(650);hud();save()});
  }else if(stage===4){
    const p=panel('Who gets the shards?','A fork in time');
    say(p,'This choice changes your abilities across worlds.');
    for(const [j,text] of ['Restore the settlement · healing','Charge your blade · damage'].entries()){
      option(p,text,()=>{
        choice=j;stage=5;hud();save();tone(440,.8,'sine',880);
        const q=panel(j?'The charged blade':'A second dawn',worlds[realm]);
        say(q,j?s.power:s.rescue);
        option(q,'Travel to '+worlds[(realm+1)%3],()=>enter((realm+1)%3));
        option(q,'See both histories',()=>location.href=$('atlas').href);
        option(q,'Stay here',()=>{});
      });
    }
  }else realms();
}
function realms(){
  const p=panel('Cross time','Parallel Earth');
  worlds.forEach((name,i)=>option(p,(saves[i]?.stage===5?'✦  ':'◇  ')+name+'  ·  '+ages[i],()=>{save();enter(i)}));
  option(p,'Replay cinematic',playFilm);
  option(p,'Restart this world',()=>{
    const q=panel('Restart '+worlds[realm]+'?','Reset this quest only');
    option(q,'Restart',()=>{saves[realm]=null;enter(realm,false)});
  });
}
$('realms').onclick=realms;
$('help').onclick=()=>{
  const p=panel('Riftwalker','How to play');
  say(p,'Move with WASD, arrow keys, a tap on the ground or the touch stick. Follow the gold marker. Press E or tap a character to speak.');
  say(p,'Hold Space to strike nearby enemies. Q blasts a group. Shift dashes through a hit. Watch for red circles.');
  say(p,'Clear three worlds. The top menu lets you jump between them. Your quests save in this browser.');
  option(p,'Continue',()=>{});
};
$('audio').onclick=()=>{
  if(sound){sound.close();sound=null}else{sound=new AudioContext();tone(500,.35)}
  $('audio').classList.toggle('on',!!sound);$('audio').setAttribute('aria-label',sound?'Sound on':'Sound off');
};
function burst(a,color,n=14){
  for(let j=0;j<n;j++){
    const u=j*2.4;
    particles.push({x:a.x,y:a.y-28,vx:Math.cos(u)*(40+j*6),vy:Math.sin(u)*(48+j*5),life:.48,color});
  }
}
let pending=null;
function engage(foe,magic=false){
  if(!foe)return;
  if(foe.kind==='boss'&&kills<2){alertText('Defeat both '+foes[realm]+' first');return}
  if(stage===0||stage===2){stage++;hud();save()}
  if(dist(hero,foe)>(magic?260:130)){
    pending={foe,magic};target=foe;
  }else{pending=null;target=null;strike(magic)}
}
function attackNearest(magic=false){
  if(cut!==null)skip();
  if(dialog.open||respawn>0||pending?.magic&&!magic)return;
  const foe=enemies.filter(e=>e.kind!=='boss'||kills===2).sort((a,b)=>dist(hero,a)-dist(hero,b))[0];
  if(!foe){strike(magic);return}
  if(magic&&hero.magic>0){alertText('Rift blast ready in '+Math.ceil(hero.magic)+'s');return}
  engage(foe,magic);
}
function strike(magic=false){
  if(dialog.open||cut!==null||respawn>0||hero[magic?'magic':'cool']>0)return;
  if(magic){hero.magic=2.5;hero.boost=.52}else{hero.cool=.36;hero.attack=.33}
  const r=magic?260:130;
  tone(magic?430:180,magic?.6:.15,'triangle',45);
  for(const e of [...enemies]){
    if((e.kind==='boss'?stage!==3:stage!==1)||dist(hero,e)>r)continue;
    hero.face=e.x>hero.x?1:-1;e.hit=.18;
    e.hp-= (magic?53:23)+saves.filter(s=>s?.choice===1).length*7;
    burst(e,magic?'#7afaff':'#ffe3a2');
    if(e.hp<=0){
      enemies.splice(enemies.indexOf(e),1);kills++;hero.hp=Math.min(100,hero.hp+18);
      if(kills===2)stage=2;if(kills===3)stage=4;
      alertText(kills===3?'Gate unlocked':'Shard recovered  ·  '+kills+' / 2');
      tone(590,.45,'sine',920);hud();save();
    }
  }
}
function dash(){
  if(hero.roll>0||respawn>0||dialog.open||cut!==null)return;
  readDirection();
  hero.dash=.2;hero.roll=1.5;hero.vx=hero.dx||(!hero.dy?hero.face:0);hero.vy=hero.dy;
  tone(270,.18);burst(hero,'#a2fff9');
}
function readDirection(){
  const dx=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))+stick[0];
  const dy=Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'))+stick[1];
  const norm=Math.max(1,Math.hypot(dx,dy));
  hero.dx=dx/norm;hero.dy=dy/norm;
}
const timers=['hit','attack','cool','magic','boost','roll','dash'];
function tick(dt){
  clock+=dt;
  if(respawn>0){respawn-=dt;if(respawn<=0){hero.hp=100;hero.x=stage===3?1180:530;hero.y=650;hud()}return}
  for(const a of [hero,...enemies])for(const k of timers)if(a[k]>0)a[k]-=dt;
  readDirection();
  const manual=hero.dx||hero.dy;
  if(pending&&(!enemies.includes(pending.foe)||pending.foe!==target))pending=null;
  if(pending){
    const {foe,magic}=pending;
    if(dist(hero,foe)<=(magic?260:130)){
      pending=null;target=null;strike(magic);
    }else if(manual&&(foe.x-hero.x)*hero.dx+(foe.y-hero.y)*hero.dy<=0){
      pending=null;target=null;
    }
  }
  if(manual&&!pending)target=null;
  if(target&&!manual){
    if(dist(hero,target)<(target===goal()?78:6)){
      const arrived=target;target=null;
      if(arrived===goal()&&![1,3].includes(stage)){interact();return}
    }else{
      const d=dist(hero,target);
      hero.dx=(target.x-hero.x)/d;hero.dy=(target.y-hero.y)/d;
    }
  }
  hero.walk=!!(hero.dx||hero.dy);if(hero.dx)hero.face=Math.sign(hero.dx);
  hero.x=clamp(hero.x+dt*(hero.dash>0?hero.vx*770:hero.dx*310),65,W-65);
  hero.y=clamp(hero.y+dt*(hero.dash>0?hero.vy*770:hero.dy*265),415,885);
  if((held!==false||keys.has('Space'))&&hero.cool<=0&&!pending)attackNearest();
  for(const e of enemies){
    const boss=e.kind==='boss',aggro=stage===(boss?3:1),range=boss?106:63;
    const d=dist(hero,e);e.walk=false;
    if(aggro&&d<380){
      e.face=hero.x>e.x?1:-1;
      if(e.attack>0){
        if(e.attack<.15&&!e.dealt){
          e.dealt=true;
          if(d<range+25&&hero.dash<=0&&hero.hit<=0){
            hero.hp=Math.max(0,hero.hp-(boss?24:12));hero.hit=.56;tone(100,.3);burst(hero,'#ff8061');hud();
            if(!hero.hp){respawn=1.3;alertText('The rift pulls you back');target=null;held=false}
          }
        }
      }else if(d>range){
        e.walk=true;const k=dt*(boss?91:115)/d;
        e.x+=(hero.x-e.x)*k;e.y+=(hero.y-e.y)*k;
      }else if(e.cool<=0){e.attack=.63;e.cool=1.85;e.dealt=false}
    }else{
      e.x+=(e.sx+Math.sin(clock*.85+e.sy)*32-e.x)*dt;e.y+=(e.sy+Math.cos(clock*.9)*13-e.y)*dt;
    }
  }
  if(saves.some(s=>s?.choice===0)&&hero.hp<100){hero.hp=Math.min(100,hero.hp+3*dt);$('health').style.width=hero.hp+'%'}
  for(const p of particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
  particles=particles.filter(p=>p.life>0);
  camera(1-Math.exp(-12*dt));
}
function updateControls(){
  const near=$('near'),g=goal();
  const hint=dist(hero,g)<125&&![1,3].includes(stage)?'E  ·  '+(g.name?'Talk to '+g.name:'Enter gate'):'';
  if(near.textContent!==hint)near.textContent=hint;
  for(const [b,v] of [['pulse',hero.magic],['dash',hero.roll],['slash',hero.cool]])$(b).classList.toggle('cool',v>0);
}
function character(a,t){
  c.save();c.translate(a.x,a.y);
  const danger=a.kind==='enemy'||a.kind==='boss';
  if(danger&&a.attack>0)oval(c,0,0,a.kind==='boss'?125:86,65,'#ff2a277a');
  if(a===hero){
    oval(c,0,0,24,10,'#7effea77');glow(c,0,-25,58,'#8ffff966');
    if(hero.attack>0){c.strokeStyle='#dfffff';c.lineWidth=6;c.beginPath();c.ellipse(0,-20,88,45,0,-hero.attack*23,2.6-hero.attack*23);c.stroke()}
    if(hero.boost>0){const r=260*(1-hero.boost/.53);glow(c,0,0,r,'#3bf8ffee');c.strokeStyle='#a6ffff';c.lineWidth=6;c.beginPath();c.arc(0,0,r,0,7);c.stroke()}
  }
  if(a.hit>0)c.globalAlpha=.53;
  const fn=!danger||realm===1?sprite:realm===0?dinosaur:spaceArt;
  fn(c,a.kind,t,a.walk,a.face,a.attack>0?Math.sin(Math.PI*a.attack/(danger?.64:.29)):0);
  if(danger){
    if(a.hit>0)label(0,-96,'HIT','#ffcc87');
    c.fillStyle='#26142a';c.fillRect(-25,-75,50,6);c.fillStyle='#ff7052';c.fillRect(-24,-74,48*a.hp/a.max,4);
  }
  c.restore();
}
function effects(){
  for(const p of particles){c.globalAlpha=Math.min(1,p.life*3);oval(c,p.x,p.y,3,3,p.color)}
  c.globalAlpha=1;
  const g=goal(),d=dist(hero,g);
  if(target){c.strokeStyle='#ffeda4';c.lineWidth=3;c.beginPath();c.ellipse(target.x,target.y,17,8,0,0,7);c.stroke()}
  if(d>128){
    const angle=Math.atan2(g.y-hero.y,g.x-hero.x);
    c.save();c.translate(hero.x,hero.y-18);c.rotate(angle);
    line(c,[[62,-8],[73,0],[62,8]],'#563e27',7);line(c,[[62,-8],[73,0],[62,8]],'#ffe38c',4);c.restore();
  }
}
let nextRadar=0;
function radar(){
  if(clock<nextRadar)return;
  nextRadar=clock+1/30;
  const g=$('radar').getContext('2d');g.drawImage(mapBase,0,0);
  g.save();g.scale(.16,.17);
  for(const a of [...enemies,...npcs,gatePos,hero]){
    oval(g,a.x,a.y,47,47,'#081d2a');oval(g,a.x,a.y,33,33,a===hero?'#fff':a===goal()?'#ffe780':a.kind==='enemy'||a.kind==='boss'?'#ff8064':'#7cffeb');
  }
  g.restore();
}
window.onkeydown=e=>{
  if(dialog.open)return;
  if(cut!==null){skip();if(['Escape','Enter'].includes(e.code))return}
  if(['Space','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.code))e.preventDefault();
  keys.add(e.code);if(e.repeat)return;
  if(e.code==='KeyE')interact();if(e.code==='KeyQ')attackNearest(true);if(e.code.startsWith('Shift'))dash();if(e.code==='Space'||e.code==='KeyJ')attackNearest();
  if(e.code==='Escape')realms();
};
window.onkeyup=e=>keys.delete(e.code);
// Secondary touches don't reliably synthesize clicks while the stick is held.
function action(id,fire){
  const button=$(id);
  button.onpointerdown=e=>{
    if(e.button!==0)return;
    if(id==='slash'){
      if(held!==false)return;
      button.setPointerCapture(e.pointerId);held=e.pointerId;
    }
    fire();
  };
  button.onclick=e=>{if(e.detail===0)fire()};
}
action('slash',()=>attackNearest());action('dash',dash);action('pulse',()=>attackNearest(true));
$('slash').onlostpointercapture=e=>{if(held===e.pointerId)held=false};
$('talk').onclick=interact;
canvas.onpointerdown=e=>{
  if(cut!==null){skip();return}
  const p={x:e.clientX/scale+camX,y:e.clientY/scale+camY};
  if(dist(p,{x:goal().x,y:goal().y-32})<58&&![1,3].includes(stage)){interact();return}
  target={x:clamp(p.x,65,W-65),y:clamp(p.y,415,885)};
  const foe=enemies.find(a=>Math.hypot(a.x-p.x,a.y-25-p.y)<65);
  if(foe){pending=null;engage(foe)}
};
const pad=$('stick');
let padX,padY;
function steer(e){
  if(pointer!==e.pointerId)return;
  const x=e.clientX-padX,y=e.clientY-padY,d=Math.hypot(x,y);
  const gain=d<=5?0:Math.min(1,(d-5)/22)/d;
  stick[0]=x*gain;stick[1]=y*gain;
  pad.firstChild.style.transform='translate('+stick[0]*30+'px,'+stick[1]*30+'px)';
}
pad.onpointerdown=e=>{
  if(pointer!==null)return;
  const r=pad.getBoundingClientRect();
  padX=r.left+r.width/2;padY=r.top+r.height/2;
  pointer=e.pointerId;pad.setPointerCapture(pointer);steer(e);
};
pad.onpointermove=steer;
function releaseStick(){pointer=null;stick=[0,0];pad.firstChild.style.transform='none'}
pad.onlostpointercapture=e=>{if(pointer===e.pointerId)releaseStick()};
function resetControls(){keys.clear();held=false;releaseStick()}
window.onblur=resetControls;
window.addEventListener('resize',resetControls);
window.addEventListener('pagehide',save);
const step=1/120;
// Center the time remainder so timestamp rounding doesn't alternate missed and double steps.
let last=performance.now(),bank=step/2;
function loop(ms){
  const dt=Math.max(0,Math.min(.05,(ms-last)/1000));last=ms;
  if(cut!==null){
    const t=(ms-cut)/1000;
    if(t>=15)skip();
    else{c.setTransform(1,0,0,1,0,0);movie(c,canvas.width,canvas.height,Math.max(0,t),realm)}
  }else if(!dialog.open){
    // Simulate at 120 Hz, render once per display refresh, limit catch-up to six steps.
    bank+=dt;
    while(bank>=step&&!dialog.open){bank-=step;tick(step)}
    if(dialog.open)bank=step/2;
    updateControls();draw(clock);
  }
  requestAnimationFrame(loop);
}
enter(realm,!saves[realm]&&!quiet);requestAnimationFrame(loop);
$('vision').onclick=showVision;
