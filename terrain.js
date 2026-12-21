function terrainArt(c,type,seed){
  c.save();
  let s=(seed|0)||1;
  const rnd=()=>{s=(s*1664525+1013904223)|0;s^=s>>>15;s=(s*2246822507)|0;s^=s>>>13;return((s>>>0)%10000)/10000;};
  const R=(a,b)=>a+(b-a)*rnd();
  const SH='rgba(12,52,58,.42)';
  const shadow=(x,y,rx,ry)=>{c.fillStyle=SH;c.beginPath();c.ellipse(x+rx*.55,y+ry*.35,rx,ry,0,0,7);c.fill();};

  if(type==='forest'){
    const trees=[];
    for(let i=0;i<11;i++){
      const a=rnd()*Math.PI*2, rr=Math.sqrt(rnd())*34;
      trees.push({x:Math.cos(a)*rr,y:Math.sin(a)*rr*.72,h:R(36,72),w:R(13,19)});
    }
    trees.sort((a,b)=>a.y-b.y);
    trees.forEach(t=>{
      const {x,y,h,w}=t;
      shadow(x,y+2,w*.75,h*.2);
      c.fillStyle='#4a2f1a';c.fillRect(x-2.5,y-4,5,10);
      const tiers=4;
      for(let i=0;i<tiers;i++){
        const tt=i/tiers, ty=y-4-tt*h*.85, tw=w*(1-tt*.65), th=h*.35;
        c.fillStyle=i%2?'#1e5f3a':'#256b41';
        c.beginPath();c.moveTo(x,ty-th);c.lineTo(x-tw,ty);c.lineTo(x,ty+4);c.closePath();c.fill();
        c.fillStyle=i%2?'#3a9b5e':'#46b06c';
        c.beginPath();c.moveTo(x,ty-th);c.lineTo(x+tw,ty);c.lineTo(x,ty+4);c.closePath();c.fill();
        c.strokeStyle='rgba(180,240,190,.55)';c.lineWidth=.7;
        c.beginPath();c.moveTo(x,ty-th);c.lineTo(x,ty+4);c.stroke();
      }
    });
  }
  else if(type==='mountain'){
    c.fillStyle='#8a8070';
    c.beginPath();c.ellipse(0,20,42,11,0,0,7);c.fill();
    const peaks=[[-22,10,30,52],[18,14,26,44],[2,20,20,36]];
    peaks.forEach(([px,py,pw,ph])=>{
      c.fillStyle='#5a5550';
      c.beginPath();c.moveTo(px,py-ph);c.lineTo(px-pw,py);c.lineTo(px+pw*.2,py+6);c.closePath();c.fill();
      c.fillStyle='#8f8878';
      c.beginPath();c.moveTo(px,py-ph);c.lineTo(px+pw,py);c.lineTo(px+pw*.2,py+6);c.closePath();c.fill();
      const capY=py-ph*.72;
      c.fillStyle='#c8d4dc';
      c.beginPath();c.moveTo(px,py-ph);c.lineTo(px-pw*.5,capY);c.lineTo(px-pw*.2,capY+4);c.lineTo(px,capY+2);c.closePath();c.fill();
      c.fillStyle='#f0f4f8';
      c.beginPath();c.moveTo(px,py-ph);c.lineTo(px+pw*.55,capY);c.lineTo(px+pw*.4,capY+3);c.lineTo(px,capY+2);c.closePath();c.fill();
      c.strokeStyle='rgba(60,55,50,.55)';c.lineWidth=.8;
      c.beginPath();c.moveTo(px,py-ph);c.lineTo(px+pw*.2,py+6);c.stroke();
    });
    for(let i=0;i<8;i++){
      const a=rnd()*Math.PI*2, rr=Math.sqrt(rnd())*40;
      const x=Math.cos(a)*rr, y=16+Math.sin(a)*rr*.4;
      c.fillStyle='#1e5f3a';
      c.beginPath();c.moveTo(x,y-14);c.lineTo(x-5,y);c.lineTo(x+5,y);c.closePath();c.fill();
      c.fillStyle='#46b06c';
      c.beginPath();c.moveTo(x,y-14);c.lineTo(x+5,y);c.lineTo(x,y+1);c.closePath();c.fill();
    }
  }
  else if(type==='meadow'){
    for(let i=0;i<40;i++){
      const a=rnd()*Math.PI*2, rr=Math.sqrt(rnd())*40;
      const x=Math.cos(a)*rr, y=Math.sin(a)*rr*.72;
      c.strokeStyle=rnd()<.5?'#4ba858':'#3a8a44';c.lineWidth=1.2;
      c.beginPath();c.moveTo(x,y);c.lineTo(x-2,y-6);c.moveTo(x,y);c.lineTo(x+2,y-6);c.moveTo(x,y);c.lineTo(x,y-7);c.stroke();
    }
    const cols=['#ffe98a','#ffd6e8','#fff','#ffc46b','#e6d4ff'];
    for(let i=0;i<28;i++){
      const a=rnd()*Math.PI*2, rr=Math.sqrt(rnd())*38;
      const x=Math.cos(a)*rr, y=Math.sin(a)*rr*.72;
      const col=cols[Math.floor(rnd()*cols.length)];
      c.fillStyle=col;
      for(let p=0;p<5;p++){
        const ang=p/5*Math.PI*2;
        c.beginPath();c.arc(x+Math.cos(ang)*2,y+Math.sin(ang)*2,1.4,0,7);c.fill();
      }
      c.fillStyle='#ffb84a';c.beginPath();c.arc(x,y,1,0,7);c.fill();
    }
    const sx=R(-18,18), sy=R(0,14);
    shadow(sx,sy,12,4);
    for(let i=0;i<6;i++){
      c.fillStyle=i%2?'#2f7a44':'#3a9b5e';
      c.beginPath();c.arc(sx+R(-6,6),sy+R(-4,2),R(4,7),0,7);c.fill();
    }
  }
  else if(type==='coast'){
    for(let i=0;i<30;i++){
      const a=rnd()*Math.PI*2, rr=Math.sqrt(rnd())*40;
      const x=Math.cos(a)*rr, y=Math.sin(a)*rr*.72, sz=R(2,5);
      c.fillStyle=rnd()<.5?'#d8d0c0':'#b8b0a0';
      c.beginPath();c.ellipse(x,y,sz,sz*.7,0,0,7);c.fill();
      c.fillStyle='rgba(255,255,255,.4)';
      c.beginPath();c.ellipse(x-sz*.3,y-sz*.2,sz*.4,sz*.3,0,0,7);c.fill();
    }
    for(let i=0;i<16;i++){
      const a=rnd()*Math.PI*2, rr=Math.sqrt(rnd())*40;
      const x=Math.cos(a)*rr, y=Math.sin(a)*rr*.72;
      c.strokeStyle='#4ba858';c.lineWidth=1.1;
      c.beginPath();c.moveTo(x,y);c.lineTo(x-2,y-5);c.moveTo(x,y);c.lineTo(x+2,y-5);c.stroke();
    }
    const tx=R(-10,10), ty=R(2,12);
    shadow(tx,ty,16,6);
    c.fillStyle='#5a3a1a';c.fillRect(tx-3,ty-14,6,16);
    const blobs=[[0,-20,13],[-9,-16,9],[9,-16,9],[0,-12,11],[-5,-22,8],[6,-22,8]];
    blobs.forEach(([dx,dy,r],i)=>{
      c.fillStyle=i%2?'#2f7a44':'#3a9b5e';
      c.beginPath();c.arc(tx+dx,ty+dy,r,0,7);c.fill();
    });
    blobs.forEach(([dx,dy,r])=>{
      c.fillStyle='rgba(140,220,150,.42)';
      c.beginPath();c.arc(tx+dx-r*.3,ty+dy-r*.3,r*.45,0,7);c.fill();
    });
  }
  else if(type==='wheat'){
    for(let i=-4;i<=4;i++){
      const y=i*8, x0=-46+Math.abs(i)*4, x1=46-Math.abs(i)*4;
      c.fillStyle=i%2?'#e6b93a':'#d9a82a';
      c.beginPath();c.moveTo(x0,y-4);c.lineTo(x1,y-4);c.lineTo(x1-2,y+4);c.lineTo(x0+2,y+4);c.closePath();c.fill();
      c.strokeStyle='#a67c1a';c.lineWidth=1;
      c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();
      for(let x=x0+4;x<x1-4;x+=7){c.fillStyle='#f5d45a';c.fillRect(x,y-3,1.5,3);}
    }
    const bx=R(-28,-8), by=R(8,15);
    shadow(bx,by,12,5);
    c.fillStyle='#c99a2a';c.beginPath();c.ellipse(bx,by,11,7,0,0,7);c.fill();
    c.fillStyle='#e6b93a';c.beginPath();c.ellipse(bx-2,by-2,8,5,0,0,7);c.fill();
    c.strokeStyle='#8a6a1a';c.lineWidth=1;
    c.beginPath();c.ellipse(bx,by,7,4,0,0,7);c.stroke();
    const scx=R(15,30), scy=R(0,8);
    shadow(scx,scy,8,4);
    c.strokeStyle='#5a3a1a';c.lineWidth=2.5;
    c.beginPath();c.moveTo(scx,scy);c.lineTo(scx,scy-28);c.stroke();
    c.beginPath();c.moveTo(scx-8,scy-18);c.lineTo(scx+8,scy-18);c.stroke();
    c.fillStyle='#c04a3a';
    c.beginPath();c.moveTo(scx-7,scy-18);c.lineTo(scx+7,scy-18);c.lineTo(scx+5,scy-8);c.lineTo(scx-5,scy-8);c.closePath();c.fill();
    c.fillStyle='#e6c090';c.beginPath();c.arc(scx,scy-24,5,0,7);c.fill();
    c.fillStyle='#7a4a1a';c.beginPath();c.ellipse(scx,scy-27,8,2.5,0,0,7);c.fill();
    c.fillStyle='#5a3a1a';
    c.beginPath();c.moveTo(scx-4,scy-27);c.lineTo(scx+4,scy-27);c.lineTo(scx+3,scy-33);c.lineTo(scx-3,scy-33);c.closePath();c.fill();
  }
  else if(type==='ore'){
    const rocks=[[-15,10,18,22],[12,14,16,18],[-2,20,14,16],[20,-4,12,16],[-22,-2,10,14]];
    rocks.forEach(([x,y,w,h])=>{
      shadow(x,y,w*.6,h*.25);
      c.fillStyle='#2a2a2e';
      c.beginPath();c.moveTo(x,y-h);c.lineTo(x-w,y);c.lineTo(x-w*.3,y+h*.3);c.lineTo(x+w*.4,y+h*.3);c.lineTo(x+w,y);c.closePath();c.fill();
      c.fillStyle='#4a4a52';
      c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w,y);c.lineTo(x+w*.4,y+h*.3);c.lineTo(x,y-h*.3);c.closePath();c.fill();
      c.fillStyle='#1a1a1e';
      c.beginPath();c.moveTo(x,y-h);c.lineTo(x-w,y);c.lineTo(x-w*.3,y+h*.3);c.closePath();c.fill();
    });
    c.strokeStyle='#ffd84a';c.lineWidth=1.5;c.lineCap='round';
    for(let i=0;i<14;i++){
      const x=R(-34,34), y=R(-10,28);
      c.beginPath();c.moveTo(x,y);c.lineTo(x+R(-8,8),y+R(-6,6));c.stroke();
    }
    c.strokeStyle='#fff4a0';c.lineWidth=.8;
    for(let i=0;i<10;i++){
      const x=R(-30,30), y=R(-8,24);
      c.beginPath();c.moveTo(x,y);c.lineTo(x+R(-5,5),y+R(-4,4));c.stroke();
    }
    for(let i=0;i<12;i++){
      const x=R(-36,36), y=R(-10,30), sz=R(2,4.5);
      c.fillStyle='#c99a1a';
      c.beginPath();c.moveTo(x,y-sz);c.lineTo(x+sz,y);c.lineTo(x,y+sz*.6);c.lineTo(x-sz,y);c.closePath();c.fill();
      c.fillStyle='#ffd84a';
      c.beginPath();c.moveTo(x,y-sz);c.lineTo(x+sz,y);c.lineTo(x,y+sz*.2);c.closePath();c.fill();
      c.fillStyle='#fff4a0';
      c.beginPath();c.arc(x-sz*.3,y-sz*.4,sz*.25,0,7);c.fill();
    }
  }
  c.restore();
}
