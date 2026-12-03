(function() {
  "use strict";
  function rng(a) {
    return function() {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const SKY = {
    taif: { sky: ["#4f9ad8", "#8cc4ea", "#f2dcc0", "#f6e8d6"], haze: "rgba(255,220,205,.14)" },
    madinah: { sky: ["#5aa0dc", "#9ccbe9", "#f0e6c8", "#f6efd8"], haze: "rgba(255,240,210,.14)" },
    rubkhali: { sky: ["#e89a48", "#f6c070", "#fbe0a8", "#fdeccc"], haze: "rgba(255,200,120,.16)", sun: 1 },
    sharqiya: { sky: ["#2a3f7a", "#7a5a9a", "#f0907a", "#ffc88a"], haze: "rgba(255,150,110,.18)", sun: 1 },
    riyadh: { sky: ["#0b1230", "#1d2a5a", "#3a3a7a", "#6a4a7a"], haze: "rgba(15,20,60,.25)", night: 1 },
    yanbu: { sky: ["#3f9ad8", "#7dc0ea", "#c8e8f5", "#e6f5fa"], haze: "rgba(210,236,248,.18)" },
    jubail: { sky: ["#0e0f24", "#22203e", "#4a2e3e", "#8a4a30"], haze: "rgba(40,20,20,.22)", night: 1 }
  };
  const palm = (x, px, base, ph, dark, dates) => {
    x.fillStyle = dark ? "#3a2818" : "#6b4a30";
    for (let k = 0; k < ph; k++) x.fillRect(px + Math.sin(k / 9) * 2 | 0, base - k, 3, 1);
    x.fillStyle = dark ? "#2a1c10" : "#4a3420";
    for (let k = 0; k < ph; k += 4) x.fillRect(px + Math.sin(k / 9) * 2 | 0, base - k, 3, 1);
    const ty = base - ph;
    for (let a = 0; a < 9; a++) {
      const an = -Math.PI + a * Math.PI / 8;
      for (let k = 0; k < 17; k++) {
        x.fillStyle = dark ? a % 2 ? "#1f4a26" : "#183c20" : k < 4 ? "#2f6b32" : a % 2 ? "#3f8a3a" : "#2f7a34";
        x.fillRect(px + 1 + Math.cos(an) * k | 0, ty + Math.sin(an) * k * 0.55 + k * k * 0.035 | 0, 2, 2);
      }
    }
    if (dates) {
      x.fillStyle = "#d8781e";
      x.fillRect(px - 2, ty + 2, 3, 4);
      x.fillRect(px + 3, ty + 2, 3, 4);
      x.fillStyle = "#a84a10";
      x.fillRect(px - 1, ty + 5, 2, 2);
      x.fillRect(px + 4, ty + 5, 2, 2);
    }
  };
  function ridge(x, w, base, amp, col, r, step) {
    x.fillStyle = col;
    x.beginPath();
    x.moveTo(0, base + 60);
    let y = base;
    for (let X = 0; X <= w; X += step || 8) {
      y = Math.max(base - amp, Math.min(base + amp * 0.35, y + (r() - 0.5) * 16));
      x.lineTo(X, y);
    }
    x.lineTo(w, base + 200);
    x.lineTo(0, base + 200);
    x.fill();
  }
  function lights(x, X, top, w, gy, r, p) {
    for (let y = top + 4; y < gy - 4; y += 5) for (let i = X + 2; i < X + w - 2; i += 4) if (r() < p) {
      x.fillStyle = r() < 0.7 ? "#ffd88a" : "#bfe4ff";
      x.fillRect(i, y, 2, 2);
    }
  }
  function far(city, x, w, gy, r) {
    if (city === "taif") {
      ridge(x, w, gy - 110, 40, "#a89aa6", r, 10);
      ridge(x, w, gy - 70, 30, "#8a7d8a", r, 8);
      for (let k = 0; k < w / 60; k++) {
        const bx = r() * w | 0, by = gy - 50 - r() * 30 | 0, s = 8 + r() * 12 | 0;
        x.fillStyle = "#9a8c96";
        x.beginPath();
        x.ellipse(bx, by, s, s * 0.75, 0, 0, 7);
        x.fill();
        x.fillStyle = "#b4a8b2";
        x.beginPath();
        x.ellipse(bx - s * 0.3, by - s * 0.3, s * 0.4, s * 0.3, 0, 0, 7);
        x.fill();
      }
      x.strokeStyle = "#4a4048";
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(0, gy - 120);
      x.lineTo(w, gy - 60);
      x.stroke();
      for (let k = 1; k < 4; k++) {
        const cx = w * k / 4, cy = gy - 120 + 60 * k / 4;
        x.fillStyle = "#d84a3a";
        x.fillRect(cx - 3, cy + 1, 6, 5);
        x.fillStyle = "#4a4048";
        x.fillRect(cx, cy, 1, 2);
      }
    }
    if (city === "madinah") {
      x.fillStyle = "#a8604a";
      x.beginPath();
      x.moveTo(0, gy);
      for (let X = 0; X <= w; X += 6) {
        const t = X / w;
        x.lineTo(X, gy - 70 - Math.sin(t * Math.PI) * 40 - Math.sin(X / 23) * 6 - r() * 4);
      }
      x.lineTo(w, gy);
      x.fill();
      x.fillStyle = "rgba(90,40,30,.28)";
      for (let y = gy - 100; y < gy - 20; y += 9) for (let X = 0; X < w; X += 30 + (r() * 20 | 0)) x.fillRect(X, y + (r() * 4 | 0), 14 + (r() * 16 | 0), 2);
      for (let k = 0; k < w / 22; k++) palm(x, r() * w | 0, gy - 20, 18 + r() * 10 | 0, true, false);
    }
    if (city === "rubkhali") {
      const dune = (X, dw, base, h, lit, sh) => {
        const cr = 0.58;
        const yAt = (t) => base - h * Math.pow(Math.sin(Math.PI * Math.min(1, t < cr ? t / cr * 0.5 : 0.5 + (t - cr) / (1 - cr) * 0.5)), 1.6);
        x.fillStyle = lit;
        x.beginPath();
        x.moveTo(X, base + 90);
        for (let t = 0; t <= 1.0001; t += 0.04) x.lineTo(X + dw * t, yAt(t));
        x.lineTo(X + dw, base + 90);
        x.fill();
        x.fillStyle = sh;
        x.beginPath();
        x.moveTo(X + dw * cr, yAt(cr));
        for (let t = cr; t <= 1.0001; t += 0.04) x.lineTo(X + dw * t, yAt(t));
        x.lineTo(X + dw, base + 90);
        x.lineTo(X + dw * cr + dw * 0.08, base + 90);
        x.quadraticCurveTo(X + dw * cr + 4, base - h * 0.4, X + dw * cr, yAt(cr));
        x.fill();
      };
      for (let L = 0; L < 2; L++) {
        const base = gy - 80 + L * 35;
        let X = -60;
        while (X < w + 60) {
          const dw = 140 + r() * 100;
          dune(X, dw, base, 30 + r() * 36, L ? "#f0a85a" : "#f6c486", L ? "#cc7a3c" : "#e0a060");
          X += dw * 0.7;
        }
      }
    }
    if (city === "sharqiya") {
      const sea = gy - 70;
      x.fillStyle = "#3a5a8a";
      x.fillRect(0, sea, w, gy - sea + 40);
      x.fillStyle = "#f6b07a";
      for (let y = sea + 3; y < gy; y += 4) x.fillRect(w * 0.7 - 12 + (r() * 20 | 0), y, 18 + (r() * 10 | 0), 1);
      x.fillStyle = "#5a7aa8";
      for (let y = sea + 6; y < gy; y += 6) for (let i = 0; i < w; i += 26) x.fillRect(i + y * 3 % 13, y, 8, 1);
      for (let k = 0; k < w / 120; k++) {
        const tx = 30 + k * 120 + r() * 40 | 0;
        x.fillStyle = "#3a3050";
        x.fillRect(tx, sea - 30 - r() * 20 | 0, 10 + r() * 8 | 0, 40);
      }
      const wt = w * 0.3 | 0;
      x.fillStyle = "#e8eef4";
      x.fillRect(wt - 3, sea - 70, 6, 70);
      x.fillStyle = "#3a6ab0";
      for (let y = sea - 66; y < sea; y += 8) x.fillRect(wt - 3, y, 6, 3);
      x.fillStyle = "#e8eef4";
      x.beginPath();
      x.ellipse(wt, sea - 78, 18, 9, 0, 0, 7);
      x.fill();
      x.fillStyle = "#3a6ab0";
      x.fillRect(wt - 18, sea - 79, 36, 2);
      x.fillStyle = "#e8eef4";
      x.fillRect(wt - 1, sea - 94, 2, 8);
    }
    if (city === "riyadh") {
      let X = 0;
      while (X < w) {
        const tw = 14 + r() * 20 | 0, th = 30 + r() * 50 | 0;
        x.fillStyle = "#1a2048";
        x.fillRect(X, gy - th, tw, th);
        lights(x, X, gy - th, tw, gy, r, 0.35);
        X += tw + 2 + (r() * 6 | 0);
      }
      const kc = w * 0.35 | 0, kh = gy - 150;
      x.fillStyle = "#2a3468";
      x.beginPath();
      x.moveTo(kc - 16, gy);
      x.lineTo(kc - 10, kh);
      x.lineTo(kc + 10, kh);
      x.lineTo(kc + 16, gy);
      x.fill();
      x.fillStyle = SKY.riyadh.sky[1];
      x.beginPath();
      x.moveTo(kc - 9, kh);
      x.quadraticCurveTo(kc, kh + 46, kc + 9, kh);
      x.fill();
      x.fillStyle = "#8ac8ff";
      x.fillRect(kc - 6, kh + 30, 12, 2);
      x.strokeStyle = "#5aa8ff";
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(kc - 10, kh);
      x.quadraticCurveTo(kc, kh + 46, kc + 10, kh);
      x.stroke();
      lights(x, kc - 12, kh + 50, 24, gy, r, 0.4);
      const fz = w * 0.72 | 0, fh = gy - 125;
      x.fillStyle = "#2a3468";
      x.beginPath();
      x.moveTo(fz - 14, gy);
      x.lineTo(fz, fh);
      x.lineTo(fz + 14, gy);
      x.fill();
      x.fillStyle = "#ffd46a";
      x.beginPath();
      x.arc(fz, fh + 18, 6, 0, 7);
      x.fill();
      x.fillStyle = "#fff0b0";
      x.fillRect(fz - 1, fh - 6, 2, 10);
      x.strokeStyle = "#4a5a9a";
      for (let y = fh + 30; y < gy; y += 8) {
        const k = (y - fh) / (gy - fh) * 14;
        x.beginPath();
        x.moveTo(fz - k, y);
        x.lineTo(fz + k, y);
        x.stroke();
      }
    }
    if (city === "yanbu") {
      const sea = gy - 60;
      x.fillStyle = "#2a9ab8";
      x.fillRect(0, sea, w, gy - sea + 40);
      x.fillStyle = "#5ac4d8";
      for (let y = sea + 4; y < gy; y += 5) for (let i = 0; i < w; i += 22) x.fillRect(i + y * 5 % 11, y, 9, 1);
      x.fillStyle = "rgba(140,170,190,.6)";
      ridge(x, w, sea - 14, 10, "rgba(140,160,180,.7)", r, 12);
      x.fillStyle = "#2a9ab8";
      x.fillRect(0, sea, w, gy - sea + 40);
      for (let k = 0; k < w / 160; k++) {
        const bx = 40 + k * 160 + r() * 60 | 0, by = sea + 10 + r() * 20 | 0;
        x.fillStyle = "#f4f0e6";
        x.fillRect(bx, by, 16, 3);
        x.fillStyle = "#8a5a36";
        x.fillRect(bx + 2, by + 3, 12, 2);
        x.fillStyle = "#f4f0e6";
        x.beginPath();
        x.moveTo(bx + 8, by - 12);
        x.lineTo(bx + 8, by);
        x.lineTo(bx + 15, by);
        x.fill();
      }
    }
    if (city === "jubail") {
      const g = x.createLinearGradient(0, gy - 60, 0, gy);
      g.addColorStop(0, "rgba(255,120,40,0)");
      g.addColorStop(1, "rgba(255,120,40,.35)");
      x.fillStyle = g;
      x.fillRect(0, gy - 60, w, 60);
      let X = 0;
      while (X < w) {
        const k = r();
        x.fillStyle = "#1a1830";
        if (k < 0.35) {
          const h = 50 + r() * 60 | 0;
          x.fillRect(X, gy - h, 6, h);
          x.fillRect(X - 2, gy - h, 10, 3);
          for (let y = gy - h + 10; y < gy; y += 12) x.fillRect(X - 2, y, 10, 1);
          x.fillStyle = "#ff4a3a";
          x.fillRect(X + 2, gy - h - 2, 2, 2);
          X += 14;
        } else if (k < 0.55) {
          const h = 70 + r() * 40 | 0;
          x.fillRect(X + 2, gy - h, 3, h);
          x.fillStyle = "#ff9a2a";
          x.beginPath();
          x.moveTo(X + 3, gy - h - 14);
          x.quadraticCurveTo(X + 8, gy - h - 4, X + 3, gy - h);
          x.quadraticCurveTo(X - 2, gy - h - 4, X + 3, gy - h - 14);
          x.fill();
          x.fillStyle = "#ffe07a";
          x.fillRect(X + 2, gy - h - 6, 2, 5);
          X += 12;
        } else if (k < 0.75) {
          const tw = 26 + r() * 14 | 0, h = 30 + r() * 20 | 0;
          x.beginPath();
          x.moveTo(X, gy);
          x.quadraticCurveTo(X + tw * 0.25, gy - h * 0.5, X + tw * 0.15, gy - h);
          x.lineTo(X + tw * 0.85, gy - h);
          x.quadraticCurveTo(X + tw * 0.75, gy - h * 0.5, X + tw, gy);
          x.fill();
          X += tw + 4;
        } else {
          const tw = 24 + r() * 20 | 0, h = 12 + r() * 14 | 0;
          x.fillRect(X, gy - h, tw, h);
          x.fillStyle = "#2a2848";
          x.fillRect(X, gy - h, tw, 2);
          X += tw + 4;
        }
        if (r() < 0.5) {
          x.fillStyle = "#ffd88a";
          x.fillRect(X - 4, gy - 20 - r() * 40 | 0, 1, 1);
        }
      }
    }
  }
  function stoneHouse(x, X, w, top, gy, r, o) {
    x.fillStyle = o.wall;
    x.fillRect(X, top, w, gy - top);
    x.fillStyle = o.hi;
    x.fillRect(X, top, 2, gy - top);
    x.fillStyle = o.sh;
    x.fillRect(X + w - 2, top, 2, gy - top);
    if (o.tex) for (let y = top + 3; y < gy; y += 4) {
      x.fillStyle = o.sh;
      for (let i = X + y * 5 % 7; i < X + w - 3; i += 6 + (i + y) % 3) x.fillRect(i, y, 4, 1);
    }
    x.fillStyle = o.trim;
    x.fillRect(X - 1, top - 3, w + 2, 3);
    if (o.cren) for (let i = 0; i < w - 2; i += 6) {
      x.fillRect(X + i + 1, top - 6, 3, 3);
    }
    for (let fy = top + 8; fy < gy - 14; fy += o.fh || 18) {
      const n = Math.max(1, Math.floor((w - 6) / (o.ws || 13)));
      for (let k = 0; k < n; k++) {
        if (r() < 0.15) continue;
        const wx = X + 4 + k * ((w - 8) / n) + ((w - 8) / n - 8) / 2 | 0;
        if (o.roshan && r() < 0.5) {
          x.fillStyle = o.roshanD;
          x.fillRect(wx - 1, fy - 1, 10, 2);
          x.fillStyle = o.roshan;
          x.fillRect(wx, fy + 1, 8, 11);
          x.fillStyle = o.roshanD;
          for (let j = fy + 3; j < fy + 12; j += 2) x.fillRect(wx, j, 8, 1);
        } else {
          x.fillStyle = o.frame || o.trim;
          x.fillRect(wx, fy, 8, 10);
          x.fillStyle = o.win;
          x.fillRect(wx + 1, fy + 1, 6, 8);
          if (o.lit && r() < o.lit) {
            x.fillStyle = "#ffcf6a";
            x.fillRect(wx + 2, fy + 2, 4, 6);
          }
        }
      }
    }
    if (o.door) {
      const dx = X + w / 2 - 5 | 0;
      x.fillStyle = o.frame || o.trim;
      x.fillRect(dx - 1, gy - 17, 12, 17);
      x.fillStyle = o.door;
      x.fillRect(dx, gy - 16, 10, 16);
      x.fillStyle = "rgba(0,0,0,.25)";
      x.fillRect(dx + 4, gy - 16, 2, 16);
    }
  }
  function mid(city, x, w, gy, r) {
    if (city === "taif") {
      let X = -4;
      while (X < w) {
        const bw = 36 + r() * 30 | 0, h = 50 + r() * 60 | 0;
        stoneHouse(x, X, bw, gy - h, gy, r, { wall: "#b3a490", hi: "#c8bba6", sh: "#8e806c", trim: "#efe8da", cren: 1, tex: 1, frame: "#efe8da", win: "#2f6a4a", door: "#6b4a2a", fh: 17 });
        X += bw + 6 + (r() * 18 | 0);
        if (r() < 0.5) {
          const bx = X - 4, s = 10 + r() * 8 | 0;
          x.fillStyle = "#8a7d8a";
          x.beginPath();
          x.ellipse(bx, gy - s * 0.6, s, s * 0.7, 0, 0, 7);
          x.fill();
          x.fillStyle = "#a89aa6";
          x.beginPath();
          x.ellipse(bx - 3, gy - s * 0.9, s * 0.4, s * 0.3, 0, 0, 7);
          x.fill();
        }
      }
      for (let i = 0; i < w; i += 7) {
        x.fillStyle = "#3f7a3a";
        x.fillRect(i, gy - 8, 6, 8);
        x.fillStyle = r() < 0.5 ? "#ff5a8a" : "#ff8ab0";
        x.fillRect(i + 1, gy - 9, 2, 2);
        x.fillRect(i + 4, gy - 7, 2, 2);
        x.fillStyle = "#fff";
        x.fillRect(i + 2, gy - 9, 1, 1);
      }
    }
    if (city === "madinah") {
      let X = -4;
      while (X < w) {
        if (r() < 0.45) {
          const bw = 34 + r() * 26 | 0, h = 46 + r() * 44 | 0;
          stoneHouse(x, X, bw, gy - h, gy, r, { wall: "#d8c4a0", hi: "#e8d8b8", sh: "#b8a07a", trim: "#c8b08a", cren: 1, roshan: "#6b4a2a", roshanD: "#4a301a", win: "#4a301a", frame: "#c8b08a", door: "#4a6a3a", fh: 18 });
          X += bw + 4;
        } else {
          const fw = 60 + r() * 50 | 0;
          x.fillStyle = "#c8a878";
          x.fillRect(X, gy - 14, fw, 14);
          x.fillStyle = "#b08e60";
          for (let i = X; i < X + fw; i += 8) x.fillRect(i, gy - 14, 1, 14);
          x.fillStyle = "#e0c898";
          x.fillRect(X, gy - 15, fw, 2);
          for (let k = 0; k < 3; k++) palm(x, X + 8 + k * (fw / 3) | 0, gy - 12, 34 + r() * 24 | 0, false, true);
          X += fw + 4;
        }
      }
    }
    if (city === "rubkhali") {
      let X = -60;
      while (X < w + 60) {
        const dw = 150 + r() * 90, h = 22 + r() * 26, cr = 0.56;
        const yAt = (t) => gy - h * Math.pow(Math.sin(Math.PI * (t < cr ? t / cr * 0.5 : 0.5 + (t - cr) / (1 - cr) * 0.5)), 1.5);
        x.fillStyle = "#f2b066";
        x.beginPath();
        x.moveTo(X, gy + 2);
        for (let t = 0; t <= 1.0001; t += 0.04) x.lineTo(X + dw * t, yAt(t));
        x.lineTo(X + dw, gy + 2);
        x.fill();
        x.fillStyle = "#d8884a";
        x.beginPath();
        x.moveTo(X + dw * cr, yAt(cr));
        for (let t = cr; t <= 1.0001; t += 0.04) x.lineTo(X + dw * t, yAt(t));
        x.lineTo(X + dw, gy + 2);
        x.lineTo(X + dw * cr + 10, gy + 2);
        x.fill();
        X += dw * 0.7;
      }
      const camel = (cx, cy) => {
        x.fillStyle = "#5a3a22";
        x.fillRect(cx, cy - 10, 14, 6);
        x.fillRect(cx + 3, cy - 14, 6, 4);
        x.fillRect(cx + 12, cy - 16, 3, 8);
        x.fillRect(cx + 13, cy - 18, 5, 3);
        [1, 4, 9, 12].forEach((i) => x.fillRect(cx + i, cy - 4, 2, 6));
      };
      for (let k = 0; k < w / 180; k++) {
        const cx = 60 + k * 180 + r() * 50 | 0;
        for (let j = 0; j < 3; j++) camel(cx + j * 20, gy - 30 - j % 2);
      }
      const tx = w * 0.6 | 0;
      x.fillStyle = "#2a1a14";
      x.beginPath();
      x.moveTo(tx - 26, gy);
      x.lineTo(tx - 20, gy - 22);
      x.lineTo(tx + 20, gy - 22);
      x.lineTo(tx + 26, gy);
      x.fill();
      for (let i = 0; i < 4; i++) {
        x.fillStyle = ["#b3262c", "#f3e6c8", "#1a0d0a", "#e8b54a"][i];
        x.fillRect(tx - 20, gy - 20 + i * 3, 40, 2);
      }
      x.fillStyle = "#3a2416";
      x.fillRect(tx - 5, gy - 12, 10, 12);
    }
    if (city === "sharqiya") {
      x.fillStyle = "#c8b08a";
      x.fillRect(0, gy - 6, w, 6);
      x.fillStyle = "#e8d6b0";
      x.fillRect(0, gy - 7, w, 1);
      for (let i = 10; i < w; i += 70) {
        palm(x, i, gy - 6, 44 + r() * 14 | 0, false, false);
        const lx = i + 35;
        x.fillStyle = "#2a2a3a";
        x.fillRect(lx, gy - 40, 2, 34);
        x.fillRect(lx - 3, gy - 42, 8, 2);
        x.fillStyle = "#ffe8a0";
        x.fillRect(lx - 2, gy - 40, 6, 3);
        const g = x.createRadialGradient(lx + 1, gy - 38, 1, lx + 1, gy - 38, 14);
        g.addColorStop(0, "rgba(255,230,160,.5)");
        g.addColorStop(1, "rgba(255,230,160,0)");
        x.fillStyle = g;
        x.fillRect(lx - 14, gy - 52, 30, 30);
      }
      for (let k = 0; k < w / 200; k++) {
        const bx = 80 + k * 200 + r() * 60 | 0, by = gy - 14;
        x.fillStyle = "#8a5a36";
        x.beginPath();
        x.moveTo(bx, by);
        x.lineTo(bx + 40, by);
        x.lineTo(bx + 34, by + 6);
        x.lineTo(bx + 4, by + 6);
        x.fill();
        x.fillStyle = "#5a3a22";
        x.fillRect(bx + 18, by - 30, 2, 30);
        x.fillStyle = "#f4ead6";
        x.beginPath();
        x.moveTo(bx + 20, by - 28);
        x.lineTo(bx + 36, by - 6);
        x.lineTo(bx + 20, by - 6);
        x.fill();
      }
    }
    if (city === "riyadh") {
      let X = -4;
      while (X < w) {
        const k = r();
        if (k < 0.3) {
          const bw = 60 + r() * 30 | 0, h = 56 + r() * 20 | 0, top = gy - h, M = "#b07a4a";
          x.fillStyle = M;
          x.fillRect(X, top, bw, h);
          x.fillStyle = "#c99460";
          x.fillRect(X, top, 2, h);
          x.fillStyle = "#8a5a34";
          x.fillRect(X + bw - 3, top, 3, h);
          for (const tx of [X, X + bw - 14]) {
            x.fillStyle = M;
            x.fillRect(tx - 2, top - 20, 16, h + 20);
            for (let i = 0; i < 14; i += 4) {
              x.fillRect(tx - 1 + i, top - 24, 3, 4);
            }
            x.fillStyle = "#f3e6c8";
            for (let y = top - 10; y < gy - 10; y += 12) {
              x.fillRect(tx + 5, y, 1, 1);
              x.fillRect(tx + 4, y + 1, 3, 1);
            }
          }
          for (let i = 0; i < bw - 2; i += 6) {
            x.fillStyle = M;
            x.fillRect(X + i + 1, top - 4, 4, 4);
            x.fillRect(X + i + 2, top - 6, 2, 2);
          }
          x.fillStyle = "#4a2e1a";
          x.fillRect(X + bw / 2 - 7 | 0, gy - 22, 14, 22);
          x.fillStyle = "#7a5232";
          x.fillRect(X + bw / 2 - 6 | 0, gy - 21, 12, 21);
          x.fillStyle = "#ffcf6a";
          for (let i = X + 18; i < X + bw - 18; i += 12) x.fillRect(i, top + 14, 3, 4);
          X += bw + 8;
        } else {
          const bw = 30 + r() * 30 | 0, h = 60 + r() * 70 | 0;
          x.fillStyle = "#232a58";
          x.fillRect(X, gy - h, bw, h);
          x.fillStyle = "#2e3870";
          x.fillRect(X, gy - h, 2, h);
          lights(x, X, gy - h, bw, gy, r, 0.45);
          X += bw + 4;
        }
        if (r() < 0.35) {
          palm(x, X, gy, 36, true, false);
          X += 6;
        }
      }
    }
    if (city === "yanbu") {
      let X = -4;
      while (X < w) {
        const bw = 34 + r() * 30 | 0, h = 60 + r() * 70 | 0;
        stoneHouse(x, X, bw, gy - h, gy, r, { wall: "#f2ede2", hi: "#fffaf0", sh: "#d8d0c0", trim: "#e6dcc8", cren: 1, roshan: "#2a8a8a", roshanD: "#1a5a5a", win: "#1a5a5a", frame: "#e6dcc8", door: "#2a7a8a", fh: 20 });
        X += bw + 3;
        if (r() < 0.35) {
          palm(x, X + 2, gy, 40 + r() * 16 | 0, false, false);
          X += 8;
        }
      }
      for (let i = 0; i < w; i += 5) {
        x.fillStyle = "#3f8a3a";
        x.fillRect(i, gy - 6, 5, 6);
        x.fillStyle = ["#ff4a6a", "#ffd23a", "#ff8a2a", "#c84aff", "#ffffff"][r() * 5 | 0];
        x.fillRect(i + 1, gy - 7, 2, 2);
      }
    }
    if (city === "jubail") {
      x.fillStyle = "#3a3a52";
      for (let y of [gy - 26, gy - 18]) {
        x.fillRect(0, y, w, 3);
      }
      x.fillStyle = "#5a5a72";
      for (let y of [gy - 26, gy - 18]) x.fillRect(0, y, w, 1);
      for (let i = 0; i < w; i += 40) {
        x.fillStyle = "#2a2a40";
        x.fillRect(i, gy - 30, 3, 30);
      }
      let X = 10;
      while (X < w) {
        const k = r();
        if (k < 0.4) {
          const tw = 40 + r() * 20 | 0, h = 30 + r() * 16 | 0;
          x.fillStyle = "#c8ccd6";
          x.fillRect(X, gy - h, tw, h);
          x.beginPath();
          x.ellipse(X + tw / 2, gy - h, tw / 2, 5, 0, 0, 7);
          x.fill();
          x.fillStyle = "#9aa0ae";
          x.fillRect(X + tw - 5, gy - h, 5, h);
          x.fillStyle = "#3a7ad8";
          x.fillRect(X, gy - h + 8, tw, 3);
          x.fillStyle = "#ffd88a";
          x.fillRect(X + 4, gy - h + 2, 2, 2);
          X += tw + 20;
        } else if (k < 0.6) {
          const h = 110 + r() * 30 | 0;
          x.fillStyle = "#2a2a40";
          x.fillRect(X, gy - h, 5, h);
          for (let y = gy - h + 12; y < gy; y += 14) {
            x.fillRect(X - 3, y, 11, 1);
          }
          x.fillStyle = "#ff4a3a";
          x.fillRect(X + 1, gy - h - 2, 3, 2);
          x.fillStyle = "#ff8a2a";
          x.beginPath();
          x.moveTo(X + 2, gy - h - 22);
          x.quadraticCurveTo(X + 10, gy - h - 8, X + 2, gy - h - 2);
          x.quadraticCurveTo(X - 6, gy - h - 8, X + 2, gy - h - 22);
          x.fill();
          x.fillStyle = "#ffe07a";
          x.fillRect(X + 1, gy - h - 10, 3, 7);
          X += 40;
        } else {
          const h = 100;
          x.fillStyle = "#e8b020";
          x.fillRect(X, gy - h, 4, h);
          x.fillRect(X - 30, gy - h, 60, 4);
          x.strokeStyle = "#e8b020";
          x.beginPath();
          x.moveTo(X + 2, gy - h - 14);
          x.lineTo(X - 28, gy - h);
          x.moveTo(X + 2, gy - h - 14);
          x.lineTo(X + 28, gy - h);
          x.stroke();
          x.fillRect(X + 1, gy - h - 14, 2, 14);
          x.fillStyle = "#2a2a40";
          x.fillRect(X - 24, gy - h + 4, 1, 30);
          x.fillRect(X - 27, gy - h + 34, 7, 5);
          X += 60;
        }
      }
      for (let i = 0; i < w; i += 9) if (r() < 0.5) {
        x.fillStyle = "#ffd88a";
        x.fillRect(i, gy - 40 - r() * 60 | 0, 1, 1);
      }
    }
  }
  Object.assign(SKY, {
    jeddah: { sky: ["#3e8fd6", "#7dbbe9", "#c7e3f5", "#e9f3f8"], haze: "rgba(150,190,225,.18)" },
    diriyah: { sky: ["#3b2a6e", "#b8507a", "#f08a4b", "#ffc46b"], haze: "rgba(255,130,70,.16)", sun: 1 },
    abha: { sky: ["#8e979d", "#b4bbbd", "#d6d9d5", "#e4e4de"], haze: "rgba(232,234,230,.16)" },
    alula: { sky: ["#120a2e", "#22164a", "#4a2a5a", "#7a3e4a"], haze: "rgba(20,10,40,.15)", night: 1 }
  });
  function almaa(x, X, w, top, bottom, r) {
    const S0 = "#57514a", SL = "#6b645b", SD = "#423d37";
    x.fillStyle = S0;
    x.fillRect(X, top, w, bottom - top);
    for (let y = top + 2; y < bottom; y += 3) {
      x.fillStyle = SD;
      for (let i = X + y * 7 % 5; i < X + w - 2; i += 4 + (i + y) % 3) x.fillRect(i, y, 3, 1);
    }
    x.fillStyle = SL;
    x.fillRect(X, top, 2, bottom - top);
    x.fillStyle = SD;
    x.fillRect(X + w - 2, top, 2, bottom - top);
    x.fillStyle = "#f4f2ec";
    x.fillRect(X - 1, top - 2, w + 2, 3);
    for (let i = 0; i < w - 2; i += 5) {
      x.fillRect(X + i, top - 5, 3, 3);
    }
    for (let i = X + 2; i < X + w - 3; i += 4) {
      x.fillRect(i + 1, top + 3, 1, 1);
      x.fillRect(i, top + 4, 3, 1);
    }
    const AC = ["#c8302c", "#3a8a3e", "#e8b020"];
    for (let fy = top + 10; fy < bottom - 14; fy += 17) {
      const n = Math.max(1, Math.floor((w - 6) / 12));
      for (let k = 0; k < n; k++) {
        if (r() < 0.2) continue;
        const wx = X + 4 + k * ((w - 8) / n) + ((w - 8) / n - 8) / 2 | 0;
        x.fillStyle = "#f4f2ec";
        x.fillRect(wx, fy, 8, 10);
        if (r() < 0.45) {
          x.fillStyle = AC[r() * 3 | 0];
          x.fillRect(wx + 1, fy + 1, 6, 8);
        }
        x.fillStyle = "#1e1a17";
        x.fillRect(wx + 2, fy + 2, 4, 6);
      }
    }
  }
  const far0 = far, mid0 = mid;
  far = function(city, x, w, gy, r) {
    if (city === "jeddah") {
      x.fillStyle = "#b4cbdc";
      for (let X = 0; X < w; ) {
        const bw = 14 + r() * 22 | 0, h = 30 + r() * 40 | 0;
        x.fillRect(X, gy - h, bw, h + 40);
        for (let i = 0; i < bw - 2; i += 4) x.fillRect(X + i + 1, gy - h - 2, 2, 2);
        X += bw + 2;
      }
      return;
    }
    if (city === "diriyah") {
      x.fillStyle = "#b86a58";
      for (let X = 0; X < w; ) {
        const bw = 22 + r() * 30 | 0, h = 24 + r() * 40 | 0;
        x.fillRect(X, gy - h, bw, h + 40);
        for (let i = 0; i < bw; i += 5) {
          x.fillRect(X + i + 1, gy - h - 2, 3, 2);
        }
        X += bw + (r() * 6 | 0);
      }
      return;
    }
    if (city === "abha") {
      ridge(x, w, gy - 70, 30, "#7f9a7c", r, 8);
      ridge(x, w, gy - 40, 26, "#4f7a48", r, 8);
      x.fillStyle = "rgba(235,238,236,.5)";
      for (let c = 0; c < w / 100; c++) {
        x.beginPath();
        x.ellipse(40 + c * 100, gy - 40 + r() * 14, 50, 7, 0, 0, 7);
        x.fill();
      }
      return;
    }
    if (city === "alula") {
      x.fillStyle = "#3e2232";
      let X = 0;
      while (X < w) {
        const bw = 40 + r() * 70 | 0, h = 40 + r() * 50 | 0, sl = 6 + r() * 10 | 0;
        x.beginPath();
        x.moveTo(X, gy);
        x.lineTo(X + sl, gy - h);
        x.lineTo(X + bw - sl, gy - h - (r() * 6 | 0));
        x.lineTo(X + bw, gy);
        x.fill();
        X += bw + (r() * 30 | 0);
      }
      return;
    }
    far0(city, x, w, gy, r);
  };
  mid = function(city, x, w, gy, r) {
    if (city === "jeddah") {
      let X = -4;
      while (X < w) {
        const bw = 30 + r() * 30 | 0, h = 60 + r() * 70 | 0;
        stoneHouse(x, X, bw, gy - h, gy, r, { wall: "#ece4d4", hi: "#f8f3e8", sh: "#cfc3ab", trim: "#ece4d4", cren: 1, roshan: "#9a5b32", roshanD: "#6e3d1d", win: "#6e3d1d", frame: "#cfc3ab", door: "#6b3d1c", fh: 20 });
        X += bw + 2;
        if (r() < 0.25) {
          palm(x, X, gy, 34, false, false);
          X += 6;
        }
      }
      return;
    }
    if (city === "diriyah") {
      let X = -4;
      while (X < w) {
        const bw = 36 + r() * 30 | 0, h = 40 + r() * 50 | 0, top = gy - h, M = "#b07a4a";
        x.fillStyle = M;
        x.fillRect(X, top, bw, h);
        x.fillStyle = "#c99460";
        x.fillRect(X, top, 2, h);
        x.fillStyle = "#8a5a34";
        x.fillRect(X + bw - 3, top, 3, h);
        for (let i = 0; i < bw - 2; i += 6) {
          x.fillRect(X + i + 1, top - 4, 4, 4);
        }
        x.fillStyle = "#f3e6c8";
        for (let fy = top + 10; fy < gy - 10; fy += 16) for (let i = X + 4; i < X + bw - 6; i += 6) {
          x.fillRect(i + 1, fy, 1, 1);
          x.fillRect(i, fy + 1, 3, 1);
        }
        x.fillStyle = "#5a3a22";
        x.fillRect(X + bw / 2 - 4 | 0, gy - 16, 8, 16);
        X += bw + 2;
        if (r() < 0.45) {
          palm(x, X + 2, gy, 36 + r() * 20 | 0, false, false);
          X += 8;
        }
      }
      return;
    }
    if (city === "abha") {
      let X = -4;
      while (X < w) {
        const bw = 26 + r() * 24 | 0, h = 60 + r() * 60 | 0;
        almaa(x, X, bw, gy - h, gy, r);
        X += bw + 2;
      }
      return;
    }
    if (city === "alula") {
      let X = -10;
      while (X < w) {
        const bw = 50 + r() * 60 | 0, h = 60 + r() * 60 | 0;
        const g = x.createLinearGradient(0, gy - h, 0, gy);
        g.addColorStop(0, "#a85230");
        g.addColorStop(1, "#e8965a");
        x.fillStyle = g;
        x.beginPath();
        x.moveTo(X, gy);
        x.quadraticCurveTo(X + 2, gy - h * 0.7, X + bw * 0.15, gy - h);
        x.lineTo(X + bw * 0.85, gy - h + (r() * 8 | 0));
        x.quadraticCurveTo(X + bw, gy - h * 0.6, X + bw, gy);
        x.fill();
        x.fillStyle = "rgba(90,30,20,.35)";
        for (let y = gy - h + 8; y < gy; y += 9) x.fillRect(X + bw * 0.12 | 0, y, bw * 0.76 | 0, 2);
        X += bw + (r() * 20 | 0);
        if (r() < 0.4) palm(x, X - 6, gy, 26, true, false);
      }
      return;
    }
    mid0(city, x, w, gy, r);
  };
  window.CITYART = { SKY, far: (...a) => far(...a), mid: (...a) => mid(...a), rng, palm };
})();
