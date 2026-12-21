function cinema(c,w,h,t,realm,art,lines){
  const W=1920,H=1080, S=Math.min(w/1920,h/1080);
  const T=(t%15), shot=Math.min(2,Math.floor(T/5)), lt=T-shot*5;
  const fade=Math.min(1,lt/0.7,(5-lt)/0.7+((T>=14.6)?(T-14.6):0));
  const R=(a,b)=>a+(b-a)*lt/5; // linear over shot
  const hash=n=>{const s=Math.sin(n*127.1+realm*311.7)*43758.5453;return s-Math.floor(s);};
  const P=(i,sp)=>{const n=hash(i*3.7+realm*9.1);return {x:((n+ t*sp/60)%1.2-0.1)*W, y:hash(i*7.3)*H, r:1+hash(i*5.1)*2.5, a:0.25+0.5*Math.abs(Math.sin(t*2+n*20))};};

  c.save();
  c.translate(w/2,h/2); c.scale(S,S); c.translate(-W/2,-H/2);

  // ---------- per-realm 3-shot table: [camX, camY, zoom, targets]
  const CAMS = realm===0 ? [
    [960,514,1.00,'far'],
    [870,795,1.30,'mid'],
    [900,805,1.42,'duel']] :
  realm===1 ? [
    [960,560,1.00,'far'],
    [1200,817,1.28,'mid'],
    [910,815,1.40,'duel']] :
    [
    [960,540,1.00,'far'],
    [1100,560,1.26,'mid'],
    [915,790,1.27,'duel']];

  const [cx,cy,z0,mode]=CAMS[shot];
  const zoom=R(z0,z0*1.18);
  const px=Math.sin(lt*0.5)*30*(shot+1); // drift
  c.translate(960,540); c.scale(zoom,zoom); c.translate(-cx-px,-cy-Math.sin(lt*0.3)*12);

  // ============ SKY ============
  if(realm===0){ // fiery dusk
    let g=c.createLinearGradient(0,-400,0,900);
    g.addColorStop(0,'#1a0505');g.addColorStop(0.35,'#5e130a');
    g.addColorStop(0.6,'#a8420f');g.addColorStop(0.8,'#e08a2a');g.addColorStop(1,'#f7c96b');
    c.fillStyle=g;c.fillRect(-800,-500,3400,1500);
  }else if(realm===1){ // moonlit night
    let g=c.createLinearGradient(0,-400,0,900);
    g.addColorStop(0,'#02040f');g.addColorStop(0.5,'#0a1430');g.addColorStop(0.85,'#1d2c55');g.addColorStop(1,'#33456e');
    c.fillStyle=g;c.fillRect(-800,-500,3400,1500);
    // stars
    c.fillStyle='#cfe2ff';
    for(let i=0;i<90;i++){const sx=hash(i)*W,sy=hash(i+50)*700;
      c.globalAlpha=0.3+0.6*Math.abs(Math.sin(t*1.5+i));
      c.fillRect(sx,sy,2,2);}
    c.globalAlpha=1;
  }else{ // deep space
    let g=c.createRadialGradient(1250,350,50,1250,350,1400);
    g.addColorStop(0,'#3a0f4a');g.addColorStop(0.4,'#120a2e');g.addColorStop(1,'#020208');
    c.fillStyle=g;c.fillRect(-800,-500,3400,1500);
    c.fillStyle='#fff';
    for(let i=0;i<160;i++){c.globalAlpha=0.2+0.7*hash(i+9);
      c.fillRect(hash(i*1.3)*W,hash(i*2.1)*H,1.5+hash(i)*2,1.5+hash(i)*2);}
    c.globalAlpha=1;
  }

  // ============ REALM 0 : CRETACEOUS ============
  if(realm===0){
    // asteroid frozen in sky
    if(shot>0||true){
      const ax=W*0.72, ay=260-shot*60, ar=110;
      c.save();c.translate(ax,ay);c.rotate(0.4);
      let ag=c.createRadialGradient(0,0,10,0,0,ar*1.8);
      ag.addColorStop(0,'rgba(255,240,190,0.95)');ag.addColorStop(0.4,'rgba(255,150,40,0.8)');
      ag.addColorStop(1,'rgba(200,40,0,0)');
      c.fillStyle=ag;c.beginPath();c.arc(0,0,ar*1.8,0,7);c.fill();
      c.fillStyle='#ffd9a0';c.beginPath();
      for(let i=0;i<10;i++){const a=i/10*7,r=ar*(0.85+0.25*hash(i+realm));
        c[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}
      c.closePath();c.fill();
      c.fillStyle='#c96a20';c.beginPath();c.arc(-ar*0.3,-ar*0.2,ar*0.4,0,7);c.fill();
      c.restore();
      // trailing fire
      c.fillStyle='rgba(255,110,20,0.25)';
      c.beginPath();c.moveTo(ax-ar,ay-ar*0.6);c.lineTo(ax-ar*3.2,ay-ar*2.4);
      c.lineTo(ax-ar*2.6,ay-ar*0.4);c.closePath();c.fill();
    }
    // erupting volcano + layered ridges
    const ridge=(yb,amp,col,seed)=>{
      c.fillStyle=col;c.beginPath();c.moveTo(-900,1400);
      for(let x=-900;x<=2900;x+=60)
        c.lineTo(x, yb+Math.sin(x*0.004+seed)*amp+Math.sin(x*0.013+seed*3)*amp*0.4);
      c.lineTo(2900,1400);c.closePath();c.fill();};
    ridge(720,90,'#40201a',1); ridge(800,110,'#2c1410',5);
    // volcano cone
    c.fillStyle='#1c0d0a';c.beginPath();
    c.moveTo(250,950);c.lineTo(480,430);c.lineTo(560,430);c.lineTo(800,950);c.closePath();c.fill();
    // lava plume
    c.fillStyle='rgba(255,120,20,0.5)';
    for(let i=0;i<7;i++){const p=(t*0.4+i/7)%1;
      c.globalAlpha=(1-p)*0.6;
      c.beginPath();c.arc(520+(hash(i)-0.5)*90,430-p*260,14+p*30,0,7);c.fill();}
    c.globalAlpha=1;
    ridge(880,80,'#160a08',9); ridge(960,60,'#0c0505',13);
    // ground fog
    let fg=c.createLinearGradient(0,880,0,1080);
    fg.addColorStop(0,'rgba(230,120,50,0)');fg.addColorStop(1,'rgba(220,100,40,0.35)');
    c.fillStyle=fg;c.fillRect(-800,880,3400,600);
    // characters
    if(mode==='mid'){art('enemy',650,980,2.8,-1); art('enemy',1180,990,1.9,1);}
    if(mode==='duel'){
      const roar=0.5+0.5*Math.sin(t*3);
      art('boss',1350,1000,3.4+roar*0.15,-1); // T-Rex
      art('hero',560,990,3.6,1);
    }
    // embers
    for(let i=0;i<40;i++){const p=P(i,0.8);
      c.fillStyle=`rgba(255,${120+hash(i)*100|0},30,${p.a*0.8})`;
      c.beginPath();c.arc(p.x,p.y-i%7*20,p.r,0,7);c.fill();}
  }

  // ============ REALM 1 : MIDDLE AGES ============
  if(realm===1){
    // moon
    const mx=W*0.68,my=240;
    let mg=c.createRadialGradient(mx,my,40,mx,my,300);
    mg.addColorStop(0,'rgba(220,235,255,0.9)');mg.addColorStop(1,'rgba(160,190,255,0)');
    c.fillStyle=mg;c.beginPath();c.arc(mx,my,300,0,7);c.fill();
    c.fillStyle='#e8f2ff';c.beginPath();c.arc(mx,my,95,0,7);c.fill();
    c.fillStyle='#c3d4ea';c.beginPath();c.arc(mx-25,my-20,18,0,7);c.fill();
    // mountains back to front
    const mtn=(yb,amp,col,seed)=>{c.fillStyle=col;c.beginPath();c.moveTo(-900,1400);
      for(let x=-900;x<=2900;x+=80)c.lineTo(x,yb+Math.sin(x*0.003+seed)*amp+Math.sin(x*0.008+seed*2)*amp*0.5);
      c.lineTo(2900,1400);c.closePath();c.fill();};
    mtn(650,150,'#141d38',2); mtn(740,140,'#0e1526',6);
    // castle: central keep + spires
    const cxk=1000, base=860;
    c.fillStyle='#0a1020';
    c.fillRect(cxk-140,base-260,280,260);
    c.fillRect(cxk-90,base-420,180,180); // keep tower
    c.beginPath();c.moveTo(cxk-100,base-420);c.lineTo(cxk,base-560);c.lineTo(cxk+100,base-420);c.closePath();c.fill();
    const spire=(x,w,ht)=>{c.fillRect(x-w/2,base-ht,w,ht);
      c.beginPath();c.moveTo(x-w/2-8,base-ht);c.lineTo(x,base-ht-w*2.4);c.lineTo(x+w/2+8,base-ht);c.closePath();c.fill();
      c.fillRect(x-4,base-ht-w*2.4,3,26);c.fillRect(x+2,base-ht-w*2.4,3,26); // finials
    };
    spire(cxk-230,46,300); spire(cxk+230,46,300); spire(cxk-130,60,240); spire(cxk+130,60,240);
    // wall + crenellations
    c.fillRect(cxk-360,base-140,720,140);
    for(let x=cxk-360;x<cxk+360;x+=44)c.fillRect(x,base-165,26,26);
    // lit windows flicker
    c.fillStyle='#ffd98a';
    for(let i=0;i<12;i++){if(hash(i)>0.4){
      c.globalAlpha=0.5+0.5*Math.sin(t*4+i*2);
      c.fillRect(cxk-320+i*56,base-100-(i%3)*40,10,16);}}
    c.globalAlpha=1;
    mtn(880,120,'#080d1c',10); mtn(950,90,'#050812',14);
    // low ground mist
    let mgo=c.createLinearGradient(0,900,0,1080);
    mgo.addColorStop(0,'rgba(170,200,240,0)');mgo.addColorStop(1,'rgba(180,205,240,0.3)');
    c.fillStyle=mgo;c.fillRect(-800,900,3400,600);
    if(mode==='mid'){art('enemy',1250,1000,3.4,-1);art('enemy',1450,1010,2.2,-1);}
    if(mode==='duel'){art('boss',1400,1000,3.2,-1);art('hero',540,990,3.6,1);}
    // fireflies/snow motes
    for(let i=0;i<35;i++){const p=P(i,0.35);
      c.fillStyle=`rgba(200,225,255,${p.a*0.7})`;
      c.beginPath();c.arc(p.x,p.y,p.r*0.7,0,7);c.fill();}
  }

  // ============ REALM 2 : SPACE OPERA ============
  if(realm===2){
    // giant ringed crescent planet
    const pxp=1300,pyp=300,pr=340;
    c.save();
    // rings
    c.translate(pxp,pyp);c.rotate(-0.22);
    c.strokeStyle='rgba(190,160,220,0.55)';c.lineWidth=26;
    c.beginPath();c.ellipse(0,0,pr*1.75,pr*0.42,0,0,7);c.stroke();
    c.strokeStyle='rgba(120,100,180,0.4)';c.lineWidth=10;
    c.beginPath();c.ellipse(0,0,pr*2.05,pr*0.5,0,0,7);c.stroke();
    c.restore();
    // planet body (crescent via shadow overlay)
    let pg=c.createRadialGradient(pxp-pr*0.5,pyp-pr*0.5,20,pxp,pyp,pr);
    pg.addColorStop(0,'#d8c8f0');pg.addColorStop(0.5,'#7a5a9a');pg.addColorStop(1,'#2a1a44');
    c.fillStyle=pg;c.beginPath();c.arc(pxp,pyp,pr,0,7);c.fill();
    c.fillStyle='rgba(5,5,20,0.88)'; // crescent shadow
    c.beginPath();c.arc(pxp-90,pyp-60,pr*0.98,0,7);c.fill();
    c.restore; // (no-op guard)
    // orbital colony ring
    art && art('city',420,620,3.2,1);
    c.save();c.translate(420,540);c.rotate(t*0.15);
    c.strokeStyle='rgba(120,200,255,0.5)';c.lineWidth=6;
    c.beginPath();c.ellipse(0,0,260,70,0,0,7);c.stroke();c.restore();
    // swooping ships
    if(mode!=='duel'){
      art('ship',300+((t*160)%600),700+Math.sin(t*2)*60,1.6,1);
      art('ship',1500-((t*110)%900),420+Math.cos(t*1.7)*50,1.1,-1);
      art('enemy',900,520,1.3,1);
    }else{
      art('boss',1380,745,3.0,-1); // crimson mothership
      art('hero',560,990,3.6,1);
      art('ship',760,700+Math.sin(t*4)*30,1.2,1);
    }
    // nebula streaks
    c.globalAlpha=0.12;c.fillStyle='#a060ff';
    for(let i=0;i<4;i++)c.fillRect(-800+i*260+Math.sin(t*0.3+i)*40,-500,90,1500);
    c.globalAlpha=1;
    // dust motes
    for(let i=0;i<45;i++){const p=P(i,1.1);
      c.fillStyle=`rgba(180,210,255,${p.a*0.6})`;
      c.beginPath();c.arc(p.x,p.y,p.r*0.6,0,7);c.fill();}
  }

  // ============ FOREGROUND PARALLAX FOLIAGE (all realms) ============
  c.save();
  const fo=1+zoom*0.25; // extra push
  c.translate(960,540);c.scale(fo,fo);c.translate(-960-px*2.2,-540);
  const fcol= realm===0?'#050202': realm===1?'#02040c':'#010104';
  const leaf=(x,y,rot,len)=>{
    c.save();c.translate(x,y);c.rotate(rot+Math.sin(t*0.8+x*0.01)*0.05);
    c.fillStyle=fcol;
    c.beginPath();c.moveTo(0,0);
    c.quadraticCurveTo(len*0.25,-len*0.28,len*0.5,-len*0.12);
    c.quadraticCurveTo(len*0.75,len*0.05,len,len*0.15);
    c.quadraticCurveTo(len*0.5,len*0.12,0,0);c.closePath();c.fill();
    c.restore();};
  // grass blades / fronds along bottom
  for(let i=0;i<34;i++){
    const x=-100+i*64+hash(i)*30, hh=140+hash(i+3)*260;
    leaf(x,1120,-0.5-hash(i)*0.2,hh);
    leaf(x+30,1120,0.4+hash(i+7)*0.3,hh*0.8);}
  // corner fronds (jungle feel in 0/2, branches in 1)
  for(let i=0;i<6;i++){
    leaf(-60,180+i*90, -0.2-i*0.1, 420+hash(i)*220);
    leaf(1980,150+i*100, Math.PI+0.2+i*0.1, 440+hash(i+2)*200);}
  if(realm===1){ // hanging branches top
    c.strokeStyle=fcol;c.lineWidth=10;
    for(let i=0;i<5;i++){c.beginPath();c.moveTo(200+i*380,-20);
      c.quadraticCurveTo(240+i*380,120+hash(i)*80,180+i*380,220+hash(i+4)*100);c.stroke();
      leaf(180+i*380,220+hash(i+4)*100,1.2,160);}}
  c.restore();

  // vignette + fade
  let vg=c.createRadialGradient(960,540,500,960,540,1250);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.55)');
  c.fillStyle=vg;c.fillRect(-900,-600,3700,2400);
  if(fade<1){c.fillStyle=`rgba(0,0,0,${Math.max(0,1-fade)})`;
    c.fillRect(-900,-600,3700,2400);}
  c.restore();
}
