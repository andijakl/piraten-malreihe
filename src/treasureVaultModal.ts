import { DivisionMission, getDivisionMissions } from './divisionMissions';
import { gameState } from './gameState';
import { t } from './i18n';
import { ttsManager } from './tts';

export type VaultModalTab = 'missions' | 'vault';

export interface TreasureVaultModalOptions {
  initialTab?: VaultModalTab;
  onStartMission: (missionId: number) => void;
  onCoinsChanged?: () => void;
  onClickSfx?: () => void;
  onPurchaseSfx?: () => void;
  onErrorSfx?: () => void;
}

let modalOverlay: HTMLDivElement | null = null;
let keydownHandler: ((e: KeyboardEvent) => void) | null = null;
let toastTimer: number | undefined;

function injectStyles(): void {
  if (document.getElementById('piko-vault-styles')) return;
  const style = document.createElement('style');
  style.id = 'piko-vault-styles';
  style.textContent = `
    .pv-scrim {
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
    .pv-panel {
      width: 100%;
      max-width: 900px;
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
    .pv-header {
      background: linear-gradient(180deg, #10b981 0%, #059669 100%);
      border-bottom: 4px solid #065f46;
      padding: 10px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }
    .pv-header-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex-wrap: wrap;
    }
    .pv-bird-avatar {
      width: 44px;
      height: 44px;
      object-fit: contain;
      filter: drop-shadow(0 2px 3px rgba(0,0,0,0.35));
      flex-shrink: 0;
    }
    .pv-title {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 24px;
      color: #fef08a;
      text-shadow: 0 2px 0 #064e3b, -1px -1px 0 #064e3b, 1px -1px 0 #064e3b, -1px 1px 0 #064e3b, 1px 1px 0 #064e3b;
      margin: 0;
      line-height: 1.15;
    }
    .pv-header-right {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }
    .pv-coin-pill {
      background: #451a03;
      color: #fef08a;
      border: 2.5px solid #fbbf24;
      border-radius: 999px;
      padding: 4px 12px;
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 16px;
      display: flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .pv-coin-pill img {
      width: 20px;
      height: 20px;
      object-fit: contain;
    }
    .pv-close-x {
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
    .pv-close-x:active { transform: scale(0.94); }
    .pv-topbar {
      padding: 10px 16px 8px;
      background: #fef3c7;
      border-bottom: 2.5px solid #fde68a;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      flex-shrink: 0;
    }
    .pv-tabs {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .pv-tab {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 15px;
      padding: 8px 16px;
      border-radius: 999px;
      border: 2.5px solid #78350f;
      background: #fffbeb;
      color: #78350f;
      cursor: pointer;
      transition: transform 0.1s ease, background 0.12s ease;
    }
    .pv-tab.active {
      background: #059669;
      border-color: #064e3b;
      color: #fef08a;
    }
    .pv-tab:active { transform: scale(0.96); }
    .pv-progress-pill {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 14px;
      color: #065f46;
      background: #d1fae5;
      border: 2px solid #10b981;
      border-radius: 999px;
      padding: 5px 12px;
      white-space: nowrap;
    }
    .pv-body {
      padding: 12px 16px 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      -webkit-overflow-scrolling: touch;
    }
    .pv-toast {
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
    .pv-toast.warn {
      background: #b45309;
      border-color: #78350f;
    }
    .pv-toast.show { display: block; }
    .pv-banner {
      background: linear-gradient(135deg, #ecfdf5 0%, #fef9c3 100%);
      border: 2.5px solid #10b981;
      border-radius: 16px;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .pv-banner-text {
      font-size: 14px;
      font-weight: bold;
      color: #065f46;
      line-height: 1.35;
      flex: 1 1 260px;
    }
    .pv-progress-bar-wrap {
      flex: 0 1 220px;
      min-width: 140px;
      height: 14px;
      background: #e2e8f0;
      border-radius: 999px;
      border: 2px solid #065f46;
      overflow: hidden;
    }
    .pv-progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #f59e0b 0%, #10b981 100%);
      transition: width 0.25s ease;
    }
    .pv-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
    .pv-card {
      background: #ffffff;
      border: 3px solid #d97706;
      border-radius: 18px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: 0 4px 10px rgba(69, 26, 3, 0.08);
    }
    .pv-card.locked {
      background: #f8fafc;
      border-color: #94a3b8;
    }
    .pv-card.found {
      background: linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%);
      border-color: #16a34a;
    }
    .pv-card-top {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .pv-treasure-box {
      width: 64px;
      height: 64px;
      border-radius: 14px;
      background: radial-gradient(circle, #fef08a 0%, #fde68a 65%, #f59e0b 100%);
      border: 2.5px solid #b45309;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }
    .pv-card.locked .pv-treasure-box {
      background: #e2e8f0;
      border-color: #94a3b8;
    }
    .pv-treasure-sprite {
      width: 60px;
      height: 60px;
      position: relative;
      overflow: hidden;
      flex-shrink: 0;
    }
    .pv-treasure-sprite img {
      position: absolute;
      width: 700%;
      height: 350%;
      max-width: none;
      max-height: none;
      display: block;
      pointer-events: none;
      user-select: none;
    }
    .pv-treasure-sprite.silhouette img {
      filter: brightness(0) opacity(0.32);
    }
    .pv-card-meta {
      min-width: 0;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .pv-badges {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .pv-badge {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 12px;
      padding: 2px 8px;
      border-radius: 999px;
      color: #ffffff;
      background: #0284c7;
    }
    .pv-badge.found {
      background: #16a34a;
    }
    .pv-badge.locked {
      background: #64748b;
    }
    .pv-card-title {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 17px;
      color: #451a03;
      line-height: 1.2;
      margin: 0;
    }
    .pv-card-sub {
      font-size: 12.5px;
      font-weight: bold;
      color: #78350f;
    }
    .pv-card-desc {
      font-size: 13px;
      color: #451a03;
      line-height: 1.38;
      margin: 0;
    }
    .pv-card-footer {
      margin-top: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 4px;
    }
    .pv-stars {
      font-size: 16px;
      letter-spacing: 2px;
      color: #f59e0b;
      font-weight: bold;
    }
    .pv-stars.empty {
      color: #cbd5e1;
    }
    .pv-btn {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 15px;
      padding: 8px 14px;
      min-height: 40px;
      border-radius: 12px;
      border: 2.5px solid #064e3b;
      background: #10b981;
      color: #ffffff;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .pv-btn:active { transform: scale(0.96); }
    .pv-btn.unlock {
      background: #f59e0b;
      border-color: #78350f;
      color: #451a03;
    }
    .pv-btn.disabled {
      background: #cbd5e1;
      border-color: #64748b;
      color: #475569;
    }
    .pv-btn.speak {
      background: #0284c7;
      border-color: #0c4a6e;
      color: #ffffff;
      font-size: 13px;
      padding: 6px 10px;
      min-height: 34px;
    }
    .pv-vault-card-icon {
      width: 82px;
      height: 82px;
      border-radius: 18px;
      background: radial-gradient(circle, #fef08a 0%, #fde68a 60%, #f59e0b 100%);
      border: 3px solid #b45309;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .pv-card.locked .pv-vault-card-icon {
      background: #e2e8f0;
      border-color: #94a3b8;
    }
    .pv-vault-card-icon .pv-treasure-sprite {
      width: 76px;
      height: 76px;
    }
    @media (max-width: 640px) {
      .pv-grid {
        grid-template-columns: 1fr;
      }
      .pv-title {
        font-size: 20px;
      }
      .pv-bird-avatar {
        width: 36px;
        height: 36px;
      }
    }
  `;
  document.head.appendChild(style);
}

// Normalized artwork centers inside each 1024x1024 bottom-anchored cell of piko_treasures_4x2.png
const TREASURE_FRAME_CENTERS: ReadonlyArray<{ cx: number; cy: number }> = [
  { cx: 0.5, cy: 0.746 }, // 0: Goldenes Sonnen-Amulett
  { cx: 0.5, cy: 0.826 }, // 1: Smaragd-Krone
  { cx: 0.5, cy: 0.74 },  // 2: Kristall-Kompass
  { cx: 0.5, cy: 0.754 }, // 3: Sternen-Kelch
  { cx: 0.5, cy: 0.738 }, // 4: Saphir-Burgschlüssel
  { cx: 0.5, cy: 0.754 }, // 5: Rubin-Feder
  { cx: 0.5, cy: 0.739 }, // 6: Perlen-Himmelslaterne
  { cx: 0.5, cy: 0.834 }, // 7: Archipel-Diadem
];

const TREASURE_CELL_ZOOM = 1.75;

function createTreasureSpriteEl(frame: number, silhouette: boolean): HTMLDivElement {
  const safeFrame = Math.max(0, Math.min(7, Math.floor(frame)));
  const col = safeFrame % 4;
  const row = Math.floor(safeFrame / 4);
  const center = TREASURE_FRAME_CENTERS[safeFrame] ?? { cx: 0.5, cy: 0.75 };

  const wrap = document.createElement('div');
  wrap.className = `pv-treasure-sprite ${silhouette ? 'silhouette' : ''}`;

  const img = document.createElement('img');
  img.src = 'assets/sprites/piko_treasures_4x2.png';
  img.alt = '';
  img.draggable = false;
  img.style.left = `${(50 - (col + center.cx) * TREASURE_CELL_ZOOM * 100).toFixed(2)}%`;
  img.style.top = `${(50 - (row + center.cy) * TREASURE_CELL_ZOOM * 100).toFixed(2)}%`;

  wrap.appendChild(img);
  return wrap;
}

function renderStars(count: number): string {
  if (count <= 0) return '☆☆☆';
  return '★'.repeat(count) + '☆'.repeat(Math.max(0, 3 - count));
}

export function isTreasureVaultOpen(): boolean {
  return modalOverlay !== null && modalOverlay.isConnected;
}

export function closeTreasureVault(): void {
  if (toastTimer !== undefined) {
    window.clearTimeout(toastTimer);
    toastTimer = undefined;
  }
  if (keydownHandler) {
    window.removeEventListener('keydown', keydownHandler);
    keydownHandler = null;
  }
  if (modalOverlay) {
    modalOverlay.remove();
    modalOverlay = null;
  }
  gameState.snapshot.treasureVaultOpen = false;
  ttsManager.stop();
}

export function openTreasureVault(options: TreasureVaultModalOptions): void {
  closeTreasureVault();
  injectStyles();

  let activeTab: VaultModalTab = options.initialTab ?? 'missions';

  const scrim = document.createElement('div');
  scrim.className = 'pv-scrim';
  scrim.setAttribute('role', 'dialog');
  scrim.setAttribute('aria-modal', 'true');

  const panel = document.createElement('div');
  panel.className = 'pv-panel';
  scrim.appendChild(panel);

  // Header
  const header = document.createElement('div');
  header.className = 'pv-header';

  const headerLeft = document.createElement('div');
  headerLeft.className = 'pv-header-left';

  const birdImg = document.createElement('img');
  birdImg.className = 'pv-bird-avatar';
  birdImg.src = 'assets/sprites/piko_bird.png';
  birdImg.alt = 'Piko';

  const titleEl = document.createElement('h2');
  titleEl.className = 'pv-title';
  headerLeft.append(birdImg, titleEl);

  const headerRight = document.createElement('div');
  headerRight.className = 'pv-header-right';

  const coinPill = document.createElement('div');
  coinPill.className = 'pv-coin-pill';
  const coinImg = document.createElement('img');
  coinImg.src = 'assets/sprites/gold_coin.png';
  coinImg.alt = '';
  const coinSpan = document.createElement('span');
  coinPill.append(coinImg, coinSpan);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'pv-close-x';
  closeBtn.textContent = '✕';
  closeBtn.setAttribute('aria-label', t('Schließen', 'Close'));
  closeBtn.onclick = () => {
    options.onClickSfx?.();
    closeTreasureVault();
  };

  headerRight.append(coinPill, closeBtn);
  header.append(headerLeft, headerRight);

  // Topbar with Tabs
  const topbar = document.createElement('div');
  topbar.className = 'pv-topbar';

  const tabsDiv = document.createElement('div');
  tabsDiv.className = 'pv-tabs';

  const tabMissions = document.createElement('button');
  tabMissions.type = 'button';
  tabMissions.className = 'pv-tab';
  tabMissions.textContent = t('Piko-Flüge (Division)', 'Piko Flights (Division)');

  const tabVault = document.createElement('button');
  tabVault.type = 'button';
  tabVault.className = 'pv-tab';
  tabVault.textContent = t('Schatzkammer', 'Treasure Vault');

  tabsDiv.append(tabMissions, tabVault);

  const progressPill = document.createElement('div');
  progressPill.className = 'pv-progress-pill';

  topbar.append(tabsDiv, progressPill);

  // Body
  const body = document.createElement('div');
  body.className = 'pv-body';

  const toastEl = document.createElement('div');
  toastEl.className = 'pv-toast';
  body.appendChild(toastEl);

  const contentWrap = document.createElement('div');
  contentWrap.style.display = 'flex';
  contentWrap.style.flexDirection = 'column';
  contentWrap.style.gap = '12px';
  body.appendChild(contentWrap);

  panel.append(header, topbar, body);

  const showToast = (msg: string, warn = false) => {
    toastEl.textContent = msg;
    toastEl.className = warn ? 'pv-toast warn show' : 'pv-toast show';
    if (toastTimer !== undefined) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  };

  const render = () => {
    const missions = getDivisionMissions();
    const foundCount = gameState.getFoundTreasuresCount();
    const totalCount = missions.length;

    titleEl.textContent =
      activeTab === 'missions'
        ? t('PIKOS INSEL-FLÜGE', 'PIKO’S ISLAND FLIGHTS')
        : t('SCHATZKAMMER', 'TREASURE VAULT');
    coinSpan.textContent = String(gameState.save.totalCoins);
    progressPill.textContent = t(
      `${foundCount} / ${totalCount} Schätze`,
      `${foundCount} / ${totalCount} Treasures`
    );

    tabMissions.classList.toggle('active', activeTab === 'missions');
    tabVault.classList.toggle('active', activeTab === 'vault');

    contentWrap.innerHTML = '';

    // Info / Progress Banner
    const banner = document.createElement('div');
    banner.className = 'pv-banner';
    const bannerText = document.createElement('div');
    bannerText.className = 'pv-banner-text';
    if (activeTab === 'missions') {
      bannerText.textContent = t(
        'Schalte mit Goldmünzen Pikos Divisions-Flüge frei! Fliege über Dschungelruinen und Burgen, löse Geteilt-Aufgaben und sammle alle 8 Schätze.',
        'Unlock Piko’s division flights with gold coins! Soar over jungle ruins and stone castles, solve division riddles, and collect all 8 treasures.'
      );
    } else {
      bannerText.textContent =
        foundCount === totalCount
          ? t(
              'Unglaublich! Piko hat alle 8 sagenhaften Archipel-Schätze gefunden und in die Schatzkammer gebracht!',
              'Incredible! Piko found all 8 legendary archipelago treasures and brought them to the Treasure Vault!'
            )
          : t(
              `Hier glänzen alle Schätze aus Pikos Divisions-Abenteuern (${foundCount} von ${totalCount} gefunden).`,
              `Here gleam all treasures from Piko’s division adventures (${foundCount} of ${totalCount} found).`
            );
    }

    const barWrap = document.createElement('div');
    barWrap.className = 'pv-progress-bar-wrap';
    const barFill = document.createElement('div');
    barFill.className = 'pv-progress-bar-fill';
    barFill.style.width = `${Math.round((foundCount / Math.max(1, totalCount)) * 100)}%`;
    barWrap.appendChild(barFill);

    banner.append(bannerText, barWrap);
    contentWrap.appendChild(banner);

    const grid = document.createElement('div');
    grid.className = 'pv-grid';

    for (const mission of missions) {
      if (activeTab === 'missions') {
        grid.appendChild(buildMissionCard(mission));
      } else {
        grid.appendChild(buildVaultCard(mission));
      }
    }

    contentWrap.appendChild(grid);
  };

  const handleUnlock = (mission: DivisionMission) => {
    if (gameState.save.totalCoins < mission.unlockCost) {
      const missing = mission.unlockCost - gameState.save.totalCoins;
      options.onErrorSfx?.();
      showToast(
        t(
          `Dir fehlen noch ${missing} Goldmünzen für „${mission.title}“!`,
          `You still need ${missing} gold coins for “${mission.title}”!`
        ),
        true
      );
      return;
    }

    if (gameState.unlockDivisionMission(mission.id, mission.unlockCost)) {
      options.onPurchaseSfx?.();
      options.onCoinsChanged?.();
      showToast(
        t(
          `Freigeschaltet! Piko ist bereit für „${mission.islandName}“!`,
          `Unlocked! Piko is ready for “${mission.islandName}”!`
        )
      );
      render();
    }
  };

  const buildMissionCard = (mission: DivisionMission): HTMLDivElement => {
    const unlocked = gameState.isDivisionMissionUnlocked(mission.id);
    const completed = gameState.isDivisionMissionCompleted(mission.id);
    const stars = gameState.getDivisionStars(mission.id);
    const canAfford = gameState.save.totalCoins >= mission.unlockCost;

    const card = document.createElement('div');
    card.className = `pv-card ${completed ? 'found' : unlocked ? '' : 'locked'}`;

    const top = document.createElement('div');
    top.className = 'pv-card-top';

    const tBox = document.createElement('div');
    tBox.className = 'pv-treasure-box';
    tBox.appendChild(createTreasureSpriteEl(mission.treasureFrame, !completed));

    const meta = document.createElement('div');
    meta.className = 'pv-card-meta';

    const badges = document.createElement('div');
    badges.className = 'pv-badges';

    const divBadge = document.createElement('span');
    divBadge.className = 'pv-badge';
    divBadge.style.background = mission.accentColor;
    divBadge.textContent = mission.divisorLabel;
    badges.appendChild(divBadge);

    if (completed) {
      const doneBadge = document.createElement('span');
      doneBadge.className = 'pv-badge found';
      doneBadge.textContent = t('Schatz gefunden!', 'Treasure Found!');
      badges.appendChild(doneBadge);
    } else if (!unlocked) {
      const lockBadge = document.createElement('span');
      lockBadge.className = 'pv-badge locked';
      lockBadge.textContent = t('Gesperrt', 'Locked');
      badges.appendChild(lockBadge);
    }

    const title = document.createElement('h3');
    title.className = 'pv-card-title';
    title.textContent = `${mission.id}. ${mission.title}`;

    const sub = document.createElement('div');
    sub.className = 'pv-card-sub';
    sub.textContent = completed
      ? t(`Schatz: ${mission.treasureName}`, `Treasure: ${mission.treasureName}`)
      : t(`Ziel: ${mission.islandName}`, `Destination: ${mission.islandName}`);

    meta.append(badges, title, sub);
    top.append(tBox, meta);

    const desc = document.createElement('p');
    desc.className = 'pv-card-desc';
    desc.textContent = mission.introStory;

    const footer = document.createElement('div');
    footer.className = 'pv-card-footer';

    const starsEl = document.createElement('div');
    starsEl.className = `pv-stars ${stars > 0 ? '' : 'empty'}`;
    starsEl.textContent = renderStars(stars);

    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    if (unlocked) {
      actionBtn.className = 'pv-btn';
      actionBtn.textContent = completed
        ? t('Nochmal fliegen', 'Fly Again')
        : t('Losfliegen!', 'Fly Now!');
      actionBtn.onclick = () => {
        options.onClickSfx?.();
        closeTreasureVault();
        options.onStartMission(mission.id);
      };
    } else {
      actionBtn.className = `pv-btn unlock ${canAfford ? '' : 'disabled'}`;
      actionBtn.textContent = t(
        `Freischalten (${mission.unlockCost} 🪙)`,
        `Unlock (${mission.unlockCost} 🪙)`
      );
      actionBtn.onclick = () => handleUnlock(mission);
    }

    footer.append(starsEl, actionBtn);
    card.append(top, desc, footer);
    return card;
  };

  const buildVaultCard = (mission: DivisionMission): HTMLDivElement => {
    const found = gameState.isDivisionMissionCompleted(mission.id);
    const unlocked = gameState.isDivisionMissionUnlocked(mission.id);
    const stars = gameState.getDivisionStars(mission.id);

    const card = document.createElement('div');
    card.className = `pv-card ${found ? 'found' : 'locked'}`;

    const top = document.createElement('div');
    top.className = 'pv-card-top';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'pv-vault-card-icon';
    iconWrap.appendChild(createTreasureSpriteEl(mission.treasureFrame, !found));

    const meta = document.createElement('div');
    meta.className = 'pv-card-meta';

    const badges = document.createElement('div');
    badges.className = 'pv-badges';

    const statusBadge = document.createElement('span');
    statusBadge.className = `pv-badge ${found ? 'found' : 'locked'}`;
    statusBadge.textContent = found ? t('Gefunden', 'Found') : t('Noch verborgen', 'Hidden');

    const divBadge = document.createElement('span');
    divBadge.className = 'pv-badge';
    divBadge.style.background = mission.accentColor;
    divBadge.textContent = mission.divisorLabel;
    badges.append(statusBadge, divBadge);

    const title = document.createElement('h3');
    title.className = 'pv-card-title';
    title.textContent = found ? mission.treasureName : '???';

    const sub = document.createElement('div');
    sub.className = 'pv-card-sub';
    sub.textContent = found
      ? t(`Fundort: ${mission.islandName}`, `Found at: ${mission.islandName}`)
      : t(`Versteckt bei: ${mission.islandName}`, `Hidden at: ${mission.islandName}`);

    meta.append(badges, title, sub);
    top.append(iconWrap, meta);

    const desc = document.createElement('p');
    desc.className = 'pv-card-desc';
    desc.textContent = found
      ? mission.treasureLore
      : t(
          `Schicke Piko auf Flug ${mission.id} (${mission.divisorLabel}), um diesen Schatz zu entdecken!`,
          `Send Piko on Flight ${mission.id} (${mission.divisorLabel}) to discover this treasure!`
        );

    const footer = document.createElement('div');
    footer.className = 'pv-card-footer';

    const starsEl = document.createElement('div');
    starsEl.className = `pv-stars ${stars > 0 ? '' : 'empty'}`;
    starsEl.textContent = found ? renderStars(stars) : t(`Flug ${mission.id}`, `Flight ${mission.id}`);
    footer.appendChild(starsEl);

    if (found && ttsManager.isSupported()) {
      const speakBtn = document.createElement('button');
      speakBtn.type = 'button';
      speakBtn.className = 'pv-btn speak';
      speakBtn.textContent = t('🔊 Vorlesen', '🔊 Read');
      speakBtn.onclick = () => {
        options.onClickSfx?.();
        ttsManager.speakOrStop(`${mission.treasureName}. ${mission.treasureLore}`);
      };
      footer.appendChild(speakBtn);
    } else if (!found) {
      const goBtn = document.createElement('button');
      goBtn.type = 'button';
      goBtn.className = unlocked ? 'pv-btn' : 'pv-btn unlock';
      goBtn.textContent = unlocked
        ? t('Jetzt fliegen!', 'Fly Now!')
        : t('Zu Pikos Flügen', 'Go to Flights');
      goBtn.onclick = () => {
        options.onClickSfx?.();
        if (unlocked) {
          closeTreasureVault();
          options.onStartMission(mission.id);
        } else {
          activeTab = 'missions';
          render();
        }
      };
      footer.appendChild(goBtn);
    }

    card.append(top, desc, footer);
    return card;
  };

  tabMissions.onclick = () => {
    if (activeTab === 'missions') return;
    options.onClickSfx?.();
    activeTab = 'missions';
    render();
  };

  tabVault.onclick = () => {
    if (activeTab === 'vault') return;
    options.onClickSfx?.();
    activeTab = 'vault';
    render();
  };

  scrim.addEventListener('click', (e) => {
    if (e.target === scrim) {
      options.onClickSfx?.();
      closeTreasureVault();
    }
  });

  keydownHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeTreasureVault();
    }
  };
  window.addEventListener('keydown', keydownHandler);

  render();
  document.body.appendChild(scrim);
  modalOverlay = scrim;
  gameState.snapshot.treasureVaultOpen = true;
}
