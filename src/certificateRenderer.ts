import { CertificateDefinition, CertificateTheme, getDedicationText } from './certificates';
import { t } from './i18n';
import { getPirateName } from './pirateName';
import { SaveData } from './types';

export const CERT_WIDTH = 1400;
export const CERT_HEIGHT = 980;

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadSpriteImage(src: string): Promise<HTMLImageElement | null> {
  const existing = imageCache.get(src);
  if (existing) return existing;

  const p = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imageCache.set(src, p);
  return p;
}

interface ThemePalette {
  bannerTop: string;
  bannerBottom: string;
  bannerBorder: string;
  bannerText: string;
  accent: string;
  sealOuter: string;
  sealInner: string;
  sealText: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  paperTop: string;
  paperMid: string;
  paperBot: string;
  headerTag: string;
}

const THEME_PALETTES: Record<CertificateTheme, ThemePalette> = {
  parchment: {
    bannerTop: '#f59e0b',
    bannerBottom: '#b45309',
    bannerBorder: '#451a03',
    bannerText: '#fef08a',
    accent: '#b45309',
    sealOuter: '#b91c1c',
    sealInner: '#dc2626',
    sealText: '#fef08a',
    pillBg: '#fef3c7',
    pillBorder: '#d97706',
    pillText: '#78350f',
    paperTop: '#fffdf2',
    paperMid: '#fef7dc',
    paperBot: '#f6e4b5',
    headerTag: 'SCHATZKARTEN-URKUNDE',
  },
  finale: {
    bannerTop: '#eab308',
    bannerBottom: '#a16207',
    bannerBorder: '#422006',
    bannerText: '#ffffff',
    accent: '#92400e',
    sealOuter: '#991b1b',
    sealInner: '#e11d48',
    sealText: '#fef08a',
    pillBg: '#fef9c3',
    pillBorder: '#ca8a04',
    pillText: '#713f12',
    paperTop: '#fffef5',
    paperMid: '#fef3c7',
    paperBot: '#fde68a',
    headerTag: 'GOLDENE FINALE-URKUNDE',
  },
  bonus: {
    bannerTop: '#9333ea',
    bannerBottom: '#6b21a8',
    bannerBorder: '#3b0764',
    bannerText: '#fef08a',
    accent: '#7e22ce',
    sealOuter: '#7e22ce',
    sealInner: '#a855f7',
    sealText: '#fef08a',
    pillBg: '#f3e8ff',
    pillBorder: '#9333ea',
    pillText: '#581c87',
    paperTop: '#fffdf7',
    paperMid: '#faf5ff',
    paperBot: '#f3e8ff',
    headerTag: 'PIRATEN-ABZEICHEN',
  },
  cannon: {
    bannerTop: '#334155',
    bannerBottom: '#0f172a',
    bannerBorder: '#020617',
    bannerText: '#fef08a',
    accent: '#1e293b',
    sealOuter: '#b45309',
    sealInner: '#d97706',
    sealText: '#fffbeb',
    pillBg: '#f1f5f9',
    pillBorder: '#475569',
    pillText: '#1e293b',
    paperTop: '#fffdf5',
    paperMid: '#fef6e0',
    paperBot: '#f3e3bd',
    headerTag: 'PIRATEN-ABZEICHEN',
  },
  bottle: {
    bannerTop: '#0284c7',
    bannerBottom: '#0e7490',
    bannerBorder: '#164e63',
    bannerText: '#fef08a',
    accent: '#0e7490',
    sealOuter: '#0369a1',
    sealInner: '#0284c7',
    sealText: '#fef08a',
    pillBg: '#e0f2fe',
    pillBorder: '#0284c7',
    pillText: '#0c4a6e',
    paperTop: '#fffdf6',
    paperMid: '#f4f9fa',
    paperBot: '#e5f1f5',
    headerTag: 'PIRATEN-ABZEICHEN',
  },
  lock: {
    bannerTop: '#0f766e',
    bannerBottom: '#115e59',
    bannerBorder: '#134e4a',
    bannerText: '#fef08a',
    accent: '#0f766e',
    sealOuter: '#0f766e',
    sealInner: '#14b8a6',
    sealText: '#fef08a',
    pillBg: '#ccfbf1',
    pillBorder: '#0d9488',
    pillText: '#115e59',
    paperTop: '#fffdf6',
    paperMid: '#f4faf7',
    paperBot: '#e3f3ec',
    headerTag: 'PIRATEN-ABZEICHEN',
  },
  stars: {
    bannerTop: '#d97706',
    bannerBottom: '#92400e',
    bannerBorder: '#451a03',
    bannerText: '#fef08a',
    accent: '#b45309',
    sealOuter: '#b45309',
    sealInner: '#f59e0b',
    sealText: '#451a03',
    pillBg: '#fef3c7',
    pillBorder: '#f59e0b',
    pillText: '#78350f',
    paperTop: '#fffdf2',
    paperMid: '#fef6d8',
    paperBot: '#f9e3a8',
    headerTag: 'PIRATEN-ABZEICHEN',
  },
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  filled: boolean
): void {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = filled ? '#fbbf24' : '#e5d5b0';
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = filled ? '#78350f' : '#a8926a';
  ctx.stroke();
}

function drawCompassWatermark(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(180, 120, 40, 0.11)';
  ctx.fillStyle = 'rgba(180, 120, 40, 0.08)';
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const len = i % 2 === 0 ? r * 1.08 : r * 0.72;
    const spread = i % 2 === 0 ? 0.16 : 0.12;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle - spread) * r * 0.24, Math.sin(angle - spread) * r * 0.24);
    ctx.lineTo(Math.cos(angle) * len, Math.sin(angle) * len);
    ctx.lineTo(Math.cos(angle + spread) * r * 0.24, Math.sin(angle + spread) * r * 0.24);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawCornerOrnament(ctx: CanvasRenderingContext2D, x: number, y: number, sx: number, sy: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.fillStyle = '#d97706';
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(22, 0);
  ctx.lineTo(66, 0);
  ctx.moveTo(0, 22);
  ctx.lineTo(0, 66);
  ctx.stroke();
  ctx.restore();
}

function drawWaxSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  palette: ThemePalette,
  sealText: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.08);

  // Ribbons behind seal
  ctx.fillStyle = palette.sealOuter;
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-34, 48);
  ctx.lineTo(-54, 118);
  ctx.lineTo(-28, 102);
  ctx.lineTo(-8, 122);
  ctx.lineTo(4, 52);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(34, 48);
  ctx.lineTo(54, 118);
  ctx.lineTo(28, 102);
  ctx.lineTo(8, 122);
  ctx.lineTo(-4, 52);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Scalloped wax outer edge
  const spikes = 22;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 74 : 66;
    const a = (i * Math.PI) / spikes;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = palette.sealOuter;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#451a03';
  ctx.stroke();

  // Inner embossed circle
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.fillStyle = palette.sealInner;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#fef08a';
  ctx.stroke();

  // Inner dashed ring
  ctx.save();
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, 47, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.75)';
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = palette.sealText;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 11.5px "VarelaRound", sans-serif';
  ctx.fillText(t('PIRATEN-SIEGEL', 'PIRATE SEAL'), 0, -25);

  ctx.font = `400 ${sealText.length > 5 ? 19 : 25}px "LilitaOne", "VarelaRound", sans-serif`;
  ctx.fillText(sealText, 0, 2);

  ctx.font = 'bold 11px "VarelaRound", sans-serif';
  ctx.fillText(t('★ GEPRÜFT ★', '★ VERIFIED ★'), 0, 27);

  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const next = current ? `${current} ${w}` : w;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawMedallionImage(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  img: HTMLImageElement | null,
  bgColor: string,
  borderColor: string,
  half?: 'left' | 'right'
): void {
  ctx.save();
  // Soft shadow
  ctx.beginPath();
  ctx.arc(cx, cy + 5, radius + 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(69, 26, 3, 0.22)';
  ctx.fill();

  // Circle frame
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = borderColor;
  ctx.stroke();

  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 5, 0, Math.PI * 2);
    ctx.clip();

    const srcX = half === 'right' ? img.naturalWidth / 2 : 0;
    const srcW = half ? img.naturalWidth / 2 : img.naturalWidth;
    const srcH = img.naturalHeight;

    const maxDraw = (radius - 10) * 1.92;
    const scale = Math.min(maxDraw / srcW, maxDraw / srcH);
    const dw = srcW * scale;
    const dh = srcH * scale;
    ctx.drawImage(img, srcX, 0, srcW, srcH, cx - dw / 2, cy - dh / 2, dw, dh);
    ctx.restore();
  }

  // Inner gold ring
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 5, 0, Math.PI * 2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#fef08a';
  ctx.stroke();
  ctx.restore();
}

export async function renderCertificateToCanvas(
  canvas: HTMLCanvasElement,
  cert: CertificateDefinition,
  save: SaveData
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  canvas.width = CERT_WIDTH;
  canvas.height = CERT_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const status = cert.evaluate(save);
  const palette = THEME_PALETTES[cert.theme];
  const pirateName = getPirateName();
  const dedication = getDedicationText(cert);

  const [josefineImg, subjectImg] = await Promise.all([
    loadSpriteImage('assets/sprites/josefine.png'),
    loadSpriteImage(cert.spritePath),
  ]);

  ctx.clearRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  // Outer warm wooden frame backdrop
  const woodGrad = ctx.createLinearGradient(0, 0, 0, CERT_HEIGHT);
  woodGrad.addColorStop(0, '#78350f');
  woodGrad.addColorStop(0.5, '#5c280a');
  woodGrad.addColorStop(1, '#451a03');
  drawRoundedRect(ctx, 0, 0, CERT_WIDTH, CERT_HEIGHT, 36);
  ctx.fillStyle = woodGrad;
  ctx.fill();

  // Inner gold trim
  drawRoundedRect(ctx, 18, 18, CERT_WIDTH - 36, CERT_HEIGHT - 36, 28);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#fbbf24';
  ctx.stroke();

  // Main parchment sheet
  const paperGrad = ctx.createLinearGradient(0, 32, 0, CERT_HEIGHT - 32);
  paperGrad.addColorStop(0, palette.paperTop);
  paperGrad.addColorStop(0.55, palette.paperMid);
  paperGrad.addColorStop(1, palette.paperBot);
  drawRoundedRect(ctx, 32, 32, CERT_WIDTH - 64, CERT_HEIGHT - 64, 22);
  ctx.fillStyle = paperGrad;
  ctx.fill();

  // Subtle parchment edge vignette
  ctx.save();
  drawRoundedRect(ctx, 32, 32, CERT_WIDTH - 64, CERT_HEIGHT - 64, 22);
  ctx.clip();
  const vig = ctx.createRadialGradient(
    CERT_WIDTH / 2,
    CERT_HEIGHT / 2,
    300,
    CERT_WIDTH / 2,
    CERT_HEIGHT / 2,
    820
  );
  vig.addColorStop(0, 'rgba(180, 83, 9, 0)');
  vig.addColorStop(1, 'rgba(120, 53, 15, 0.14)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  // Compass rose watermark
  drawCompassWatermark(ctx, CERT_WIDTH / 2, CERT_HEIGHT / 2 + 24, 230);
  ctx.restore();

  // Decorative inner double border
  drawRoundedRect(ctx, 52, 52, CERT_WIDTH - 104, CERT_HEIGHT - 104, 16);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#b45309';
  ctx.stroke();

  drawRoundedRect(ctx, 64, 64, CERT_WIDTH - 128, CERT_HEIGHT - 128, 12);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(180, 83, 9, 0.48)';
  ctx.stroke();

  // Corner ornaments
  drawCornerOrnament(ctx, 78, 78, 1, 1);
  drawCornerOrnament(ctx, CERT_WIDTH - 78, 78, -1, 1);
  drawCornerOrnament(ctx, 78, CERT_HEIGHT - 78, 1, -1);
  drawCornerOrnament(ctx, CERT_WIDTH - 78, CERT_HEIGHT - 78, -1, -1);

  // Top Header Ribbon Banner
  const bannerW = 820;
  const bannerH = 92;
  const bannerX = (CERT_WIDTH - bannerW) / 2;
  const bannerY = 82;

  ctx.save();
  ctx.shadowColor = 'rgba(69, 26, 3, 0.28)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;
  const bGrad = ctx.createLinearGradient(0, bannerY, 0, bannerY + bannerH);
  bGrad.addColorStop(0, palette.bannerTop);
  bGrad.addColorStop(1, palette.bannerBottom);
  drawRoundedRect(ctx, bannerX, bannerY, bannerW, bannerH, 24);
  ctx.fillStyle = bGrad;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, bannerX, bannerY, bannerW, bannerH, 24);
  ctx.lineWidth = 5;
  ctx.strokeStyle = palette.bannerBorder;
  ctx.stroke();

  const headerTag =
    cert.theme === 'parchment'
      ? t('SCHATZKARTEN-URKUNDE', 'TREASURE MAP CERTIFICATE')
      : cert.theme === 'finale'
        ? t('GOLDENE FINALE-URKUNDE', 'GOLDEN FINALE CERTIFICATE')
        : t('PIRATEN-ABZEICHEN', 'PIRATE BADGE');

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '400 44px "LilitaOne", "VarelaRound", sans-serif';
  ctx.lineWidth = 6;
  ctx.strokeStyle = palette.bannerBorder;
  ctx.strokeText(headerTag, CERT_WIDTH / 2, bannerY + 40);
  ctx.fillStyle = palette.bannerText;
  ctx.fillText(headerTag, CERT_WIDTH / 2, bannerY + 40);

  ctx.font = 'bold 17px "VarelaRound", sans-serif';
  ctx.fillStyle = '#fffbeb';
  ctx.fillText(
    t(
      'PIRATEN MALREIHE · DAS EINMALEINS-ABENTEUER',
      'PIRATE TIMES TABLES · THE MULTIPLICATION ADVENTURE'
    ),
    CERT_WIDTH / 2,
    bannerY + 74
  );

  // Left & Right Medallions (Josefine + Koko on left, Island/Badge sprite on right)
  drawMedallionImage(ctx, 214, 430, 108, josefineImg, '#fef3c7', '#78350f');
  drawMedallionImage(
    ctx,
    CERT_WIDTH - 214,
    430,
    108,
    subjectImg,
    palette.pillBg,
    palette.bannerBorder,
    cert.spriteHalf
  );

  // Medallion captions
  ctx.font = 'bold 16px "VarelaRound", sans-serif';
  ctx.fillStyle = '#78350f';
  ctx.fillText(`${pirateName} & Koko`, 214, 560);
  ctx.fillText(cert.subtitle, CERT_WIDTH - 214, 560);

  // Center Dedication Content
  const cx = CERT_WIDTH / 2;

  ctx.font = 'bold 24px "VarelaRound", sans-serif';
  ctx.fillStyle = '#78350f';
  ctx.fillText(
    t('Hiermit wird feierlich bestätigt, dass', 'This proudly certifies that'),
    cx,
    232
  );

  // Pirate Name (prominent display font)
  ctx.font = '400 72px "LilitaOne", "VarelaRound", sans-serif';
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#fffbeb';
  ctx.strokeText(pirateName, cx, 306);
  ctx.fillStyle = '#451a03';
  ctx.fillText(pirateName, cx, 306);

  // Golden flourish underline
  const nameMetrics = ctx.measureText(pirateName);
  const lineHalf = Math.max(150, Math.min(270, nameMetrics.width / 2 + 28));
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - lineHalf, 350);
  ctx.lineTo(cx + lineHalf, 350);
  ctx.stroke();

  // Earned Title / Honor Pill
  const pillW = 680;
  const pillH = 66;
  drawRoundedRect(ctx, cx - pillW / 2, 372, pillW, pillH, 20);
  ctx.fillStyle = palette.pillBg;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = palette.pillBorder;
  ctx.stroke();

  ctx.font = '400 32px "LilitaOne", "VarelaRound", sans-serif';
  ctx.fillStyle = palette.pillText;
  ctx.fillText(cert.honorTitle, cx, 406);

  // Subtitle row: Chapter/Row name
  ctx.font = 'bold 23px "VarelaRound", sans-serif';
  ctx.fillStyle = palette.accent;
  ctx.fillText(`${cert.badgeLabel} · ${cert.title}`, cx, 470);

  // Dedication body text (wrapped cleanly between medallions)
  ctx.font = 'bold 23px "VarelaRound", sans-serif';
  ctx.fillStyle = '#451a03';
  const lines = wrapTextLines(ctx, dedication, 690);
  const startY = 516;
  const lineH = 34;
  lines.forEach((line, i) => {
    ctx.fillText(line, cx, startY + i * lineH);
  });

  // Stars row (when applicable) + Milestone Pill
  const starsY = 642;
  if (typeof status.stars === 'number' && status.stars > 0) {
    for (let s = 0; s < 3; s++) {
      drawStar(ctx, cx + (s - 1) * 74, starsY, 28, 12, s < status.stars);
    }
  } else {
    drawStar(ctx, cx, starsY, 28, 12, true);
  }

  // Milestone summary pill
  const mileY = 708;
  ctx.font = 'bold 21px "VarelaRound", sans-serif';
  const mileText = status.milestoneText;
  const mileW = Math.min(760, Math.max(340, ctx.measureText(mileText).width + 54));
  drawRoundedRect(ctx, cx - mileW / 2, mileY - 24, mileW, 48, 24);
  ctx.fillStyle = '#fffbeb';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#d97706';
  ctx.stroke();
  ctx.fillStyle = '#78350f';
  ctx.fillText(mileText, cx, mileY + 1);

  // Footer: Date + Signature on left, Pirate Wax Seal on right
  ctx.textAlign = 'left';
  ctx.font = 'bold 20px "VarelaRound", sans-serif';
  ctx.fillStyle = '#78350f';
  ctx.fillText(`${t('Verliehen am:', 'Awarded on:')} ${status.earnedDate}`, 128, 816);

  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(128, 868);
  ctx.lineTo(440, 868);
  ctx.stroke();

  ctx.font = 'italic bold 20px "VarelaRound", sans-serif';
  ctx.fillStyle = '#451a03';
  ctx.fillText(t('Papagei Koko & die Piraten-Crew', 'Parrot Koko & the Pirate Crew'), 128, 852);
  ctx.font = 'bold 15px "VarelaRound", sans-serif';
  ctx.fillStyle = '#92400e';
  ctx.fillText(
    t('Offizielle Schatzkarten-Bestätigung', 'Official Treasure Map Confirmation'),
    128,
    890
  );

  // Wax Seal on bottom right
  drawWaxSeal(ctx, CERT_WIDTH - 220, 792, palette, status.sealText);
}

export async function downloadCertificatePng(
  cert: CertificateDefinition,
  save: SaveData
): Promise<boolean> {
  const offscreen = document.createElement('canvas');
  await renderCertificateToCanvas(offscreen, cert, save);

  return new Promise<boolean>((resolve) => {
    const triggerAnchor = (href: string, revoke?: boolean) => {
      const a = document.createElement('a');
      a.href = href;
      a.download = cert.downloadFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (revoke) {
        window.setTimeout(() => URL.revokeObjectURL(href), 1500);
      }
      resolve(true);
    };

    try {
      if (typeof offscreen.toBlob === 'function') {
        offscreen.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            triggerAnchor(url, true);
          } else {
            try {
              triggerAnchor(offscreen.toDataURL('image/png'), false);
            } catch {
              resolve(false);
            }
          }
        }, 'image/png');
      } else {
        triggerAnchor(offscreen.toDataURL('image/png'), false);
      }
    } catch {
      resolve(false);
    }
  });
}
