// High-precision Canvas 2D crypto & luxury graphic primitives for Xpr3t Poster Studio

export function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function chamferRectPath(ctx, x, y, w, h, cut) {
  ctx.beginPath();
  ctx.moveTo(x + cut, y);
  ctx.lineTo(x + w - cut, y);
  ctx.lineTo(x + w, y + cut);
  ctx.lineTo(x + w, y + h - cut);
  ctx.lineTo(x + w - cut, y + h);
  ctx.lineTo(x + cut, y + h);
  ctx.lineTo(x, y + h - cut);
  ctx.lineTo(x, y + cut);
  ctx.closePath();
}

export function hexagonPath(ctx, cx, cy, r, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = rotation + (i * Math.PI) / 3;
    const px = cx + r * Math.cos(angle);
    const py = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export function createGoldGradient(ctx, x0, y0, x1, y1) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, '#FFF4C4');
  g.addColorStop(0.25, '#F5C451');
  g.addColorStop(0.52, '#D49A2A');
  g.addColorStop(0.78, '#FFE594');
  g.addColorStop(1, '#B37B16');
  return g;
}

export function createGoldCyberGradient(ctx, x0, y0, x1, y1) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, '#FFE89E');
  g.addColorStop(0.32, '#F5C451');
  g.addColorStop(0.68, '#00E5FF');
  g.addColorStop(1, '#A855F7');
  return g;
}

export function drawGoldenAmbientWash(ctx, w, h, alpha = 0.22) {
  ctx.save();
  const g1 = ctx.createRadialGradient(w * 0.85, h * 0.12, 10, w * 0.85, h * 0.12, w * 0.65);
  g1.addColorStop(0, `rgba(245, 196, 81, ${alpha})`);
  g1.addColorStop(0.5, `rgba(212, 154, 42, ${alpha * 0.35})`);
  g1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  const g2 = ctx.createRadialGradient(w * 0.12, h * 0.85, 10, w * 0.12, h * 0.85, w * 0.55);
  g2.addColorStop(0, `rgba(255, 227, 142, ${alpha * 0.75})`);
  g2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export function createBrandGradient(ctx, x0, y0, x1, y1) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, '#A855F7');
  g.addColorStop(0.45, '#3B82F6');
  g.addColorStop(1, '#00E5FF');
  return g;
}

export function createSilverGradient(ctx, x0, y0, x1, y1) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(0.35, '#CBD5E1');
  g.addColorStop(0.65, '#64748B');
  g.addColorStop(1, '#F1F5F9');
  return g;
}

export function drawStarfield(ctx, w, h, count = 90, colors = ['#00E5FF', '#A855F7', '#FFFFFF'], seed = 42) {
  const rand = seededRandom(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = rand() * (w * 0.0028) + 0.8;
    const color = colors[Math.floor(rand() * colors.length)];
    ctx.globalAlpha = 0.2 + rand() * 0.65;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (rand() > 0.85) {
      ctx.globalAlpha *= 0.35;
      ctx.beginPath();
      ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawDottedWorldMap(ctx, x, y, w, h, color = '#38BDF8', alpha = 0.22) {
  // Stylized dotted continent clusters matching the Xpr3t logo's global crypto feel
  const regions = [
    // North America
    { cx: 0.22, cy: 0.32, rx: 0.13, ry: 0.16 },
    { cx: 0.16, cy: 0.24, rx: 0.09, ry: 0.08 },
    // South America
    { cx: 0.31, cy: 0.66, rx: 0.075, ry: 0.17 },
    // Europe
    { cx: 0.51, cy: 0.27, rx: 0.09, ry: 0.1 },
    // Africa
    { cx: 0.53, cy: 0.55, rx: 0.095, ry: 0.17 },
    // Asia
    { cx: 0.72, cy: 0.33, rx: 0.18, ry: 0.17 },
    { cx: 0.82, cy: 0.45, rx: 0.08, ry: 0.09 },
    // Australia
    { cx: 0.84, cy: 0.72, rx: 0.075, ry: 0.08 },
  ];

  const cols = 48;
  const rows = 24;
  const stepX = w / cols;
  const stepY = h / rows;
  const dotR = Math.max(1.2, Math.min(stepX, stepY) * 0.22);

  ctx.save();
  ctx.fillStyle = color;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = c / cols;
      const ny = r / rows;
      let hit = false;
      for (const reg of regions) {
        const dx = (nx - reg.cx) / reg.rx;
        const dy = (ny - reg.cy) / reg.ry;
        const wobble = Math.sin(nx * 19 + ny * 13) * 0.18;
        if (dx * dx + dy * dy + wobble < 1.0) {
          hit = true;
          break;
        }
      }
      if (hit) {
        ctx.globalAlpha = alpha * (0.55 + 0.45 * Math.sin(c * 0.7 + r * 0.5));
        ctx.beginPath();
        ctx.arc(x + c * stepX, y + r * stepY, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

export function drawHexGrid(ctx, x, y, w, h, radius = 34, color = '#00E5FF', alpha = 0.09) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1.2;
  const dx = radius * 1.5;
  const dy = radius * Math.sqrt(3);
  for (let col = -1; col < w / dx + 2; col++) {
    for (let row = -1; row < h / dy + 2; row++) {
      const cx = x + col * dx;
      const cy = y + row * dy + (col % 2 ? dy / 2 : 0);
      hexagonPath(ctx, cx, cy, radius * 0.94, 0);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawCyberRadarRings(ctx, cx, cy, rx, ry, color1 = '#00E5FF', color2 = '#A855F7', alpha = 0.55) {
  ctx.save();
  // Soft central energy glow
  const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, rx * 0.95);
  glow.addColorStop(0, color1);
  glow.addColorStop(0.3, color2);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha * 0.45;
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 1.1, ry * 1.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Concentric ellipses
  for (let i = 1; i <= 6; i++) {
    const t = i / 6;
    ctx.globalAlpha = alpha * (1 - t * 0.65);
    ctx.strokeStyle = i % 2 === 0 ? color2 : color1;
    ctx.lineWidth = i === 1 ? 2.8 : 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * t, ry * t, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Perspective radial spokes
  const spokes = 18;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    ctx.globalAlpha = alpha * 0.3;
    ctx.strokeStyle = i % 3 === 0 ? color2 : color1;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * rx * 0.12, cy + Math.sin(a) * ry * 0.12);
    ctx.lineTo(cx + Math.cos(a) * rx * 1.25, cy + Math.sin(a) * ry * 1.25);
    ctx.stroke();
  }

  // Bright center flare
  ctx.globalAlpha = Math.min(1, alpha * 1.3);
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx * 0.16);
  core.addColorStop(0, '#FFFFFF');
  core.addColorStop(0.35, color1);
  core.addColorStop(1, 'rgba(0,229,255,0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(cx, cy, rx * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBlockchainCube(ctx, cx, cy, size, color = '#00E5FF', alpha = 0.85) {
  ctx.save();
  ctx.translate(cx, cy);
  const h = size * 0.52;
  const w = size * 0.86;

  // Inner core glow
  const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, size * 1.15);
  glow.addColorStop(0, color);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha * 0.38;
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, size * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // Translucent faces
  ctx.globalAlpha = alpha * 0.16;
  ctx.fillStyle = color;
  // Top face
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(w, -h);
  ctx.lineTo(0, 0);
  ctx.lineTo(-w, -h);
  ctx.closePath();
  ctx.fill();

  // Left face
  ctx.globalAlpha = alpha * 0.1;
  ctx.beginPath();
  ctx.moveTo(-w, -h);
  ctx.lineTo(0, 0);
  ctx.lineTo(0, size);
  ctx.lineTo(-w, h);
  ctx.closePath();
  ctx.fill();

  // Right face
  ctx.globalAlpha = alpha * 0.22;
  ctx.beginPath();
  ctx.moveTo(w, -h);
  ctx.lineTo(0, 0);
  ctx.lineTo(0, size);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Crisp glowing wireframe edges
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.4, size * 0.055);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  // Outer hex
  ctx.moveTo(0, -size);
  ctx.lineTo(w, -h);
  ctx.lineTo(w, h);
  ctx.lineTo(0, size);
  ctx.lineTo(-w, h);
  ctx.lineTo(-w, -h);
  ctx.closePath();
  // Inner Y
  ctx.moveTo(0, 0);
  ctx.lineTo(0, size);
  ctx.moveTo(0, 0);
  ctx.lineTo(w, -h);
  ctx.moveTo(0, 0);
  ctx.lineTo(-w, -h);
  ctx.stroke();

  // Glowing node at center
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(2, size * 0.09), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCryptoCoin(ctx, cx, cy, r, symbol = '₿', angle = -0.25, style = 'gold') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  // Drop shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = r * 0.5;
  ctx.shadowOffsetY = r * 0.18;

  // Coin 3D edge thickness
  ctx.fillStyle = style === 'gold' ? '#8A5A0E' : '#1E3A8A';
  ctx.beginPath();
  ctx.ellipse(r * 0.08, r * 0.1, r, r * 0.88, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = 'transparent';

  // Main face
  const faceGrad =
    style === 'gold'
      ? createGoldGradient(ctx, -r, -r, r, r)
      : createBrandGradient(ctx, -r, -r, r, r);
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, r, r * 0.88, 0, 0, Math.PI * 2);
  ctx.fill();

  // Inner recessed ring
  ctx.strokeStyle = style === 'gold' ? 'rgba(255, 248, 214, 0.78)' : 'rgba(224, 242, 254, 0.8)';
  ctx.lineWidth = Math.max(1.5, r * 0.07);
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.8, r * 0.7, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Inner dark metallic shade
  ctx.fillStyle = style === 'gold' ? 'rgba(130, 82, 8, 0.25)' : 'rgba(15, 23, 42, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.76, r * 0.66, 0, 0, Math.PI * 2);
  ctx.fill();

  // Embossed symbol
  ctx.fillStyle = style === 'gold' ? '#FFF4C2' : '#FFFFFF';
  ctx.font = `900 ${Math.round(r * 0.92)}px "Orbitron", "Montserrat", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 0, r * 0.03);

  // Specular glint
  const glint = ctx.createLinearGradient(-r, -r, r * 0.2, r * 0.2);
  glint.addColorStop(0, 'rgba(255,255,255,0.45)');
  glint.addColorStop(0.5, 'rgba(255,255,255,0)');
  ctx.fillStyle = glint;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.96, r * 0.84, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawCircuitLines(ctx, w, h, color = '#00E5FF', alpha = 0.22, seed = 11) {
  const rand = seededRandom(seed);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1.6;

  for (let i = 0; i < 16; i++) {
    let x = rand() > 0.5 ? (rand() > 0.5 ? 0 : w) : rand() * w;
    let y = rand() * h;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const segs = 3 + Math.floor(rand() * 3);
    for (let s = 0; s < segs; s++) {
      const len = w * (0.05 + rand() * 0.11);
      const dir = Math.floor(rand() * 4);
      if (dir === 0) x += len;
      else if (dir === 1) x -= len;
      else if (dir === 2) {
        x += len * 0.7;
        y += len * 0.7;
      } else {
        x -= len * 0.7;
        y -= len * 0.7;
      }
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPointedLeaf(ctx, length, width) {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(width, -length * 0.45, 0, -length);
  ctx.quadraticCurveTo(-width, -length * 0.45, 0, 0);
  ctx.closePath();
  ctx.fill();
}

function drawVeinedLeaf(ctx, length, width, fillColor, veinColor = 'rgba(255, 244, 194, 0.65)') {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(width * 0.95, -length * 0.28, width * 0.75, -length * 0.78, 0, -length);
  ctx.bezierCurveTo(-width * 0.75, -length * 0.78, -width * 0.95, -length * 0.28, 0, 0);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();

  // Fine gold edge & center vein (baarik kaam)
  ctx.strokeStyle = veinColor;
  ctx.lineWidth = Math.max(0.7, length * 0.032);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -length * 0.08);
  ctx.lineTo(0, -length * 0.88);
  ctx.stroke();
}

function drawIntricateFlower(ctx, x, y, r, palette) {
  const { outer, mid, inner, glow, rim = 'rgba(255, 240, 180, 0.7)' } = palette;
  ctx.save();
  ctx.translate(x, y);

  // Soft ambient bloom glow
  ctx.shadowColor = glow;
  ctx.shadowBlur = r * 0.65;

  // Layer 1: 8 sculpted outer petals with gradient + fine golden filigree rim
  const drawPetalRing = (count, scaleR, widthFactor, rotOffset, c1, c2, strokeRim) => {
    for (let i = 0; i < count; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / count + rotOffset);
      const pg = ctx.createLinearGradient(0, -scaleR * 0.1, 0, -scaleR);
      pg.addColorStop(0, c1);
      pg.addColorStop(1, c2);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(0, -scaleR * 0.12);
      ctx.bezierCurveTo(
        scaleR * widthFactor,
        -scaleR * 0.32,
        scaleR * widthFactor * 0.92,
        -scaleR * 0.88,
        0,
        -scaleR
      );
      ctx.bezierCurveTo(
        -scaleR * widthFactor * 0.92,
        -scaleR * 0.88,
        -scaleR * widthFactor,
        -scaleR * 0.32,
        0,
        -scaleR * 0.12
      );
      ctx.closePath();
      ctx.fill();

      if (strokeRim) {
        ctx.strokeStyle = strokeRim;
        ctx.lineWidth = Math.max(0.65, r * 0.035);
        ctx.stroke();
      }
      // Delicate central petal vein highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = Math.max(0.5, r * 0.022);
      ctx.beginPath();
      ctx.moveTo(0, -scaleR * 0.22);
      ctx.lineTo(0, -scaleR * 0.78);
      ctx.stroke();
      ctx.restore();
    }
  };

  drawPetalRing(8, r * 1.12, 0.44, 0, outer, mid, rim);
  ctx.shadowBlur = 0;
  // Layer 2: 8 offset mid petals for lush rose/lotus depth
  drawPetalRing(8, r * 0.84, 0.42, Math.PI / 8, mid, inner, 'rgba(255, 248, 220, 0.55)');
  // Layer 3: 6 delicate inner curled petals
  drawPetalRing(6, r * 0.54, 0.46, Math.PI / 12, outer, '#FFF7ED', 'rgba(255, 232, 160, 0.6)');

  // Fine golden stamen rays + pinpoint pollen dots
  const stamens = 12;
  ctx.strokeStyle = '#FFE594';
  ctx.fillStyle = '#FFF8D6';
  ctx.lineWidth = Math.max(0.6, r * 0.03);
  for (let i = 0; i < stamens; i++) {
    const a = (i / stamens) * Math.PI * 2;
    const len = r * 0.36;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(Math.cos(a) * len, Math.sin(a) * len, Math.max(1.0, r * 0.055), 0, Math.PI * 2);
    ctx.fill();
  }

  // Sculpted golden jewel center
  const cg = ctx.createRadialGradient(-r * 0.05, -r * 0.05, 1, 0, 0, r * 0.24);
  cg.addColorStop(0, '#FFFFFF');
  cg.addColorStop(0.45, '#F5C451');
  cg.addColorStop(1, '#92400E');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSilkRibbonBow(ctx, cx, cy, scale, goldStyle) {
  ctx.save();
  ctx.translate(cx, cy);

  // Flowing sculpted ribbon tails curving gracefully left & right (kept compact vertically)
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.scale(dir, 1);

    // Tail shadow & silk gradient
    const tailGrad = ctx.createLinearGradient(0, 0, scale * 1.45, scale * 0.35);
    tailGrad.addColorStop(0, '#B45309');
    tailGrad.addColorStop(0.35, '#F5C451');
    tailGrad.addColorStop(0.7, '#FFE8A3');
    tailGrad.addColorStop(1, '#D97706');

    ctx.fillStyle = tailGrad;
    ctx.strokeStyle = '#FFF4C2';
    ctx.lineWidth = Math.max(1, scale * 0.028);
    ctx.beginPath();
    ctx.moveTo(scale * 0.08, -scale * 0.06);
    ctx.bezierCurveTo(scale * 0.55, scale * 0.02, scale * 0.95, scale * 0.36, scale * 1.48, scale * 0.14);
    ctx.lineTo(scale * 1.32, scale * 0.28);
    ctx.lineTo(scale * 1.44, scale * 0.42);
    ctx.bezierCurveTo(scale * 0.9, scale * 0.56, scale * 0.45, scale * 0.26, scale * 0.05, scale * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sculpted 3D silk bow loop
    const loopGrad = ctx.createLinearGradient(0, -scale * 0.4, scale * 1.05, scale * 0.3);
    loopGrad.addColorStop(0, '#FFF1B8');
    loopGrad.addColorStop(0.35, '#F5C451');
    loopGrad.addColorStop(0.75, '#B45309');
    loopGrad.addColorStop(1, '#FDE68A');

    ctx.fillStyle = loopGrad;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(scale * 0.38, -scale * 0.58, scale * 1.15, -scale * 0.46, scale * 1.04, 0);
    ctx.bezierCurveTo(scale * 0.94, scale * 0.42, scale * 0.35, scale * 0.32, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.stroke();

    // Inner silk fold crease inside the bow loop
    ctx.fillStyle = 'rgba(120, 53, 15, 0.42)';
    ctx.beginPath();
    ctx.moveTo(scale * 0.12, 0);
    ctx.bezierCurveTo(scale * 0.42, -scale * 0.22, scale * 0.8, -scale * 0.18, scale * 0.78, 0.02);
    ctx.bezierCurveTo(scale * 0.72, scale * 0.16, scale * 0.38, scale * 0.14, scale * 0.12, 0);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Center knotted silk wrap
  ctx.fillStyle = goldStyle;
  ctx.strokeStyle = '#FFF4C2';
  ctx.lineWidth = Math.max(1.2, scale * 0.03);
  roundRectPath(ctx, -scale * 0.2, -scale * 0.18, scale * 0.4, scale * 0.36, scale * 0.12);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function drawLaurelWreath(ctx, cx, cy, radius, color = '#F5C451', sides = 'both') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;

  const drawSide = (dir) => {
    const startA = dir > 0 ? -Math.PI * 0.28 : Math.PI * 0.72;
    const endA = dir > 0 ? Math.PI * 0.28 : Math.PI * 1.28;
    ctx.lineWidth = Math.max(1.5, radius * 0.014);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startA, endA);
    ctx.stroke();

    const pairs = 9;
    for (let i = 0; i < pairs; i++) {
      const t = i / (pairs - 1);
      const angle = dir > 0 ? -Math.PI * 0.26 + t * Math.PI * 0.52 : Math.PI * 1.26 - t * Math.PI * 0.52;
      const lx = cx + Math.cos(angle) * radius;
      const ly = cy + Math.sin(angle) * radius;
      const leafLen = radius * (0.095 + 0.035 * Math.sin(t * Math.PI));
      const leafW = leafLen * 0.34;

      for (const offset of [-0.52, 0.52]) {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(angle + (dir > 0 ? Math.PI / 2 : -Math.PI / 2) + offset);
        drawPointedLeaf(ctx, leafLen, leafW);
        ctx.restore();
      }
    }
  };

  if (sides === 'both' || sides === 'left') drawSide(-1);
  if (sides === 'both' || sides === 'right') drawSide(1);
  ctx.restore();
}

/**
 * Draws an intricate luxury "Ribbon Knot + Filigree Floral Garland" wreath around a circular portrait:
 * - Intertwined double golden silk ribbon braid (sinusoidal wave weaving around the full circle)
 * - Sculpted 3D silk ribbon bow knot tied gracefully at the bottom-center
 * - Multi-layered fine-craftsmanship colored blooms (Rose, Royal Gold, Orchid Purple, Sapphire)
 *   with veined emerald-gold leaves & delicate seed-pearl filigree beads
 */
export function drawFloralWreath(ctx, cx, cy, radius, goldStyle = '#F5C451') {
  ctx.save();

  const flowerPalettes = [
    // Royal Crimson Rose
    { outer: '#9F1239', mid: '#F43F5E', inner: '#FECDD3', glow: 'rgba(244, 63, 94, 0.55)' },
    // Imperial Gold Marigold
    { outer: '#B45309', mid: '#F59E0B', inner: '#FEF08A', glow: 'rgba(245, 196, 81, 0.6)' },
    // Royal Orchid Violet
    { outer: '#6B21A8', mid: '#A855F7', inner: '#F3E8FF', glow: 'rgba(168, 85, 247, 0.55)' },
    // Sapphire Lotus
    { outer: '#0369A1', mid: '#38BDF8', inner: '#E0F2FE', glow: 'rgba(56, 189, 248, 0.5)' },
  ];

  // 1. Intertwined Double Silk Golden Ribbon Braid weaving around the entire 360° circle
  const steps = 180;
  const waveAmp = radius * 0.032;
  const waveFreq = 12;
  for (let strand = 0; strand < 2; strand++) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const rOff = Math.sin(a * waveFreq + strand * Math.PI) * waveAmp;
      const px = cx + Math.cos(a) * (radius + rOff);
      const py = cy + Math.sin(a) * (radius + rOff);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = strand === 0 ? goldStyle : 'rgba(255, 244, 194, 0.78)';
    ctx.lineWidth = Math.max(2.2, radius * 0.014);
    ctx.shadowColor = 'rgba(245, 196, 81, 0.45)';
    ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.restore();
  }

  // 2. Delicate Golden Filigree Seed-Pearls dotted along the ribbon intersections
  ctx.fillStyle = '#FFF4C2';
  for (let i = 0; i < waveFreq * 2; i++) {
    const a = (i / (waveFreq * 2)) * Math.PI * 2;
    const px = cx + Math.cos(a) * (radius + waveAmp * 1.15);
    const py = cy + Math.sin(a) * (radius + waveAmp * 1.15);
    ctx.beginPath();
    ctx.arc(px, py, Math.max(1.8, radius * 0.011), 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Fine Veined Emerald & Gold Botanical Leaves woven delicately along the braided ribbon
  const leafCount = 36;
  for (let i = 0; i < leafCount; i++) {
    const a = (i / leafCount) * Math.PI * 2;
    const lx = cx + Math.cos(a) * radius;
    const ly = cy + Math.sin(a) * radius;
    const vertSlim = 0.72 + 0.28 * Math.abs(Math.cos(a));
    const len = radius * 0.1 * vertSlim;
    const wid = len * 0.35;

    for (const side of [-0.58, 0.58]) {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(a + Math.PI / 2 + side);
      const leafCol = (i + (side > 0 ? 1 : 0)) % 3 === 0 ? '#D97706' : '#059669';
      drawVeinedLeaf(ctx, len, wid, leafCol);
      ctx.restore();
    }
  }

  // 4. Sculpted Silk Ribbon Bow Knot tied at the bottom-center (6 o'clock)
  const knotY = cy + radius + radius * 0.015;
  drawSilkRibbonBow(ctx, cx, knotY, radius * 0.22, goldStyle);

  // 5. Intricate Multi-Layered Colored Flowers arranged in royal bouquet clusters along the braided ribbon
  //    (Richer clusters on left/right arcs & around the bottom ribbon knot, delicate crown blooms at top)
  const flowerSpecs = [
    // Top delicate crown trio (-90 deg = top)
    { deg: -90, scale: 0.088, pal: 0 },
    { deg: -112, scale: 0.068, pal: 1 },
    { deg: -68, scale: 0.068, pal: 1 },
    // Upper left & right clusters
    { deg: -138, scale: 0.082, pal: 2 },
    { deg: -42, scale: 0.082, pal: 2 },
    // Mid left & right hero blooms
    { deg: -165, scale: 0.095, pal: 3 },
    { deg: -15, scale: 0.095, pal: 3 },
    { deg: 170, scale: 0.102, pal: 0 },
    { deg: 10, scale: 0.102, pal: 0 },
    // Lower left & right bouquet clusters curving toward the ribbon knot
    { deg: 145, scale: 0.092, pal: 1 },
    { deg: 35, scale: 0.092, pal: 1 },
    { deg: 122, scale: 0.08, pal: 2 },
    { deg: 58, scale: 0.08, pal: 2 },
    // Centerpiece bouquet nestled directly on the ribbon knot (90 deg = bottom)
    { deg: 103, scale: 0.068, pal: 3 },
    { deg: 77, scale: 0.068, pal: 3 },
    { deg: 90, scale: 0.092, pal: 0 },
  ];

  flowerSpecs.forEach(({ deg, scale, pal }) => {
    const a = (deg * Math.PI) / 180;
    const rSize = radius * scale;
    const fx = cx + Math.cos(a) * (radius + rSize * 0.08);
    const fy = cy + Math.sin(a) * (radius + rSize * 0.08);
    drawIntricateFlower(ctx, fx, fy, rSize, flowerPalettes[pal]);
  });

  // 6. Subtle tiny sparkle accents on the top & knot flowers
  drawSparkle(ctx, cx, cy - radius - radius * 0.05, radius * 0.055, '#FFF8D6');
  drawSparkle(ctx, cx, knotY, radius * 0.05, '#FFF8D6');

  ctx.restore();
}

export function drawWings(ctx, cx, cy, gap, wingW, wingH, fillStyle) {
  ctx.save();
  ctx.fillStyle = fillStyle;
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(cx + dir * gap, cy);
    ctx.scale(dir, 1);
    const feathers = 4;
    for (let i = 0; i < feathers; i++) {
      const t = i / feathers;
      const fw = wingW * (1 - t * 0.24);
      const fy = (i - 1.5) * (wingH * 0.24);
      const fh = wingH * 0.17;
      ctx.beginPath();
      ctx.moveTo(0, fy);
      ctx.quadraticCurveTo(fw * 0.55, fy - fh * 0.7, fw, fy - fh * 0.55);
      ctx.quadraticCurveTo(fw * 0.72, fy + fh * 0.55, 0, fy + fh * 0.48);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

export function drawSparkle(ctx, x, y, size, color = '#FFF4C2') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.12, -size * 0.12, size, 0);
  ctx.quadraticCurveTo(size * 0.12, size * 0.12, 0, size);
  ctx.quadraticCurveTo(-size * 0.12, size * 0.12, -size, 0);
  ctx.quadraticCurveTo(-size * 0.12, -size * 0.12, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawGoldenCrown(ctx, cx, cy, width, height) {
  ctx.save();
  ctx.translate(cx, cy);
  const hw = width / 2;
  const hh = height / 2;
  const grad = createGoldGradient(ctx, -hw, -hh, hw, hh);

  ctx.shadowColor = 'rgba(245, 196, 81, 0.65)';
  ctx.shadowBlur = 16;
  ctx.fillStyle = grad;

  // Sculpted 5-point royal crown silhouette
  ctx.beginPath();
  ctx.moveTo(-hw * 0.85, hh);
  ctx.lineTo(-hw, -hh * 0.45);
  ctx.lineTo(-hw * 0.48, hh * 0.12);
  ctx.lineTo(0, -hh);
  ctx.lineTo(hw * 0.48, hh * 0.12);
  ctx.lineTo(hw, -hh * 0.45);
  ctx.lineTo(hw * 0.85, hh);
  ctx.closePath();
  ctx.fill();

  // Base band highlight
  ctx.fillStyle = '#FFF4C2';
  ctx.fillRect(-hw * 0.82, hh * 0.66, width * 0.82, height * 0.14);

  // Tip jewels
  const tips = [
    [-hw, -hh * 0.5, '#00E5FF'],
    [0, -hh * 1.04, '#FFF8D6'],
    [hw, -hh * 0.5, '#00E5FF'],
  ];
  tips.forEach(([tx, ty, col]) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(tx, ty, Math.max(3.5, width * 0.048), 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

export function drawGoldConfettiRibbons(ctx, w, h, count = 18, seed = 88, palette = null) {
  const rand = seededRandom(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    // Keep confetti mostly along left/right & upper/lower decorative margins
    const onLeft = i % 2 === 0;
    const x = onLeft ? rand() * w * 0.24 : w * 0.76 + rand() * w * 0.24;
    const y = h * 0.12 + rand() * h * 0.76;
    const rw = w * (0.016 + rand() * 0.02);
    const rh = rw * (0.32 + rand() * 0.22);
    const angle = (rand() - 0.5) * Math.PI;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = 0.58 + rand() * 0.34;
    if (palette && palette.length > 0) {
      ctx.fillStyle =
        i % 3 === 0
          ? createGoldGradient(ctx, -rw / 2, -rh / 2, rw / 2, rh / 2)
          : palette[i % palette.length];
    } else {
      ctx.fillStyle =
        i % 4 === 0
          ? '#00E5FF'
          : i % 5 === 0
            ? '#C084FC'
            : createGoldGradient(ctx, -rw / 2, -rh / 2, rw / 2, rh / 2);
    }
    ctx.beginPath();
    ctx.moveTo(-rw / 2, -rh / 2);
    ctx.quadraticCurveTo(0, -rh * 1.1, rw / 2, -rh / 2);
    ctx.lineTo(rw / 2, rh / 2);
    ctx.quadraticCurveTo(0, -rh * 0.1, -rw / 2, rh / 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function drawConstellationNodes(ctx, w, h, color = '#00E5FF', alpha = 0.28, seed = 55) {
  const rand = seededRandom(seed);
  const pts = [];
  for (let i = 0; i < 20; i++) {
    // Cluster along left and right edges to creatively fill side margins
    const left = i < 10;
    const x = left ? rand() * w * 0.28 : w * 0.72 + rand() * w * 0.28;
    const y = h * 0.1 + rand() * h * 0.78;
    pts.push({ x, y });
  }

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < w * 0.22) {
        ctx.globalAlpha = alpha * (1 - dist / (w * 0.22)) * 0.7;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = alpha * 1.15;
    ctx.beginPath();
    ctx.arc(pts[i].x, pts[i].y, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawSpotlightBeams(ctx, w, h, color1 = 'rgba(245, 196, 81, 0.22)', color2 = 'rgba(0, 229, 255, 0.16)') {
  ctx.save();
  // Left top corner diagonal stage beam
  const b1 = ctx.createLinearGradient(0, 0, w * 0.65, h * 0.75);
  b1.addColorStop(0, color1);
  b1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = b1;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.26, 0);
  ctx.lineTo(w * 0.78, h * 0.85);
  ctx.lineTo(w * 0.34, h * 0.85);
  ctx.closePath();
  ctx.fill();

  // Right top corner diagonal stage beam
  const b2 = ctx.createLinearGradient(w, 0, w * 0.35, h * 0.75);
  b2.addColorStop(0, color2);
  b2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = b2;
  ctx.beginPath();
  ctx.moveTo(w, 0);
  ctx.lineTo(w * 0.74, 0);
  ctx.lineTo(w * 0.22, h * 0.85);
  ctx.lineTo(w * 0.66, h * 0.85);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawCornerFiligree(ctx, x, y, w, h, size, color = '#F5C451') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.4;
  const corners = [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1],
  ];
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx + dx * size, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + dx * size * 0.65, cy + dy * 10);
    ctx.lineTo(cx + dx * 10, cy + dy * 10);
    ctx.lineTo(cx + dx * 10, cy + dy * size * 0.65);
    ctx.stroke();

    // Corner diamond dot
    ctx.beginPath();
    ctx.arc(cx + dx * 10, cy + dy * 10, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

/**
 * Draws a rich, high-detail Cosmic Universe + Symmetrical Crypto Circuit Board background:
 * - Layered galaxy nebula clouds & tilted orbital rings
 * - Precision 45-degree PCB circuit bus traces with microchip pads radiating from center
 * - Dotted world map, glowing blockchain cubes, constellation nodes, and sparkling cosmos stars
 */
export function drawCosmicCryptoUniverse(ctx, w, h, theme) {
  const isLight = theme?.isLight;
  const cPrimary = theme?.primary || '#F5C451';
  const cSecondary = theme?.secondary || '#00E5FF';
  const cTertiary = theme?.tertiary || '#A855F7';
  const cx = w * 0.5;
  const cy = h * 0.435;

  ctx.save();

  // 1. Deep Cosmic Nebula Clouds (diagonal Milky-Way glow)
  const nebulae = [
    { x: w * 0.18, y: h * 0.22, r: w * 0.52, col: isLight ? 'rgba(59,130,246,0.12)' : 'rgba(124,58,237,0.28)' },
    { x: w * 0.84, y: h * 0.3, r: w * 0.48, col: isLight ? 'rgba(245,158,11,0.16)' : 'rgba(0,229,255,0.18)' },
    { x: w * 0.5, y: cy, r: w * 0.55, col: isLight ? 'rgba(250,204,21,0.22)' : 'rgba(245,196,81,0.16)' },
    { x: w * 0.2, y: h * 0.78, r: w * 0.46, col: isLight ? 'rgba(37,99,235,0.10)' : 'rgba(59,130,246,0.20)' },
    { x: w * 0.82, y: h * 0.76, r: w * 0.46, col: isLight ? 'rgba(217,119,6,0.12)' : 'rgba(168,85,247,0.22)' },
  ];
  nebulae.forEach((n) => {
    const ng = ctx.createRadialGradient(n.x, n.y, 4, n.x, n.y, n.r);
    ng.addColorStop(0, n.col);
    ng.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = ng;
    ctx.fillRect(0, 0, w, h);
  });

  // 2. Subtle Dotted Global Crypto World Map across upper sky
  drawDottedWorldMap(ctx, w * 0.06, h * 0.08, w * 0.88, h * 0.34, cSecondary, isLight ? 0.18 : 0.2);

  // 3. Tilted Cosmic Orbital Rings around the central achiever portrait
  ctx.save();
  ctx.translate(cx, cy);
  const orbits = [
    { rx: w * 0.44, ry: h * 0.14, rot: -0.32, col: cSecondary, alpha: isLight ? 0.26 : 0.32 },
    { rx: w * 0.46, ry: h * 0.15, rot: 0.32, col: cPrimary, alpha: isLight ? 0.28 : 0.34 },
    { rx: w * 0.36, ry: h * 0.28, rot: 0.08, col: cTertiary, alpha: isLight ? 0.18 : 0.22 },
  ];
  orbits.forEach((orb) => {
    ctx.save();
    ctx.rotate(orb.rot);
    ctx.strokeStyle = orb.col;
    ctx.globalAlpha = orb.alpha;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([12, 8]);
    ctx.beginPath();
    ctx.ellipse(0, 0, orb.rx, orb.ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Orbiting glowing satellite node on the ring
    const satA = 0.65;
    const sx = Math.cos(satA) * orb.rx;
    const sy = Math.sin(satA) * orb.ry;
    ctx.globalAlpha = Math.min(1, orb.alpha * 2.2);
    ctx.fillStyle = orb.col;
    ctx.beginPath();
    ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
  ctx.restore();

  // 4. Symmetrical High-Detail PCB / Blockchain Circuit Board Traces radiating left & right
  ctx.save();
  const drawMirroredBus = (points, color, width = 1.8, alpha = 0.42) => {
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.globalAlpha = isLight ? alpha * 0.85 : alpha;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      points.forEach(([ox, oy], idx) => {
        const px = cx + dir * ox * w;
        const py = oy * h;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Microchip terminal ring & glowing pad at the endpoint
      const [ex, ey] = points[points.length - 1];
      const endX = cx + dir * ex * w;
      const endY = ey * h;
      ctx.beginPath();
      ctx.arc(endX, endY, 5.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(endX, endY, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };

  // Upper circuit bus lines
  drawMirroredBus([[0.18, 0.30], [0.27, 0.24], [0.37, 0.24], [0.43, 0.18]], cSecondary, 2.0, 0.45);
  drawMirroredBus([[0.20, 0.32], [0.29, 0.26], [0.39, 0.26], [0.44, 0.21]], cPrimary, 1.4, 0.38);
  drawMirroredBus([[0.12, 0.24], [0.22, 0.16], [0.35, 0.16], [0.41, 0.10]], cTertiary, 1.5, 0.34);

  // Mid horizontal high-tech circuit buses
  drawMirroredBus([[0.25, 0.40], [0.33, 0.40], [0.38, 0.36], [0.44, 0.36]], cPrimary, 2.0, 0.45);
  drawMirroredBus([[0.26, 0.44], [0.35, 0.44], [0.40, 0.48], [0.45, 0.48]], cSecondary, 1.8, 0.42);
  drawMirroredBus([[0.25, 0.47], [0.32, 0.47], [0.36, 0.52], [0.44, 0.52]], cTertiary, 1.4, 0.35);

  // Lower circuit bus lines framing the name & rank ribbon
  drawMirroredBus([[0.20, 0.55], [0.30, 0.61], [0.38, 0.61], [0.43, 0.66]], cSecondary, 2.0, 0.44);
  drawMirroredBus([[0.18, 0.58], [0.27, 0.64], [0.35, 0.64], [0.42, 0.71]], cPrimary, 1.5, 0.38);
  drawMirroredBus([[0.26, 0.72], [0.34, 0.72], [0.39, 0.77], [0.44, 0.77]], cSecondary, 1.6, 0.36);
  drawMirroredBus([[0.28, 0.84], [0.36, 0.84], [0.41, 0.88]], cPrimary, 1.6, 0.4);
  ctx.restore();

  // 5. Subtle Hexagonal Crypto Tech Mesh on outer edges
  drawHexGrid(ctx, 0, 0, w, h, w * 0.044, cSecondary, isLight ? 0.06 : 0.07);

  // 6. Glowing Wireframe Blockchain Cubes in 4 cosmic quadrants
  drawBlockchainCube(ctx, w * 0.13, h * 0.17, w * 0.036, cSecondary, 0.78);
  drawBlockchainCube(ctx, w * 0.87, h * 0.17, w * 0.036, cTertiary, 0.78);
  drawBlockchainCube(ctx, w * 0.12, h * 0.72, w * 0.032, cPrimary, 0.72);
  drawBlockchainCube(ctx, w * 0.88, h * 0.72, w * 0.032, cSecondary, 0.72);

  // 7. Cosmic Constellation Network & Cyber Radar Glow at bottom horizon
  drawConstellationNodes(ctx, w, h, cSecondary, isLight ? 0.25 : 0.34, 555);
  drawCyberRadarRings(ctx, cx, h * 0.89, w * 0.44, h * 0.068, cPrimary, cSecondary, isLight ? 0.35 : 0.5);

  // 8. Rich Universe Starfield & Crisp 4-Point Diamond Stars
  drawStarfield(ctx, w, h, 140, [cPrimary, cSecondary, cTertiary, '#FFFFFF'], 505);
  const starSpots = [
    [0.18, 0.11, 0.015],
    [0.82, 0.11, 0.015],
    [0.24, 0.28, 0.013],
    [0.76, 0.28, 0.013],
    [0.14, 0.47, 0.016],
    [0.86, 0.47, 0.016],
    [0.22, 0.65, 0.014],
    [0.78, 0.65, 0.014],
  ];
  starSpots.forEach(([sx, sy, sz], i) => {
    drawSparkle(ctx, w * sx, h * sy, w * sz, i % 2 === 0 ? '#FFF4C2' : cSecondary);
  });

  ctx.restore();
}

/**
 * Draws the official uploaded Xpr3t brand logo cleanly in:
 * - 'wordmark' (default): User's exact 3D Xpr3t + "Trust, Access & Economic Stake" transparent PNG
 * - 'emblem': User's exact circular metallic/neon Xpr3t emblem transparent PNG
 * - 'both': Circular emblem + 3D wordmark cleanly paired with generous spacing
 */
export function drawXpr3tLogo(ctx, x, y, size, assets, logoMode = 'wordmark', align = 'left', isLightTheme = false) {
  ctx.save();

  const drawTopDarkCurve = (boxLeft, boxRight, boxBottom) => {
    ctx.save();
    const goldStroke = createGoldGradient(ctx, boxLeft, 0, boxRight + size * 1.2, boxBottom + size * 0.3);

    if (align === 'left') {
      // Straight horizontal base under the ENTIRE logo + tagline, then a smooth 3-layer royal swoop up on the right
      const bottomY = boxBottom + size * 0.17;
      const flatEndX = boxRight + size * 0.3;
      const rightEdgeX = flatEndX + size * 0.88;

      const traceLeftWave = (fx, rx, by) => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(rx, 0);
        ctx.bezierCurveTo(
          rx - size * 0.26,
          by * 0.72,
          fx + size * 0.34,
          by,
          fx,
          by
        );
        ctx.lineTo(0, by);
        ctx.closePath();
      };

      const traceLeftEdge = (fx, rx, by) => {
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.bezierCurveTo(
          rx - size * 0.26,
          by * 0.72,
          fx + size * 0.34,
          by,
          fx,
          by
        );
        ctx.lineTo(0, by);
      };

      // Layer 1: Back metallic gold ribbon wave peeking cleanly below & right
      ctx.save();
      ctx.shadowColor = 'rgba(180, 83, 9, 0.22)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 5;
      traceLeftWave(flatEndX + size * 0.08, rightEdgeX + size * 0.18, bottomY + size * 0.08);
      const backGold = ctx.createLinearGradient(0, 0, rightEdgeX + size * 0.18, bottomY + size * 0.08);
      backGold.addColorStop(0, '#B45309');
      backGold.addColorStop(0.45, '#F5C451');
      backGold.addColorStop(0.78, '#FFF1B8');
      backGold.addColorStop(1, '#D97706');
      ctx.fillStyle = backGold;
      ctx.fill();
      ctx.restore();

      // Layer 2: Sleek royal sapphire-blue mid accent wave
      ctx.save();
      traceLeftWave(flatEndX + size * 0.04, rightEdgeX + size * 0.09, bottomY + size * 0.04);
      const midAccent = ctx.createLinearGradient(0, 0, rightEdgeX, bottomY);
      midAccent.addColorStop(0, '#1D4ED8');
      midAccent.addColorStop(0.6, '#38BDF8');
      midAccent.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = midAccent;
      ctx.fill();
      ctx.restore();

      // Layer 3: Main deep royal velvet navy canopy with radial studio sheen
      ctx.save();
      ctx.shadowColor = 'rgba(4, 9, 27, 0.34)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 6;
      traceLeftWave(flatEndX, rightEdgeX, bottomY);
      const navyGrad = ctx.createRadialGradient(
        boxLeft + (boxRight - boxLeft) * 0.48,
        bottomY * 0.44,
        size * 0.08,
        boxLeft + (boxRight - boxLeft) * 0.48,
        bottomY * 0.48,
        rightEdgeX * 0.92
      );
      navyGrad.addColorStop(0, '#102459');
      navyGrad.addColorStop(0.6, '#071230');
      navyGrad.addColorStop(1, '#030818');
      ctx.fillStyle = navyGrad;
      ctx.fill();
      ctx.restore();

      // Subtle clipped gloss sheen & delicate inner champagne-gold pinstripe
      ctx.save();
      traceLeftWave(flatEndX, rightEdgeX, bottomY);
      ctx.clip();
      const gloss = ctx.createLinearGradient(0, 0, rightEdgeX * 0.85, bottomY * 0.7);
      gloss.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
      gloss.addColorStop(0.45, 'rgba(56, 189, 248, 0.06)');
      gloss.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gloss;
      ctx.fillRect(0, 0, rightEdgeX, bottomY);

      ctx.strokeStyle = 'rgba(255, 244, 194, 0.42)';
      ctx.lineWidth = 1.4;
      traceLeftEdge(flatEndX - size * 0.04, rightEdgeX - size * 0.11, bottomY - size * 0.07);
      ctx.stroke();
      ctx.restore();

      // Crisp metallic gold main rim + specular diamond glint on the swoop
      ctx.save();
      traceLeftEdge(flatEndX, rightEdgeX, bottomY);
      ctx.strokeStyle = goldStroke;
      ctx.lineWidth = Math.max(3.6, size * 0.04);
      ctx.stroke();
      drawSparkle(ctx, flatEndX + size * 0.34, bottomY * 0.84, size * 0.16, '#FFF8D6');
      ctx.restore();
    } else {
      // Symmetrical 3-Layer Royal Canopy: straight horizontal base under the full logo, curving smoothly up on both sides
      const cx = (boxLeft + boxRight) / 2;
      const flatHalfW = (boxRight - boxLeft) / 2 + size * 0.3;
      const halfW = flatHalfW + size * 0.78;
      const bottomY = boxBottom + size * 0.16;

      const traceCenterCanopy = (fhw, hw, by) => {
        ctx.beginPath();
        ctx.moveTo(cx - hw, 0);
        ctx.lineTo(cx + hw, 0);
        ctx.bezierCurveTo(cx + hw - size * 0.22, by * 0.72, cx + fhw + size * 0.32, by, cx + fhw, by);
        ctx.lineTo(cx - fhw, by);
        ctx.bezierCurveTo(cx - fhw - size * 0.32, by, cx - hw + size * 0.22, by * 0.72, cx - hw, 0);
        ctx.closePath();
      };

      const traceCenterEdge = (fhw, hw, by) => {
        ctx.beginPath();
        ctx.moveTo(cx + hw, 0);
        ctx.bezierCurveTo(cx + hw - size * 0.22, by * 0.72, cx + fhw + size * 0.32, by, cx + fhw, by);
        ctx.lineTo(cx - fhw, by);
        ctx.bezierCurveTo(cx - fhw - size * 0.32, by, cx - hw + size * 0.22, by * 0.72, cx - hw, 0);
      };

      // Layer 1: Back metallic gold wave
      ctx.save();
      ctx.shadowColor = 'rgba(180, 83, 9, 0.22)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 5;
      traceCenterCanopy(flatHalfW + size * 0.07, halfW + size * 0.16, bottomY + size * 0.075);
      const backGold = ctx.createLinearGradient(cx - halfW, 0, cx + halfW, bottomY);
      backGold.addColorStop(0, '#B45309');
      backGold.addColorStop(0.5, '#FFE89E');
      backGold.addColorStop(1, '#B45309');
      ctx.fillStyle = backGold;
      ctx.fill();
      ctx.restore();

      // Layer 2: Royal sapphire accent wave
      ctx.save();
      traceCenterCanopy(flatHalfW + size * 0.035, halfW + size * 0.08, bottomY + size * 0.038);
      const midBlue = ctx.createLinearGradient(cx - halfW, 0, cx + halfW, 0);
      midBlue.addColorStop(0, '#1D4ED8');
      midBlue.addColorStop(0.5, '#38BDF8');
      midBlue.addColorStop(1, '#1D4ED8');
      ctx.fillStyle = midBlue;
      ctx.fill();
      ctx.restore();

      // Layer 3: Main velvet navy canopy
      ctx.save();
      ctx.shadowColor = 'rgba(4, 9, 27, 0.34)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 6;
      traceCenterCanopy(flatHalfW, halfW, bottomY);
      const navyGrad = ctx.createRadialGradient(cx, bottomY * 0.42, size * 0.08, cx, bottomY * 0.48, halfW);
      navyGrad.addColorStop(0, '#102459');
      navyGrad.addColorStop(0.6, '#071230');
      navyGrad.addColorStop(1, '#030818');
      ctx.fillStyle = navyGrad;
      ctx.fill();
      ctx.restore();

      // Inner champagne pinstripe + gleaming main gold curve rim + center diamond sparkle
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 244, 194, 0.42)';
      ctx.lineWidth = 1.4;
      traceCenterEdge(flatHalfW - size * 0.04, halfW - size * 0.11, bottomY - size * 0.068);
      ctx.stroke();

      traceCenterEdge(flatHalfW, halfW, bottomY);
      ctx.strokeStyle = goldStroke;
      ctx.lineWidth = Math.max(3.6, size * 0.04);
      ctx.stroke();

      drawSparkle(ctx, cx, bottomY, size * 0.16, '#FFF8D6');
      ctx.restore();
    }
    ctx.restore();
  };

  const drawCircleEmblem = (cx, cy, diameter) => {
    const img = assets?.circleLogo;
    if (!img) return;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.shadowColor = isLightTheme ? 'rgba(11, 21, 54, 0.35)' : 'rgba(0, 229, 255, 0.35)';
    ctx.shadowBlur = diameter * 0.16;
    ctx.drawImage(img, cx - diameter / 2, cy - diameter / 2, diameter, diameter);
    ctx.restore();
  };

  const drawWordmarkImg = (wx, wy, targetH, textAlign = 'left') => {
    // Always use crisp dark-background HD wordmark since bright themes now have the royal dark curved canopy!
    const img = assets?.wordmarkLogo;
    if (!img) return;
    const aspect = img.width / img.height;
    const drawH = targetH;
    const drawW = drawH * aspect;
    const drawX = textAlign === 'center' ? wx - drawW / 2 : textAlign === 'right' ? wx - drawW : wx;

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.48)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 2;
    ctx.drawImage(img, drawX, wy, drawW, drawH);
    ctx.restore();
  };

  if (logoMode === 'emblem') {
    const d = size * 1.12;
    const cx = align === 'center' ? x : align === 'right' ? x - d / 2 : x + d / 2;
    if (isLightTheme) drawTopDarkCurve(cx - d / 2, cx + d / 2, y + d);
    drawCircleEmblem(cx, y + d / 2, d);
  } else if (logoMode === 'both') {
    const d = size * 0.96;
    const wmH = size * 0.92;
    const img = assets?.wordmarkLogo;
    const wmW = img ? wmH * (img.width / img.height) : wmH * 2.47;
    const gap = size * 0.18;
    const totalW = d + gap + wmW;
    const startX = align === 'center' ? x - totalW / 2 : align === 'right' ? x - totalW : x;

    if (isLightTheme) drawTopDarkCurve(startX, startX + totalW, y + d);
    drawCircleEmblem(startX + d / 2, y + d / 2, d);
    drawWordmarkImg(startX + d + gap, y + (d - wmH) / 2, wmH, 'left');
  } else {
    const drawH = size * 1.08;
    const img = assets?.wordmarkLogo;
    const drawW = img ? drawH * (img.width / img.height) : drawH * 2.47;
    const drawX = align === 'center' ? x - drawW / 2 : align === 'right' ? x - drawW : x;
    if (isLightTheme) drawTopDarkCurve(drawX, drawX + drawW, y + drawH);
    drawWordmarkImg(x, y, drawH, align);
  }

  ctx.restore();
}

/**
 * Renders the user's uploaded portrait with zoom, pan, enhancement, shape clipping, and optional soft vignette fade.
 */
export function drawUserPortrait(ctx, img, frame, photoOpts = {}) {
  const {
    shape = 'circle', // 'circle' | 'roundedRect' | 'hexagon' | 'diamond' | 'arch' | 'card'
    x,
    y,
    w,
    h,
    radius = 28,
    borderColor = '#00E5FF',
    borderWidth = 5,
    glowColor = 'rgba(0, 229, 255, 0.55)',
    bottomFadeColor = null,
  } = frame;

  const zoom = photoOpts.zoom ?? 1;
  const offsetX = photoOpts.offsetX ?? 0;
  const offsetY = photoOpts.offsetY ?? 0;
  const enhance = photoOpts.enhance ?? true;

  const cx = x + w / 2;
  const cy = y + h / 2;
  const r = Math.min(w, h) / 2;

  const traceShape = () => {
    if (shape === 'circle') {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.closePath();
    } else if (shape === 'hexagon') {
      hexagonPath(ctx, cx, cy, r, -Math.PI / 2);
    } else if (shape === 'diamond') {
      ctx.beginPath();
      ctx.moveTo(cx, y);
      ctx.lineTo(x + w, cy);
      ctx.lineTo(cx, y + h);
      ctx.lineTo(x, cy);
      ctx.closePath();
    } else if (shape === 'arch') {
      ctx.beginPath();
      ctx.arc(cx, y + w / 2, w / 2, Math.PI, 0);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.closePath();
    } else if (shape === 'chamfer') {
      chamferRectPath(ctx, x, y, w, h, radius);
    } else {
      roundRectPath(ctx, x, y, w, h, radius);
    }
  };

  // Back glow
  ctx.save();
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = Math.max(24, w * 0.08);
    ctx.fillStyle = '#081024';
    traceShape();
    ctx.fill();
  }
  ctx.restore();

  // Clipped image
  ctx.save();
  traceShape();
  ctx.clip();

  // Dark studio backdrop inside portrait frame
  const bg = ctx.createRadialGradient(cx, cy * 0.9, r * 0.1, cx, cy, Math.max(w, h) * 0.85);
  bg.addColorStop(0, '#1B2A52');
  bg.addColorStop(1, '#060A18');
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);

  if (img) {
    if (enhance) {
      ctx.filter = 'contrast(1.06) saturate(1.06) brightness(1.03)';
    }
    // Cover-fit image + apply zoom & pan
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let drawW, drawH;
    if (imgRatio > boxRatio) {
      drawH = h * zoom;
      drawW = drawH * imgRatio;
    } else {
      drawW = w * zoom;
      drawH = drawW / imgRatio;
    }
    const dx = cx - drawW / 2 + (offsetX / 100) * (w * 0.45);
    const dy = cy - drawH / 2 + (offsetY / 100) * (h * 0.45);
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.filter = 'none';
  } else {
    // Sleek crypto avatar silhouette placeholder
    ctx.fillStyle = 'rgba(0, 229, 255, 0.14)';
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.18, r * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.72, r * 0.62, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
    ctx.font = `700 ${Math.round(w * 0.065)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('UPLOAD PHOTO', cx, cy + r * 0.42);
  }

  // Optional bottom seamless vignette fade
  if (bottomFadeColor) {
    const fade = ctx.createLinearGradient(0, y + h * 0.62, 0, y + h);
    fade.addColorStop(0, 'rgba(0,0,0,0)');
    fade.addColorStop(1, bottomFadeColor);
    ctx.fillStyle = fade;
    ctx.fillRect(x, y + h * 0.6, w, h * 0.42);
  }
  ctx.restore();

  // Crisp metallic / neon border
  if (borderWidth > 0) {
    ctx.save();
    if (glowColor) {
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 16;
    }
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = borderWidth;
    traceShape();
    ctx.stroke();
    ctx.restore();
  }
}

export function drawFittedText(ctx, text, x, y, maxWidth, fontWeight, maxSize, minSize, fontFamily, align = 'center') {
  let size = maxSize;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  while (size > minSize) {
    ctx.font = `${fontWeight} ${Math.round(size)}px ${fontFamily}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  ctx.fillText(text, x, y);
  return size;
}

export function drawFooterBar(ctx, w, h, footerText, bg = 'rgba(3, 6, 16, 0.95)', accent = '#F5C451', textColor = '#F1F5F9') {
  const barH = Math.round(h * 0.056);
  const barY = h - barH;
  ctx.save();
  ctx.fillStyle = bg;
  ctx.fillRect(0, barY, w, barH);

  // Top hairline border
  ctx.fillStyle = accent;
  ctx.fillRect(0, barY, w, Math.max(2, h * 0.002));

  // Footer message
  ctx.fillStyle = textColor;
  drawFittedText(
    ctx,
    footerText,
    w / 2,
    barY + barH / 2,
    w * 0.9,
    '600',
    Math.round(w * 0.025),
    12,
    '"Montserrat", "Inter", sans-serif',
    'center'
  );
  ctx.restore();
}

/**
 * Soft glowing congratulatory celebration bokeh orbs (champagne gold, cyan, warm white).
 * Keeps center clean when mode === 'margins' or rises from bottom when mode === 'rising'.
 */
export function drawCelebrationBokeh(
  ctx,
  w,
  h,
  count = 26,
  colors = ['#FFE89E', '#F5C451', '#00E5FF', '#FFFFFF'],
  seed = 777,
  mode = 'margins',
  isLight = false
) {
  const rand = seededRandom(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    let x, y;
    if (mode === 'rising') {
      x = w * (0.04 + rand() * 0.92);
      y = h * (0.52 + rand() * 0.42);
    } else {
      const onLeft = i % 2 === 0;
      x = onLeft ? w * (0.03 + rand() * 0.24) : w * (0.73 + rand() * 0.24);
      y = h * (0.06 + rand() * 0.84);
    }
    const r = w * (0.008 + rand() * 0.026);
    const col = colors[Math.floor(rand() * colors.length)];
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(0.55, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = isLight ? 0.14 + rand() * 0.18 : 0.09 + rand() * 0.16;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Subtle crisp bokeh rim ring on select orbs
    if (rand() > 0.6) {
      ctx.globalAlpha = isLight ? 0.24 + rand() * 0.18 : 0.14 + rand() * 0.12;
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Refined golden celebratory firework / starburst burst for gala achievement posters.
 */
export function drawFireworkBurst(ctx, cx, cy, radius, color = '#F5C451', rays = 18, alpha = 0.48) {
  ctx.save();
  ctx.translate(cx, cy);

  // Soft warm core glow
  const core = ctx.createRadialGradient(0, 0, 1, 0, 0, radius * 0.55);
  core.addColorStop(0, color);
  core.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha * 0.45;
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.55, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.fillStyle = '#FFF8D6';
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const isLong = i % 2 === 0;
    const innerR = radius * (isLong ? 0.16 : 0.28);
    const outerR = radius * (isLong ? 1.0 : 0.68);
    ctx.globalAlpha = alpha * (isLong ? 0.95 : 0.65);
    ctx.lineWidth = isLong ? 1.8 : 1.1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
    ctx.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
    ctx.stroke();

    if (isLong) {
      ctx.globalAlpha = Math.min(1, alpha * 1.4);
      ctx.beginPath();
      ctx.arc(Math.cos(a) * (outerR + 3), Math.sin(a) * (outerR + 3), 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/**
 * Diagonal iridescent glass/crystal prism light refraction streaks.
 */
export function drawPrismRefractions(ctx, w, h, color1 = '#F5C451', color2 = '#00E5FF', alpha = 0.12) {
  ctx.save();
  const bands = [
    { x1: -0.1, y1: 0.22, x2: 0.62, y2: -0.05, width: 0.055, col: color1 },
    { x1: -0.05, y1: 0.34, x2: 0.78, y2: 0.02, width: 0.022, col: color2 },
    { x1: 0.22, y1: 1.05, x2: 1.08, y2: 0.58, width: 0.06, col: color2 },
    { x1: 0.36, y1: 1.08, x2: 1.12, y2: 0.72, width: 0.026, col: color1 },
  ];
  bands.forEach((b) => {
    const g = ctx.createLinearGradient(b.x1 * w, b.y1 * h, b.x2 * w, b.y2 * h);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, b.col);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = g;
    ctx.lineWidth = w * b.width;
    ctx.beginPath();
    ctx.moveTo(b.x1 * w, b.y1 * h);
    ctx.lineTo(b.x2 * w, b.y2 * h);
    ctx.stroke();
  });
  ctx.restore();
}

/**
 * Stepped Art-Deco Double Geometric Gold Border with Corner Diamond Medallions.
 */
export function drawArtDecoBorder(ctx, x, y, w, h, goldStyle, accentColor = '#00E5FF', isLight = false) {
  ctx.save();
  // Outer crisp rectangle
  ctx.strokeStyle = goldStyle;
  ctx.lineWidth = 3.2;
  ctx.shadowColor = isLight ? 'rgba(180, 83, 9, 0.22)' : 'rgba(245, 196, 81, 0.42)';
  ctx.shadowBlur = 12;
  ctx.strokeRect(x, y, w, h);

  // Inner inset hairline
  const inset = 11;
  ctx.shadowBlur = 0;
  ctx.strokeStyle = accentColor;
  ctx.globalAlpha = isLight ? 0.38 : 0.48;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x + inset, y + inset, w - inset * 2, h - inset * 2);

  // Art-Deco stepped corner squares + diamond studs
  ctx.globalAlpha = 1;
  ctx.strokeStyle = goldStyle;
  ctx.fillStyle = goldStyle;
  const s = 26;
  const corners = [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1],
  ];
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.lineWidth = 2.4;
    ctx.strokeRect(
      dx > 0 ? cx : cx - s,
      dy > 0 ? cy : cy - s,
      s,
      s
    );
    // Center diamond stud inside each Art-Deco corner box
    const mx = cx + dx * (s * 0.5);
    const my = cy + dy * (s * 0.5);
    const d = 5.5;
    ctx.beginPath();
    ctx.moveTo(mx, my - d);
    ctx.lineTo(mx + d, my);
    ctx.lineTo(mx, my + d);
    ctx.lineTo(mx - d, my);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();
}

/**
 * Classic Luxury Award-Plaque Border with Concave Scalloped Corners & Corner Rosette Studs.
 */
export function drawPlaqueScallopBorder(ctx, x, y, w, h, cut, goldStyle, accentColor = '#F5C451', isLight = false) {
  const traceScallop = (ox, oy, ow, oh, r) => {
    ctx.beginPath();
    ctx.moveTo(ox + r, oy);
    ctx.lineTo(ox + ow - r, oy);
    ctx.arc(ox + ow, oy, r, Math.PI, Math.PI * 0.5, true);
    ctx.lineTo(ox + ow, oy + oh - r);
    ctx.arc(ox + ow, oy + oh, r, -Math.PI * 0.5, Math.PI, true);
    ctx.lineTo(ox + r, oy + oh);
    ctx.arc(ox, oy + oh, r, 0, -Math.PI * 0.5, true);
    ctx.lineTo(ox, oy + r);
    ctx.arc(ox, oy, r, Math.PI * 0.5, 0, true);
    ctx.closePath();
  };

  ctx.save();
  // Outer scalloped luxury plaque frame
  traceScallop(x, y, w, h, cut);
  ctx.strokeStyle = goldStyle;
  ctx.lineWidth = 3.6;
  ctx.shadowColor = isLight ? 'rgba(180, 83, 9, 0.2)' : 'rgba(251, 191, 36, 0.48)';
  ctx.shadowBlur = 14;
  ctx.stroke();

  // Inner concentric scalloped hairline
  ctx.shadowBlur = 0;
  const pad = 11;
  traceScallop(x + pad, y + pad, w - pad * 2, h - pad * 2, Math.max(12, cut - 4));
  ctx.strokeStyle = accentColor;
  ctx.globalAlpha = isLight ? 0.5 : 0.6;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Golden rosette studs nestled in the 4 scalloped corners
  ctx.globalAlpha = 1;
  ctx.fillStyle = goldStyle;
  const studs = [
    [x + cut * 0.42, y + cut * 0.42],
    [x + w - cut * 0.42, y + cut * 0.42],
    [x + cut * 0.42, y + h - cut * 0.42],
    [x + w - cut * 0.42, y + h - cut * 0.42],
  ];
  studs.forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFF8D6';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(sx, sy, 8.5, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();
}

/**
 * Adds subtle, high-craft background detailing INSIDE a clipped Rank / Achievement plaque
 * (works for both bright & dark themes while preserving razor-sharp foreground text contrast).
 * Variants: 'royal' | 'cyber' | 'diamond'
 */
export function drawRankCardBackdrop(ctx, x, y, w, h, theme, variant = 'royal') {
  const cPrimary = theme?.primary || '#F5C451';
  const cSecondary = theme?.secondary || '#00E5FF';
  const isLight = Boolean(theme?.isLight);

  ctx.save();

  // 1. Subtle Top-to-Bottom Metallic Velvet Depth & Center Soft Spotlight
  const centerGlow = ctx.createRadialGradient(
    x + w * 0.5,
    y + h * 0.52,
    w * 0.04,
    x + w * 0.5,
    y + h * 0.52,
    w * 0.62
  );
  centerGlow.addColorStop(0, isLight ? 'rgba(245, 196, 81, 0.14)' : 'rgba(245, 196, 81, 0.12)');
  centerGlow.addColorStop(0.55, isLight ? 'rgba(56, 189, 248, 0.06)' : 'rgba(0, 229, 255, 0.05)');
  centerGlow.addColorStop(1, 'rgba(2, 6, 18, 0.28)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(x, y, w, h);

  // 2. Top-edge polished trophy glass bevel sheen
  const sheen = ctx.createLinearGradient(x, y, x, y + h * 0.36);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.09)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(x, y, w, h * 0.36);

  // 3. Variant-specific low-contrast luxury texture (keeps center text 100% readable)
  if (variant === 'cyber') {
    // Micro-hexagonal tech grid inside the rank card
    drawHexGrid(ctx, x, y, w, h, Math.max(14, h * 0.13), cSecondary, 0.07);

    // Symmetrical fine PCB micro-traces hugging left & right outer edges
    ctx.strokeStyle = cSecondary;
    ctx.fillStyle = cSecondary;
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 1.2;
    for (const dir of [-1, 1]) {
      const startX = dir < 0 ? x : x + w;
      const midX = startX - dir * w * 0.09;
      const endX = startX - dir * w * 0.14;
      ctx.beginPath();
      ctx.moveTo(startX, y + h * 0.32);
      ctx.lineTo(midX, y + h * 0.32);
      ctx.lineTo(endX, y + h * 0.44);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(endX, y + h * 0.44, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(startX, y + h * 0.72);
      ctx.lineTo(midX, y + h * 0.72);
      ctx.lineTo(endX, y + h * 0.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(endX, y + h * 0.6, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 'diamond') {
    // Diagonal brushed metallic facet bands
    ctx.save();
    for (let i = -2; i <= 5; i++) {
      const bx = x + (i / 5) * w;
      const bandGrad = ctx.createLinearGradient(bx, y, bx + h * 0.9, y + h);
      bandGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      bandGrad.addColorStop(0.5, i % 2 === 0 ? 'rgba(245, 196, 81, 0.07)' : 'rgba(56, 189, 248, 0.06)');
      bandGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bandGrad;
      ctx.beginPath();
      ctx.moveTo(bx, y);
      ctx.lineTo(bx + w * 0.09, y);
      ctx.lineTo(bx + w * 0.09 - h * 0.55, y + h);
      ctx.lineTo(bx - h * 0.55, y + h);
      ctx.closePath();
      ctx.fill();
    }
    // Crisp left/right diamond accent chevrons
    ctx.strokeStyle = cPrimary;
    ctx.globalAlpha = 0.26;
    ctx.lineWidth = 1.4;
    for (const dir of [-1, 1]) {
      const cx = dir < 0 ? x + w * 0.055 : x + w * 0.945;
      const cy = y + h * 0.5;
      ctx.beginPath();
      ctx.moveTo(cx - dir * 7, cy - 12);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx - dir * 7, cy + 12);
      ctx.stroke();
    }
    ctx.restore();
  } else {
    // 'royal': Subtle radial victory light rays + delicate horizontal accent bars + edge micro-stars
    ctx.save();
    const rcx = x + w * 0.5;
    const rcy = y + h * 0.55;
    for (let i = 0; i < 16; i++) {
      const a1 = (i / 16) * Math.PI * 2;
      const a2 = a1 + Math.PI / 32;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 196, 81, 0.055)' : 'rgba(255, 255, 255, 0.03)';
      ctx.beginPath();
      ctx.moveTo(rcx, rcy);
      ctx.arc(rcx, rcy, Math.max(w, h) * 0.72, a1, a2);
      ctx.closePath();
      ctx.fill();
    }
    // Fine diagonal corner pinstripe accents on far left & right
    ctx.strokeStyle = cPrimary;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 12);
    ctx.lineTo(x + 34, y + 12);
    ctx.moveTo(x + 12, y + 12);
    ctx.lineTo(x + 12, y + 32);
    ctx.moveTo(x + 12, y + h - 12);
    ctx.lineTo(x + 34, y + h - 12);
    ctx.moveTo(x + 12, y + h - 12);
    ctx.lineTo(x + 12, y + h - 32);
    ctx.stroke();

    // Subtle micro-sparkles along outer side edges (away from text)
    ctx.globalAlpha = 0.55;
    drawSparkle(ctx, x + w * 0.075, y + h * 0.24, Math.max(5, h * 0.045), '#FFF4C2');
    drawSparkle(ctx, x + w * 0.89, y + h * 0.78, Math.max(5, h * 0.042), cSecondary);
    ctx.restore();
  }

  // 4. Subtle dark contrast vignette right behind center text so foreground text pops crisply
  const textBack = ctx.createRadialGradient(
    x + w * 0.5,
    y + h * 0.52,
    w * 0.08,
    x + w * 0.5,
    y + h * 0.52,
    w * 0.45
  );
  textBack.addColorStop(0, 'rgba(3, 8, 24, 0.34)');
  textBack.addColorStop(1, 'rgba(3, 8, 24, 0)');
  ctx.fillStyle = textBack;
  ctx.fillRect(x, y, w, h);

  ctx.restore();
}
