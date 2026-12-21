function buildingArt(c, kind, side, seed, t) {
  c.save();
  const isBlue = side === 1;
  const roof1 = isBlue ? '#1a7a94' : '#c43a1e';
  const roof2 = isBlue ? '#0e5c75' : '#9c2a14';
  const roofHi = isBlue ? '#4bb3cc' : '#ef6b4a';
  const roofLo = isBlue ? '#0a3f52' : '#6b1a0c';
  const stone = '#d8cfc0', stoneHi = '#f0e8da', stoneSh = '#a89a86', stoneDk = '#6b5f4f';
  const wood = '#8b5a2b', woodDk = '#5a3a1a', woodHi = '#b98545';
  const gold = '#f0c040', goldHi = '#fff0a0', goldSh = '#a07818';
  const winGlow = '#ffdd66';
  const bannerCol = isBlue ? '#3a90b0' : '#e04a2a';

  const iso = (x, y, z) => [(x - y) * 0.866, (x + y) * 0.5 - (z || 0)];

  function box(cx, cy, w, d, h, cT, cR, cL) {
    c.save(); c.translate(cx, cy);
    const N = iso(-w, -d, 0), E = iso(w, -d, 0), S = iso(w, d, 0), W = iso(-w, d, 0);
    const TN = iso(-w, -d, h), TE = iso(w, -d, h), TS = iso(w, d, h), TW = iso(-w, d, h);
    c.fillStyle = cR; c.beginPath();
    c.moveTo(E[0], E[1]); c.lineTo(S[0], S[1]); c.lineTo(TS[0], TS[1]); c.lineTo(TE[0], TE[1]);
    c.closePath(); c.fill();
    c.fillStyle = cL; c.beginPath();
    c.moveTo(S[0], S[1]); c.lineTo(W[0], W[1]); c.lineTo(TW[0], TW[1]); c.lineTo(TS[0], TS[1]);
    c.closePath(); c.fill();
    c.fillStyle = cT; c.beginPath();
    c.moveTo(TN[0], TN[1]); c.lineTo(TE[0], TE[1]); c.lineTo(TS[0], TS[1]); c.lineTo(TW[0], TW[1]);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 1; c.beginPath();
    c.moveTo(TN[0], TN[1]); c.lineTo(TE[0], TE[1]);
    c.moveTo(TN[0], TN[1]); c.lineTo(TW[0], TW[1]);
    c.stroke();
    c.restore();
  }

  function shadow(cx, cy, w, d, a) {
    c.save(); c.globalAlpha = a || 0.32; c.fillStyle = '#1a1410';
    const N = iso(-w, -d, 0), E = iso(w, -d, 0), S = iso(w, d, 0), W = iso(-w, d, 0);
    c.translate(cx + 9, cy + 5); c.beginPath();
    c.moveTo(N[0], N[1]); c.lineTo(E[0], E[1]); c.lineTo(S[0], S[1]); c.lineTo(W[0], W[1]);
    c.closePath(); c.fill(); c.restore();
  }

  function pyr(cx, cy, w, d, h, bz, cR, cL) {
    c.save(); c.translate(cx, cy);
    const E = iso(w, -d, bz), S = iso(w, d, bz), W = iso(-w, d, bz);
    const ap = iso(0, 0, bz + h);
    c.fillStyle = cR; c.beginPath();
    c.moveTo(E[0], E[1]); c.lineTo(S[0], S[1]); c.lineTo(ap[0], ap[1]);
    c.closePath(); c.fill();
    c.fillStyle = cL; c.beginPath();
    c.moveTo(S[0], S[1]); c.lineTo(W[0], W[1]); c.lineTo(ap[0], ap[1]);
    c.closePath(); c.fill();
    c.restore();
  }

  function dome(cx, cy, r, bz, cM, cH, cS) {
    c.save(); c.translate(cx, cy);
    const y = -bz;
    c.fillStyle = cS; c.beginPath(); c.ellipse(0, y, r, r * 0.5, 0, 0, Math.PI); c.fill();
    c.fillStyle = cM; c.beginPath(); c.ellipse(0, y, r, r * 0.5, 0, Math.PI, 2 * Math.PI); c.fill();
    c.beginPath(); c.ellipse(0, y, r, r * 0.85, 0, Math.PI, 2 * Math.PI); c.fill();
    c.fillStyle = cH; c.beginPath(); c.ellipse(-r * 0.3, y - r * 0.6, r * 0.3, r * 0.18, 0, 0, 2 * Math.PI); c.fill();
    c.restore();
  }

  function flag(cx, cy, ph, col) {
    c.save(); c.translate(cx, cy);
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -ph); c.stroke();
    const w = Math.sin(t * 3) * 2;
    c.fillStyle = col; c.beginPath();
    c.moveTo(0, -ph);
    c.quadraticCurveTo(8 + w, -ph + 3, 10, -ph + 6);
    c.lineTo(8, -ph + 10);
    c.quadraticCurveTo(4 + w * 0.5, -ph + 8, 0, -ph + 12);
    c.closePath(); c.fill();
    c.restore();
  }

  if (kind === 'city') {
    shadow(0, 0, 24, 24, 0.3);
    box(0, 0, 22, 22, 12, stoneHi, stone, stoneSh);
    for (let i = -20; i <= 20; i += 4) {
      const p = iso(i, 22, 12);
      c.fillStyle = stone; c.fillRect(p[0] - 1.5, p[1] - 3, 3, 3);
    }
    const items = [[-22, -22, 't'], [22, -22, 't'], [-22, 22, 't'], [22, 22, 't'], [-8, -6, 'keep'], [0, 0, 'cathedral']];
    items.sort((a, b) => iso(a[0], a[1], 0)[1] - iso(b[0], b[1], 0)[1]);
    items.forEach(([ix, iy, ty]) => {
      const p = iso(ix, iy, 0);
      if (ty === 't') {
        shadow(p[0], p[1], 3, 3, 0.3);
        box(p[0], p[1], 3, 3, 18, stoneHi, stone, stoneSh);
        box(p[0], p[1], 3.5, 3.5, 2, stone, stoneSh, stoneDk);
        pyr(p[0], p[1], 3, 3, 5, 20, roof2, roofLo);
        flag(p[0], p[1] - 22, 8, bannerCol);
      } else if (ty === 'keep') {
        shadow(p[0], p[1], 5, 4, 0.3);
        box(p[0], p[1], 5, 4, 30, stoneHi, stone, stoneSh);
        pyr(p[0], p[1], 5, 4, 6, 30, roof1, roof2);
        flag(p[0], p[1] - 34, 6, bannerCol);
      } else {
        shadow(p[0], p[1], 10, 8, 0.35);
        box(p[0], p[1], 10, 8, 25, stoneHi, stone, stoneSh);
        for (let i = -8; i <= 8; i += 4) for (let j = -6; j <= 6; j += 4) {
          const w = iso(i, j, 12);
          c.fillStyle = winGlow; c.fillRect(p[0] + w[0] - 1, p[1] + w[1] - 2, 2, 3);
        }
        dome(p[0], p[1], 9, 25, roof1, roofHi, roof2);
        const sp = iso(0, 0, 32);
        c.strokeStyle = gold; c.lineWidth = 2;
        c.beginPath(); c.moveTo(p[0] + sp[0], p[1] + sp[1]);
        c.lineTo(p[0] + sp[0], p[1] + sp[1] - 10); c.stroke();
        c.beginPath(); c.moveTo(p[0] + sp[0] - 3, p[1] + sp[1] - 6);
        c.lineTo(p[0] + sp[0] + 3, p[1] + sp[1] - 6); c.stroke();
        c.fillStyle = goldHi; c.beginPath();
        c.arc(p[0] + sp[0], p[1] + sp[1] - 10, 2, 0, 2 * Math.PI); c.fill();
      }
    });
    [[12, 8, 4, 4, 8], [-14, 10, 3, 3, 7], [10, -12, 3.5, 3.5, 9], [-12, -14, 4, 3, 8], [16, 0, 3, 3, 7], [0, 14, 3.5, 3.5, 8]].forEach(([hx, hy, hw, hd, hh]) => {
      const p = iso(hx, hy, 0);
      shadow(p[0], p[1], hw, hd, 0.3);
      box(p[0], p[1], hw, hd, hh, stoneHi, stone, stoneSh);
      pyr(p[0], p[1], hw + 0.5, hd + 0.5, 4, hh, roof2, roofLo);
      const w = iso(hw * 0.5, hd * 0.5, hh * 0.5);
      c.fillStyle = winGlow; c.fillRect(p[0] + w[0] - 1, p[1] + w[1] - 2, 2, 3);
    });
    [[8, -6], [-6, 8], [12, 8], [-10, -4]].forEach(([cx2, cy2], idx) => {
      const p = iso(cx2, cy2, 0);
      box(p[0], p[1], 1, 1, 20, '#5a4a3a', '#3a2a1a', '#2a1a0a');
      for (let k = 0; k < 5; k++) {
        const age = ((t * 0.5 + k * 0.2 + idx * 0.3) % 1);
        const sy = p[1] - 22 - age * 20;
        const sx = p[0] + Math.sin(age * 3 + idx) * 4 + age * 6;
        c.fillStyle = `rgba(200,200,200,${0.55 * (1 - age)})`;
        c.beginPath(); c.arc(sx, sy, 2 + age * 4, 0, 2 * Math.PI); c.fill();
      }
    });

  } else if (kind === 'farm') {
    shadow(0, 0, 18, 18, 0.3);
    const bp = iso(-8, 8, 0);
    shadow(bp[0], bp[1], 8, 6, 0.3);
    box(bp[0], bp[1], 8, 6, 12, woodHi, wood, woodDk);
    pyr(bp[0], bp[1], 8.5, 6.5, 6, 12, roof2, roofLo);
    c.fillStyle = woodDk; c.fillRect(bp[0] - 3, bp[1] + 3, 6, 8);
    c.strokeStyle = woodHi; c.lineWidth = 1;
    c.beginPath(); c.moveTo(bp[0] - 3, bp[1] + 3); c.lineTo(bp[0] + 3, bp[1] + 11);
    c.moveTo(bp[0] + 3, bp[1] + 3); c.lineTo(bp[0] - 3, bp[1] + 11); c.stroke();
    const wp = iso(6, -4, 0);
    shadow(wp[0], wp[1], 5, 5, 0.35);
    box(wp[0], wp[1], 5, 5, 28, stoneHi, stone, stoneSh);
    pyr(wp[0], wp[1], 5.5, 5.5, 7, 28, roof1, roof2);
    const cp = iso(0, 0, 35);
    c.fillStyle = gold; c.beginPath(); c.arc(wp[0] + cp[0], wp[1] + cp[1], 2.5, 0, 2 * Math.PI); c.fill();
    c.fillStyle = goldHi; c.beginPath(); c.arc(wp[0] + cp[0] - 0.5, wp[1] + cp[1] - 0.5, 1.2, 0, 2 * Math.PI); c.fill();
    const bx = wp[0] - 5, by = wp[1] - 26;
    c.save(); c.translate(bx, by);
    const ang = t * 0.8;
    for (let i = 0; i < 4; i++) {
      c.save(); c.rotate(ang + i * Math.PI / 2);
      c.fillStyle = wood; c.fillRect(-1.5, -32, 3, 30);
      c.fillStyle = '#f0e0c0'; c.fillRect(-1.5, -32, 10, 22);
      c.strokeStyle = woodDk; c.lineWidth = 0.7;
      for (let k = -28; k < -12; k += 4) {
        c.beginPath(); c.moveTo(-1.5, k); c.lineTo(8.5, k); c.stroke();
      }
      c.restore();
    }
    c.fillStyle = woodDk; c.beginPath(); c.arc(0, 0, 3, 0, 2 * Math.PI); c.fill();
    c.restore();

  } else if (kind === 'mine') {
    shadow(0, 0, 16, 16, 0.3);
    box(0, 0, 14, 12, 3, '#6a5a4a', '#4a3a2a', '#3a2a1a');
    const fb = iso(0, 0, 3), fx = fb[0], fy = fb[1];
    const topY = fy - 40, spread = 8;
    c.strokeStyle = woodDk; c.lineWidth = 3;
    c.beginPath(); c.moveTo(fx - spread, fy - 2); c.lineTo(fx - 3, topY); c.stroke();
    c.beginPath(); c.moveTo(fx + spread, fy - 2); c.lineTo(fx + 3, topY); c.stroke();
    c.strokeStyle = wood;
    c.beginPath(); c.moveTo(fx - spread * 0.7, fy + 3); c.lineTo(fx - 2, topY); c.stroke();
    c.beginPath(); c.moveTo(fx + spread * 0.7, fy + 3); c.lineTo(fx + 2, topY); c.stroke();
    c.strokeStyle = woodHi; c.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const y1 = fy - 8 - i * 10, y2 = y1 - 10;
      const s1 = spread * (1 - i / 3) * 0.8, s2 = spread * (1 - (i + 1) / 3) * 0.8;
      c.beginPath(); c.moveTo(fx - s1, y1); c.lineTo(fx + s2, y2);
      c.moveTo(fx + s1, y1); c.lineTo(fx - s2, y2); c.stroke();
    }
    box(fx, topY, 3, 3, 3, woodHi, wood, woodDk);
    c.save(); c.translate(fx, topY - 2); c.rotate(t * 0.5);
    c.fillStyle = '#4a4a4a'; c.beginPath(); c.arc(0, 0, 3, 0, 2 * Math.PI); c.fill();
    c.fillStyle = '#8a8a8a'; c.beginPath(); c.arc(0, 0, 1.5, 0, 2 * Math.PI); c.fill();
    c.restore();
    c.strokeStyle = '#3a3a3a'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(fx, topY); c.lineTo(fx, fy + 5); c.stroke();
    box(fx, fy + 5, 3, 3, 5, '#8a6a4a', '#5a3a1a', '#3a2a0a');
    c.fillStyle = '#a08050'; c.beginPath();
    c.arc(fx - 1, fy, 1.5, 0, 2 * Math.PI); c.arc(fx + 1, fy, 1.5, 0, 2 * Math.PI); c.fill();
    const ry = iso(10, 4, 3);
    c.strokeStyle = '#3a3a3a'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(ry[0] - 12, ry[1] + 2); c.lineTo(ry[0] + 15, ry[1] - 5);
    c.moveTo(ry[0] - 12, ry[1] + 6); c.lineTo(ry[0] + 15, ry[1] - 1); c.stroke();
    const cartX = ry[0] + 2 + Math.sin(t * 0.3) * 2;
    box(cartX, ry[1], 3, 3, 4, '#6a5a4a', '#3a2a1a', '#2a1a0a');
    c.fillStyle = '#2a2a2a'; c.beginPath();
    c.arc(cartX - 3, ry[1] + 4, 1.5, 0, 2 * Math.PI);
    c.arc(cartX + 3, ry[1] + 4, 1.5, 0, 2 * Math.PI); c.fill();
    c.fillStyle = '#b09060'; c.beginPath();
    c.arc(cartX - 1, ry[1] - 4, 2, 0, 2 * Math.PI);
    c.arc(cartX + 1, ry[1] - 4, 2, 0, 2 * Math.PI); c.fill();
    const shp = iso(-10, -8, 0);
    box(shp[0], shp[1], 4, 4, 8, woodHi, wood, woodDk);
    pyr(shp[0], shp[1], 4.5, 4.5, 3, 8, roof2, roofLo);

  } else if (kind === 'lab') {
    shadow(0, 0, 14, 14, 0.3);
    box(0, 0, 12, 10, 12, stoneHi, stone, stoneSh);
    for (let i = -8; i <= 8; i += 6) {
      const p = iso(i, 10, 6);
      c.fillStyle = winGlow; c.fillRect(p[0] - 1, p[1] - 2, 2, 3);
    }
    c.fillStyle = stoneSh; c.beginPath(); c.ellipse(0, -12, 12, 6, 0, 0, Math.PI); c.fill();
    c.fillStyle = stone; c.beginPath(); c.ellipse(0, -12, 12, 6, 0, Math.PI, 2 * Math.PI); c.fill();
    c.fillStyle = stoneDk; c.beginPath(); c.ellipse(0, -12, 12, 6, 0, 0, 2 * Math.PI); c.fill();
    c.fillStyle = roof2; c.beginPath(); c.ellipse(0, -16, 11, 6, 0, 0, Math.PI); c.fill();
    c.fillStyle = roof1; c.beginPath(); c.ellipse(0, -16, 11, 6, 0, Math.PI, 2 * Math.PI); c.fill();
    c.fillStyle = roofHi; c.beginPath(); c.ellipse(-4, -22, 4, 2, 0, 0, 2 * Math.PI); c.fill();
    c.strokeStyle = roofLo; c.lineWidth = 0.8;
    for (let a = -1; a <= 1; a += 0.5) {
      c.beginPath(); c.ellipse(a * 4.4, -16, 1.6, 6, 0, Math.PI, 2 * Math.PI); c.stroke();
    }
    const sl = Math.sin(t * 0.2) * 0.3;
    c.save(); c.translate(0, -16); c.rotate(sl);
    c.fillStyle = '#1a1a1a'; c.beginPath();
    c.moveTo(-2, 0); c.lineTo(-2, -5.5); c.lineTo(2, -5.5); c.lineTo(2, 0);
    c.closePath(); c.fill();
    c.fillStyle = goldSh; c.beginPath();
    c.moveTo(-2, -4); c.lineTo(-3, -10); c.lineTo(3, -10); c.lineTo(2, -4);
    c.closePath(); c.fill();
    c.fillStyle = gold; c.fillRect(-2.5, -12, 5, 6);
    c.fillStyle = goldHi; c.fillRect(-2.5, -12, 2, 6);
    c.fillStyle = '#a0d0f0'; c.beginPath(); c.ellipse(0, -12, 2.5, 1.5, 0, 0, 2 * Math.PI); c.fill();
    c.restore();
    const ap = iso(12, 8, 0);
    box(ap[0], ap[1], 4, 4, 8, stoneHi, stone, stoneSh);
    pyr(ap[0], ap[1], 4.5, 4.5, 3, 8, roof2, roofLo);
    c.fillStyle = roof1; c.beginPath(); c.ellipse(ap[0], ap[1] - 11, 3, 1.5, 0, Math.PI, 2 * Math.PI); c.fill();
    c.strokeStyle = gold; c.lineWidth = 1;
    c.beginPath(); c.moveTo(14, -22); c.lineTo(14, -32); c.stroke();
    c.fillStyle = goldHi; c.beginPath(); c.arc(14, -32, 1.5, 0, 2 * Math.PI); c.fill();

  } else if (kind === 'fort') {
    shadow(0, 0, 16, 16, 0.3);
    [[0, -12, 12, 1], [-12, 0, 1, 12], [12, 0, 1, 12], [0, 12, 12, 1]].forEach(([wx, wy, ww, wd]) => {
      const p = iso(wx, wy, 0);
      box(p[0], p[1], ww, wd, 14, stoneHi, stone, stoneSh);
    });
    box(0, 0, 10, 10, 20, stoneHi, stone, stoneSh);
    for (let i = -10; i <= 10; i += 4) {
      const p1 = iso(i, 10, 20);
      c.fillStyle = stone; c.fillRect(p1[0] - 1.5, p1[1] - 3, 3, 3);
      const p2 = iso(10, i, 20);
      c.fillRect(p2[0] - 1.5, p2[1] - 3, 3, 3);
    }
    for (let i = -6; i <= 6; i += 6) for (let j = -6; j <= 6; j += 6) {
      const p = iso(i, j, 10);
      c.fillStyle = winGlow; c.fillRect(p[0] - 1, p[1] - 2, 2, 3);
    }
    pyr(0, 0, 10, 10, 5, 20, roof1, roof2);
    flag(0, -30, 8, bannerCol);
    [[-12, -12], [12, -12], [-12, 12], [12, 12]].forEach(([tx, ty]) => {
      const p = iso(tx, ty, 0);
      shadow(p[0], p[1], 4, 4, 0.3);
      box(p[0], p[1], 4, 4, 26, stoneHi, stone, stoneSh);
      box(p[0], p[1], 4.5, 4.5, 2, stone, stoneSh, stoneDk);
      pyr(p[0], p[1], 4, 4, 6, 28, roof1, roof2);
      for (let i = -3; i <= 3; i += 2) {
        const bp = iso(i, 4, 26);
        c.fillStyle = stone; c.fillRect(p[0] + bp[0] - 1, p[1] + bp[1] - 2, 2, 2);
      }
    });
    const gp = iso(0, 12, 0);
    c.fillStyle = '#3a2a1a'; c.fillRect(gp[0] - 3, gp[1] - 8, 6, 8);
    c.fillStyle = '#4a3a2a'; c.beginPath(); c.arc(gp[0], gp[1] - 8, 3, Math.PI, 2 * Math.PI); c.fill();
    c.strokeStyle = '#2a1a0a'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(gp[0], gp[1] - 8); c.lineTo(gp[0], gp[1]); c.stroke();
    const pp = iso(-12, -12, 0);
    flag(pp[0], pp[1] - 34, 10, bannerCol);
  }
  c.restore();
}
