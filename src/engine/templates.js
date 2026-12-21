import { THEMES } from '../data/presets';
import {
  chamferRectPath,
  createBrandGradient,
  createGoldCyberGradient,
  createGoldGradient,
  createSilverGradient,
  drawArtDecoBorder,
  drawBlockchainCube,
  drawCelebrationBokeh,
  drawCircuitLines,
  drawConstellationNodes,
  drawCornerFiligree,
  drawCosmicCryptoUniverse,
  drawCryptoCoin,
  drawCyberRadarRings,
  drawDottedWorldMap,
  drawFireworkBurst,
  drawFittedText,
  drawFloralWreath,
  drawFooterBar,
  drawGoldConfettiRibbons,
  drawGoldenAmbientWash,
  drawGoldenCrown,
  drawHexGrid,
  drawLaurelWreath,
  drawPlaqueScallopBorder,
  drawPrismRefractions,
  drawRankCardBackdrop,
  drawSparkle,
  drawSpotlightBeams,
  drawStarfield,
  drawUserPortrait,
  drawWings,
  drawXpr3tLogo,
  hexagonPath,
  roundRectPath,
} from './drawingPrimitives';

function getTheme(themeId) {
  return THEMES.find((th) => th.id === themeId) || THEMES[0];
}

function getThemeGold(ctx, x0, y0, x1, y1, theme) {
  if (!theme.isLight) return createGoldGradient(ctx, x0, y0, x1, y1);
  // Rich high-contrast royal bronze-gold for bright yellow / pearl backgrounds
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, '#78350F');
  g.addColorStop(0.35, '#B45309');
  g.addColorStop(0.65, '#D97706');
  g.addColorStop(1, '#78350F');
  return g;
}

function getThemePalette(theme) {
  return theme.isLight
    ? [theme.primary, theme.secondary, theme.tertiary, theme.textAccent]
    : [theme.primary, theme.secondary, theme.tertiary, '#FFFFFF'];
}

function fillThemeBackdrop(ctx, w, h, theme, mode = 'linear') {
  if (mode === 'radial') {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.4, w * 0.05, w * 0.5, h * 0.5, Math.max(w, h) * 0.82);
    bg.addColorStop(0, theme.bg2);
    bg.addColorStop(0.55, theme.bg1);
    bg.addColorStop(1, theme.bg3);
    ctx.fillStyle = bg;
  } else {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, theme.bg1);
    bg.addColorStop(0.5, theme.bg2);
    bg.addColorStop(1, theme.bg3);
    ctx.fillStyle = bg;
  }
  ctx.fillRect(0, 0, w, h);
}

function normalizeData(data) {
  const name = (data.name || 'MR. MANAV').trim().toUpperCase();
  const displayName = (data.name || 'Mr. Manav').trim();
  const rank = (data.rank || 'XPR3T MANAGER RANK').trim().toUpperCase();
  const displayRank = (data.rank || 'XPR3T Manager rank').trim();
  const subtitle = (data.subtitle || 'OFFICIAL RANK ACHIEVEMENT').trim().toUpperCase();
  const congrats = (data.congrats || 'CONGRATULATIONS').trim().toUpperCase();
  const footer =
    data.footer && data.footer.trim().length > 0
      ? data.footer.trim()
      : `Congratulations to ${displayName} for achieving ${displayRank}.`;
  return { name, displayName, rank, displayRank, subtitle, congrats, footer };
}

/**
 * Helper: renders rank text across 1 or 2 crisp lines depending on length,
 * with clean non-overlapping vertical spacing, and returns measured bounds
 * so decorative wings never overlap text.
 */
function drawRankLines(
  ctx,
  rank,
  cx,
  cy,
  maxW,
  maxFontSize,
  fillStyle,
  fontFamily = '"Orbitron", "Montserrat", sans-serif',
  align = 'center',
  options = {}
) {
  const words = rank.split(/\s+/).filter(Boolean);
  const { wingReserve = 0 } = options;

  ctx.save();
  ctx.fillStyle = fillStyle;

  if (words.length >= 2 && (rank.length > 13 || wingReserve > 0)) {
    // When wings flank line 1, prefer putting the shorter prefix (e.g. "XPR3T") on line 1 if 3+ words
    let line1, line2;
    if (wingReserve > 0 && words.length >= 3 && words[0].length <= 8) {
      line1 = words[0];
      line2 = words.slice(1).join(' ');
    } else {
      const mid = Math.ceil(words.length / 2);
      line1 = words.slice(0, mid).join(' ');
      line2 = words.slice(mid).join(' ');
    }

    const line1MaxW = Math.max(80, maxW - wingReserve * 2);
    // Compute best font sizes for each line
    const measureFit = (text, capW, startSize) => {
      let s = startSize;
      while (s > 18) {
        ctx.font = `900 ${Math.round(s)}px ${fontFamily}`;
        if (ctx.measureText(text).width <= capW) break;
        s -= 2;
      }
      return { size: s, width: ctx.measureText(text).width };
    };

    const m1 = measureFit(line1, line1MaxW, maxFontSize);
    const m2 = measureFit(line2, maxW, maxFontSize);
    const gap = Math.max(m1.size, m2.size) * 0.56;
    const y1 = cy - gap;
    const y2 = cy + gap;

    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${Math.round(m1.size)}px ${fontFamily}`;
    ctx.fillText(line1, cx, y1);

    ctx.font = `900 ${Math.round(m2.size)}px ${fontFamily}`;
    ctx.fillText(line2, cx, y2);

    ctx.restore();
    return { line1Width: m1.width, line1Y: y1, line2Width: m2.width, line2Y: y2, fontSize: m1.size };
  }

  const lineMaxW = Math.max(80, maxW - wingReserve * 2);
  const s = drawFittedText(ctx, rank, cx, cy, lineMaxW, '900', maxFontSize, 20, fontFamily, align);
  ctx.font = `900 ${Math.round(s)}px ${fontFamily}`;
  const width = ctx.measureText(rank).width;
  ctx.restore();
  return { line1Width: width, line1Y: cy, line2Width: 0, line2Y: cy, fontSize: s };
}

// ============================================================================
// DESIGN 1: ROYAL GOLD & CYBER ELITE (Reference-Inspired Signature)
// ============================================================================
function renderRoyalGoldCyber(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isTall = h / w > 1.4;

  fillThemeBackdrop(ctx, w, h, theme, 'linear');

  drawDottedWorldMap(ctx, w * 0.32, h * 0.03, w * 0.65, h * 0.32, theme.secondary, theme.isLight ? 0.24 : 0.17);
  drawSpotlightBeams(ctx, w, h, theme.beam1, theme.beam2);
  drawCircuitLines(ctx, w, h, theme.secondary, theme.isLight ? 0.24 : 0.16, 17);
  drawCelebrationBokeh(ctx, w, h, 24, getThemePalette(theme), 107, 'rising', theme.isLight);
  drawGoldConfettiRibbons(ctx, w, h, 14, 111, getThemePalette(theme));
  drawStarfield(ctx, w, h, 85, getThemePalette(theme), 101);

  // Signature Diagonal Metallic Gold Beams
  ctx.save();
  const goldGrad = getThemeGold(ctx, w * 0.2, 0, w, h * 0.8, theme);
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = w * 0.048;
  ctx.beginPath();
  ctx.moveTo(w * 0.96, -h * 0.05);
  ctx.lineTo(w * 0.25, h * 0.56);
  ctx.lineTo(w * 0.58, h * 0.88);
  ctx.lineTo(w * 1.06, h * 0.44);
  ctx.stroke();

  ctx.lineWidth = w * 0.008;
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.moveTo(w * 0.84, -h * 0.05);
  ctx.lineTo(w * 0.18, h * 0.54);
  ctx.stroke();
  ctx.restore();

  // Unique Border: Royal Art-Deco Stepped Double Gold Frame
  drawArtDecoBorder(
    ctx,
    w * 0.026,
    h * 0.02,
    w * 0.948,
    h * 0.902,
    getThemeGold(ctx, 0, 0, w, h, theme),
    theme.secondary,
    theme.isLight
  );

  // Golden radial aura behind portrait
  const px = w * 0.465;
  const py = isTall ? h * 0.17 : h * 0.145;
  const pw = w * 0.475;
  const ph = isTall ? h * 0.475 : h * 0.56;

  const aura = ctx.createRadialGradient(px + pw * 0.5, py + ph * 0.42, pw * 0.05, px + pw * 0.5, py + ph * 0.45, pw * 0.85);
  aura.addColorStop(0, 'rgba(255, 224, 130, 0.55)');
  aura.addColorStop(0.5, 'rgba(245, 196, 81, 0.14)');
  aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, w, h);

  // Laurel wreath peeking left of portrait
  drawLaurelWreath(ctx, px + pw * 0.25, py + ph * 0.52, pw * 0.54, '#E8BA4A', 'left');

  // Top-left Xpr3t Brand Logo (neatly inside Art-Deco frame)
  drawXpr3tLogo(ctx, w * 0.064, h * 0.044, w * 0.106, assets, data.logoMode, 'left', theme.isLight);

  // Header block on top-left
  ctx.save();
  ctx.fillStyle = theme.textAccent;
  drawFittedText(ctx, t.subtitle, w * 0.064, h * (isTall ? 0.15 : 0.182), w * 0.41, '700', w * 0.024, 12, '"Montserrat", sans-serif', 'left');
  ctx.fillStyle = theme.textMuted;
  drawFittedText(ctx, 'LEADERSHIP RECOGNITION', w * 0.064, h * (isTall ? 0.173 : 0.21), w * 0.4, '600', w * 0.018, 10, '"Montserrat", sans-serif', 'left');

  // Congratulations Ribbon (anchored cleanly inside Art-Deco border)
  const ribY = h * (isTall ? 0.195 : 0.234);
  const ribH = h * 0.048;
  ctx.fillStyle = theme.cardBg1;
  ctx.beginPath();
  ctx.moveTo(w * 0.028, ribY);
  ctx.lineTo(w * 0.475, ribY);
  ctx.lineTo(w * 0.435, ribY + ribH);
  ctx.lineTo(w * 0.028, ribY + ribH);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#F5C451';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = createGoldGradient(ctx, 0, ribY, w * 0.45, ribY + ribH);
  drawFittedText(ctx, t.congrats, w * 0.064, ribY + ribH / 2, w * 0.36, '800', w * 0.035, 16, '"Montserrat", sans-serif', 'left');
  drawSparkle(ctx, w * 0.46, ribY, w * 0.024, '#FFF4C2');
  drawSparkle(ctx, px + pw * 0.85, py + 12, w * 0.018, '#FFF4C2');
  ctx.restore();

  // User Portrait on right
  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'arch',
      x: px,
      y: py,
      w: pw,
      h: ph,
      radius: 26,
      borderColor: createGoldGradient(ctx, px, py, px + pw, py + ph),
      borderWidth: 5,
      glowColor: 'rgba(245, 196, 81, 0.45)',
      bottomFadeColor: theme.fadeColor,
    },
    data.photoOpts
  );

  // Floating 3D Crypto Coins & Blockchain Cubes (tucked comfortably inside Art-Deco border)
  drawBlockchainCube(ctx, w * 0.14, h * 0.36, w * 0.032, theme.secondary, 0.85);
  drawBlockchainCube(ctx, w * 0.86, h * 0.84, w * 0.048, theme.secondary, 0.9);
  drawCryptoCoin(ctx, w * 0.16, h * 0.51, w * 0.054, '₿', -0.22, 'gold');
  drawCryptoCoin(ctx, w * 0.085, h * 0.41, w * 0.038, 'Ξ', 0.18, 'gold');
  drawCryptoCoin(ctx, w * 0.91, h * 0.31, w * 0.042, 'X', 0.25, 'gold');
  drawCryptoCoin(ctx, w * 0.88, h * 0.69, w * 0.046, 'Ξ', -0.2, 'gold');
  drawCryptoCoin(ctx, w * 0.67, h * 0.77, w * 0.043, '₿', 0.22, 'gold');

  // Skewed Metallic Name Banner (anchored cleanly inside Art-Deco border)
  const nameY = h * (isTall ? 0.625 : 0.605);
  const nameH = h * 0.076;
  ctx.save();
  ctx.fillStyle = theme.cardBg1;
  ctx.beginPath();
  ctx.moveTo(w * 0.028, nameY);
  ctx.lineTo(w * 0.58, nameY);
  ctx.lineTo(w * 0.52, nameY + nameH);
  ctx.lineTo(w * 0.028, nameY + nameH);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = createGoldGradient(ctx, 0, nameY, w * 0.58, nameY + nameH);
  ctx.lineWidth = 3.2;
  ctx.stroke();

  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 12;
  ctx.fillStyle = createGoldGradient(ctx, 0, nameY, 0, nameY + nameH);
  drawFittedText(ctx, t.name, w * 0.064, nameY + nameH / 2, w * 0.44, '900', w * 0.064, 22, '"Montserrat", sans-serif', 'left');
  ctx.restore();

  // Bottom-Left Rank Shield Panel (cleanly inside bottom Art-Deco border)
  const rankBoxY = h * (isTall ? 0.722 : 0.702);
  const rankBoxH = h * (isTall ? 0.182 : 0.202);
  ctx.save();
  ctx.fillStyle = theme.cardBg1;
  ctx.beginPath();
  ctx.moveTo(w * 0.052, rankBoxY);
  ctx.lineTo(w * 0.64, rankBoxY);
  ctx.lineTo(w * 0.56, rankBoxY + rankBoxH);
  ctx.lineTo(w * 0.052, rankBoxY + rankBoxH);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, w * 0.052, rankBoxY, w * 0.588, rankBoxH, theme, 'royal');
  ctx.restore();
  ctx.strokeStyle = createGoldGradient(ctx, w * 0.052, rankBoxY, w * 0.64, rankBoxY + rankBoxH);
  ctx.lineWidth = 2.8;
  ctx.stroke();

  const rCenterX = w * 0.31;
  ctx.fillStyle = '#E2E8F0';
  drawFittedText(ctx, 'FOR ACHIEVING', rCenterX, rankBoxY + rankBoxH * 0.18, w * 0.44, '700', w * 0.026, 12, '"Montserrat", sans-serif', 'center');

  const wingW = w * 0.082;
  const wingPad = w * 0.016;
  ctx.shadowColor = 'rgba(245, 196, 81, 0.45)';
  ctx.shadowBlur = 14;
  const rankMetrics = drawRankLines(
    ctx,
    t.rank,
    rCenterX,
    rankBoxY + rankBoxH * 0.62,
    w * 0.46,
    w * 0.056,
    createGoldGradient(ctx, 0, rankBoxY + rankBoxH * 0.32, 0, rankBoxY + rankBoxH * 0.92),
    '"Montserrat", sans-serif',
    'center',
    { wingReserve: wingW + wingPad }
  );

  // Wings dynamically positioned strictly OUTSIDE line 1 text — zero overlap!
  ctx.shadowBlur = 6;
  drawWings(
    ctx,
    rCenterX,
    rankMetrics.line1Y,
    rankMetrics.line1Width / 2 + wingPad,
    wingW,
    w * 0.048,
    createGoldGradient(ctx, 0, rankBoxY, w * 0.6, rankBoxY + rankBoxH)
  );
  drawSparkle(ctx, w * 0.04, rankBoxY, w * 0.022, '#FFF4C2');
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 2: NEON GENESIS PORTAL (Pure Xpr3t Brand Colors)
// ============================================================================
function renderNeonGenesisPortal(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isSquare = h / w <= 1.05;

  fillThemeBackdrop(ctx, w, h, theme, 'radial');

  drawDottedWorldMap(ctx, w * 0.05, h * 0.08, w * 0.9, h * 0.36, theme.secondary, theme.isLight ? 0.22 : 0.24);
  drawGoldenAmbientWash(ctx, w, h, 0.24);
  drawSpotlightBeams(ctx, w, h, theme.beam1, theme.beam2);
  drawConstellationNodes(ctx, w, h, theme.secondary, theme.isLight ? 0.24 : 0.3, 211);
  drawCelebrationBokeh(ctx, w, h, 22, getThemePalette(theme), 215, 'margins', theme.isLight);
  drawGoldConfettiRibbons(ctx, w, h, 14, 212, getThemePalette(theme));
  drawFireworkBurst(ctx, w * 0.16, h * 0.14, w * 0.095, theme.primary, 16, theme.isLight ? 0.42 : 0.45);
  drawFireworkBurst(ctx, w * 0.84, h * 0.14, w * 0.095, theme.secondary, 16, theme.isLight ? 0.4 : 0.42);
  drawStarfield(ctx, w, h, 100, getThemePalette(theme), 202);
  drawCyberRadarRings(ctx, w * 0.5, h * 0.86, w * 0.44, h * 0.08, theme.primary, theme.secondary, theme.isLight ? 0.38 : 0.55);

  // Unique Border: Portal Arch-Cornered Neon-Gold Energy Frame
  ctx.save();
  roundRectPath(ctx, w * 0.03, h * 0.022, w * 0.94, h * 0.898, 36);
  ctx.strokeStyle = theme.isLight ? getThemeGold(ctx, 0, 0, w, h, theme) : createGoldCyberGradient(ctx, 0, 0, w, h);
  ctx.lineWidth = 3.4;
  ctx.shadowColor = theme.isLight ? 'rgba(29, 78, 216, 0.22)' : 'rgba(0, 229, 255, 0.38)';
  ctx.shadowBlur = 14;
  ctx.stroke();

  ctx.shadowBlur = 0;
  roundRectPath(ctx, w * 0.044, h * 0.034, w * 0.912, h * 0.874, 28);
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = theme.isLight ? 0.5 : 0.6;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Glowing top & bottom center portal diamond nodes on the border
  ctx.globalAlpha = 1;
  ctx.fillStyle = theme.primary;
  const drawBorderDiamond = (dx, dy, sz) => {
    ctx.beginPath();
    ctx.moveTo(dx, dy - sz);
    ctx.lineTo(dx + sz * 1.4, dy);
    ctx.lineTo(dx, dy + sz);
    ctx.lineTo(dx - sz * 1.4, dy);
    ctx.closePath();
    ctx.fill();
  };
  drawBorderDiamond(w * 0.5, h * 0.022, 6);
  drawBorderDiamond(w * 0.5, h * 0.92, 6);

  // Floating holographic achievement chevrons (>>> / <<<) flanking the portal
  ctx.strokeStyle = theme.secondary;
  ctx.lineWidth = 2.2;
  for (const dir of [-1, 1]) {
    for (let c = 0; c < 3; c++) {
      ctx.globalAlpha = 0.25 + c * 0.22;
      const chX = w * 0.5 + dir * (w * 0.33 + c * w * 0.022);
      const chY = h * (isSquare ? 0.46 : 0.445);
      ctx.beginPath();
      ctx.moveTo(chX - dir * 10, chY - 14);
      ctx.lineTo(chX, chY);
      ctx.lineTo(chX - dir * 10, chY + 14);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Floating glowing blockchain cubes & gold coins (neatly inside portal frame)
  drawBlockchainCube(ctx, w * 0.135, h * 0.26, w * 0.04, theme.secondary, 0.85);
  drawBlockchainCube(ctx, w * 0.865, h * 0.26, w * 0.04, theme.tertiary, 0.85);
  drawCryptoCoin(ctx, w * 0.13, h * 0.6, w * 0.038, '₿', -0.22, 'gold');
  drawCryptoCoin(ctx, w * 0.87, h * 0.6, w * 0.038, 'Ξ', 0.22, 'gold');

  // Top centered Xpr3t Logo (neatly inside portal top border)
  drawXpr3tLogo(ctx, w * 0.5, h * 0.046, w * 0.106, assets, data.logoMode, 'center', theme.isLight);

  // Header
  ctx.fillStyle = theme.textAccent;
  drawFittedText(ctx, t.subtitle, w * 0.5, h * (isSquare ? 0.185 : 0.165), w * 0.8, '700', w * 0.026, 13, '"Orbitron", sans-serif', 'center');
  ctx.fillStyle = getThemeGold(ctx, w * 0.2, 0, w * 0.8, 0, theme);
  drawFittedText(ctx, t.congrats, w * 0.5, h * (isSquare ? 0.23 : 0.208), w * 0.82, '900', w * 0.054, 22, '"Montserrat", sans-serif', 'center');

  // Circular Neon + Metallic Gold Portal Frame around portrait + concentric warp aura ripples
  const pSize = Math.min(w * 0.5, h * (isSquare ? 0.365 : 0.355));
  const cx = w * 0.5;
  const cy = h * (isSquare ? 0.46 : 0.445);

  ctx.save();
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, pSize * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 0.12;
  ctx.beginPath();
  ctx.arc(cx, cy, pSize * 0.84, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.strokeStyle = createGoldCyberGradient(ctx, cx - pSize * 0.6, cy + pSize * 0.6, cx + pSize * 0.6, cy - pSize * 0.6);
  ctx.lineWidth = 4.5;
  ctx.shadowColor = '#F5C451';
  ctx.shadowBlur = 24;
  ctx.beginPath();
  ctx.arc(cx, cy, pSize * 0.57, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([18, 12]);
  ctx.strokeStyle = 'rgba(245, 196, 81, 0.72)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, pSize * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'circle',
      x: cx - pSize / 2,
      y: cy - pSize / 2,
      w: pSize,
      h: pSize,
      borderColor: createGoldGradient(ctx, cx - pSize / 2, cy - pSize / 2, cx + pSize / 2, cy + pSize / 2),
      borderWidth: 8,
      glowColor: 'rgba(245, 196, 81, 0.55)',
    },
    data.photoOpts
  );

  // Name Plate
  const nameY = h * (isSquare ? 0.705 : 0.695);
  ctx.save();
  ctx.shadowColor = theme.isLight ? 'rgba(0, 0, 0, 0.12)' : 'rgba(245, 196, 81, 0.45)';
  ctx.shadowBlur = 14;
  ctx.fillStyle = theme.isLight ? theme.textMain : createGoldGradient(ctx, w * 0.15, nameY - 30, w * 0.85, nameY + 30);
  drawFittedText(ctx, t.name, w * 0.5, nameY, w * 0.86, '900', w * 0.072, 26, '"Montserrat", sans-serif', 'center');
  ctx.restore();

  // Glowing Gold-Cyber Rank Pill
  const pillW = w * 0.78;
  const pillH = h * 0.13;
  const pillX = (w - pillW) / 2;
  const pillY = h * (isSquare ? 0.76 : 0.75);

  ctx.save();
  roundRectPath(ctx, pillX, pillY, pillW, pillH, 22);
  const pillBg = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
  pillBg.addColorStop(0, theme.cardBg1);
  pillBg.addColorStop(1, theme.cardBg2);
  ctx.fillStyle = pillBg;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, pillX, pillY, pillW, pillH, theme, 'cyber');
  ctx.restore();
  ctx.strokeStyle = createGoldCyberGradient(ctx, pillX, pillY, pillX + pillW, pillY + pillH);
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#FFE38E';
  drawFittedText(ctx, 'FOR ACHIEVING', w * 0.5, pillY + pillH * 0.23, pillW * 0.8, '700', w * 0.023, 11, '"Montserrat", sans-serif', 'center');
  drawRankLines(
    ctx,
    t.rank,
    w * 0.5,
    pillY + pillH * 0.65,
    pillW * 0.88,
    w * 0.052,
    createGoldGradient(ctx, pillX + pillW * 0.15, pillY, pillX + pillW * 0.85, pillY + pillH),
    '"Orbitron", sans-serif',
    'center'
  );
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 3: OBSIDIAN DIAMOND VAULT
// ============================================================================
function renderObsidianDiamondVault(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isSquare = h / w <= 1.05;

  fillThemeBackdrop(ctx, w, h, theme, 'linear');

  drawHexGrid(ctx, 0, 0, w, h, w * 0.042, theme.primary, theme.isLight ? 0.085 : 0.1);
  drawGoldenAmbientWash(ctx, w, h, 0.24);
  drawPrismRefractions(ctx, w, h, theme.primary, theme.secondary, theme.isLight ? 0.14 : 0.14);
  drawCelebrationBokeh(ctx, w, h, 20, getThemePalette(theme), 309, 'margins', theme.isLight);
  drawStarfield(ctx, w, h, 85, getThemePalette(theme), 303);

  // Architectural brushed gold diagonal shards + crystal facet reflections
  ctx.save();
  ctx.fillStyle = theme.isLight ? 'rgba(217, 119, 6, 0.08)' : 'rgba(245, 196, 81, 0.06)';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.15);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, h * 0.25);
  ctx.lineTo(0, h * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Unique Border: Faceted Diamond-Cut Jewel Vault Double Frame + 4 Midpoint Gem Studs
  ctx.save();
  chamferRectPath(ctx, w * 0.032, h * 0.024, w * 0.936, h * 0.896, 30);
  ctx.strokeStyle = getThemeGold(ctx, 0, 0, w, h, theme);
  ctx.lineWidth = 3.4;
  ctx.shadowColor = theme.isLight ? 'rgba(180, 83, 9, 0.22)' : 'rgba(245, 196, 81, 0.4)';
  ctx.shadowBlur = 12;
  ctx.stroke();

  ctx.shadowBlur = 0;
  chamferRectPath(ctx, w * 0.046, h * 0.036, w * 0.908, h * 0.872, 22);
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = theme.isLight ? 0.48 : 0.55;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 4 faceted gemstone diamond studs at top, bottom, left, right border midpoints
  ctx.globalAlpha = 1;
  ctx.fillStyle = getThemeGold(ctx, 0, 0, w, h, theme);
  const gemPts = [
    [w * 0.5, h * 0.024],
    [w * 0.5, h * 0.92],
    [w * 0.032, h * 0.47],
    [w * 0.968, h * 0.47],
  ];
  gemPts.forEach(([gx, gy]) => {
    ctx.beginPath();
    ctx.moveTo(gx, gy - 8);
    ctx.lineTo(gx + 8, gy);
    ctx.lineTo(gx, gy + 8);
    ctx.lineTo(gx - 8, gy);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();

  // Top Logo + Badge row
  drawXpr3tLogo(ctx, w * 0.08, h * 0.052, w * 0.1, assets, data.logoMode, 'left', theme.isLight);

  ctx.save();
  ctx.fillStyle = theme.textAccent;
  drawFittedText(ctx, t.subtitle, w * 0.92, h * 0.075, w * 0.44, '700', w * 0.022, 11, '"Orbitron", sans-serif', 'right');
  ctx.fillStyle = theme.textMuted;
  drawFittedText(ctx, 'VERIFIED BLOCKCHAIN LEADER', w * 0.92, h * 0.102, w * 0.44, '600', w * 0.017, 10, '"Montserrat", sans-serif', 'right');
  ctx.restore();

  // Faceted Diamond-Cut Portrait Frame
  const dSize = Math.min(w * 0.56, h * (isSquare ? 0.4 : 0.4));
  const cx = w * 0.5;
  const cy = h * (isSquare ? 0.4 : 0.385);

  // Outer gold-cyan diamond glow border
  ctx.save();
  ctx.strokeStyle = createGoldCyberGradient(ctx, cx - dSize * 0.55, cy, cx + dSize * 0.55, cy);
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy - dSize * 0.56);
  ctx.lineTo(cx + dSize * 0.56, cy);
  ctx.lineTo(cx, cy + dSize * 0.56);
  ctx.lineTo(cx - dSize * 0.56, cy);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'diamond',
      x: cx - dSize / 2,
      y: cy - dSize / 2,
      w: dSize,
      h: dSize,
      borderColor: createGoldGradient(ctx, cx - dSize / 2, cy - dSize / 2, cx + dSize / 2, cy + dSize / 2),
      borderWidth: 6.5,
      glowColor: 'rgba(245, 196, 81, 0.5)',
    },
    data.photoOpts
  );

  // Floating cubes, coins & sparkles left & right of diamond (fills side space creatively)
  drawConstellationNodes(ctx, w, h, theme.primary, theme.isLight ? 0.26 : 0.24, 311);
  drawGoldConfettiRibbons(ctx, w, h, 12, 312, getThemePalette(theme));
  drawBlockchainCube(ctx, w * 0.13, cy - dSize * 0.28, w * 0.036, theme.secondary, 0.85);
  drawBlockchainCube(ctx, w * 0.87, cy - dSize * 0.28, w * 0.036, theme.primary, 0.85);
  drawCryptoCoin(ctx, w * 0.12, cy + dSize * 0.26, w * 0.042, '₿', -0.22, 'gold');
  drawCryptoCoin(ctx, w * 0.88, cy + dSize * 0.26, w * 0.042, 'Ξ', 0.22, 'gold');
  drawSparkle(ctx, cx, cy - dSize * 0.56, w * 0.022, '#FFF4C2');
  drawCornerFiligree(ctx, w * 0.055, h * 0.042, w * 0.89, h * 0.86, 36, theme.primary);

  // Frosted Glassmorphism Name & Rank Card
  const cardX = w * 0.08;
  const cardW = w * 0.84;
  const cardY = h * (isSquare ? 0.64 : 0.625);
  const cardH = h * (isSquare ? 0.255 : 0.265);

  ctx.save();
  chamferRectPath(ctx, cardX, cardY, cardW, cardH, 24);
  const cardBg = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
  cardBg.addColorStop(0, theme.cardBg1);
  cardBg.addColorStop(1, theme.cardBg2);
  ctx.fillStyle = cardBg;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, cardX, cardY, cardW, cardH, theme, 'diamond');
  ctx.restore();
  ctx.strokeStyle = createGoldGradient(ctx, cardX, cardY, cardX + cardW, cardY + cardH);
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#F5C451';
  drawFittedText(ctx, t.congrats, w * 0.5, cardY + cardH * 0.16, cardW * 0.85, '800', w * 0.032, 14, '"Orbitron", sans-serif', 'center');

  ctx.fillStyle = createGoldGradient(ctx, 0, cardY + cardH * 0.28, 0, cardY + cardH * 0.52);
  drawFittedText(ctx, t.name, w * 0.5, cardY + cardH * 0.4, cardW * 0.88, '900', w * 0.072, 24, '"Montserrat", sans-serif', 'center');

  // Divider line
  ctx.strokeStyle = createGoldGradient(ctx, cardX + cardW * 0.18, 0, cardX + cardW * 0.82, 0);
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cardX + cardW * 0.18, cardY + cardH * 0.56);
  ctx.lineTo(cardX + cardW * 0.82, cardY + cardH * 0.56);
  ctx.stroke();

  drawRankLines(
    ctx,
    t.rank,
    w * 0.5,
    cardY + cardH * 0.77,
    cardW * 0.88,
    w * 0.052,
    createGoldCyberGradient(ctx, cardX + cardW * 0.1, cardY, cardX + cardW * 0.9, cardY),
    '"Orbitron", sans-serif',
    'center'
  );
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 4: QUANTUM CYBER GRID
// ============================================================================
function renderQuantumCyberGrid(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isSquare = h / w <= 1.05;

  fillThemeBackdrop(ctx, w, h, theme, 'linear');

  // 1. Rich Cyber-Tech & Cosmic Background Detailing
  drawHexGrid(ctx, 0, 0, w, h, w * 0.04, theme.secondary, theme.isLight ? 0.06 : 0.085);
  drawDottedWorldMap(ctx, w * 0.06, h * 0.075, w * 0.88, h * 0.34, theme.secondary, theme.isLight ? 0.16 : 0.2);
  drawGoldenAmbientWash(ctx, w, h, 0.22);

  // Perspective Neon Laser Grid Floor + Glowing Horizon Line
  ctx.save();
  const horizonY = h * 0.65;
  const gridCol1 = theme.isLight ? 'rgba(29, 78, 216, 0.22)' : 'rgba(0, 229, 255, 0.3)';
  const gridCol2 = theme.isLight ? 'rgba(217, 119, 6, 0.26)' : 'rgba(168, 85, 247, 0.36)';
  ctx.strokeStyle = gridCol1;
  ctx.lineWidth = 1.5;
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + i * w * 0.04, horizonY);
    ctx.lineTo(w * 0.5 + i * w * 0.18, h);
    ctx.stroke();
  }
  for (let j = 0; j < 9; j++) {
    const gy = horizonY + Math.pow(j / 8, 1.8) * (h - horizonY);
    ctx.strokeStyle = j % 2 === 0 ? gridCol2 : gridCol1;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }
  // Glowing horizon laser beam
  const horGrad = ctx.createLinearGradient(w * 0.05, horizonY, w * 0.95, horizonY);
  horGrad.addColorStop(0, 'rgba(0, 229, 255, 0)');
  horGrad.addColorStop(0.25, theme.secondary);
  horGrad.addColorStop(0.5, theme.primary);
  horGrad.addColorStop(0.75, theme.secondary);
  horGrad.addColorStop(1, 'rgba(0, 229, 255, 0)');
  ctx.strokeStyle = horGrad;
  ctx.globalAlpha = theme.isLight ? 0.45 : 0.65;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(w * 0.05, horizonY);
  ctx.lineTo(w * 0.95, horizonY);
  ctx.stroke();
  ctx.restore();

  // Cyber Radar Rings grounding the perspective floor
  drawCyberRadarRings(ctx, w * 0.5, h * 0.87, w * 0.45, h * 0.068, theme.primary, theme.secondary, theme.isLight ? 0.3 : 0.48);

  // Vibrant golden-violet spotlight glow behind portrait
  const spot = ctx.createRadialGradient(w * 0.5, h * 0.41, 10, w * 0.5, h * 0.41, w * 0.58);
  spot.addColorStop(0, theme.isLight ? 'rgba(245, 196, 81, 0.32)' : 'rgba(245, 196, 81, 0.42)');
  spot.addColorStop(0.45, theme.isLight ? 'rgba(59, 130, 246, 0.14)' : 'rgba(124, 58, 237, 0.36)');
  spot.addColorStop(0.75, theme.isLight ? 'rgba(245, 158, 11, 0.08)' : 'rgba(0, 229, 255, 0.14)');
  spot.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, w, h);

  // Symmetrical Precision PCB / HUD Circuit Bus Traces radiating left & right
  ctx.save();
  const drawHudBus = (pts, color, width = 1.8, alpha = 0.42) => {
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.globalAlpha = theme.isLight ? alpha * 0.8 : alpha;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      pts.forEach(([ox, oy], idx) => {
        const px = w * 0.5 + dir * ox * w;
        const py = oy * h;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const [ex, ey] = pts[pts.length - 1];
      const endX = w * 0.5 + dir * ex * w;
      const endY = ey * h;
      ctx.beginPath();
      ctx.arc(endX, endY, 4.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(endX, endY, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };
  drawHudBus([[0.24, 0.24], [0.33, 0.24], [0.38, 0.19], [0.43, 0.19]], theme.secondary, 1.8, 0.44);
  drawHudBus([[0.26, 0.27], [0.35, 0.27], [0.40, 0.22], [0.44, 0.22]], theme.primary, 1.4, 0.38);
  drawHudBus([[0.27, 0.42], [0.35, 0.42], [0.40, 0.46], [0.44, 0.46]], theme.secondary, 1.7, 0.4);
  drawHudBus([[0.25, 0.58], [0.34, 0.58], [0.39, 0.63], [0.44, 0.63]], theme.primary, 1.6, 0.4);
  drawHudBus([[0.28, 0.72], [0.36, 0.72], [0.41, 0.76]], theme.tertiary, 1.5, 0.36);
  ctx.restore();

  // Concentric Quantum HUD Radar Arcs behind portrait
  ctx.save();
  const arcCx = w * 0.5;
  const arcCy = h * (isSquare ? 0.41 : 0.395);
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = theme.isLight ? 0.22 : 0.28;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.arc(arcCx, arcCy, w * 0.34, -Math.PI * 0.82, -Math.PI * 0.18);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(arcCx, arcCy, w * 0.34, Math.PI * 0.18, Math.PI * 0.82);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  drawStarfield(ctx, w, h, 105, getThemePalette(theme), 404);
  drawCircuitLines(ctx, w, h, theme.primary, theme.isLight ? 0.22 : 0.22, 44);
  drawConstellationNodes(ctx, w, h, theme.secondary, theme.isLight ? 0.25 : 0.32, 414);
  drawGoldConfettiRibbons(ctx, w, h, 14, 424, getThemePalette(theme));
  drawSpotlightBeams(ctx, w, h, theme.beam1, theme.beam2);

  // 2. Futuristic Double Cyber-Gold Outer Border + Corner Filigree & HUD Rail Accents
  ctx.save();
  chamferRectPath(ctx, w * 0.03, h * 0.022, w * 0.94, h * 0.898, 30);
  ctx.strokeStyle = getThemeGold(ctx, 0, 0, w, h, theme);
  ctx.lineWidth = 3.6;
  ctx.shadowColor = theme.isLight ? 'rgba(180, 83, 9, 0.22)' : 'rgba(245, 196, 81, 0.45)';
  ctx.shadowBlur = 14;
  ctx.stroke();

  ctx.shadowBlur = 0;
  chamferRectPath(ctx, w * 0.045, h * 0.035, w * 0.91, h * 0.872, 22);
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = theme.isLight ? 0.48 : 0.55;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Glowing HUD mid-rail accent bars on left & right outer border edges
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = getThemeGold(ctx, 0, h * 0.36, 0, h * 0.54, theme);
  ctx.fillRect(w * 0.026, h * 0.38, w * 0.008, h * 0.12);
  ctx.fillRect(w * 0.966, h * 0.38, w * 0.008, h * 0.12);
  ctx.fillStyle = theme.secondary;
  ctx.fillRect(w * 0.028, h * 0.52, w * 0.005, h * 0.045);
  ctx.fillRect(w * 0.967, h * 0.52, w * 0.005, h * 0.045);
  ctx.restore();

  drawCornerFiligree(ctx, w * 0.056, h * 0.045, w * 0.888, h * 0.852, 34, theme.primary);

  // Floating 3D Blockchain Cubes, Gold Coins & Diamond Sparkles inside border margins
  drawBlockchainCube(ctx, w * 0.13, h * 0.34, w * 0.036, theme.secondary, 0.88);
  drawBlockchainCube(ctx, w * 0.87, h * 0.34, w * 0.036, theme.primary, 0.88);
  drawCryptoCoin(ctx, w * 0.13, h * 0.52, w * 0.04, '₿', -0.2, 'gold');
  drawCryptoCoin(ctx, w * 0.87, h * 0.52, w * 0.04, 'Ξ', 0.2, 'gold');
  drawSparkle(ctx, w * 0.16, h * 0.16, w * 0.016, '#FFF4C2');
  drawSparkle(ctx, w * 0.84, h * 0.16, w * 0.016, theme.secondary);
  drawSparkle(ctx, w * 0.15, h * 0.66, w * 0.015, theme.secondary);
  drawSparkle(ctx, w * 0.85, h * 0.66, w * 0.015, '#FFF4C2');

  // Top Xpr3t logo (comfortably inside top border)
  drawXpr3tLogo(ctx, w * 0.5, h * 0.044, w * 0.102, assets, data.logoMode, 'center', theme.isLight);

  // HUD Header Bar
  ctx.fillStyle = theme.textAccent;
  drawFittedText(ctx, `// ${t.subtitle} //`, w * 0.5, h * (isSquare ? 0.172 : 0.158), w * 0.82, '700', w * 0.024, 12, '"Orbitron", sans-serif', 'center');

  // Chamfered Futuristic Portrait Frame + Golden HUD Brackets
  const pw = w * (isSquare ? 0.45 : 0.51);
  const ph = h * (isSquare ? 0.39 : 0.385);
  const px = (w - pw) / 2;
  const py = h * (isSquare ? 0.212 : 0.202);

  // Golden HUD corner brackets
  ctx.save();
  const pad = 16;
  const bLen = 36;
  ctx.strokeStyle = createGoldGradient(ctx, px - pad, py - pad, px + pw + pad, py + ph + pad);
  ctx.lineWidth = 4.5;
  ctx.shadowColor = '#F5C451';
  ctx.shadowBlur = 14;
  const corners = [
    [px - pad, py - pad, 1, 1],
    [px + pw + pad, py - pad, -1, 1],
    [px - pad, py + ph + pad, 1, -1],
    [px + pw + pad, py + ph + pad, -1, -1],
  ];
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx + dx * bLen, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * bLen);
    ctx.stroke();
  });
  ctx.restore();

  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'chamfer',
      x: px,
      y: py,
      w: pw,
      h: ph,
      radius: 32,
      borderColor: createGoldCyberGradient(ctx, px, py, px + pw, py + ph),
      borderWidth: 5,
      glowColor: 'rgba(245, 196, 81, 0.5)',
      bottomFadeColor: 'rgba(10, 8, 36, 0.9)',
    },
    data.photoOpts
  );

  // Congratulations & Name
  ctx.fillStyle = theme.textAccent;
  drawFittedText(ctx, t.congrats, w * 0.5, h * (isSquare ? 0.652 : 0.638), w * 0.82, '800', w * 0.035, 16, '"Orbitron", sans-serif', 'center');

  ctx.save();
  ctx.shadowColor = theme.isLight ? 'rgba(0, 0, 0, 0.12)' : 'rgba(245, 196, 81, 0.5)';
  ctx.shadowBlur = 14;
  ctx.fillStyle = theme.isLight ? theme.textMain : createGoldGradient(ctx, w * 0.15, 0, w * 0.85, 0);
  drawFittedText(ctx, t.name, w * 0.5, h * (isSquare ? 0.716 : 0.7), w * 0.84, '900', w * 0.072, 24, '"Montserrat", sans-serif', 'center');
  ctx.restore();

  // Cyber Gold Rank Bar (neatly framed inside inner border)
  const barW = w * 0.8;
  const barH = h * 0.12;
  const barX = (w - barW) / 2;
  const barY = h * (isSquare ? 0.774 : 0.766);

  ctx.save();
  chamferRectPath(ctx, barX, barY, barW, barH, 20);
  ctx.fillStyle = theme.cardBg1;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, barX, barY, barW, barH, theme, 'cyber');
  ctx.restore();
  ctx.strokeStyle = createGoldGradient(ctx, barX, barY, barX + barW, barY + barH);
  ctx.lineWidth = 3.2;
  ctx.stroke();

  drawRankLines(
    ctx,
    t.rank,
    w * 0.5,
    barY + barH * 0.52,
    barW * 0.9,
    w * 0.054,
    createGoldCyberGradient(ctx, barX, barY, barX + barW, barY),
    '"Orbitron", sans-serif',
    'center'
  );
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 5: IMPERIAL VIOLET CROWN (Cosmic Universe + Circuit Crypto Detail)
// ============================================================================
function renderImperialVioletCrown(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isSquare = h / w <= 1.05;

  fillThemeBackdrop(ctx, w, h, theme, 'radial');

  // Rich Universe + Circuit Board + Blockchain Crypto Background Detailing
  drawCosmicCryptoUniverse(ctx, w, h, theme);

  // Ornate double golden border
  ctx.save();
  roundRectPath(ctx, w * 0.035, h * 0.025, w * 0.93, h * 0.895, 24);
  ctx.strokeStyle = getThemeGold(ctx, 0, 0, w, h, theme);
  ctx.lineWidth = 3.2;
  ctx.stroke();
  roundRectPath(ctx, w * 0.05, h * 0.038, w * 0.9, h * 0.87, 18);
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = theme.isLight ? 0.45 : 0.52;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // Top Logo
  drawXpr3tLogo(ctx, w * 0.5, h * 0.045, w * 0.098, assets, data.logoMode, 'center', theme.isLight);

  // Header — well separated from portrait & floral garland below
  ctx.fillStyle = theme.textAccent;
  drawFittedText(ctx, t.subtitle, w * 0.5, h * (isSquare ? 0.175 : 0.16), w * 0.8, '700', w * 0.024, 12, '"Cinzel", serif', 'center');
  ctx.fillStyle = theme.textMain;
  drawFittedText(ctx, t.congrats, w * 0.5, h * (isSquare ? 0.218 : 0.202), w * 0.82, '800', w * 0.048, 20, '"Cinzel", serif', 'center');

  // Medallion Portrait + Sculpted Golden Floral Garland (strict vertical breathing room top & bottom)
  const pSize = Math.min(w * 0.44, h * (isSquare ? 0.32 : 0.32));
  const cx = w * 0.5;
  const cy = h * (isSquare ? 0.435 : 0.435);

  drawFloralWreath(
    ctx,
    cx,
    cy,
    pSize * 0.545,
    createGoldGradient(ctx, cx - pSize * 0.7, cy - pSize * 0.5, cx + pSize * 0.7, cy + pSize * 0.5)
  );

  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'circle',
      x: cx - pSize / 2,
      y: cy - pSize / 2,
      w: pSize,
      h: pSize,
      borderColor: createGoldGradient(ctx, cx - pSize / 2, cy - pSize / 2, cx + pSize / 2, cy + pSize / 2),
      borderWidth: 8,
      glowColor: 'rgba(245, 196, 81, 0.55)',
    },
    data.photoOpts
  );

  // Floating crypto coins, festive confetti & corner filigree filling outer margins
  drawGoldConfettiRibbons(ctx, w, h, 16, 515, getThemePalette(theme));
  drawCornerFiligree(ctx, w * 0.068, h * 0.055, w * 0.864, h * 0.835, 34, theme.primary);
  drawCryptoCoin(ctx, w * 0.12, cy - pSize * 0.32, w * 0.04, '₿', -0.25, 'gold');
  drawCryptoCoin(ctx, w * 0.88, cy - pSize * 0.32, w * 0.04, 'Ξ', 0.25, 'gold');
  drawCryptoCoin(ctx, w * 0.13, cy + pSize * 0.42, w * 0.034, 'X', 0.18, 'gold');
  drawCryptoCoin(ctx, w * 0.87, cy + pSize * 0.42, w * 0.034, '₿', -0.18, 'gold');

  // Name — clean gap below portrait & floral garland
  ctx.save();
  ctx.fillStyle = getThemeGold(ctx, w * 0.15, 0, w * 0.85, 0, theme);
  ctx.shadowColor = theme.isLight ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 10;
  drawFittedText(ctx, t.name, w * 0.5, h * (isSquare ? 0.688 : 0.678), w * 0.84, '900', w * 0.068, 24, '"Cinzel", serif', 'center');
  ctx.restore();

  // Gala Rank Ribbon
  const rY = h * (isSquare ? 0.748 : 0.742);
  const rH = h * 0.132;
  ctx.save();
  roundRectPath(ctx, w * 0.1, rY, w * 0.8, rH, 16);
  ctx.fillStyle = theme.cardBg1;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, w * 0.1, rY, w * 0.8, rH, theme, 'royal');
  ctx.restore();
  ctx.strokeStyle = createGoldGradient(ctx, w * 0.1, rY, w * 0.9, rY + rH);
  ctx.lineWidth = 2.8;
  ctx.stroke();

  ctx.fillStyle = '#C084FC';
  drawFittedText(ctx, 'FOR ACHIEVING', w * 0.5, rY + rH * 0.19, w * 0.7, '700', w * 0.022, 11, '"Montserrat", sans-serif', 'center');
  const impWingW = w * 0.085;
  const impWingPad = w * 0.018;
  const impMetrics = drawRankLines(
    ctx,
    t.rank,
    w * 0.5,
    rY + rH * 0.63,
    w * 0.72,
    w * 0.044,
    '#FFF4C2',
    '"Montserrat", sans-serif',
    'center',
    { wingReserve: impWingW + impWingPad }
  );
  drawWings(ctx, w * 0.5, impMetrics.line1Y, impMetrics.line1Width / 2 + impWingPad, impWingW, w * 0.044, '#F5C451');
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 6: BLOCKCHAIN NEXUS SPLIT
// ============================================================================
function renderBlockchainNexusSplit(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isTall = h / w > 1.4;

  // Left + Right diagonal split using active theme palette
  ctx.fillStyle = theme.bg1;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(w * 0.56, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, h);
  ctx.lineTo(w * 0.34, h);
  ctx.closePath();
  const rightBg = ctx.createLinearGradient(w * 0.4, 0, w, h);
  rightBg.addColorStop(0, theme.bg2);
  rightBg.addColorStop(1, theme.bg3);
  ctx.fillStyle = rightBg;
  ctx.fill();

  // 1. Rich Background Detailing (Hex mesh, world map, spotlight beams, starfield, circuit buses)
  drawHexGrid(ctx, 0, 0, w, h, w * 0.042, theme.secondary, theme.isLight ? 0.075 : 0.08);
  drawGoldenAmbientWash(ctx, w, h, 0.24);
  drawSpotlightBeams(ctx, w, h, theme.beam1, theme.beam2);
  drawDottedWorldMap(ctx, w * 0.03, h * 0.05, w * 0.65, h * 0.36, theme.secondary, theme.isLight ? 0.2 : 0.2);
  drawStarfield(ctx, w, h, 95, getThemePalette(theme), 606);
  drawCircuitLines(ctx, w, h, theme.primary, theme.isLight ? 0.2 : 0.2, 606);
  drawConstellationNodes(ctx, w, h, theme.secondary, theme.isLight ? 0.24 : 0.3, 616);
  drawGoldConfettiRibbons(ctx, w, h, 14, 626, getThemePalette(theme));
  drawCyberRadarRings(ctx, w * 0.72, h * 0.84, w * 0.27, h * 0.056, theme.primary, theme.secondary, theme.isLight ? 0.34 : 0.46);

  // Precision Blockchain PCB Bus Traces across right & lower-left margins
  const drawNexusTrace = (pts, color, width = 1.7, alpha = 0.42) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = theme.isLight ? alpha * 0.8 : alpha;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([px, py], idx) => {
      if (idx === 0) ctx.moveTo(px * w, py * h);
      else ctx.lineTo(px * w, py * h);
    });
    ctx.stroke();
    const [ex, ey] = pts[pts.length - 1];
    ctx.beginPath();
    ctx.arc(ex * w, ey * h, 4.6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ex * w, ey * h, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawNexusTrace([[0.56, 0.08], [0.68, 0.08], [0.74, 0.12], [0.82, 0.12]], theme.secondary, 1.8, 0.45);
  drawNexusTrace([[0.54, 0.11], [0.65, 0.11], [0.70, 0.14]], theme.primary, 1.4, 0.38);
  drawNexusTrace([[0.46, 0.77], [0.58, 0.77], [0.64, 0.82], [0.76, 0.82]], theme.secondary, 1.8, 0.42);
  drawNexusTrace([[0.06, 0.86], [0.18, 0.86], [0.24, 0.89], [0.36, 0.89]], theme.primary, 1.5, 0.4);
  drawNexusTrace([[0.06, 0.37], [0.16, 0.37], [0.21, 0.39], [0.34, 0.39]], theme.secondary, 1.3, 0.32);

  // Glowing gold-to-cyan diagonal divider + parallel architectural hairline
  ctx.strokeStyle = createGoldCyberGradient(ctx, w * 0.34, h, w * 0.56, 0);
  ctx.lineWidth = 7;
  ctx.shadowColor = '#F5C451';
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.moveTo(w * 0.56, 0);
  ctx.lineTo(w * 0.34, h);
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = theme.isLight ? 0.35 : 0.48;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(w * 0.582, 0);
  ctx.lineTo(w * 0.362, h);
  ctx.stroke();
  ctx.restore();

  // 2. Futuristic Double Metallic Gold + Cyber Outer Border & Corner Filigree
  ctx.save();
  chamferRectPath(ctx, w * 0.028, h * 0.022, w * 0.944, h * 0.898, 28);
  ctx.strokeStyle = getThemeGold(ctx, 0, 0, w, h, theme);
  ctx.lineWidth = 3.6;
  ctx.shadowColor = theme.isLight ? 'rgba(180, 83, 9, 0.22)' : 'rgba(245, 196, 81, 0.45)';
  ctx.shadowBlur = 14;
  ctx.stroke();

  ctx.shadowBlur = 0;
  chamferRectPath(ctx, w * 0.042, h * 0.034, w * 0.916, h * 0.874, 20);
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = theme.isLight ? 0.46 : 0.52;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Side accent rail notches on outer border
  ctx.globalAlpha = 0.88;
  ctx.fillStyle = getThemeGold(ctx, 0, h * 0.38, 0, h * 0.54, theme);
  ctx.fillRect(w * 0.024, h * 0.4, w * 0.008, h * 0.11);
  ctx.fillRect(w * 0.968, h * 0.4, w * 0.008, h * 0.11);
  ctx.restore();

  drawCornerFiligree(ctx, w * 0.052, h * 0.044, w * 0.896, h * 0.854, 34, theme.primary);

  // Top-left logo (neatly inside top-left border)
  drawXpr3tLogo(ctx, w * 0.068, h * 0.052, w * 0.102, assets, data.logoMode, 'left', theme.isLight);

  // Right-side tall modern rounded portrait (cleanly inside right border)
  const pw = w * 0.435;
  const ph = h * (isTall ? 0.49 : 0.565);
  const px = w * 0.495;
  const py = h * (isTall ? 0.155 : 0.145);

  // Golden radial aura behind portrait
  const pAura = ctx.createRadialGradient(px + pw * 0.5, py + ph * 0.45, pw * 0.08, px + pw * 0.5, py + ph * 0.45, pw * 0.82);
  pAura.addColorStop(0, theme.isLight ? 'rgba(245, 196, 81, 0.25)' : 'rgba(245, 196, 81, 0.32)');
  pAura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = pAura;
  ctx.fillRect(px - pw * 0.3, py - ph * 0.2, pw * 1.6, ph * 1.4);

  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'roundedRect',
      x: px,
      y: py,
      w: pw,
      h: ph,
      radius: 28,
      borderColor: createGoldGradient(ctx, px, py, px + pw, py + ph),
      borderWidth: 5.5,
      glowColor: 'rgba(245, 196, 81, 0.48)',
      bottomFadeColor: 'rgba(7, 18, 43, 0.85)',
    },
    data.photoOpts
  );

  // Floating 3D Blockchain Cubes, Gold Coins & Sparkles
  drawBlockchainCube(ctx, w * 0.875, h * 0.1, w * 0.036, theme.secondary, 0.9);
  drawBlockchainCube(ctx, w * 0.84, h * 0.82, w * 0.048, theme.primary, 0.88);
  drawCryptoCoin(ctx, w * 0.55, py + ph + h * 0.045, w * 0.044, '₿', -0.15, 'gold');
  drawCryptoCoin(ctx, w * 0.7, py + ph + h * 0.1, w * 0.034, 'Ξ', 0.2, 'gold');
  drawSparkle(ctx, px - 10, py + 14, w * 0.018, '#FFF4C2');
  drawSparkle(ctx, px + pw + 8, py + ph - 20, w * 0.016, theme.secondary);
  drawSparkle(ctx, w * 0.47, h * 0.22, w * 0.014, '#FFF4C2');

  // Left-aligned bold editorial stack (cleanly inside left border)
  const lx = w * 0.068;
  const maxLW = w * 0.4;
  ctx.fillStyle = theme.textAccent;
  drawFittedText(ctx, t.subtitle, lx, h * 0.24, maxLW, '700', w * 0.023, 12, '"Orbitron", sans-serif', 'left');

  ctx.fillStyle = theme.textMain;
  drawFittedText(ctx, t.congrats, lx, h * 0.305, maxLW, '900', w * 0.044, 18, '"Montserrat", sans-serif', 'left');

  // Golden Gradient Accent bar
  ctx.fillStyle = createGoldGradient(ctx, lx, 0, lx + w * 0.24, 0);
  ctx.fillRect(lx, h * 0.345, w * 0.24, 5);

  // Achiever Name
  ctx.fillStyle = theme.textMuted;
  drawFittedText(ctx, 'ACHIEVER', lx, h * 0.42, maxLW, '700', w * 0.02, 11, '"Montserrat", sans-serif', 'left');
  ctx.fillStyle = getThemeGold(ctx, lx, h * 0.45, lx, h * 0.52, theme);
  drawFittedText(ctx, t.name, lx, h * 0.48, maxLW, '900', w * 0.064, 22, '"Montserrat", sans-serif', 'left');

  // Rank Badge Box on lower left
  const rx = lx;
  const ry = h * 0.56;
  const rw = w * 0.4;
  const rh = h * 0.26;

  ctx.save();
  chamferRectPath(ctx, rx, ry, rw, rh, 18);
  ctx.fillStyle = theme.cardBg1;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, rx, ry, rw, rh, theme, 'cyber');
  ctx.restore();
  ctx.strokeStyle = createGoldGradient(ctx, rx, ry, rx + rw, ry + rh);
  ctx.lineWidth = 3.2;
  ctx.stroke();

  ctx.fillStyle = '#FFE38E';
  drawFittedText(ctx, 'FOR ACHIEVING', rx + rw * 0.5, ry + rh * 0.22, rw * 0.85, '700', w * 0.023, 11, '"Montserrat", sans-serif', 'center');
  drawRankLines(
    ctx,
    t.rank,
    rx + rw * 0.5,
    ry + rh * 0.62,
    rw * 0.88,
    w * 0.05,
    createGoldCyberGradient(ctx, rx, ry, rx + rw, ry + rh),
    '"Orbitron", sans-serif',
    'center'
  );
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 7: HOLOGRAPHIC PRISM CARD
// ============================================================================
function renderHolographicPrismCard(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isSquare = h / w <= 1.05;

  fillThemeBackdrop(ctx, w, h, theme, 'linear');

  const neb1 = ctx.createRadialGradient(w * 0.15, h * 0.2, 10, w * 0.15, h * 0.2, w * 0.65);
  neb1.addColorStop(0, 'rgba(168, 85, 247, 0.42)');
  neb1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = neb1;
  ctx.fillRect(0, 0, w, h);

  const neb2 = ctx.createRadialGradient(w * 0.85, h * 0.78, 10, w * 0.85, h * 0.78, w * 0.65);
  neb2.addColorStop(0, 'rgba(0, 229, 255, 0.36)');
  neb2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = neb2;
  ctx.fillRect(0, 0, w, h);

  drawGoldenAmbientWash(ctx, w, h, 0.28);
  drawPrismRefractions(ctx, w, h, theme.secondary, theme.tertiary, theme.isLight ? 0.14 : 0.15);
  drawSpotlightBeams(ctx, w, h, theme.beam1, theme.beam2);
  drawCelebrationBokeh(ctx, w, h, 24, getThemePalette(theme), 719, 'margins', theme.isLight);
  drawGoldConfettiRibbons(ctx, w, h, 14, 717, getThemePalette(theme));
  drawStarfield(ctx, w, h, 115, getThemePalette(theme), 707);

  // Unique Border: Iridescent Holographic Collector's Outer Frame + Minimalist Prism Corner Ticks
  ctx.save();
  const outerPrism = ctx.createLinearGradient(0, 0, w, h);
  outerPrism.addColorStop(0, theme.isLight ? '#78350F' : '#FFF1B8');
  outerPrism.addColorStop(0.3, theme.primary);
  outerPrism.addColorStop(0.65, theme.secondary);
  outerPrism.addColorStop(1, theme.tertiary);
  roundRectPath(ctx, w * 0.026, h * 0.02, w * 0.948, h * 0.902, 42);
  ctx.strokeStyle = outerPrism;
  ctx.lineWidth = 3.2;
  ctx.shadowColor = theme.isLight ? 'rgba(29, 78, 216, 0.2)' : 'rgba(0, 229, 255, 0.32)';
  ctx.shadowBlur = 12;
  ctx.stroke();

  ctx.shadowBlur = 0;
  roundRectPath(ctx, w * 0.04, h * 0.032, w * 0.92, h * 0.878, 36);
  ctx.strokeStyle = theme.primary;
  ctx.globalAlpha = 0.42;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  // Subtle holographic sparkles framing the outer collector margin
  drawSparkle(ctx, w * 0.055, h * 0.075, w * 0.015, '#FFF4C2');
  drawSparkle(ctx, w * 0.945, h * 0.075, w * 0.015, theme.secondary);
  drawSparkle(ctx, w * 0.055, h * 0.86, w * 0.015, theme.tertiary);
  drawSparkle(ctx, w * 0.945, h * 0.86, w * 0.015, '#FFF4C2');

  // Floating Iridescent Gold-Prism Glass Card
  const cx = w * 0.075;
  const cy = h * 0.055;
  const cw = w * 0.85;
  const ch = h * 0.835;

  ctx.save();
  roundRectPath(ctx, cx, cy, cw, ch, 36);
  const glass = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
  glass.addColorStop(0, theme.cardBg1);
  glass.addColorStop(1, theme.cardBg2);
  ctx.fillStyle = glass;
  ctx.fill();

  const prismBorder = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
  prismBorder.addColorStop(0, '#FFF1B8');
  prismBorder.addColorStop(0.28, '#F5C451');
  prismBorder.addColorStop(0.62, '#00E5FF');
  prismBorder.addColorStop(1, '#A855F7');
  ctx.strokeStyle = prismBorder;
  ctx.lineWidth = 4.5;
  ctx.shadowColor = 'rgba(245, 196, 81, 0.42)';
  ctx.shadowBlur = 24;
  ctx.stroke();
  ctx.restore();

  // Inside card: Logo + Subtitle
  drawXpr3tLogo(ctx, w * 0.5, cy + ch * 0.04, w * 0.1, assets, data.logoMode, 'center');

  ctx.fillStyle = '#F5C451';
  drawFittedText(ctx, t.subtitle, w * 0.5, cy + ch * (isSquare ? 0.19 : 0.17), cw * 0.86, '700', w * 0.024, 12, '"Orbitron", sans-serif', 'center');

  // Sleek Rounded Portrait + flanking crypto coins inside card
  const pw = cw * (isSquare ? 0.52 : 0.62);
  const ph = ch * (isSquare ? 0.43 : 0.44);
  const px = (w - pw) / 2;
  const py = cy + ch * (isSquare ? 0.23 : 0.21);

  drawCryptoCoin(ctx, cx + cw * 0.1, py + ph * 0.28, w * 0.036, '₿', -0.2, 'gold');
  drawCryptoCoin(ctx, cx + cw * 0.9, py + ph * 0.28, w * 0.036, 'Ξ', 0.2, 'gold');
  drawBlockchainCube(ctx, cx + cw * 0.1, py + ph * 0.72, w * 0.028, '#00E5FF', 0.8);
  drawBlockchainCube(ctx, cx + cw * 0.9, py + ph * 0.72, w * 0.028, '#F5C451', 0.85);

  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'roundedRect',
      x: px,
      y: py,
      w: pw,
      h: ph,
      radius: 26,
      borderColor: createGoldGradient(ctx, px, py, px + pw, py + ph),
      borderWidth: 5,
      glowColor: 'rgba(245, 196, 81, 0.42)',
      bottomFadeColor: 'rgba(10, 14, 34, 0.85)',
    },
    data.photoOpts
  );

  // Congratulations golden gradient pill overlapping bottom of portrait
  const badgeW = cw * 0.58;
  const badgeH = ch * 0.056;
  const badgeX = (w - badgeW) / 2;
  const badgeY = py + ph - badgeH * 0.5;
  ctx.save();
  roundRectPath(ctx, badgeX, badgeY, badgeW, badgeH, 999);
  ctx.fillStyle = createGoldGradient(ctx, badgeX, badgeY, badgeX + badgeW, badgeY + badgeH);
  ctx.fill();
  ctx.fillStyle = '#040714';
  drawFittedText(ctx, t.congrats, w * 0.5, badgeY + badgeH / 2, badgeW * 0.88, '900', w * 0.03, 13, '"Montserrat", sans-serif', 'center');
  ctx.restore();

  // Name & Rank inside lower card (with subtle recessed metallic rank plaque detailing)
  ctx.fillStyle = createGoldGradient(ctx, w * 0.18, 0, w * 0.82, 0);
  drawFittedText(ctx, t.name, w * 0.5, cy + ch * 0.755, cw * 0.88, '900', w * 0.068, 24, '"Montserrat", sans-serif', 'center');

  const hRankX = cx + cw * 0.06;
  const hRankW = cw * 0.88;
  const hRankY = cy + ch * 0.818;
  const hRankH = ch * 0.145;
  ctx.save();
  roundRectPath(ctx, hRankX, hRankY, hRankW, hRankH, 18);
  ctx.fillStyle = 'rgba(4, 10, 28, 0.52)';
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, hRankX, hRankY, hRankW, hRankH, theme, 'diamond');
  ctx.restore();
  ctx.strokeStyle = 'rgba(245, 196, 81, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  drawRankLines(
    ctx,
    t.rank,
    w * 0.5,
    hRankY + hRankH * 0.52,
    hRankW * 0.92,
    w * 0.05,
    prismBorder,
    '"Orbitron", sans-serif',
    'center'
  );

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 8: TITANIUM METALLIC SHIELD
// ============================================================================
function renderTitaniumMetallicShield(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isSquare = h / w <= 1.05;

  fillThemeBackdrop(ctx, w, h, theme, 'linear');

  drawHexGrid(ctx, 0, 0, w, h, w * 0.038, theme.primary, theme.isLight ? 0.085 : 0.095);
  drawGoldenAmbientWash(ctx, w, h, 0.24);
  drawPrismRefractions(ctx, w, h, theme.secondary, theme.primary, theme.isLight ? 0.11 : 0.09);
  drawCelebrationBokeh(ctx, w, h, 22, getThemePalette(theme), 822, 'rising', theme.isLight);
  drawConstellationNodes(ctx, w, h, theme.secondary, theme.isLight ? 0.24 : 0.28, 818);
  drawGoldConfettiRibbons(ctx, w, h, 12, 828, getThemePalette(theme));
  drawCryptoCoin(ctx, w * 0.135, h * 0.34, w * 0.038, '₿', -0.22, 'gold');
  drawCryptoCoin(ctx, w * 0.865, h * 0.34, w * 0.038, 'Ξ', 0.22, 'gold');
  drawBlockchainCube(ctx, w * 0.135, h * 0.51, w * 0.033, theme.secondary, 0.84);
  drawBlockchainCube(ctx, w * 0.865, h * 0.51, w * 0.033, theme.primary, 0.86);

  // Unique Border: Heavy Brushed Gold & Titanium Armored Shield Border + Riveted Corner Bolts & Tactical Clasps
  ctx.save();
  chamferRectPath(ctx, w * 0.03, h * 0.022, w * 0.94, h * 0.9, 36);
  ctx.strokeStyle = getThemeGold(ctx, 0, 0, w, h, theme);
  ctx.lineWidth = 7;
  ctx.shadowColor = theme.isLight ? 'rgba(180, 83, 9, 0.22)' : 'rgba(245, 196, 81, 0.38)';
  ctx.shadowBlur = 14;
  ctx.stroke();

  ctx.shadowBlur = 0;
  chamferRectPath(ctx, w * 0.048, h * 0.036, w * 0.904, h * 0.872, 28);
  ctx.strokeStyle = theme.secondary;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Metallic armor rivet studs on all 4 beveled corners + top/bottom tactical center clasps
  ctx.fillStyle = '#FFF4C2';
  const rivets = [
    [w * 0.056, h * 0.056],
    [w * 0.944, h * 0.056],
    [w * 0.056, h * 0.888],
    [w * 0.944, h * 0.888],
  ];
  rivets.forEach(([rx, ry]) => {
    ctx.beginPath();
    ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  // Top & bottom championship shield clasp plates
  ctx.fillStyle = createGoldGradient(ctx, w * 0.42, 0, w * 0.58, 0);
  ctx.fillRect(w * 0.43, h * 0.017, w * 0.14, h * 0.01);
  ctx.fillRect(w * 0.43, h * 0.917, w * 0.14, h * 0.01);
  ctx.restore();

  // Top Logo
  drawXpr3tLogo(ctx, w * 0.5, h * 0.054, w * 0.105, assets, data.logoMode, 'center', theme.isLight);

  // Header
  ctx.fillStyle = theme.textAccent;
  drawFittedText(ctx, t.subtitle, w * 0.5, h * (isSquare ? 0.185 : 0.168), w * 0.8, '700', w * 0.025, 12, '"Rajdhani", sans-serif', 'center');

  // Hexagonal Energy Core Portrait + Concentric Victory Hex Pulse Rings
  const hSize = Math.min(w * 0.54, h * (isSquare ? 0.4 : 0.39));
  const cx = w * 0.5;
  const cy = h * (isSquare ? 0.415 : 0.4);

  // Golden-blue core energy glow
  const core = ctx.createRadialGradient(cx, cy, hSize * 0.1, cx, cy, hSize * 0.72);
  core.addColorStop(0, 'rgba(245, 196, 81, 0.48)');
  core.addColorStop(0.55, 'rgba(59, 130, 246, 0.2)');
  core.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, w, h);

  // Outer gold hexagon shield + concentric victory energy pulse rings
  ctx.save();
  hexagonPath(ctx, cx, cy, hSize * 0.65, -Math.PI / 2);
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  hexagonPath(ctx, cx, cy, hSize * 0.75, -Math.PI / 2);
  ctx.strokeStyle = theme.primary;
  ctx.globalAlpha = 0.14;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.globalAlpha = 1;
  hexagonPath(ctx, cx, cy, hSize * 0.56, -Math.PI / 2);
  ctx.strokeStyle = createGoldGradient(ctx, cx - hSize / 2, cy - hSize / 2, cx + hSize / 2, cy + hSize / 2);
  ctx.lineWidth = 4.5;
  ctx.stroke();
  ctx.restore();

  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'hexagon',
      x: cx - hSize / 2,
      y: cy - hSize / 2,
      w: hSize,
      h: hSize,
      borderColor: createGoldCyberGradient(ctx, cx - hSize / 2, cy - hSize / 2, cx + hSize / 2, cy + hSize / 2),
      borderWidth: 5.5,
      glowColor: 'rgba(245, 196, 81, 0.55)',
    },
    data.photoOpts
  );

  // Metallic Gold Name Plate
  const plateW = w * 0.82;
  const plateH = h * 0.082;
  const plateX = (w - plateW) / 2;
  const plateY = h * (isSquare ? 0.655 : 0.64);

  ctx.save();
  chamferRectPath(ctx, plateX, plateY, plateW, plateH, 16);
  ctx.fillStyle = createGoldGradient(ctx, plateX, plateY, plateX + plateW, plateY + plateH);
  ctx.fill();
  ctx.fillStyle = '#080D1A';
  drawFittedText(ctx, t.name, w * 0.5, plateY + plateH / 2, plateW * 0.88, '900', w * 0.064, 22, '"Montserrat", sans-serif', 'center');
  ctx.restore();

  // Rank Core Panel
  const rY = h * (isSquare ? 0.76 : 0.748);
  const rH = h * 0.14;
  ctx.save();
  chamferRectPath(ctx, w * 0.09, rY, w * 0.82, rH, 18);
  ctx.fillStyle = theme.cardBg1;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, w * 0.09, rY, w * 0.82, rH, theme, 'diamond');
  ctx.restore();
  ctx.strokeStyle = createGoldGradient(ctx, w * 0.09, rY, w * 0.91, rY + rH);
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#FFE38E';
  drawFittedText(ctx, `${t.congrats} • FOR ACHIEVING`, w * 0.5, rY + rH * 0.24, w * 0.76, '700', w * 0.022, 11, '"Orbitron", sans-serif', 'center');
  drawRankLines(ctx, t.rank, w * 0.5, rY + rH * 0.66, w * 0.76, w * 0.054, createGoldGradient(ctx, w * 0.15, rY, w * 0.85, rY + rH), '"Orbitron", sans-serif', 'center');
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 9: SOLAR CRYPTO SUMMIT
// ============================================================================
function renderSolarCryptoSummit(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isSquare = h / w <= 1.05;

  fillThemeBackdrop(ctx, w, h, theme, 'linear');

  // Radiant Golden Sunburst Rays behind portrait
  const cx = w * 0.5;
  const cy = h * (isSquare ? 0.43 : 0.415);
  ctx.save();
  ctx.translate(cx, cy);
  const rays = 24;
  for (let i = 0; i < rays; i++) {
    const a1 = (i / rays) * Math.PI * 2;
    const a2 = a1 + Math.PI / rays * 0.45;
    const rayGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, Math.max(w, h) * 0.65);
    rayGrad.addColorStop(0, 'rgba(251, 191, 36, 0.32)');
    rayGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.08)');
    rayGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, Math.max(w, h) * 0.65, a1, a2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  drawStarfield(ctx, w, h, 95, getThemePalette(theme), 909);
  drawCelebrationBokeh(ctx, w, h, 26, getThemePalette(theme), 915, 'rising', theme.isLight);
  drawFireworkBurst(ctx, w * 0.16, h * 0.145, w * 0.105, theme.primary, 20, theme.isLight ? 0.44 : 0.52);
  drawFireworkBurst(ctx, w * 0.84, h * 0.145, w * 0.105, theme.secondary, 20, theme.isLight ? 0.42 : 0.5);
  drawGoldConfettiRibbons(ctx, w, h, 20, 919, getThemePalette(theme));

  // Unique Border: Classic Royal Award-Plaque Scalloped Double Gold Frame + Corner Rosettes
  drawPlaqueScallopBorder(
    ctx,
    w * 0.03,
    h * 0.022,
    w * 0.94,
    h * 0.898,
    34,
    getThemeGold(ctx, 0, 0, w, h, theme),
    theme.secondary,
    theme.isLight
  );

  // Subtle concentric solar halo rings behind the portrait
  ctx.save();
  ctx.strokeStyle = theme.primary;
  ctx.globalAlpha = theme.isLight ? 0.34 : 0.32;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  drawBlockchainCube(ctx, w * 0.13, h * 0.26, w * 0.032, theme.secondary, 0.82);
  drawBlockchainCube(ctx, w * 0.87, h * 0.26, w * 0.032, theme.primary, 0.84);

  // Top Logo (cleanly inside scalloped award plaque border)
  drawXpr3tLogo(ctx, w * 0.5, h * 0.044, w * 0.104, assets, data.logoMode, 'center', theme.isLight);

  // Bold Celebration Header
  ctx.fillStyle = theme.secondary;
  drawFittedText(ctx, t.subtitle, w * 0.5, h * (isSquare ? 0.174 : 0.158), w * 0.82, '700', w * 0.024, 12, '"Montserrat", sans-serif', 'center');
  ctx.fillStyle = getThemeGold(ctx, w * 0.15, 0, w * 0.85, 0, theme);
  drawFittedText(ctx, t.congrats, w * 0.5, h * (isSquare ? 0.218 : 0.2), w * 0.84, '900', w * 0.056, 24, '"Montserrat", sans-serif', 'center');

  // Portrait in bright gold circle
  const pSize = Math.min(w * 0.47, h * (isSquare ? 0.355 : 0.345));
  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'circle',
      x: cx - pSize / 2,
      y: cy - pSize / 2,
      w: pSize,
      h: pSize,
      borderColor: createGoldGradient(ctx, cx - pSize / 2, cy - pSize / 2, cx + pSize / 2, cy + pSize / 2),
      borderWidth: 9,
      glowColor: 'rgba(251, 191, 36, 0.65)',
    },
    data.photoOpts
  );

  // Dynamic floating coins around portrait
  drawCryptoCoin(ctx, w * 0.14, cy - pSize * 0.22, w * 0.052, '₿', -0.25, 'gold');
  drawCryptoCoin(ctx, w * 0.86, cy - pSize * 0.18, w * 0.048, 'Ξ', 0.22, 'gold');
  drawCryptoCoin(ctx, w * 0.18, cy + pSize * 0.42, w * 0.038, 'X', 0.18, 'cyber');
  drawCryptoCoin(ctx, w * 0.82, cy + pSize * 0.4, w * 0.04, '₿', -0.18, 'gold');

  // Name Banner
  ctx.save();
  ctx.fillStyle = theme.textMain;
  ctx.shadowColor = theme.isLight ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 12;
  drawFittedText(ctx, t.name, w * 0.5, h * (isSquare ? 0.67 : 0.655), w * 0.88, '900', w * 0.076, 26, '"Montserrat", sans-serif', 'center');
  ctx.restore();

  // Winged Trophy Rank Emblem (with sleek luxury rank plaque & subtle detailing behind)
  const rCenterY = h * (isSquare ? 0.8 : 0.795);
  const sBoxX = w * 0.09;
  const sBoxW = w * 0.82;
  const sBoxY = rCenterY - h * 0.096;
  const sBoxH = h * 0.175;
  ctx.save();
  roundRectPath(ctx, sBoxX, sBoxY, sBoxW, sBoxH, 20);
  ctx.fillStyle = theme.cardBg1;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, sBoxX, sBoxY, sBoxW, sBoxH, theme, 'royal');
  ctx.restore();
  ctx.strokeStyle = createGoldGradient(ctx, sBoxX, sBoxY, sBoxX + sBoxW, sBoxY + sBoxH);
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#FFE38E';
  drawFittedText(ctx, 'FOR ACHIEVING', w * 0.5, rCenterY - h * 0.068, w * 0.6, '700', w * 0.023, 12, '"Montserrat", sans-serif', 'center');

  const solWingW = w * 0.1;
  const solWingPad = w * 0.018;
  ctx.save();
  ctx.shadowColor = 'rgba(251, 191, 36, 0.5)';
  ctx.shadowBlur = 14;
  const solMetrics = drawRankLines(
    ctx,
    t.rank,
    w * 0.5,
    rCenterY + h * 0.014,
    w * 0.74,
    w * 0.052,
    createGoldGradient(ctx, 0, rCenterY - 45, 0, rCenterY + 45),
    '"Montserrat", sans-serif',
    'center',
    { wingReserve: solWingW + solWingPad }
  );
  ctx.shadowBlur = 6;
  drawWings(
    ctx,
    w * 0.5,
    solMetrics.line1Y,
    solMetrics.line1Width / 2 + solWingPad,
    solWingW,
    w * 0.056,
    createGoldGradient(ctx, 0, rCenterY - 40, w, rCenterY + 40)
  );
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// DESIGN 10: GOLDEN CROWN CRYPTO STAGE (Unique Luxury Spotlight Gala)
// ============================================================================
function renderMinimalWeb3Exec(ctx, w, h, data, assets, theme) {
  const t = normalizeData(data);
  const isSquare = h / w <= 1.05;

  fillThemeBackdrop(ctx, w, h, theme, 'radial');

  // Crossing theatrical stage spotlights + Gala Glitter Bokeh Curtain + Theatrical Floor Glow
  drawSpotlightBeams(ctx, w, h, theme.beam1, theme.beam2);
  drawDottedWorldMap(ctx, w * 0.04, h * 0.06, w * 0.92, h * 0.34, theme.secondary, theme.isLight ? 0.18 : 0.17);
  drawConstellationNodes(ctx, w, h, theme.primary, theme.isLight ? 0.26 : 0.32, 1010);
  drawCelebrationBokeh(ctx, w, h, 28, getThemePalette(theme), 1025, 'margins', theme.isLight);
  drawGoldConfettiRibbons(ctx, w, h, 20, 1020, getThemePalette(theme));
  drawStarfield(ctx, w, h, 105, getThemePalette(theme), 1030);
  drawCyberRadarRings(ctx, w * 0.5, h * 0.88, w * 0.46, h * 0.072, theme.primary, theme.secondary, theme.isLight ? 0.36 : 0.55);

  // Subtle theatrical stage curtain light-drapes in upper corners
  ctx.save();
  for (const dir of [-1, 1]) {
    const startX = dir < 0 ? 0 : w;
    const drapeGrad = ctx.createLinearGradient(startX, 0, w * 0.5, h * 0.26);
    drapeGrad.addColorStop(0, theme.isLight ? 'rgba(217, 119, 6, 0.16)' : 'rgba(245, 196, 81, 0.16)');
    drapeGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = drapeGrad;
    ctx.beginPath();
    ctx.moveTo(startX, 0);
    ctx.lineTo(startX - dir * w * 0.34, 0);
    ctx.quadraticCurveTo(startX - dir * w * 0.18, h * 0.18, startX, h * 0.3);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Unique Border: Award-Ceremony Stage Double Gold-Cyan Frame + Corner Filigree + Top Crest Gem
  ctx.save();
  chamferRectPath(ctx, w * 0.032, h * 0.022, w * 0.936, h * 0.9, 26);
  ctx.strokeStyle = getThemeGold(ctx, 0, 0, w, h, theme);
  ctx.lineWidth = 3.4;
  ctx.shadowColor = theme.isLight ? 'rgba(180, 83, 9, 0.22)' : 'rgba(245, 196, 81, 0.42)';
  ctx.shadowBlur = 12;
  ctx.stroke();

  ctx.shadowBlur = 0;
  chamferRectPath(ctx, w * 0.044, h * 0.033, w * 0.912, h * 0.878, 20);
  ctx.strokeStyle = theme.secondary;
  ctx.globalAlpha = theme.isLight ? 0.48 : 0.5;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();
  drawCornerFiligree(ctx, w * 0.054, h * 0.04, w * 0.892, h * 0.864, 36, theme.primary);

  // Top Centered Official Xpr3t Logo (zero overlap with subtitle!)
  drawXpr3tLogo(ctx, w * 0.5, h * 0.042, w * 0.095, assets, data.logoMode, 'center', theme.isLight);

  // Subtitle & Congratulations cleanly below logo
  ctx.fillStyle = theme.secondary;
  drawFittedText(ctx, t.subtitle, w * 0.5, h * (isSquare ? 0.172 : 0.155), w * 0.8, '700', w * 0.023, 11, '"Orbitron", sans-serif', 'center');
  ctx.fillStyle = getThemeGold(ctx, w * 0.18, 0, w * 0.82, 0, theme);
  drawFittedText(ctx, t.congrats, w * 0.5, h * (isSquare ? 0.214 : 0.194), w * 0.84, '900', w * 0.048, 18, '"Cinzel", serif', 'center');

  // Royal Golden Crown floating cleanly above the arched portrait
  const pw = w * (isSquare ? 0.44 : 0.5);
  const ph = h * (isSquare ? 0.37 : 0.38);
  const px = (w - pw) / 2;
  const py = h * (isSquare ? 0.285 : 0.275);

  drawGoldenCrown(ctx, w * 0.5, py - h * 0.028, w * 0.135, h * 0.048);

  // Glowing golden-cyan outer arch aura
  ctx.save();
  ctx.strokeStyle = createGoldCyberGradient(ctx, px, py, px + pw, py + ph);
  ctx.lineWidth = 3;
  ctx.shadowColor = 'rgba(245, 196, 81, 0.55)';
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(w * 0.5, py + pw / 2, pw / 2 + 12, Math.PI, 0);
  ctx.lineTo(px + pw + 12, py + ph + 10);
  ctx.lineTo(px - 12, py + ph + 10);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Arched Royal Portrait
  drawUserPortrait(
    ctx,
    assets.userPhoto,
    {
      shape: 'arch',
      x: px,
      y: py,
      w: pw,
      h: ph,
      radius: 20,
      borderColor: createGoldGradient(ctx, px, py, px + pw, py + ph),
      borderWidth: 6,
      glowColor: 'rgba(245, 196, 81, 0.55)',
      bottomFadeColor: 'rgba(6, 10, 28, 0.88)',
    },
    data.photoOpts
  );

  // Rich floating 3D crypto coins & glowing cubes filling left/right stage space
  drawCryptoCoin(ctx, w * 0.13, py + ph * 0.24, w * 0.046, '₿', -0.22, 'gold');
  drawCryptoCoin(ctx, w * 0.87, py + ph * 0.24, w * 0.046, 'Ξ', 0.22, 'gold');
  drawBlockchainCube(ctx, w * 0.13, py + ph * 0.64, w * 0.038, theme.secondary, 0.88);
  drawBlockchainCube(ctx, w * 0.87, py + ph * 0.64, w * 0.038, theme.tertiary, 0.88);
  drawCryptoCoin(ctx, w * 0.16, py + ph * 0.94, w * 0.034, 'X', 0.18, 'gold');
  drawCryptoCoin(ctx, w * 0.84, py + ph * 0.94, w * 0.034, '₿', -0.18, 'gold');
  drawSparkle(ctx, px - 14, py + pw * 0.35, w * 0.02, '#FFF4C2');
  drawSparkle(ctx, px + pw + 14, py + pw * 0.35, w * 0.02, '#00E5FF');

  // Prestige Ribbon Name Banner overlapping bottom of arch cleanly
  const ribW = w * 0.78;
  const ribH = h * 0.072;
  const ribX = (w - ribW) / 2;
  const ribY = py + ph - ribH * 0.32;

  ctx.save();
  chamferRectPath(ctx, ribX, ribY, ribW, ribH, 16);
  ctx.fillStyle = createGoldGradient(ctx, ribX, ribY, ribX + ribW, ribY + ribH);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
  ctx.shadowBlur = 16;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#060A18';
  drawFittedText(ctx, t.name, w * 0.5, ribY + ribH / 2, ribW * 0.88, '900', w * 0.062, 20, '"Montserrat", sans-serif', 'center');
  ctx.restore();

  // Glowing Stage Podium Rank Plaque below Name Banner
  const pW = w * 0.8;
  const pH = h * 0.145;
  const pX = (w - pW) / 2;
  const pY = ribY + ribH + h * 0.022;

  ctx.save();
  chamferRectPath(ctx, pX, pY, pW, pH, 20);
  const plaqueBg = ctx.createLinearGradient(pX, pY, pX + pW, pY + pH);
  plaqueBg.addColorStop(0, theme.cardBg1);
  plaqueBg.addColorStop(1, theme.cardBg2);
  ctx.fillStyle = plaqueBg;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawRankCardBackdrop(ctx, pX, pY, pW, pH, theme, 'royal');
  ctx.restore();
  ctx.strokeStyle = createGoldCyberGradient(ctx, pX, pY, pX + pW, pY + pH);
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#FFE38E';
  drawFittedText(ctx, 'FOR ACHIEVING', w * 0.5, pY + pH * 0.2, pW * 0.78, '700', w * 0.022, 11, '"Montserrat", sans-serif', 'center');

  const gWingW = w * 0.085;
  const gWingPad = w * 0.018;
  const stageMetrics = drawRankLines(
    ctx,
    t.rank,
    w * 0.5,
    pY + pH * 0.63,
    pW * 0.88,
    w * 0.05,
    createGoldGradient(ctx, pX, pY + pH * 0.3, pX + pW, pY + pH * 0.9),
    '"Orbitron", sans-serif',
    'center',
    { wingReserve: gWingW + gWingPad }
  );
  drawWings(
    ctx,
    w * 0.5,
    stageMetrics.line1Y,
    stageMetrics.line1Width / 2 + gWingPad,
    gWingW,
    w * 0.044,
    createGoldGradient(ctx, pX, pY, pX + pW, pY + pH)
  );
  ctx.restore();

  drawFooterBar(ctx, w, h, t.footer, theme.footerBg, theme.primary, theme.footerText);
}

// ============================================================================
// MASTER DISPATCHER
// ============================================================================
export const TEMPLATE_RENDERERS = {
  'royal-gold-cyber': renderRoyalGoldCyber,
  'neon-genesis-portal': renderNeonGenesisPortal,
  'obsidian-diamond-vault': renderObsidianDiamondVault,
  'quantum-cyber-grid': renderQuantumCyberGrid,
  'imperial-violet-crown': renderImperialVioletCrown,
  'blockchain-nexus-split': renderBlockchainNexusSplit,
  'holographic-prism-card': renderHolographicPrismCard,
  'titanium-metallic-shield': renderTitaniumMetallicShield,
  'solar-crypto-summit': renderSolarCryptoSummit,
  'minimal-web3-exec': renderMinimalWeb3Exec,
};

export function renderPoster(canvas, designId, width, height, data, assets, logicalWidth = width, logicalHeight = height) {
  if (!canvas) return;
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.clearRect(0, 0, width, height);
  if (width !== logicalWidth || height !== logicalHeight) {
    ctx.scale(width / logicalWidth, height / logicalHeight);
  }

  const theme = getTheme(data?.themeId);
  const renderer = TEMPLATE_RENDERERS[designId] || renderRoyalGoldCyber;
  renderer(ctx, logicalWidth, logicalHeight, data, assets, theme);
  ctx.restore();
}
