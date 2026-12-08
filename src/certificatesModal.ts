import {
  ALL_CERTIFICATES,
  CertificateDefinition,
  CHAPTER_CERTIFICATES,
  getUnlockedCertificateCount,
  SPECIAL_BADGES,
} from './certificates';
import { downloadCertificatePng, renderCertificateToCanvas } from './certificateRenderer';
import { gameState } from './gameState';
import { getPiratePossessive } from './pirateName';
import { ttsManager } from './tts';

type GalleryFilter = 'all' | 'chapters' | 'badges';

let modalOverlay: HTMLDivElement | null = null;
let toastTimeout: number | undefined;
let keydownHandler: ((e: KeyboardEvent) => void) | null = null;

function injectStyles(): void {
  if (document.getElementById('pirate-cert-styles')) return;
  const style = document.createElement('style');
  style.id = 'pirate-cert-styles';
  style.textContent = `
    .pc-scrim {
      position: fixed;
      inset: 0;
      z-index: 9998;
      background: rgba(15, 23, 42, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding:
        calc(10px + env(safe-area-inset-top, 0px))
        calc(10px + env(safe-area-inset-right, 0px))
        calc(10px + env(safe-area-inset-bottom, 0px))
        calc(10px + env(safe-area-inset-left, 0px));
      pointer-events: auto;
      font-family: 'VarelaRound', sans-serif;
    }
    .pc-panel {
      width: 100%;
      max-width: 860px;
      max-height: calc(100dvh - 20px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
      background: #fffbeb;
      border: 5px solid #78350f;
      border-radius: 24px;
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.48);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      color: #451a03;
    }
    .pc-header {
      background: linear-gradient(180deg, #f59e0b 0%, #d97706 100%);
      border-bottom: 4px solid #78350f;
      padding: 11px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }
    .pc-header-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex-wrap: wrap;
    }
    .pc-title {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 24px;
      color: #fef08a;
      text-shadow: 0 2px 0 #451a03, -1px -1px 0 #451a03, 1px -1px 0 #451a03, -1px 1px 0 #451a03, 1px 1px 0 #451a03;
      margin: 0;
      line-height: 1.15;
    }
    .pc-counter-pill {
      background: #451a03;
      color: #fef08a;
      border: 2.5px solid #fde68a;
      border-radius: 999px;
      padding: 4px 12px;
      font-size: 13px;
      font-weight: bold;
      white-space: nowrap;
    }
    .pc-close-x {
      background: #fffbeb;
      color: #451a03;
      border: 3px solid #451a03;
      border-radius: 12px;
      font-family: 'LilitaOne', sans-serif;
      font-size: 18px;
      width: 38px;
      height: 38px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .pc-close-x:active { transform: scale(0.94); }
    .pc-body {
      padding: 12px 16px 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      -webkit-overflow-scrolling: touch;
    }
    .pc-toast {
      display: none;
      background: #15803d;
      color: #ffffff;
      border: 2.5px solid #14532d;
      border-radius: 12px;
      padding: 8px 12px;
      font-weight: bold;
      font-size: 14px;
      text-align: center;
      flex-shrink: 0;
    }
    .pc-toast.info {
      background: #b45309;
      border-color: #78350f;
    }
    .pc-toast.show {
      display: block;
    }
    .pc-tabs {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
    }
    .pc-tab-group {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .pc-tab {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 15px;
      padding: 7px 14px;
      border-radius: 999px;
      border: 2.5px solid #78350f;
      background: #fef3c7;
      color: #78350f;
      cursor: pointer;
      transition: transform 0.1s ease, background 0.12s ease;
    }
    .pc-tab.active {
      background: #7c3aed;
      border-color: #4c1d95;
      color: #fef08a;
    }
    .pc-tab:active { transform: scale(0.96); }
    .pc-subtitle-hint {
      font-size: 13px;
      font-weight: bold;
      color: #78350f;
    }
    .pc-section-heading {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 19px;
      color: #78350f;
      margin: 4px 0 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .pc-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(176px, 1fr));
      gap: 10px;
    }
    @media (max-width: 480px) {
      .pc-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .pc-title {
        font-size: 20px;
      }
      .pc-body {
        padding: 10px 10px 14px;
      }
    }
    .pc-card {
      position: relative;
      background: linear-gradient(180deg, #fffdf4 0%, #fef3c7 100%);
      border: 3px solid #d97706;
      border-radius: 16px;
      padding: 10px 10px 11px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 5px;
      cursor: pointer;
      box-shadow: 0 4px 0 rgba(120, 53, 15, 0.22);
      transition: transform 0.12s ease, box-shadow 0.12s ease;
      font-family: inherit;
      color: #451a03;
    }
    .pc-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 0 rgba(120, 53, 15, 0.28);
    }
    .pc-card:active {
      transform: translateY(1px);
    }
    .pc-card.finale {
      background: linear-gradient(180deg, #fffef2 0%, #fde68a 100%);
      border-color: #ca8a04;
      box-shadow: 0 4px 0 rgba(161, 98, 7, 0.35);
    }
    .pc-card.locked {
      background: #f1f5f9;
      border-color: #94a3b8;
      color: #475569;
      box-shadow: 0 3px 0 rgba(71, 85, 105, 0.18);
    }
    .pc-card-badge {
      font-size: 11px;
      font-weight: bold;
      padding: 2px 8px;
      border-radius: 999px;
      background: #78350f;
      color: #fef08a;
    }
    .pc-card.finale .pc-card-badge {
      background: #b91c1c;
      color: #fef08a;
    }
    .pc-card.locked .pc-card-badge {
      background: #64748b;
      color: #f8fafc;
    }
    .pc-card-art-wrap {
      position: relative;
      width: 68px;
      height: 68px;
      border-radius: 50%;
      background: #fffbeb;
      border: 3px solid #f59e0b;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
    }
    .pc-card.locked .pc-card-art-wrap {
      background: #e2e8f0;
      border-color: #94a3b8;
    }
    .pc-card-art {
      width: 54px;
      height: 54px;
      object-fit: contain;
    }
    .pc-card-art.half-right {
      width: 54px;
      height: 54px;
      object-fit: cover;
      object-position: right center;
    }
    .pc-card.locked .pc-card-art {
      filter: grayscale(1) brightness(0.45) contrast(0.9);
      opacity: 0.52;
    }
    .pc-card-lock-overlay {
      position: absolute;
      width: 28px;
      height: 28px;
      object-fit: contain;
      filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.4));
    }
    .pc-card-title {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 16px;
      line-height: 1.15;
      color: #451a03;
      overflow-wrap: break-word;
    }
    .pc-card.locked .pc-card-title {
      color: #475569;
    }
    .pc-card-sub {
      font-size: 12px;
      font-weight: bold;
      color: #92400e;
      line-height: 1.25;
    }
    .pc-card.locked .pc-card-sub {
      color: #64748b;
      font-size: 11.5px;
    }
    .pc-card-stars {
      font-size: 15px;
      letter-spacing: 2px;
      color: #d97706;
      line-height: 1;
    }
    .pc-card-cta {
      margin-top: auto;
      padding: 4px 10px;
      border-radius: 999px;
      background: #16a34a;
      color: #ffffff;
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 12.5px;
      border: 2px solid #14532d;
    }
    .pc-detail-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .pc-canvas-frame {
      width: fit-content;
      max-width: 100%;
      margin: 0 auto;
      background: #451a03;
      border: 4px solid #78350f;
      border-radius: 18px;
      padding: 6px;
      box-shadow: 0 10px 26px rgba(69, 26, 3, 0.28);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .pc-canvas {
      display: block;
      max-width: 100%;
      width: auto;
      height: auto;
      max-height: 58dvh;
      object-fit: contain;
      border-radius: 12px;
    }
    .pc-btn {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 16px;
      padding: 9px 16px;
      border-radius: 14px;
      border: 3px solid #451a03;
      background: #f59e0b;
      color: #451a03;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 3px 0 rgba(69, 26, 3, 0.35);
    }
    .pc-btn:active { transform: translateY(1px); }
    .pc-btn.green {
      background: #22c55e;
      border-color: #14532d;
      color: #ffffff;
    }
    .pc-btn.blue {
      background: #0284c7;
      border-color: #0c4a6e;
      color: #ffffff;
    }
    .pc-detail-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .pc-detail-meta {
      text-align: center;
      font-size: 13px;
      font-weight: bold;
      color: #78350f;
    }
  `;
  document.head.appendChild(style);
}

export function isCertificatesModalOpen(): boolean {
  return modalOverlay !== null;
}

export function closeCertificatesModal(): void {
  if (keydownHandler) {
    window.removeEventListener('keydown', keydownHandler);
    keydownHandler = null;
  }
  if (modalOverlay) {
    modalOverlay.remove();
    modalOverlay = null;
  }
  if (toastTimeout !== undefined) {
    window.clearTimeout(toastTimeout);
    toastTimeout = undefined;
  }
  gameState.snapshot.certificatesModalOpen = false;
}

export interface CertificatesModalOptions {
  onClickSfx?: () => void;
  onSaveSfx?: () => void;
}

export function openCertificatesModal(options?: CertificatesModalOptions): void {
  injectStyles();
  closeCertificatesModal();
  ttsManager.stop();

  const save = gameState.save;
  let activeFilter: GalleryFilter = 'all';
  let selectedCert: CertificateDefinition | null = null;

  const scrim = document.createElement('div');
  scrim.className = 'pc-scrim';
  scrim.id = 'pirate-certificates-modal';
  scrim.setAttribute('role', 'dialog');
  scrim.setAttribute('aria-modal', 'true');
  scrim.setAttribute('aria-label', 'Urkunden-Galerie');

  const panel = document.createElement('div');
  panel.className = 'pc-panel';
  panel.addEventListener('pointerdown', (e) => e.stopPropagation());
  panel.addEventListener('click', (e) => e.stopPropagation());

  // Header
  const header = document.createElement('div');
  header.className = 'pc-header';

  const headerLeft = document.createElement('div');
  headerLeft.className = 'pc-header-left';

  const title = document.createElement('h2');
  title.className = 'pc-title';
  title.textContent = `${getPiratePossessive()} Urkunden-Galerie`;

  const counts = getUnlockedCertificateCount(save);
  const counterPill = document.createElement('span');
  counterPill.className = 'pc-counter-pill';
  counterPill.textContent = `${counts.unlocked} / ${counts.total} freigeschaltet`;

  headerLeft.append(title, counterPill);

  const closeX = document.createElement('button');
  closeX.type = 'button';
  closeX.className = 'pc-close-x';
  closeX.textContent = '✕';
  closeX.setAttribute('aria-label', 'Schließen');
  closeX.addEventListener('click', () => {
    options?.onClickSfx?.();
    closeCertificatesModal();
  });

  header.append(headerLeft, closeX);

  // Body
  const body = document.createElement('div');
  body.className = 'pc-body';

  const toastEl = document.createElement('div');
  toastEl.className = 'pc-toast';

  const showToast = (msg: string, isInfo = false) => {
    toastEl.textContent = msg;
    toastEl.className = `pc-toast show${isInfo ? ' info' : ''}`;
    if (toastTimeout !== undefined) window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.className = 'pc-toast';
    }, 3200);
  };

  const contentHost = document.createElement('div');
  contentHost.style.display = 'flex';
  contentHost.style.flexDirection = 'column';
  contentHost.style.gap = '12px';

  const buildCard = (cert: CertificateDefinition): HTMLButtonElement => {
    const status = cert.evaluate(save);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pc-card${status.unlocked ? '' : ' locked'}${cert.theme === 'finale' && status.unlocked ? ' finale' : ''}`;
    btn.dataset.certId = cert.id;
    btn.dataset.unlocked = status.unlocked ? '1' : '0';

    const badge = document.createElement('span');
    badge.className = 'pc-card-badge';
    badge.textContent = cert.badgeLabel;

    const artWrap = document.createElement('div');
    artWrap.className = 'pc-card-art-wrap';

    const img = document.createElement('img');
    img.className = `pc-card-art${cert.spriteHalf === 'right' ? ' half-right' : ''}`;
    img.src = cert.spritePath;
    img.alt = cert.title;
    artWrap.appendChild(img);

    if (!status.unlocked) {
      const lockImg = document.createElement('img');
      lockImg.className = 'pc-card-lock-overlay';
      lockImg.src = 'assets/sprites/lock_icon.png';
      lockImg.alt = 'Gesperrt';
      artWrap.appendChild(lockImg);
    }

    const titleEl = document.createElement('div');
    titleEl.className = 'pc-card-title';
    titleEl.textContent = cert.title;

    const subEl = document.createElement('div');
    subEl.className = 'pc-card-sub';
    subEl.textContent = status.unlocked ? cert.subtitle : cert.lockedHint;

    btn.append(badge, artWrap, titleEl, subEl);

    if (status.unlocked) {
      if (typeof status.stars === 'number' && status.stars > 0) {
        const starsEl = document.createElement('div');
        starsEl.className = 'pc-card-stars';
        starsEl.textContent = '★'.repeat(status.stars) + '☆'.repeat(Math.max(0, 3 - status.stars));
        btn.appendChild(starsEl);
      }

      const cta = document.createElement('span');
      cta.className = 'pc-card-cta';
      cta.textContent = 'Urkunde ansehen';
      btn.appendChild(cta);
    }

    btn.addEventListener('click', () => {
      options?.onClickSfx?.();
      if (!status.unlocked) {
        showToast(`Noch gesperrt: ${cert.lockedHint}`, true);
        return;
      }
      selectedCert = cert;
      render();
    });

    return btn;
  };

  const renderGallery = () => {
    contentHost.innerHTML = '';

    // Filter tabs bar
    const tabsBar = document.createElement('div');
    tabsBar.className = 'pc-tabs';

    const tabGroup = document.createElement('div');
    tabGroup.className = 'pc-tab-group';

    const tabDefs: Array<{ id: GalleryFilter; label: string }> = [
      { id: 'all', label: `Alle (${ALL_CERTIFICATES.length})` },
      { id: 'chapters', label: `Schatzkarten (${CHAPTER_CERTIFICATES.length})` },
      { id: 'badges', label: `Abzeichen (${SPECIAL_BADGES.length})` },
    ];

    for (const t of tabDefs) {
      const tabBtn = document.createElement('button');
      tabBtn.type = 'button';
      tabBtn.className = `pc-tab${activeFilter === t.id ? ' active' : ''}`;
      tabBtn.textContent = t.label;
      tabBtn.addEventListener('click', () => {
        options?.onClickSfx?.();
        activeFilter = t.id;
        renderGallery();
      });
      tabGroup.appendChild(tabBtn);
    }

    const hint = document.createElement('div');
    hint.className = 'pc-subtitle-hint';
    hint.textContent = 'Tippe auf eine Urkunde, um sie anzusehen und zu speichern!';

    tabsBar.append(tabGroup, hint);
    contentHost.appendChild(tabsBar);

    if (activeFilter === 'all' || activeFilter === 'chapters') {
      const chHeading = document.createElement('h3');
      chHeading.className = 'pc-section-heading';
      chHeading.textContent = 'Schatzkarten-Urkunden (Kapitel 1–11)';
      contentHost.appendChild(chHeading);

      const chGrid = document.createElement('div');
      chGrid.className = 'pc-grid';
      for (const cert of CHAPTER_CERTIFICATES) {
        chGrid.appendChild(buildCard(cert));
      }
      contentHost.appendChild(chGrid);
    }

    if (activeFilter === 'all' || activeFilter === 'badges') {
      const bHeading = document.createElement('h3');
      bHeading.className = 'pc-section-heading';
      bHeading.textContent = 'Besondere Piraten-Abzeichen';
      contentHost.appendChild(bHeading);

      const bGrid = document.createElement('div');
      bGrid.className = 'pc-grid';
      for (const cert of SPECIAL_BADGES) {
        bGrid.appendChild(buildCard(cert));
      }
      contentHost.appendChild(bGrid);
    }
  };

  const renderDetail = (cert: CertificateDefinition) => {
    contentHost.innerHTML = '';

    const topBar = document.createElement('div');
    topBar.className = 'pc-detail-bar';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'pc-btn blue';
    backBtn.textContent = '← Zur Galerie';
    backBtn.addEventListener('click', () => {
      options?.onClickSfx?.();
      selectedCert = null;
      render();
    });

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'pc-btn green';
    saveBtn.id = 'pc-download-cert-btn';
    saveBtn.textContent = 'Als Bild speichern (PNG)';
    saveBtn.addEventListener('click', async () => {
      saveBtn.disabled = true;
      saveBtn.textContent = 'Wird gespeichert …';
      const ok = await downloadCertificatePng(cert, save);
      saveBtn.disabled = false;
      saveBtn.textContent = 'Als Bild speichern (PNG)';
      if (ok) {
        options?.onSaveSfx?.();
        showToast(`Urkunde „${cert.title}“ als PNG-Erinnerung gespeichert!`);
      } else {
        showToast('Speichern hat leider nicht geklappt. Versuch es noch mal!', true);
      }
    });

    topBar.append(backBtn, saveBtn);
    contentHost.appendChild(topBar);

    const frame = document.createElement('div');
    frame.className = 'pc-canvas-frame';

    const canvas = document.createElement('canvas');
    canvas.className = 'pc-canvas';
    canvas.id = 'pc-certificate-canvas';
    frame.appendChild(canvas);
    contentHost.appendChild(frame);

    const meta = document.createElement('div');
    meta.className = 'pc-detail-meta';
    meta.textContent = `Datei: ${cert.downloadFilename} · Hohe Auflösung zum Ausdrucken & Aufheben!`;
    contentHost.appendChild(meta);

    renderCertificateToCanvas(canvas, cert, save).catch(() => {});
  };

  const render = () => {
    body.scrollTop = 0;
    if (selectedCert) {
      renderDetail(selectedCert);
    } else {
      renderGallery();
    }
  };

  body.append(toastEl, contentHost);
  panel.append(header, body);
  scrim.appendChild(panel);
  scrim.addEventListener('click', (e) => {
    if (e.target === scrim) {
      options?.onClickSfx?.();
      closeCertificatesModal();
    }
  });

  keydownHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (selectedCert) {
        selectedCert = null;
        render();
      } else {
        closeCertificatesModal();
      }
    }
  };
  window.addEventListener('keydown', keydownHandler);

  render();
  document.body.appendChild(scrim);
  modalOverlay = scrim;
  gameState.snapshot.certificatesModalOpen = true;
}
