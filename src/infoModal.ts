import { gameState } from './gameState';
import { t } from './i18n';
import { ttsManager } from './tts';

let modalOverlay: HTMLDivElement | null = null;
let keydownHandler: ((e: KeyboardEvent) => void) | null = null;

const MIT_LICENSE_TEXT = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

const APACHE_2_NOTICE = `Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.`;

const OFL_1_1_NOTICE = `This Font Software is licensed under the SIL Open Font License, Version 1.1 (OFL-1.1).

Permission is hereby granted, free of charge, to any person obtaining a copy of the Font Software, to use, study, copy, merge, embed, modify, redistribute, and sell modified and unmodified copies of the Font Software, subject to the conditions of the SIL Open Font License 1.1 (http://scripts.sil.org/OFL).

THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.`;

interface LicenseEntry {
  name: string;
  version: string;
  licenseBadge: string;
  copyright: string;
  role: string;
  licenseText: string;
}

function getOpenSourceLicenses(): LicenseEntry[] {
  return [
    {
      name: 'Phaser',
      version: '4.2.1',
      licenseBadge: t('MIT-Lizenz', 'MIT License'),
      copyright: '© Richard Davey / Phaser Studio Inc.',
      role: t('2D-HTML5-Spiel-Engine (Laufzeitbibliothek)', '2D HTML5 Game Engine (Runtime Library)'),
      licenseText: `Copyright (c) 2013-2026 Richard Davey, Phaser Studio Inc.\n\n${MIT_LICENSE_TEXT}`,
    },
    {
      name: 'TypeScript',
      version: '5.9.3',
      licenseBadge: 'Apache-2.0',
      copyright: '© Microsoft Corporation',
      role: t('Programmiersprache & Typprüfung (Build-Werkzeug)', 'Programming Language & Type Checker (Build Tool)'),
      licenseText: `Copyright (c) Microsoft Corporation.\n\n${APACHE_2_NOTICE}`,
    },
    {
      name: 'esbuild',
      version: '0.28.2',
      licenseBadge: t('MIT-Lizenz', 'MIT License'),
      copyright: '© Evan Wallace',
      role: t('JavaScript-/TypeScript-Bundler (Build-Werkzeug)', 'JavaScript/TypeScript Bundler (Build Tool)'),
      licenseText: `Copyright (c) 2020 Evan Wallace\n\n${MIT_LICENSE_TEXT}`,
    },
    {
      name: 'Lilita One & Varela Round',
      version: 'OFL 1.1',
      licenseBadge: 'SIL OFL 1.1',
      copyright: 'Lilita One © Juan Montoreano · Varela Round © Admix Designs / Joe Prince',
      role: t('Eingebettete Spiel-Schriftarten (Offline-Fonts)', 'Embedded Game Fonts (Offline Fonts)'),
      licenseText: OFL_1_1_NOTICE,
    },
  ];
}

function injectStyles(): void {
  if (document.getElementById('pirate-info-styles')) return;
  const style = document.createElement('style');
  style.id = 'pirate-info-styles';
  style.textContent = `
    .pi-scrim {
      position: fixed;
      inset: 0;
      z-index: 10000;
      background: rgba(15, 23, 42, 0.72);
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
    .pi-panel {
      width: 100%;
      max-width: 600px;
      max-height: calc(100dvh - 24px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
      background: #fffbeb;
      border: 5px solid #78350f;
      border-radius: 22px;
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.46);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      color: #451a03;
    }
    .pi-header {
      background: linear-gradient(180deg, #f59e0b 0%, #d97706 100%);
      border-bottom: 4px solid #78350f;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }
    .pi-title {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 23px;
      color: #fef08a;
      text-shadow: 0 2px 0 #451a03, -1px -1px 0 #451a03, 1px -1px 0 #451a03, -1px 1px 0 #451a03, 1px 1px 0 #451a03;
      margin: 0;
      line-height: 1.15;
    }
    .pi-close-x {
      background: #fffbeb;
      color: #451a03;
      border: 3px solid #451a03;
      border-radius: 12px;
      font-family: 'LilitaOne', sans-serif;
      font-size: 18px;
      min-width: 44px;
      min-height: 44px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .pi-close-x:active { transform: scale(0.94); }
    .pi-body {
      padding: 14px 16px 16px;
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-y;
      display: flex;
      flex-direction: column;
      gap: 12px;
      flex: 1 1 auto;
    }
    .pi-section {
      background: #fef9c3;
      border: 2.5px solid #b45309;
      border-radius: 16px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .pi-section.privacy {
      background: #ecfdf5;
      border-color: #15803d;
    }
    .pi-section-title {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 18px;
      color: #451a03;
      margin: 0;
      line-height: 1.2;
    }
    .pi-section.privacy .pi-section-title {
      color: #14532d;
    }
    .pi-kv-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 6px 12px;
      font-size: 14px;
      line-height: 1.4;
    }
    .pi-kv-label {
      font-weight: bold;
      color: #92400e;
      white-space: nowrap;
    }
    .pi-kv-value {
      font-weight: bold;
      color: #451a03;
      overflow-wrap: break-word;
    }
    .pi-text {
      margin: 0;
      font-size: 14px;
      line-height: 1.45;
      color: #451a03;
    }
    .pi-list {
      margin: 0;
      padding-left: 18px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 14px;
      line-height: 1.4;
      color: #14532d;
    }
    .pi-list strong {
      color: #052e16;
    }
    .pi-license-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .pi-license-card {
      background: #fffbeb;
      border: 2px solid #d97706;
      border-radius: 13px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .pi-license-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .pi-license-name {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 16px;
      color: #451a03;
    }
    .pi-license-badge {
      background: #78350f;
      color: #fef08a;
      border-radius: 999px;
      padding: 2px 9px;
      font-size: 12px;
      font-weight: bold;
      white-space: nowrap;
    }
    .pi-license-meta {
      font-size: 13px;
      color: #78350f;
      line-height: 1.35;
    }
    .pi-details {
      margin-top: 4px;
    }
    .pi-details summary {
      font-size: 13px;
      font-weight: bold;
      color: #b45309;
      cursor: pointer;
      padding: 4px 0;
      list-style-position: inside;
    }
    .pi-details pre {
      margin: 6px 0 0;
      padding: 8px 10px;
      background: #fef3c7;
      border: 1.5px solid #d97706;
      border-radius: 10px;
      font-family: monospace;
      font-size: 11.5px;
      line-height: 1.4;
      color: #451a03;
      white-space: pre-wrap;
      overflow-wrap: break-word;
      user-select: text;
      -webkit-user-select: text;
    }
    .pi-footer {
      background: #fef3c7;
      border-top: 3px solid #d97706;
      padding: 10px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
      flex-wrap: wrap;
    }
    .pi-footer-note {
      font-size: 12.5px;
      font-weight: bold;
      color: #78350f;
    }
    .pi-btn {
      font-family: 'LilitaOne', 'VarelaRound', sans-serif;
      font-size: 16px;
      min-height: 44px;
      padding: 9px 20px;
      border-radius: 14px;
      border: 3px solid #451a03;
      background: #f59e0b;
      color: #451a03;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 3px 0 rgba(69, 26, 3, 0.35);
    }
    .pi-btn:active { transform: translateY(1px); }
    @media (max-width: 480px) {
      .pi-title { font-size: 20px; }
      .pi-body { padding: 12px; }
      .pi-kv-grid { grid-template-columns: 1fr; gap: 2px; }
      .pi-kv-label { margin-top: 4px; }
      .pi-footer { justify-content: flex-end; }
      .pi-footer-note { width: 100%; text-align: center; }
    }
  `;
  document.head.appendChild(style);
}

export function isInfoModalOpen(): boolean {
  return modalOverlay !== null;
}

export function closeInfoModal(): void {
  if (keydownHandler) {
    window.removeEventListener('keydown', keydownHandler);
    keydownHandler = null;
  }
  if (modalOverlay) {
    modalOverlay.remove();
    modalOverlay = null;
  }
  gameState.snapshot.infoModalOpen = false;
}

export interface InfoModalOptions {
  onClickSfx?: () => void;
}

export function openInfoModal(options?: InfoModalOptions): void {
  injectStyles();
  closeInfoModal();
  ttsManager.stop();

  const scrim = document.createElement('div');
  scrim.className = 'pi-scrim';
  scrim.id = 'pirate-info-modal';
  scrim.setAttribute('role', 'dialog');
  scrim.setAttribute('aria-modal', 'true');
  scrim.setAttribute('aria-label', t('Über & Lizenzen', 'About & Licenses'));

  const panel = document.createElement('div');
  panel.className = 'pi-panel';
  panel.addEventListener('pointerdown', (e) => e.stopPropagation());
  panel.addEventListener('click', (e) => e.stopPropagation());

  // Header
  const header = document.createElement('div');
  header.className = 'pi-header';

  const title = document.createElement('h2');
  title.className = 'pi-title';
  title.textContent = t('Über & Lizenzen', 'About & Licenses');

  const closeX = document.createElement('button');
  closeX.type = 'button';
  closeX.className = 'pi-close-x';
  closeX.textContent = '✕';
  closeX.setAttribute('aria-label', t('Schließen', 'Close'));
  closeX.addEventListener('click', () => {
    options?.onClickSfx?.();
    closeInfoModal();
  });
  header.append(title, closeX);

  // Scrollable body
  const body = document.createElement('div');
  body.className = 'pi-body';

  // Section 1: Developer & Credits
  const devSec = document.createElement('section');
  devSec.className = 'pi-section';

  const devTitle = document.createElement('h3');
  devTitle.className = 'pi-section-title';
  devTitle.textContent = t(
    'Piraten Malreihe – Über das Spiel',
    'Pirate Times Tables – About the Game'
  );

  const kvGrid = document.createElement('div');
  kvGrid.className = 'pi-kv-grid';

  const addKv = (label: string, value: string) => {
    const l = document.createElement('div');
    l.className = 'pi-kv-label';
    l.textContent = label;
    const v = document.createElement('div');
    v.className = 'pi-kv-value';
    v.textContent = value;
    kvGrid.append(l, v);
  };

  addKv(
    t('Titel:', 'Title:'),
    t(
      'Piraten Malreihe – Das Einmaleins-Abenteuer',
      'Pirate Times Tables – The Multiplication Adventure'
    )
  );
  addKv(t('Entwickler:', 'Developer:'), 'Andreas Jakl');
  addKv(
    t('Credits:', 'Credits:'),
    t('Erstellt mit Pillowfort (Google Labs)', 'Created with Pillowfort (Google Labs)')
  );

  const aboutDesc = document.createElement('p');
  aboutDesc.className = 'pi-text';
  aboutDesc.textContent = t(
    'Ein liebevoll gestaltetes Lernspiel zum Üben des kleinen Einmaleins (1×1 bis 10×10) mit 11 Schatzkarten-Inseln, Sammel-Urkunden und Schiff-Ausrüstung.',
    'A lovingly crafted educational game for practicing multiplication tables (1×1 to 10×10) with 11 treasure map islands, collectible certificates, and ship upgrades.'
  );

  devSec.append(devTitle, kvGrid, aboutDesc);

  // Section 2: Privacy & Child Safety (Google Play Families / Datenschutz)
  const privacySec = document.createElement('section');
  privacySec.className = 'pi-section privacy';

  const privacyTitle = document.createElement('h3');
  privacyTitle.className = 'pi-section-title';
  privacyTitle.textContent = t(
    'Datenschutz & Kinderfreundlichkeit',
    'Privacy & Child Safety'
  );

  const privacyList = document.createElement('ul');
  privacyList.className = 'pi-list';

  const privacyItems: Array<[string, string]> = [
    [
      t('100 % lokal auf dem Gerät:', '100% local on this device:'),
      t(
        'Alle Spielstände, Piraten-Profile, Urkunden und Einstellungen werden ausschließlich lokal auf diesem Gerät gespeichert.',
        'All save data, pirate profiles, certificates, and settings are stored exclusively on this device.'
      ),
    ],
    [
      t('Kein Konto erforderlich:', 'No account required:'),
      t(
        'Es wird kein Benutzerkonto, keine E-Mail-Adresse und kein Passwort benötigt.',
        'No user account, email address, or password is needed.'
      ),
    ],
    [
      t('Keine Datenerhebung:', 'No data collection:'),
      t(
        'Es werden keine personenbezogenen Daten erhoben, übertragen oder an Dritte weitergegeben.',
        'No personal data is collected, transmitted, or shared with third parties.'
      ),
    ],
    [
      t('Werbefrei & ohne Tracking:', 'Ad-free & no tracking:'),
      t(
        'Keine Werbung, keine In-App-Käufe und keine Analyse- oder Tracking-Dienste.',
        'No ads, no in-app purchases, and no analytics or tracking services.'
      ),
    ],
    [
      t('Optionaler Speicher-Code:', 'Optional save code:'),
      t(
        'Der Speicher-Code im Profil-Menü dient nur zur manuellen Sicherung oder Übertragung zwischen eigenen Geräten.',
        'The save code in the Profile menu is only for manual backup or transferring progress between your own devices.'
      ),
    ],
  ];

  for (const [lead, detail] of privacyItems) {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = `${lead} `;
    li.append(strong, document.createTextNode(detail));
    privacyList.appendChild(li);
  }

  privacySec.append(privacyTitle, privacyList);

  // Section 3: Open-Source Software Licenses
  const licSec = document.createElement('section');
  licSec.className = 'pi-section';

  const licTitle = document.createElement('h3');
  licTitle.className = 'pi-section-title';
  licTitle.textContent = t('Software-Lizenzen (Open Source)', 'Open-Source Software Licenses');

  const licIntro = document.createElement('p');
  licIntro.className = 'pi-text';
  licIntro.textContent = t(
    'Dieses Spiel verwendet die folgenden Open-Source-Bibliotheken, Werkzeuge und Schriftarten:',
    'This game uses the following open-source libraries, tools, and fonts:'
  );

  const licList = document.createElement('div');
  licList.className = 'pi-license-list';

  for (const entry of getOpenSourceLicenses()) {
    const card = document.createElement('div');
    card.className = 'pi-license-card';

    const top = document.createElement('div');
    top.className = 'pi-license-top';

    const name = document.createElement('span');
    name.className = 'pi-license-name';
    name.textContent = `${entry.name} (${entry.version})`;

    const badge = document.createElement('span');
    badge.className = 'pi-license-badge';
    badge.textContent = entry.licenseBadge;

    top.append(name, badge);

    const meta = document.createElement('div');
    meta.className = 'pi-license-meta';
    meta.textContent = `${entry.role} · ${entry.copyright}`;

    const details = document.createElement('details');
    details.className = 'pi-details';
    const summary = document.createElement('summary');
    summary.textContent = t('Lizenztext anzeigen', 'Show license text');
    const pre = document.createElement('pre');
    pre.textContent = entry.licenseText;
    details.append(summary, pre);

    card.append(top, meta, details);
    licList.appendChild(card);
  }

  licSec.append(licTitle, licIntro, licList);

  body.append(devSec, privacySec, licSec);

  // Sticky Footer with clear Close button
  const footer = document.createElement('div');
  footer.className = 'pi-footer';

  const footerNote = document.createElement('span');
  footerNote.className = 'pi-footer-note';
  footerNote.textContent = t(
    '© Andreas Jakl · Piraten Malreihe',
    '© Andreas Jakl · Pirate Times Tables'
  );

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'pi-btn';
  closeBtn.id = 'pi-close-btn';
  closeBtn.textContent = t('Schließen', 'Close');
  closeBtn.addEventListener('click', () => {
    options?.onClickSfx?.();
    closeInfoModal();
  });

  footer.append(footerNote, closeBtn);

  panel.append(header, body, footer);
  scrim.appendChild(panel);
  scrim.addEventListener('click', (e) => {
    if (e.target === scrim) {
      options?.onClickSfx?.();
      closeInfoModal();
    }
  });

  keydownHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeInfoModal();
    }
  };
  window.addEventListener('keydown', keydownHandler);

  document.body.appendChild(scrim);
  modalOverlay = scrim;
  gameState.snapshot.infoModalOpen = true;
}
