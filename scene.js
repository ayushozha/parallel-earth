function drawScene(ctx,w,h,t,world,branch,stage){
  // deterministic PRNG
  var S=(world*97+branch*13+7)*2654435761>>>0;
  function R(){S^=S<<13;S>>>=0;S^=S>>17;S^=S<<5;S>>>=0;return S/4294967296;}
  ctx.save();
  ctx.clearRect(0,0,w,h);
  ctx.scale(w/520,h/145);
  var px = (stage>=1? (t*3):0), par=stage>=2?(branch?1:0.5):1;
  function g(y0,y1,c0,c1){var gr=ctx.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,c0);gr.addColorStop(1,c1);return gr;}

  if(world===0){ // APOLLO
    ctx.fillStyle=g(0,145,'#02040f','#0a1c3a');ctx.fillRect(0,0,520,145);
    // stars
    for(var i=0;i<130;i++){var sx=R()*520,sy=R()*110,tw=R();
      ctx.globalAlpha=.3+.7*Math.abs(Math.sin(t*(1+tw*2)+i));
      ctx.fillStyle=i%9?'#cfe4ff':'#aee3ff';
      ctx.fillRect(sx,sy,tw>.9?1.8:1,tw>.9?1.8:1);}
    ctx.globalAlpha=1;
    // Earth limb rising bottom-left
    var er=90,ey=178-((t*2)%8);
    var eg=ctx.createRadialGradient(90,ey,er*0.2,90,ey,er);
    eg.addColorStop(0,'#1a6fd4');eg.addColorStop(.75,'#0c3f8f');eg.addColorStop(1,'#06204d');
    ctx.fillStyle=eg;ctx.beginPath();ctx.arc(90,ey,er,0,7);ctx.fill();
    ctx.strokeStyle='rgba(120,200,255,.8)';ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(90,ey,er+2,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
    // haze
    ctx.fillStyle='rgba(90,160,255,.08)';ctx.fillRect(0,95,520,50);
    // Moon right, big
    var mx=430,my=60,mr=55;
    var mg=ctx.createRadialGradient(mx-18,my-18,5,mx,my,mr);
    mg.addColorStop(0,'#e8e6de');mg.addColorStop(.7,'#b8b4a8');mg.addColorStop(1,'#6c6a62');
    ctx.fillStyle=mg;ctx.beginPath();ctx.arc(mx,my,mr,0,7);ctx.fill();
    for(var i=0;i<14;i++){var a=R()*7,d=R()*mr*.8,cx=mx+Math.cos(a)*d,cy=my+Math.sin(a)*d,cr=1.5+R()*5;
      ctx.fillStyle='rgba(70,66,58,.45)';ctx.beginPath();ctx.arc(cx,cy,cr,0,7);ctx.fill();
      ctx.fillStyle='rgba(255,255,240,.15)';ctx.beginPath();ctx.arc(cx-cr*.2,cy-cr*.2,cr*.7,0,7);ctx.fill();}
    ctx.fillStyle='rgba(0,0,10,.25)';ctx.beginPath();ctx.arc(mx,my,mr,Math.PI*.6,Math.PI*1.5);ctx.arc(mx-14,my,mr,Math.PI*1.5,Math.PI*.6,true);ctx.fill();
    // capsule(s)
    function capsule(x,y,sc,th){
      ctx.save();ctx.translate(x,y);ctx.rotate(th);ctx.scale(sc,sc);
      ctx.fillStyle='#8a97a8';ctx.fillRect(-4,-34,8,68); // truss
      ctx.fillStyle='#2b5fae';ctx.fillRect(-38,-30,32,14);ctx.fillRect(-38,16,32,14);
      ctx.strokeStyle='#9fd8ff';ctx.lineWidth=1;ctx.globalAlpha=.6;
      for(var k=-36;k<-8;k+=5){ctx.beginPath();ctx.moveTo(k,-30);ctx.lineTo(k,-16);ctx.moveTo(k,16);ctx.lineTo(k,30);ctx.stroke();}
      ctx.globalAlpha=1;
      var bg=ctx.createLinearGradient(-16,0,16,0);bg.addColorStop(0,'#dfe7ee');bg.addColorStop(.5,'#f6f9fc');bg.addColorStop(1,'#9aa5b2');
      ctx.fillStyle=bg;ctx.beginPath();ctx.ellipse(0,0,15,9,0,0,7);ctx.fill();
      ctx.strokeStyle='#5c6a78';ctx.lineWidth=.8;ctx.stroke();
      ctx.fillStyle='#20344a';ctx.beginPath();ctx.ellipse(9,0,3.5,4.5,0,0,7);ctx.fill();
      ctx.fillStyle='rgba(255,120,80,.9)';ctx.beginPath();ctx.ellipse(-16,0,4,3,0,0,7);ctx.fill();
      // plume
      var pl=10+Math.abs(Math.sin(t*20))*8;
      var pg=ctx.createLinearGradient(-18,0,-18-pl,0);pg.addColorStop(0,'rgba(255,200,120,.95)');pg.addColorStop(.4,'rgba(255,120,60,.6)');pg.addColorStop(1,'rgba(255,60,20,0)');
      ctx.fillStyle=pg;ctx.beginPath();ctx.moveTo(-18,-4);ctx.lineTo(-18-pl,0);ctx.lineTo(-18,4);ctx.fill();
      ctx.restore();}
    var ox=60+Math.sin(t*.4)*4, oy=100-((t*4)%40);
    if(stage>=2&&branch===1){ // docking
      var sep=60-stage*6-(Math.sin(t*.5)*3);
      capsule(200-sep,88+Math.sin(t*.8)*3,1,Math.PI*.1);
      capsule(200+sep,92-Math.sin(t*.8)*3,1,-Math.PI*.1);
    } else capsule(200+Math.sin(t*.3)*10, 88+Math.sin(t*.6)*5, 1.1, Math.sin(t*.3)*.1);
    // orbit hint
    ctx.strokeStyle='rgba(160,200,255,.18)';ctx.lineWidth=.7;ctx.setLineDash([4,6]);
    ctx.beginPath();ctx.ellipse(260,90,180,60,-.15,0,7);ctx.stroke();ctx.setLineDash([]);

  } else if(world===1){ // BERLIN
    ctx.fillStyle=g(0,145,'#2b1747','#c96a3a');ctx.fillRect(0,0,520,145);
    ctx.fillStyle='rgba(255,170,90,.5)';ctx.beginPath();ctx.arc(140,96,26,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,120,60,.25)';ctx.beginPath();ctx.arc(140,96,40,0,7);ctx.fill();
    // far skyline
    ctx.fillStyle='#1d1230';
    for(var i=0;i<26;i++){var bx=i*21-((t*1.5)%21),bh=14+R()*22;ctx.fillRect(bx,78-bh,16,bh+8);}
    // TV tower
    ctx.save();ctx.fillStyle='#241636';
    ctx.fillRect(377,14,6,66);ctx.beginPath();ctx.arc(380,20,6,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,200,120,.9)';ctx.beginPath();ctx.arc(380,19,2,0,7);ctx.fill();
    ctx.fillStyle='#241636';ctx.beginPath();ctx.moveTo(372,80);ctx.lineTo(388,80);ctx.lineTo(384,52);ctx.lineTo(376,52);ctx.fill();
    ctx.restore();
    // mid buildings with windows
    for(var i=0;i<16;i++){var bx=i*34-((t*3)%34)+R()*6,bh=20+R()*20,yb=100-bh;
      ctx.fillStyle='#170d26';ctx.fillRect(bx,yb,28,bh+4);
      for(var wy=yb+3;wy<99;wy+=5)for(var wx=bx+2;wx<bx+25;wx+=5){
        var lit=((wx*7+wy*13)%23)<10? .5+.5*Math.sin(t*1.3+wx):0;
        if(lit>0){ctx.fillStyle='rgba(255,190,90,'+(lit*.8)+')';ctx.fillRect(wx,wy,2.5,2.5);}}}
    // street
    ctx.fillStyle='#0e0819';ctx.fillRect(0,100,520,45);
    ctx.strokeStyle='rgba(255,220,150,.25)';ctx.setLineDash([6,10]);ctx.lineWidth=.8;
    ctx.beginPath();ctx.moveTo(0,120);ctx.lineTo(520,120);ctx.stroke();ctx.setLineDash([]);
    // streetlights
    for(var i=0;i<8;i++){var lx=30+i*70-((t*6)%70),ly=104;
      ctx.strokeStyle='#0a0512';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(lx,ly-12);ctx.lineTo(lx+5,ly-12);ctx.stroke();
      var lg=ctx.createRadialGradient(lx+5,ly-11,0,lx+5,ly-11,12);lg.addColorStop(0,'rgba(255,190,90,.5)');lg.addColorStop(1,'rgba(255,190,90,0)');
      ctx.fillStyle=lg;ctx.fillRect(lx-8,ly-24,26,26);}
    // cars headlights moving
    for(var i=0;i<6;i++){var cx2=(i*95+(t*60)%520)%520, dir=i%2?1:-1;
      if(dir<0)cx2=520-cx2; var cy2=i%2?112:128;
      ctx.fillStyle='#05030c';ctx.fillRect(cx2-6,cy2-2,12,4);
      ctx.fillStyle='rgba(255,240,190,.95)';
      ctx.fillRect(cx2+(dir>0?5:-7),cy2-1.5,2.5,2);ctx.fillRect(cx2+(dir>0?5:-7),cy2+.5,2.5,1.5);
      ctx.fillStyle='rgba(255,60,40,.7)';ctx.fillRect(cx2+(dir>0?-7:5),cy2-.5,2,2);
      var hg=ctx.createLinearGradient(cx2,0,cx2+dir*30,0);hg.addColorStop(0,'rgba(255,230,160,.28)');hg.addColorStop(1,'rgba(255,230,160,0)');
      ctx.fillStyle=hg;ctx.fillRect(Math.min(cx2,cx2+dir*30),cy2-3,30,6);}
    // wall foreground
    var wallTop=132;
    ctx.fillStyle='#2a2028';ctx.fillRect(0,wallTop,520,13);
    ctx.fillStyle='#3a3038';for(var i=0;i<520;i+=10)ctx.fillRect(i,wallTop,9,6);
    ctx.fillStyle='#171219';ctx.fillRect(0,wallTop+6,520,7);
    // pipe on top
    ctx.strokeStyle='#4a4450';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,wallTop-1);ctx.lineTo(520,wallTop-1);ctx.stroke();
    // guard tower
    ctx.fillStyle='#1a1219';ctx.fillRect(390,88,10,45);
    ctx.fillRect(384,84,22,10);ctx.fillStyle='rgba(255,200,110,.9)';ctx.fillRect(388,87,4,4);ctx.fillRect(398,87,4,4);
    // gate: branch1 opens
    var open=branch?Math.min(1,(stage-1)*0.33):0;
    var gw=34,ga=open*(Math.PI*0.55);
    ctx.save();ctx.translate(250,wallTop+6);
    ctx.fillStyle='#565058';ctx.save();ctx.rotate(-ga);ctx.fillRect(-3,-gw-14,6,gw+14);ctx.restore();
    ctx.save();ctx.rotate(ga);ctx.fillRect(-3,-gw-14,6,gw+14);ctx.restore();ctx.restore();
    // searchlight from tower
    if(stage>=2&&branch===0){var sa=t*.7;
      var sg=ctx.createLinearGradient(390,90,390+Math.cos(sa)*80,90+Math.sin(sa)*40);
      sg.addColorStop(0,'rgba(255,255,210,.3)');sg.addColorStop(1,'rgba(255,255,210,0)');
      ctx.fillStyle=sg;ctx.beginPath();ctx.moveTo(395,90);ctx.lineTo(395+Math.cos(sa)*80-10,90+Math.sin(sa)*40-6);ctx.lineTo(395+Math.cos(sa)*80+10,90+Math.sin(sa)*40+6);ctx.fill();}

  } else if(world===2){ // INTERNET
    ctx.fillStyle=g(0,145,'#05071c','#1a0f38');ctx.fillRect(0,0,520,145);
    // retro city
    for(var i=0;i<20;i++){var bx=i*27-((t*2)%27),bh=18+R()*30,yb=118-bh;
      ctx.fillStyle='#0a0c22';ctx.fillRect(bx,yb,24,bh+4);
      ctx.strokeStyle='rgba(60,255,220,.5)';ctx.lineWidth=.5;ctx.strokeRect(bx,yb,24,bh+4);
      for(var wy=yb+2;wy<116;wy+=4)for(var wx=bx+2;wx<bx+21;wx+=4)
        if(((wx*11+wy*7)%17)<8){ctx.fillStyle=((wx+wy)%8<4)?'rgba(0,255,200,.7)':'rgba(255,60,180,.7)';ctx.fillRect(wx,wy,2,2);}}
    ctx.fillStyle='#04030f';ctx.fillRect(0,118,520,27);
    // network nodes
    var N=[];for(var i=0;i<16;i++)N.push([30+R()*460,18+R()*90]);
    // links
    ctx.lineWidth=.8;
    for(var i=0;i<16;i++)for(var j=i+1;j<16;j++){var dx=N[i][0]-N[j][0],dy=N[i][1]-N[j][1];
      if(dx*dx+dy*dy<9500){ctx.strokeStyle='rgba(80,200,255,.22)';
        ctx.beginPath();ctx.moveTo(N[i][0],N[i][1]);ctx.lineTo(N[j][0],N[j][1]);ctx.stroke();
        // pulses
        var ph=(t*.5+((i*7+j*3)%10)/10)%1;
        var pxp=N[i][0]+(N[j][0]-N[i][0])*ph, pyp=N[i][1]+(N[j][1]-N[i][1])*ph;
        ctx.fillStyle='rgba(140,255,255,.9)';ctx.fillRect(pxp-1.2,pyp-1.2,2.4,2.4);}}
    // nodes glow
    for(var i=0;i<16;i++){var r2=2+((i%3)),pu=.6+.4*Math.sin(t*3+i);
      var ng=ctx.createRadialGradient(N[i][0],N[i][1],0,N[i][0],N[i][1],r2*4);
      ng.addColorStop(0,'rgba(100,255,230,'+pu+')');ng.addColorStop(1,'rgba(100,255,230,0)');
      ctx.fillStyle=ng;ctx.fillRect(N[i][0]-r2*4,N[i][1]-r2*4,r2*8,r2*8);
      ctx.fillStyle='#cffff5';ctx.beginPath();ctx.arc(N[i][0],N[i][1],r2*.7,0,7);ctx.fill();}
    // branch visuals
    if(stage>=2){
      if(branch===0){ // lock: chains/lock icon nodes dim & lock shape center
        var Lx=260,Ly=62;
        ctx.strokeStyle='#ffd75e';ctx.lineWidth=3;ctx.beginPath();ctx.arc(Lx,Ly-8,9,Math.PI,0);ctx.stroke();
        ctx.fillStyle='#ffd75e';ctx.fillRect(Lx-12,Ly-8,24,20);
        ctx.fillStyle='#7a5a10';ctx.fillRect(Lx-4,Ly-2,8,8);ctx.fillRect(Lx-2,Ly+2,4,4);
        ctx.strokeStyle='rgba(255,215,94,.5)';ctx.lineWidth=1.5;
        for(var i=0;i<8;i++){ctx.beginPath();ctx.arc(Lx-120+i*36,Ly+30*Math.sin(i+t),4,0,7);ctx.stroke();}
      } else { // rays
        for(var i=0;i<5;i++){var rr=((t*30)+i*34)%170;
          ctx.strokeStyle='rgba(120,255,240,'+(0.4*(1-rr/170))+')';ctx.lineWidth=2-i*0.2;
          ctx.beginPath();ctx.arc(260,62,rr,0,7);ctx.stroke();}
        var rg=ctx.createRadialGradient(260,62,0,260,62,40);rg.addColorStop(0,'rgba(180,255,250,.5)');rg.addColorStop(1,'rgba(180,255,250,0)');
        ctx.fillStyle=rg;ctx.fillRect(220,22,80,80);}
    }
    // scanline shimmer
    ctx.fillStyle='rgba(255,60,180,.05)';
    for(var y=(t*20)%4;y<145;y+=4)ctx.fillRect(0,y,520,1);

  } else { // SUEZ
    ctx.fillStyle=g(0,145,'#2a1030','#e8955a');ctx.fillRect(0,0,520,145);
    var sunY=96;
    var sg=ctx.createRadialGradient(110,sunY,4,110,sunY,80);sg.addColorStop(0,'rgba(255,230,150,.95)');sg.addColorStop(.3,'rgba(255,170,90,.55)');sg.addColorStop(1,'rgba(255,120,60,0)');
    ctx.fillStyle=sg;ctx.fillRect(20,10,190,170);
    ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.arc(110,sunY,14,0,7);ctx.fill();
    // haze bands
    for(var i=0;i<4;i++){ctx.fillStyle='rgba(255,150,80,'+(0.10-i*0.02)+')';ctx.fillRect(0,70+i*10,520,6);}
    if(branch===1||stage<2){ // steamship on water
      ctx.fillStyle='#123049';ctx.fillRect(0,105,520,40);
      ctx.fillStyle=g(105,145,'#1d4a6b','#0c2438');ctx.fillRect(0,105,520,40);
      var bob=Math.sin(t*1.4)*2, shipX=340-((t*10)%40), sc=1.1;
      ctx.save();ctx.translate(shipX,108+bob);ctx.scale(sc,sc);ctx.rotate(Math.sin(t*1.2)*.03);
      // hull
      var hg2=ctx.createLinearGradient(0,-8,0,8);hg2.addColorStop(0,'#3a2a1c');hg2.addColorStop(1,'#14100c');
      ctx.fillStyle=hg2;ctx.beginPath();ctx.moveTo(-38,-6);ctx.lineTo(38,-6);ctx.lineTo(30,7);ctx.lineTo(-32,7);ctx.fill();
      ctx.fillStyle='#7a2318';ctx.fillRect(-38,-7,76,2.5);
      // superstructure + funnel
      ctx.fillStyle='#e8e0d0';ctx.fillRect(-14,-22,20,16);ctx.fillStyle='#2a2020';ctx.fillRect(-8,-10,8,4);
      ctx.fillStyle='#1c1414';ctx.fillRect(-9,-34,7,13);
      ctx.fillStyle='#b03024';ctx.fillRect(-9,-25,7,2.5);
      // smoke
      for(var i=0;i<9;i++){var sm=(t*.6+i/9)%1;
        ctx.fillStyle='rgba(220,215,205,'+(0.45*(1-sm))+')';
        ctx.beginPath();ctx.arc(-9+Math.sin(i*2+t)*4+sm*26,-34-sm*30,2+sm*6,0,7);ctx.fill();}
      // masts & sails
      ctx.strokeStyle='#2c2118';ctx.lineWidth=1.4;
      ctx.beginPath();ctx.moveTo(-26,-6);ctx.lineTo(-26,-44);ctx.moveTo(16,-6);ctx.lineTo(18,-40);ctx.stroke();
      ctx.fillStyle='#f3ead6';
      var flut=Math.sin(t*3)*1.5;
      ctx.beginPath();ctx.moveTo(-26,-42);ctx.quadraticCurveTo(-38+flut,-30,-26,-12);ctx.quadraticCurveTo(-21,-27,-26,-42);ctx.fill();
      ctx.beginPath();ctx.moveTo(18,-38);ctx.quadraticCurveTo(29-flut,-26,18,-10);ctx.quadraticCurveTo(13,-24,18,-38);ctx.fill();
      ctx.restore();
    }
    if(branch===1&&stage>=2){ // shore + train + pyramids (right side), ship left
      ctx.fillStyle='#8a6a3e';ctx.beginPath();ctx.moveTo(0,145);ctx.lineTo(0,108);ctx.lineTo(300,112);ctx.lineTo(340,145);ctx.fill();
      // pyramids far
      ctx.fillStyle='#5a4530';
      ctx.beginPath();ctx.moveTo(360,112);ctx.lineTo(400,72);ctx.lineTo(440,112);ctx.fill();
      ctx.beginPath();ctx.moveTo(430,112);ctx.lineTo(462,84);ctx.lineTo(496,112);ctx.fill();
      ctx.fillStyle='rgba(255,200,120,.25)';ctx.beginPath();ctx.moveTo(400,72);ctx.lineTo(440,112);ctx.lineTo(400,112);ctx.fill();
      // rail
      ctx.strokeStyle='#3a2c1c';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(0,122);ctx.lineTo(340,124);ctx.stroke();
      // train
      var tx2=300-((t*35)%340);
      ctx.save();ctx.translate(tx2,122);
      ctx.fillStyle='#1a1a1c';ctx.fillRect(0,-9,20,7);ctx.fillRect(23,-9,16,7);ctx.fillRect(41,-9,16,7);
      ctx.fillStyle='#b0342a';ctx.fillRect(4,-14,9,6);ctx.fillStyle='#ffd070';ctx.fillRect(13,-12,2,2);ctx.fillRect(27,-11,2,2);ctx.fillRect(45,-11,2,2);
      ctx.fillStyle='#0c0c0e';for(var i=0;i<8;i++)ctx.beginPath(),ctx.arc(3+i*7,-1,2,0,7),ctx.fill();
      // train smoke
      for(var i=0;i<7;i++){var sm2=(t*.7+i/7)%1;
        ctx.fillStyle='rgba(230,225,215,'+(0.4*(1-sm2))+')';
        ctx.beginPath();ctx.arc(6-sm2*24+Math.sin(i+t*2)*3,-15-sm2*26,1.5+sm2*5,0,7);ctx.fill();}
      ctx.restore();
    }
    // waves (always)
    for(var i=0;i<26;i++){var wy=108+((i*5)%32), wx=(i*37+(t*(12+i%5))%(520+40))-40;
      ctx.strokeStyle='rgba(255,210,140,'+(0.25-(wy-108)*0.005)+')';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(wx,wy);ctx.quadraticCurveTo(wx+9,wy-2,wx+18,wy);ctx.stroke();}
    // sun glint column
    for(var i=0;i<10;i++){ctx.fillStyle='rgba(255,230,150,'+(0.18-i*0.015)+')';
      ctx.fillRect(96+Math.sin(t*2+i)*6-i,104+i*3.4,28-i*2,2);}
    // foreground dark water
    ctx.fillStyle='rgba(8,20,34,.55)';ctx.beginPath();ctx.moveTo(0,145);ctx.lineTo(0,132);
    for(var x=0;x<=520;x+=40)ctx.quadraticCurveTo(x+20,126+Math.sin(t+x*.1)*3,x+40,132);ctx.fill();
  }
  // letterbox vignette
  var vg=ctx.createRadialGradient(260,72,80,260,72,320);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');
  ctx.fillStyle=vg;ctx.fillRect(0,0,520,145);
  // stage fade-in
  if(stage===0){ctx.fillStyle='rgba(0,0,0,'+Math.max(0,.7-t*.5)+')';ctx.fillRect(0,0,520,145);}
  ctx.restore();
}
