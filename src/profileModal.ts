import { gameState } from './gameState';
import { getLanguage, isEnglish, Language, t } from './i18n';
import { openInfoModal } from './infoModal';
import { setActivePirateName } from './pirateName';
import {
  createProfile,
  deleteProfile,
  exportProfileCode,
  getActiveProfile,
  getProfilesState,
  importProfileCode,
  persistSaveData,
  switchProfile,
  updateActivePirateName,
} from './platform';
import { ttsManager } from './tts';

const PRESET_NAMES_DE = ['Piratin Lina', 'Kapitänin Mia', 'Pirat Leo', 'Seeräuberin Leni'];
const PRESET_NAMES_EN = ['Pirate Lina', 'Captain Mia', 'Pirate Leo', 'Buccaneer Leni'];

let modalOverlay: HTMLDivElement | null = null;
let toastTimeout: number | undefined;
let onChangedCallback: (() => void) | undefined;

function injectStyles(): void {
  if (document.getElementById('pirate-profile-styles')) return;
  const style = document.createElement('style');
  style.id = 'pirate-profile-styles';
  style.textContent = `
    .pp-scrim {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(15, 23, 42, 0.66);
      display: flex;
      align-items: center;
      justify-content: center;
      padding:
        calc(12px + env(safe-area-inset-top, 0px))
        calc(12px + env(safe-area-inset-right, 0px))
        calc(12px + env(safe-area-inset-bottom, 0px))
        calc(12px + env(safe-area-inset-left, 0px));
      pointer-events: auto;
      font-family: 'VarelaRound', sans-serif;
    }
    .pp-panel {
      width: 100%;
      max-width: 540px;
      max-height: calc(100dvh - 24px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
      background: #fffbeb;
      border: 5px solid #78350f;
      border-radius: 22px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.42);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      color: #451a03;
    }
    .pp-header {
      background: linear-gradient(180deg, #f59e0b 0%, #d97706 100%);
      border-bottom: 4px solid #78350f;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }
    .pp-title {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 22px;
      color: #fef08a;
      text-shadow: 0 2px 0 #451a03, -1px -1px 0 #451a03, 1px -1px 0 #451a03, -1px 1px 0 #451a03, 1px 1px 0 #451a03;
      margin: 0;
      line-height: 1.15;
    }
    .pp-close-x {
      background: #fffbeb;
      color: #451a03;
      border: 3px solid #451a03;
      border-radius: 12px;
      font-family: 'LilitaOne', sans-serif;
      font-size: 18px;
      width: 36px;
      height: 36px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .pp-close-x:active { transform: scale(0.95); }
    .pp-body {
      padding: 14px 16px 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .pp-toast {
      display: none;
      background: #15803d;
      color: #ffffff;
      border: 2.5px solid #14532d;
      border-radius: 12px;
      padding: 8px 12px;
      font-weight: bold;
      font-size: 14px;
      text-align: center;
    }
    .pp-toast.error {
      background: #dc2626;
      border-color: #7f1d1d;
    }
    .pp-toast.show {
      display: block;
    }
    .pp-info {
      background: #fef3c7;
      border: 2.5px solid #d97706;
      border-radius: 14px;
      padding: 9px 12px;
      font-size: 13px;
      font-weight: bold;
      color: #78350f;
      line-height: 1.35;
    }
    .pp-section {
      background: #fef9c3;
      border: 2.5px solid #b45309;
      border-radius: 16px;
      padding: 11px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .pp-section-title {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 17px;
      color: #451a03;
      margin: 0;
    }
    .pp-lang-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .pp-lang-btn {
      flex: 1;
      min-width: 130px;
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 15px;
      padding: 9px 14px;
      border-radius: 12px;
      border: 3px solid #78350f;
      background: #fffbeb;
      color: #78350f;
      cursor: pointer;
      box-shadow: 0 3px 0 rgba(69, 26, 3, 0.25);
      transition: transform 0.08s ease;
    }
    .pp-lang-btn.active {
      background: #0f766e;
      border-color: #134e4a;
      color: #fef08a;
      box-shadow: 0 3px 0 rgba(19, 78, 74, 0.45);
    }
    .pp-lang-btn:active { transform: translateY(1px); }
    .pp-active-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    .pp-stats {
      font-size: 13px;
      font-weight: bold;
      color: #78350f;
    }
    .pp-btn {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 15px;
      padding: 8px 14px;
      border-radius: 12px;
      border: 3px solid #451a03;
      background: #f59e0b;
      color: #451a03;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 3px 0 rgba(69, 26, 3, 0.35);
    }
    .pp-btn:active { transform: translateY(1px); }
    .pp-btn.green {
      background: #22c55e;
      border-color: #14532d;
      color: #ffffff;
    }
    .pp-btn.blue {
      background: #0284c7;
      border-color: #0c4a6e;
      color: #ffffff;
    }
    .pp-btn.red {
      background: #e11d48;
      border-color: #881337;
      color: #ffffff;
      padding: 6px 10px;
      font-size: 13px;
    }
    .pp-btn.small {
      padding: 6px 10px;
      font-size: 13px;
    }
    .pp-profile-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      max-height: 155px;
      overflow-y: auto;
    }
    .pp-profile-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: #fffbeb;
      border: 2px solid #d97706;
      border-radius: 12px;
      padding: 7px 10px;
    }
    .pp-profile-item.active {
      background: #dcfce7;
      border-color: #16a34a;
    }
    .pp-profile-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
      gap: 2px;
    }
    .pp-profile-name {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 16px;
      color: #451a03;
      overflow-wrap: anywhere;
    }
    .pp-profile-sub {
      font-size: 12px;
      font-weight: bold;
      color: #78350f;
    }
    .pp-profile-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .pp-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .pp-input {
      flex: 1;
      min-width: 150px;
      padding: 8px 10px;
      border: 2.5px solid #78350f;
      border-radius: 12px;
      background: #ffffff;
      color: #451a03;
      font-family: 'VarelaRound', sans-serif;
      font-size: 14px;
      font-weight: bold;
      user-select: text;
      -webkit-user-select: text;
    }
    .pp-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .pp-chip {
      background: #fffbeb;
      border: 2px solid #d97706;
      border-radius: 999px;
      padding: 4px 10px;
      font-family: 'VarelaRound', sans-serif;
      font-size: 12px;
      font-weight: bold;
      color: #78350f;
      cursor: pointer;
    }
    .pp-chip:hover { background: #fde68a; }
    .pp-textarea {
      width: 100%;
      min-height: 54px;
      max-height: 92px;
      resize: vertical;
      padding: 8px 10px;
      border: 2.5px solid #78350f;
      border-radius: 12px;
      background: #ffffff;
      color: #451a03;
      font-family: monospace;
      font-size: 12px;
      word-break: break-all;
      user-select: text;
      -webkit-user-select: text;
    }
    .pp-subhint {
      font-size: 12px;
      font-weight: bold;
      color: #78350f;
      line-height: 1.3;
    }
  `;
  document.head.appendChild(style);
}

export function isProfileModalOpen(): boolean {
  return modalOverlay !== null;
}

export function closeProfileModal(): void {
  ttsManager.stop();
  if (modalOverlay) {
    modalOverlay.remove();
    modalOverlay = null;
  }
  if (toastTimeout !== undefined) {
    window.clearTimeout(toastTimeout);
    toastTimeout = undefined;
  }
}

export function openProfileModal(options?: { onChanged?: () => void }): void {
  injectStyles();
  closeProfileModal();
  ttsManager.stop();
  onChangedCallback = options?.onChanged;

  const scrim = document.createElement('div');
  scrim.className = 'pp-scrim';
  scrim.id = 'pirate-profile-modal';
  scrim.setAttribute('role', 'dialog');
  scrim.setAttribute('aria-modal', 'true');

  const panel = document.createElement('div');
  panel.className = 'pp-panel';
  panel.addEventListener('pointerdown', (e) => e.stopPropagation());
  panel.addEventListener('click', (e) => e.stopPropagation());

  // Header
  const header = document.createElement('div');
  header.className = 'pp-header';
  const title = document.createElement('h2');
  title.className = 'pp-title';
  const closeX = document.createElement('button');
  closeX.type = 'button';
  closeX.className = 'pp-close-x';
  closeX.textContent = '✕';
  closeX.addEventListener('click', () => closeProfileModal());
  header.append(title, closeX);

  // Body
  const body = document.createElement('div');
  body.className = 'pp-body';

  const toastEl = document.createElement('div');
  toastEl.className = 'pp-toast';

  const showModalToast = (msg: string, isError = false) => {
    toastEl.textContent = msg;
    toastEl.className = `pp-toast show${isError ? ' error' : ''}`;
    if (toastTimeout !== undefined) window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.className = 'pp-toast';
    }, 3000);
  };

  // Language Switcher Section
  const langSec = document.createElement('div');
  langSec.className = 'pp-section';
  const langTitle = document.createElement('h3');
  langTitle.className = 'pp-section-title';
  const langRow = document.createElement('div');
  langRow.className = 'pp-lang-row';

  const deBtn = document.createElement('button');
  deBtn.type = 'button';
  deBtn.className = 'pp-lang-btn';
  deBtn.id = 'pp-lang-de-btn';
  deBtn.textContent = 'DE · Deutsch';

  const enBtn = document.createElement('button');
  enBtn.type = 'button';
  enBtn.className = 'pp-lang-btn';
  enBtn.id = 'pp-lang-en-btn';
  enBtn.textContent = 'EN · English';

  const handleSelectLanguage = (nextLang: Language) => {
    if (getLanguage() === nextLang) return;
    gameState.setAppLanguage(nextLang);
    render();
    showModalToast(
      nextLang === 'en' ? 'Language switched to English!' : 'Sprache auf Deutsch umgestellt!'
    );
    onChangedCallback?.();
  };

  deBtn.addEventListener('click', () => handleSelectLanguage('de'));
  enBtn.addEventListener('click', () => handleSelectLanguage('en'));
  langRow.append(deBtn, enBtn);
  langSec.append(langTitle, langRow);

  const info = document.createElement('div');
  info.className = 'pp-info';

  // Section 1: Active Profile, Pirate Name & Quick Save
  const activeSec = document.createElement('div');
  activeSec.className = 'pp-section';
  const activeTitle = document.createElement('h3');
  activeTitle.className = 'pp-section-title';
  const activeRow = document.createElement('div');
  activeRow.className = 'pp-active-row';
  const activeStats = document.createElement('div');
  activeStats.className = 'pp-stats';
  const saveNowBtn = document.createElement('button');
  saveNowBtn.type = 'button';
  saveNowBtn.className = 'pp-btn green';
  saveNowBtn.addEventListener('click', () => {
    persistSaveData(gameState.save);
    gameState.syncSnapshotMeta();
    render();
    showModalToast(t('Gespeichert!', 'Saved!'));
    onChangedCallback?.();
  });
  activeRow.append(activeStats, saveNowBtn);

  // Pirate Name Customization
  const pirateNameHint = document.createElement('div');
  pirateNameHint.className = 'pp-subhint';

  const pirateNameRow = document.createElement('div');
  pirateNameRow.className = 'pp-row';
  const pirateNameInput = document.createElement('input');
  pirateNameInput.type = 'text';
  pirateNameInput.className = 'pp-input';
  pirateNameInput.id = 'pp-pirate-name-input';
  pirateNameInput.maxLength = 20;
  pirateNameInput.autocomplete = 'off';

  const savePirateNameBtn = document.createElement('button');
  savePirateNameBtn.type = 'button';
  savePirateNameBtn.className = 'pp-btn green';
  savePirateNameBtn.id = 'pp-save-pirate-name-btn';

  const handleSavePirateName = () => {
    const raw = pirateNameInput.value.trim();
    if (!raw) {
      showModalToast(
        t('Bitte gib einen Namen für die Piratin ein!', 'Please enter a pirate name!'),
        true
      );
      return;
    }
    const updated = updateActivePirateName(raw);
    gameState.save.pirateName = updated.save.pirateName;
    setActivePirateName(updated.save.pirateName);
    gameState.syncSnapshotMeta();
    render();
    showModalToast(
      t(
        `Ahoi! Die Piratin heißt jetzt „${updated.save.pirateName}“!`,
        `Ahoy! Your pirate is now named “${updated.save.pirateName}”!`
      )
    );
    onChangedCallback?.();
  };

  savePirateNameBtn.addEventListener('click', handleSavePirateName);
  pirateNameInput.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') {
      handleSavePirateName();
    }
  });
  pirateNameRow.append(pirateNameInput, savePirateNameBtn);

  activeSec.append(activeTitle, activeRow, pirateNameHint, pirateNameRow);

  // Section 2: Switch / Create Profiles
  const profilesSec = document.createElement('div');
  profilesSec.className = 'pp-section';
  const profilesTitle = document.createElement('h3');
  profilesTitle.className = 'pp-section-title';

  const profileList = document.createElement('div');
  profileList.className = 'pp-profile-list';

  const createRow = document.createElement('div');
  createRow.className = 'pp-row';
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.className = 'pp-input';
  nameInput.maxLength = 22;
  nameInput.autocomplete = 'off';
  const createBtn = document.createElement('button');
  createBtn.type = 'button';
  createBtn.className = 'pp-btn blue';

  const handleCreateProfile = (customName?: string) => {
    const raw = (customName ?? nameInput.value).trim();
    if (!raw) {
      showModalToast(
        t('Bitte gib einen lustigen Piraten-Namen ein!', 'Please enter a fun pirate name!'),
        true
      );
      return;
    }
    const created = createProfile(raw);
    gameState.applyLoadedSave(created.save);
    nameInput.value = '';
    render();
    showModalToast(
      t(
        `Ahoi, ${created.save.pirateName}! Neues Profil aktiv.`,
        `Ahoy, ${created.save.pirateName}! New profile active.`
      )
    );
    onChangedCallback?.();
  };

  createBtn.addEventListener('click', () => handleCreateProfile());
  nameInput.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') {
      handleCreateProfile();
    }
  });

  createRow.append(nameInput, createBtn);

  const chipsWrap = document.createElement('div');
  chipsWrap.className = 'pp-chips';

  profilesSec.append(profilesTitle, profileList, createRow, chipsWrap);

  // Section 3: Save Code Export / Import
  const codeSec = document.createElement('div');
  codeSec.className = 'pp-section';
  const codeTitle = document.createElement('h3');
  codeTitle.className = 'pp-section-title';

  const exportHint = document.createElement('div');
  exportHint.className = 'pp-subhint';

  const exportRow = document.createElement('div');
  exportRow.className = 'pp-row';
  const exportArea = document.createElement('textarea');
  exportArea.className = 'pp-textarea';
  exportArea.readOnly = true;
  exportArea.addEventListener('click', () => exportArea.select());

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'pp-btn';
  copyBtn.addEventListener('click', async () => {
    const code = exportArea.value;
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      exportArea.focus();
      exportArea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
    }
    showModalToast(
      copied
        ? t('Code kopiert!', 'Code copied!')
        : t('Code markiert – jetzt kopieren!', 'Code selected — copy it now!')
    );
  });

  exportRow.append(exportArea, copyBtn);

  const importHint = document.createElement('div');
  importHint.className = 'pp-subhint';

  const importArea = document.createElement('textarea');
  importArea.className = 'pp-textarea';
  importArea.addEventListener('keydown', (e) => e.stopPropagation());

  const importRow = document.createElement('div');
  importRow.className = 'pp-row';
  const importBtn = document.createElement('button');
  importBtn.type = 'button';
  importBtn.className = 'pp-btn green';
  importBtn.addEventListener('click', () => {
    const res = importProfileCode(importArea.value);
    if (!res.ok) {
      showModalToast(res.error, true);
      return;
    }
    gameState.applyLoadedSave(res.save);
    importArea.value = '';
    render();
    showModalToast(t('Fortschritt geladen!', 'Progress loaded!'));
    onChangedCallback?.();
  });

  const infoBtn = document.createElement('button');
  infoBtn.type = 'button';
  infoBtn.className = 'pp-btn blue';
  infoBtn.id = 'pp-open-info-btn';
  infoBtn.addEventListener('click', () => {
    closeProfileModal();
    openInfoModal();
  });

  const closeFooterBtn = document.createElement('button');
  closeFooterBtn.type = 'button';
  closeFooterBtn.className = 'pp-btn';
  closeFooterBtn.addEventListener('click', () => closeProfileModal());

  importRow.append(importBtn, infoBtn, closeFooterBtn);
  codeSec.append(codeTitle, exportHint, exportRow, importHint, importArea, importRow);

  body.append(toastEl, langSec, info, activeSec, profilesSec, codeSec);
  panel.append(header, body);
  scrim.appendChild(panel);
  scrim.addEventListener('click', (e) => {
    if (e.target === scrim) closeProfileModal();
  });

  const render = () => {
    // Ensure latest in-memory save is synced before generating code/stats
    persistSaveData(gameState.save);
    const active = getActiveProfile();
    const state = getProfilesState();
    const totalStars = Object.values(active.save.stars).reduce((a, b) => a + b, 0);
    const bonusCount = active.save.bonusCompletedLevels.length;
    const lang = getLanguage();

    // Update all static labels for current language
    title.textContent = t('Piraten-Profil & Speichern', 'Pirate Profile & Save');
    closeX.setAttribute('aria-label', t('Schließen', 'Close'));
    langTitle.textContent = t('Sprache / Language', 'Language / Sprache');
    deBtn.className = `pp-lang-btn${lang === 'de' ? ' active' : ''}`;
    enBtn.className = `pp-lang-btn${lang === 'en' ? ' active' : ''}`;
    deBtn.textContent = lang === 'de' ? 'DE · Deutsch ✓' : 'DE · Deutsch';
    enBtn.textContent = lang === 'en' ? 'EN · English ✓' : 'EN · English';

    info.textContent = t(
      'Kein Konto oder Passwort nötig! Dein Fortschritt wird automatisch gespeichert. Mit dem Speicher-Code kannst du deinen Spielstand auf jedes Gerät mitnehmen.',
      'No account or password needed! Your progress is saved automatically. With the save code, you can carry your adventure to any device.'
    );
    saveNowBtn.textContent = t('Jetzt speichern', 'Save Now');
    pirateNameHint.textContent = t(
      'Name der Piratin (für alle Geschichten, Logbuch & Laden):',
      'Captain’s name (used in all stories, logbook & shop):'
    );
    pirateNameInput.placeholder = t('z. B. Josefine, Lina, Mia …', 'e.g. Josefine, Lina, Mia …');
    savePirateNameBtn.textContent = t('Name speichern', 'Save Name');
    profilesTitle.textContent = t(
      'Piraten-Profile (Spitzname ohne E-Mail)',
      'Pirate Profiles (Nickname without Email)'
    );
    nameInput.placeholder = t(
      'Piraten-Spitzname (z. B. Piratin Lina)',
      'Pirate nickname (e.g. Pirate Lina)'
    );
    createBtn.textContent = t('Neues Profil', 'New Profile');
    codeTitle.textContent = t(
      'Speicher-Code (für ein anderes Gerät)',
      'Save Code (for Another Device)'
    );
    exportHint.textContent = t(
      'Dein persönlicher Speicher-Code (Name, Münzen, Sterne, Inseln & Ausrüstung):',
      'Your personal save code (name, coins, stars, islands & gear):'
    );
    copyBtn.textContent = t('Code kopieren', 'Copy Code');
    importHint.textContent = t(
      'Speicher-Code hier einfügen, um einen Spielstand zu laden:',
      'Paste a save code here to load progress:'
    );
    importArea.placeholder = t('PIRAT1:... hier einfügen', 'Paste PIRAT1:... here');
    importBtn.textContent = t('Code laden', 'Load Code');
    infoBtn.textContent = t('Über & Lizenzen', 'About & Licenses');
    closeFooterBtn.textContent = t('Schließen', 'Close');

    // Preset chips
    chipsWrap.innerHTML = '';
    const presets = isEnglish() ? PRESET_NAMES_EN : PRESET_NAMES_DE;
    for (const preset of presets) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'pp-chip';
      chip.textContent = `+ ${preset}`;
      chip.addEventListener('click', () => {
        nameInput.value = preset;
        nameInput.focus();
      });
      chipsWrap.appendChild(chip);
    }

    activeTitle.textContent = t(`Aktives Profil: ${active.name}`, `Active Profile: ${active.name}`);
    activeStats.textContent = t(
      `Kapitel ${active.save.unlockedLevel}/11 · ${totalStars} Sterne · ${bonusCount}/11 Bonus · ${active.save.totalCoins} Gold`,
      `Chapter ${active.save.unlockedLevel}/11 · ${totalStars} Stars · ${bonusCount}/11 Bonus · ${active.save.totalCoins} Gold`
    );
    pirateNameInput.value = active.save.pirateName;

    exportArea.value = exportProfileCode(active);

    profileList.innerHTML = '';
    for (const p of state.profiles) {
      const isCurrent = p.id === state.activeProfileId;
      const item = document.createElement('div');
      item.className = `pp-profile-item${isCurrent ? ' active' : ''}`;

      const meta = document.createElement('div');
      meta.className = 'pp-profile-meta';
      const pName = document.createElement('div');
      pName.className = 'pp-profile-name';
      pName.textContent = p.name;
      const pStars = Object.values(p.save.stars).reduce((a, b) => a + b, 0);
      const pBonus = p.save.bonusCompletedLevels.length;
      const pSub = document.createElement('div');
      pSub.className = 'pp-profile-sub';
      pSub.textContent = t(
        `Kap. ${p.save.unlockedLevel}/11 · ${pStars} ★ · ${pBonus} Bonus · ${p.save.totalCoins} Gold`,
        `Ch. ${p.save.unlockedLevel}/11 · ${pStars} ★ · ${pBonus} Bonus · ${p.save.totalCoins} Gold`
      );
      meta.append(pName, pSub);

      const actions = document.createElement('div');
      actions.className = 'pp-profile-actions';
      if (isCurrent) {
        const badge = document.createElement('span');
        badge.className = 'pp-btn small green';
        badge.style.cursor = 'default';
        badge.textContent = t('Aktiv ✓', 'Active ✓');
        actions.appendChild(badge);
      } else {
        const swBtn = document.createElement('button');
        swBtn.type = 'button';
        swBtn.className = 'pp-btn small blue';
        swBtn.textContent = t('Wechseln', 'Switch');
        swBtn.addEventListener('click', () => {
          const loaded = switchProfile(p.id);
          if (loaded) {
            gameState.applyLoadedSave(loaded);
            render();
            showModalToast(t(`Willkommen zurück, ${p.name}!`, `Welcome back, ${p.name}!`));
            onChangedCallback?.();
          }
        });
        actions.appendChild(swBtn);
      }

      if (state.profiles.length > 1) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'pp-btn red';
        delBtn.textContent = '✕';
        delBtn.title = t('Profil entfernen', 'Remove profile');
        delBtn.addEventListener('click', () => {
          if (deleteProfile(p.id)) {
            const nowActive = getActiveProfile();
            gameState.applyLoadedSave(nowActive.save);
            render();
            showModalToast(t('Profil entfernt.', 'Profile removed.'));
            onChangedCallback?.();
          }
        });
        actions.appendChild(delBtn);
      }

      item.append(meta, actions);
      profileList.appendChild(item);
    }
  };

  render();
  document.body.appendChild(scrim);
  modalOverlay = scrim;
}
