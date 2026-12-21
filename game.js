let film, audio, lastShot=0, split=[], seen=new Set();
try{seen=new Set(JSON.parse(localStorage.getItem('earth-endings')||'[]'))}catch{}
function chord(){
  if(!audio)return;
  const start=audio.currentTime;
  for(const [j,n] of (branch?[0,7,14,16]:[0,7,12,15]).entries()){
    const osc=audio.createOscillator(), gain=audio.createGain(), t=start+j*.12;
    osc.frequency.value=110*2**((n+[0,2,5,7,12][index])/12);
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(.045,t+.13);
    gain.gain.exponentialRampToValueAtTime(.0001,t+2.9);
    osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+3);
  }
}
function pauseFilm(){
  clearTimeout(film);film=null;
  $('watch').textContent='▶ Play';
  document.body.classList.remove('playing');
}
function play(){
  if(film){pauseFilm();return}
  if(index===4)update(0);
  document.body.classList.add('playing');
  $('watch').textContent='Ⅱ Pause';
  function advance(){
    if(index===1||index===4){pauseFilm();return}
    update(index+1);
    if(index===1||index===4)pauseFilm();
    else film=setTimeout(advance,6500);
  }
  if(index===1){update(2)}
  film=setTimeout(advance,6500);
}
function timeline(){
  if(index===4&&scenario<stories.length){
    seen.add(scenario+'-'+branch);
    try{localStorage.setItem('earth-endings',JSON.stringify([...seen]))}catch{}
  }
  $('worlds').textContent='✧ '+seen.size+' / 14 endings';
  $('progress').textContent=index===4?'Ending reached':index===1?'Decision point':'Chapter 0'+(index+1);
  const s=stories[scenario],nav=$('years');
  nav.innerHTML='<svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M60 50 H260"/><path d="M260 50 C345 50 335 20 430 20 H940"/><path d="M260 50 C345 50 335 80 430 80 H940"/></svg>';
  nav.querySelectorAll('path')[branch+1].classList.add('active');
  const node=(e,j,b)=>{
    const el=button('',()=>{pauseFilm();if(j>=2)branch=b;update(j)});
    el.style.left=[6,26,48,71,94][j]+'%';
    el.style.top=(j<2?50:b?80:20)+'%';
    el.setAttribute('aria-current',j===index&&(j<2||b===branch));
    el.className=j<2||b===branch?'active':'';
    el.title=e[4];
    add('span',e[0],el);add('small',e[1],el);
    nav.append(el);
  };
  s.events.forEach((e,j)=>node(e,j,0));s.alternative.forEach((e,j)=>node(e,j+2,1));
  $('fork').textContent=index===4?'Ending reached  /  Try the other path':index===1?'Your move  /  Decide what happens next':'Decision in '+events[1][0]+'  /  Choose a path';
  $('shot').dataset.world=scenario;
  lastShot=-1000;
  chord();
}
function startCinema(){
  $('sound').onclick=()=>{
    if(audio){audio.close();audio=null;$('sound').textContent='Sound off'}
    else{audio=new AudioContext();$('sound').textContent='Sound on';chord()}
  };
  $('worlds').onclick=()=>{
    modal('Explorer log','Your fourteen endings');
    add('p','Reach the final year on both paths in each world. Your progress stays in this browser.');
    stories.forEach((s,i)=>{
      add('h3',s.title);
      s.choice.forEach((name,j)=>{
        const done=seen.has(i+'-'+j);
        const b=button((done?'✦ ':'◇ ')+name+(done?' · '+[s.events[4],s.alternative[2]][j][1]:''),()=>{
          scenario=i;branch=j;update(done?4:0);dialog.close();
        });b.className='log';$('panel').append(b);
      });
    });
  };
  $('watch').onclick=play;
  document.addEventListener('click',e=>{
    if(film&&e.target.closest('#prev,#next,#choices,#scenario,#years'))pauseFilm();
  },true);
  dialog.addEventListener('close',()=>{split=[];dialog.classList.remove('wide')});
  function animate(ms){
    requestAnimationFrame(animate);
    if(ms-lastShot<(reduced?1000:40))return;
    lastShot=ms;
    const t=reduced?4:ms/1000+2;
    const canvas=$('shot');
    if(canvas.width!==1040){canvas.width=1040;canvas.height=290}
    drawScene(canvas.getContext('2d'),1040,290,t,[0,1,2,3,0,1,2][scenario],branch,index);
    if(!reduced)$('planet').style.filter='brightness('+(1.04+.04*Math.sin(t*.71))+')';
    for(const draw of split)draw(t);
  }
  requestAnimationFrame(animate);
}
function compareWorlds(){
  const s=stories[scenario];
  let step=Math.max(2,index);
  modal('Timeline comparison  /  Fiction','One decision, two worlds');
  dialog.classList.add('wide');
  const rail=add('div','',$('panel'),'steps');
  const pair=add('div','',$('panel'),'pair');
  const views=[0,1].map(j=>{
    const div=add('div','',pair);
    add('div',s.choice[j],div,'eyebrow');
    const map=add('div','',div,'mini'),planet=add('canvas','',map),overlay=add('canvas','',map);
    let draw;
    if(image.naturalWidth&&!fallback)draw=createGlobe(planet,image);
    const tag=add('div','',div,'eyebrow'),title=add('h3','',div),text=add('p','',div);
    div.append(button('Explore this world →',()=>{branch=j;update(step);dialog.close()}));
    let x,y,start;
    split.push(t=>{
      if(!draw)return;
      const w=planet.clientWidth,h=planet.clientHeight,r=h*.46;
      if(!w||!h||!Number.isFinite(x))return;
      const elapsed=t-start;
      const angle=reduced?0:22*Math.exp(-Math.max(elapsed,0)*2.8)+Math.sin(t*.6)*5;
      draw(x+angle,y,r);
      overlay.width=w*2;overlay.height=h*2;
      const c=overlay.getContext('2d');c.scale(2,2);
      const [a,b]=project(x,y,x+angle,y);
      c.translate(w/2+a*r,h/2+b*r);
      c.fillStyle=j?'#a4e8ff':'#ffd295';c.strokeStyle=c.fillStyle;
      c.beginPath();c.arc(0,0,4,0,7);c.fill();c.beginPath();c.arc(0,0,10+2*Math.sin(t*3),0,7);c.stroke();
    });
    return ()=>{
      const e=j?s.alternative[step-2]:s.events[step];
      x=e[2];y=e[3];start=performance.now()/1000+2;
      if(!draw){planet.style.background='center / cover url(earth.jpg)';planet.style.backgroundPosition=((x+180)/360*100)+'% '+((90-y)/180*100)+'%'}
      tag.textContent=e[0]+' / '+e[1];title.textContent=e[4];text.textContent=e[5];
    };
  });
  function refresh(){
    rail.replaceChildren(...s.events.slice(2).map((e,j)=>{
      const b=button(e[0],()=>{step=j+2;refresh();chord()});b.setAttribute('aria-pressed',j+2===step);return b;
    }));
    views.forEach(v=>v());lastShot=-1000;
  }
  refresh();fact(s);
}
