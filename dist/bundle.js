"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // global-phaser:phaser
  var require_phaser = __commonJS({
    "global-phaser:phaser"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser11 = __toESM(require_phaser(), 1);

  // src/i18n.ts
  function detectBrowserLanguage() {
    try {
      if (typeof navigator !== "undefined") {
        const candidates = [];
        if (Array.isArray(navigator.languages)) {
          for (const l of navigator.languages) {
            if (typeof l === "string" && l.trim()) candidates.push(l.trim().toLowerCase());
          }
        }
        if (typeof navigator.language === "string" && navigator.language.trim()) {
          candidates.push(navigator.language.trim().toLowerCase());
        }
        if (candidates.length > 0) {
          return candidates[0].startsWith("de") ? "de" : "en";
        }
      }
    } catch {
    }
    return "de";
  }
  var currentLanguage = detectBrowserLanguage();
  var listeners = /* @__PURE__ */ new Set();
  function syncDocumentMeta(lang) {
    try {
      if (typeof document !== "undefined") {
        document.documentElement.lang = lang;
        document.title = lang === "en" ? "Pirate Times Tables \u2013 The Multiplication Adventure" : "Piraten Malreihe \u2013 Das Einmaleins-Abenteuer";
      }
    } catch {
    }
  }
  syncDocumentMeta(currentLanguage);
  function sanitizeLanguage(raw) {
    if (raw === "de" || raw === "en") return raw;
    return void 0;
  }
  function getLanguage() {
    return currentLanguage;
  }
  function isEnglish() {
    return currentLanguage === "en";
  }
  function t(de, en) {
    return currentLanguage === "en" ? en : de;
  }
  function setLanguage(lang) {
    const clean = lang === "en" ? "en" : "de";
    const changed = currentLanguage !== clean;
    currentLanguage = clean;
    syncDocumentMeta(clean);
    if (changed) {
      for (const listener of listeners) {
        try {
          listener(clean);
        } catch {
        }
      }
    }
    return currentLanguage;
  }
  function onLanguageChange(listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  // src/levels.ts
  var MAX_LEVEL = 11;
  var LEVELS = [
    { id: 1, factor: 10, title: "10er-Reihe", subtitle: "1 \xD7 10 bis 10 \xD7 10", islandName: "Zehner-Bucht" },
    { id: 2, factor: 5, title: "5er-Reihe", subtitle: "1 \xD7 5 bis 10 \xD7 5", islandName: "F\xFCnfer-Riff" },
    { id: 3, factor: 2, title: "2er-Reihe", subtitle: "1 \xD7 2 bis 10 \xD7 2", islandName: "Zweier-Lagune" },
    { id: 4, factor: 3, title: "3er-Reihe", subtitle: "1 \xD7 3 bis 10 \xD7 3", islandName: "Dreier-Insel" },
    { id: 5, factor: 4, title: "4er-Reihe", subtitle: "1 \xD7 4 bis 10 \xD7 4", islandName: "Vierer-Kap" },
    { id: 6, factor: 6, title: "6er-Reihe", subtitle: "1 \xD7 6 bis 10 \xD7 6", islandName: "Sechser-Atoll" },
    { id: 7, factor: 7, title: "7er-Reihe", subtitle: "1 \xD7 7 bis 10 \xD7 7", islandName: "Siebener-K\xFCste" },
    { id: 8, factor: 8, title: "8er-Reihe", subtitle: "1 \xD7 8 bis 10 \xD7 8", islandName: "Achter-Hafen" },
    { id: 9, factor: 9, title: "9er-Reihe", subtitle: "1 \xD7 9 bis 10 \xD7 9", islandName: "Neuner-Felsen" },
    { id: 10, factor: null, title: "Schatz-Finale", subtitle: "Gemischte Aufgaben", islandName: "Goldschatz-Insel" },
    { id: 11, factor: null, title: "Gro\xDFes Finale", subtitle: "Alle Reihen (1er\u201310er)", islandName: "Kronenschatz-Insel" }
  ];
  var LEVELS_EN = [
    { id: 1, factor: 10, title: "10\xD7 Table", subtitle: "1 \xD7 10 to 10 \xD7 10", islandName: "Tenfold Bay" },
    { id: 2, factor: 5, title: "5\xD7 Table", subtitle: "1 \xD7 5 to 10 \xD7 5", islandName: "Five-Star Reef" },
    { id: 3, factor: 2, title: "2\xD7 Table", subtitle: "1 \xD7 2 to 10 \xD7 2", islandName: "Twin Lagoon" },
    { id: 4, factor: 3, title: "3\xD7 Table", subtitle: "1 \xD7 3 to 10 \xD7 3", islandName: "Triple Isle" },
    { id: 5, factor: 4, title: "4\xD7 Table", subtitle: "1 \xD7 4 to 10 \xD7 4", islandName: "Four-Wind Cape" },
    { id: 6, factor: 6, title: "6\xD7 Table", subtitle: "1 \xD7 6 to 10 \xD7 6", islandName: "Six-Gem Atoll" },
    { id: 7, factor: 7, title: "7\xD7 Table", subtitle: "1 \xD7 7 to 10 \xD7 7", islandName: "Seven-Palm Coast" },
    { id: 8, factor: 8, title: "8\xD7 Table", subtitle: "1 \xD7 8 to 10 \xD7 8", islandName: "Eight-Bell Harbor" },
    { id: 9, factor: 9, title: "9\xD7 Table", subtitle: "1 \xD7 9 to 10 \xD7 9", islandName: "Nine-Crag Rocks" },
    { id: 10, factor: null, title: "Treasure Finale", subtitle: "Mixed Challenges", islandName: "Gold Treasure Isle" },
    { id: 11, factor: null, title: "Grand Finale", subtitle: "All Tables (1\xD7\u201310\xD7)", islandName: "Crown Treasure Isle" }
  ];
  function getLevels() {
    return isEnglish() ? LEVELS_EN : LEVELS;
  }
  function getLevelById(id) {
    const list = getLevels();
    return list.find((l) => l.id === id) ?? list[0];
  }
  var PRAISE_MESSAGES = [
    "Super gemacht!",
    "Volltreffer!",
    "Richtig, Kapit\xE4nin!",
    "Klasse gel\xF6st!",
    "Prima!",
    "Stark gerechnet!",
    "Genau richtig!"
  ];
  var PRAISE_MESSAGES_EN = [
    "Awesome job!",
    "Direct hit!",
    "Spot on, Captain!",
    "Brilliantly solved!",
    "Fantastic!",
    "Great math!",
    "Exactly right!"
  ];
  function getPraiseMessages() {
    return isEnglish() ? PRAISE_MESSAGES_EN : PRAISE_MESSAGES;
  }
  var ENCOURAGE_MESSAGES = [
    "Knapp daneben! Noch +2 M\xFCnzen m\xF6glich!",
    "Fast! Versuch es noch mal (+2 M\xFCnzen)!",
    "Hoppla! Schau noch mal hin (+2 M\xFCnzen)!"
  ];
  var ENCOURAGE_MESSAGES_EN = [
    "So close! Still +2 coins possible!",
    "Almost! Try again (+2 coins)!",
    "Oops! Take another look (+2 coins)!"
  ];
  function getEncourageMessages() {
    return isEnglish() ? ENCOURAGE_MESSAGES_EN : ENCOURAGE_MESSAGES;
  }
  function getQuestionCoins(mode, mistakes) {
    if (mistakes >= 2) return 0;
    if (mistakes === 1) return 2;
    return mode === "lock" || mode === "cannon" ? 5 : 4;
  }
  function getCompletionBonusCoins(mode, stars, levelId) {
    const finaleExtra = levelId === MAX_LEVEL ? 15 : 0;
    if (mode === "lock" || mode === "cannon") {
      return (stars === 3 ? 15 : stars === 2 ? 10 : 5) + finaleExtra;
    }
    if (mode === "bonus") {
      return (stars === 3 ? 12 : stars === 2 ? 8 : 4) + finaleExtra;
    }
    return (stars === 3 ? 10 : stars === 2 ? 6 : 4) + finaleExtra;
  }
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function buildChoices(a, b, answer) {
    const candidates = /* @__PURE__ */ new Set();
    const neighborOffsets = [
      (a - 1) * b,
      (a + 1) * b,
      a * Math.max(1, b - 1),
      a * (b + 1),
      answer + 2,
      answer - 2,
      answer + 5,
      answer - 5,
      answer + 10,
      answer - 10,
      answer + 1,
      answer - 1
    ];
    for (const val of shuffle(neighborOffsets)) {
      if (val > 0 && val !== answer && Number.isInteger(val)) {
        candidates.add(val);
      }
      if (candidates.size >= 3) break;
    }
    let fallbackOffset = 3;
    while (candidates.size < 3) {
      const cand = answer + fallbackOffset;
      if (cand > 0 && cand !== answer) {
        candidates.add(cand);
      }
      fallbackOffset = fallbackOffset > 0 ? -fallbackOffset : -fallbackOffset + 1;
    }
    return shuffle([answer, ...Array.from(candidates).slice(0, 3)]);
  }
  function generateQuestionsForLevel(level) {
    const pairs = [];
    if (level.factor !== null) {
      const multipliers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      for (const m of multipliers) {
        pairs.push([m, level.factor]);
      }
    } else if (level.id === MAX_LEVEL) {
      const tables = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      const multipliers = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 1]);
      for (let i = 0; i < tables.length; i++) {
        const f = tables[i];
        const m = f === 1 ? Math.max(2, multipliers[i]) : multipliers[i];
        pairs.push([m, f]);
      }
    } else {
      const allFacts = [];
      for (const f of [2, 3, 4, 5, 6, 7, 8, 9, 10]) {
        for (let m = 2; m <= 10; m++) {
          allFacts.push([m, f]);
        }
      }
      const picked = shuffle(allFacts).slice(0, 10);
      pairs.push(...picked);
    }
    return pairs.map(([a, b]) => {
      const answer = a * b;
      return {
        a,
        b,
        answer,
        choices: buildChoices(a, b, answer)
      };
    });
  }
  function generateQuestionsForBonusLevel(level, count = 8) {
    const pairs = [];
    if (level.factor !== null) {
      const multipliers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, count);
      for (const m of multipliers) {
        pairs.push([m, level.factor]);
      }
    } else if (level.id === MAX_LEVEL) {
      const tables = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, count);
      const multipliers = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 1]);
      for (let i = 0; i < tables.length; i++) {
        const f = tables[i];
        const m = f === 1 ? Math.max(2, multipliers[i]) : multipliers[i];
        pairs.push([m, f]);
      }
    } else {
      const allFacts = [];
      for (const f of [2, 3, 4, 5, 6, 7, 8, 9, 10]) {
        for (let m = 2; m <= 10; m++) {
          allFacts.push([m, f]);
        }
      }
      const picked = shuffle(allFacts).slice(0, count);
      pairs.push(...picked);
    }
    return pairs.map(([a, b]) => {
      const answer = a * b;
      return {
        a,
        b,
        answer,
        choices: buildChoices(a, b, answer)
      };
    });
  }
  var BONUS_DIFFICULTIES = [
    {
      id: "easy",
      label: "Leicht",
      badgeText: "Kostenlos",
      wager: 0,
      multiplier: 1,
      payout: 0,
      timeLimitSec: 90,
      bonusTimePerCorrect: 3,
      fillColor: 14482663,
      borderColor: 1483594,
      badgeColor: 1409085
    },
    {
      id: "medium",
      label: "Mittel",
      badgeText: "2\xD7 Gewinn",
      wager: 10,
      multiplier: 2,
      payout: 20,
      timeLimitSec: 65,
      bonusTimePerCorrect: 2,
      fillColor: 14742270,
      borderColor: 165063,
      badgeColor: 223649
    },
    {
      id: "hard",
      label: "Schwer",
      badgeText: "3\xD7 Gewinn",
      wager: 25,
      multiplier: 3,
      payout: 75,
      timeLimitSec: 45,
      bonusTimePerCorrect: 1,
      fillColor: 16772565,
      borderColor: 14251782,
      badgeColor: 11817737
    },
    {
      id: "legend",
      label: "Piraten-Legende",
      badgeText: "4\xD7 Gewinn",
      wager: 50,
      multiplier: 4,
      payout: 200,
      timeLimitSec: 35,
      bonusTimePerCorrect: 0,
      fillColor: 16770278,
      borderColor: 14753096,
      badgeColor: 12456508
    }
  ];
  var BONUS_DIFFICULTIES_EN_LABELS = {
    easy: { label: "Easy", badgeText: "Free" },
    medium: { label: "Medium", badgeText: "2\xD7 Win" },
    hard: { label: "Hard", badgeText: "3\xD7 Win" },
    legend: { label: "Pirate Legend", badgeText: "4\xD7 Win" }
  };
  function localizeBonusDifficulty(cfg) {
    if (!isEnglish()) return cfg;
    const tr = BONUS_DIFFICULTIES_EN_LABELS[cfg.id];
    return tr ? { ...cfg, label: tr.label, badgeText: tr.badgeText } : cfg;
  }
  function getBonusDifficulties() {
    return isEnglish() ? BONUS_DIFFICULTIES.map(localizeBonusDifficulty) : BONUS_DIFFICULTIES;
  }
  function getBonusDifficulty(id) {
    const found = BONUS_DIFFICULTIES.find((d) => d.id === id) ?? BONUS_DIFFICULTIES[0];
    return localizeBonusDifficulty(found);
  }
  function getBonusTimeLimit(level, difficultyId) {
    if (difficultyId) {
      return getBonusDifficulty(difficultyId).timeLimitSec;
    }
    return level.factor === null ? 105 : 90;
  }
  function calculateStars(firstTryCorrect, totalQuestions) {
    if (totalQuestions <= 0) return 1;
    const ratio = firstTryCorrect / totalQuestions;
    if (ratio >= 0.85) return 3;
    if (ratio >= 0.55) return 2;
    return 1;
  }

  // src/pirateName.ts
  var DEFAULT_PIRATE_NAME = "Josefine";
  var activePirateName = DEFAULT_PIRATE_NAME;
  function sanitizePirateName(raw) {
    if (typeof raw !== "string") return DEFAULT_PIRATE_NAME;
    const cleaned = raw.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 20);
    return cleaned.length > 0 ? cleaned : DEFAULT_PIRATE_NAME;
  }
  function derivePirateNameFromNickname(nickname) {
    const cleaned = sanitizePirateName(nickname);
    const stripped = cleaned.replace(
      /^(?:Kapitänin|Kapitän|Käpt[’']n|Piratin|Pirat|Seeräuberin|Seeräuber|Captain|Capt\.?|Pirate|Buccaneer)\s+/i,
      ""
    ).trim();
    return stripped.length > 0 ? sanitizePirateName(stripped) : cleaned;
  }
  function setActivePirateName(name) {
    activePirateName = sanitizePirateName(name);
  }
  function getPirateName() {
    return activePirateName;
  }
  function getPiratePossessive(name) {
    const n = sanitizePirateName(name ?? activePirateName);
    if (isEnglish()) {
      return /s$/i.test(n) ? `${n}\u2019` : `${n}\u2019s`;
    }
    return /[sßzx]$/i.test(n) ? `${n}\u2019` : `${n}s`;
  }
  function formatPirateText(text, name) {
    const n = sanitizePirateName(name ?? activePirateName);
    if (n === DEFAULT_PIRATE_NAME) {
      return text;
    }
    const poss = getPiratePossessive(n);
    return text.replace(/JOSEFINE[’']S/g, poss.toUpperCase()).replace(/JOSEFINES/g, poss.toUpperCase()).replace(/JOSEFINE/g, n.toUpperCase()).replace(/Josefine[’']s/g, poss).replace(/Josefines/g, poss).replace(/Josefine/g, n);
  }

  // src/messageBottle.ts
  function getOperationSymbol(operation, lang = getLanguage()) {
    if (operation === "divide") {
      return lang === "en" ? "\xF7" : ":";
    }
    return "\xD7";
  }
  var RIDDLE_INTROS = [
    {
      title: "Geheimes Zahlen-R\xE4tsel!",
      text: "Koko fischt eine glitzernde Flaschenpost aus den Wellen! Auf dem Pergament steht ein kleines Piraten-R\xE4tsel f\xFCr Josefine:"
    },
    {
      title: "K\xE4pt\u2019n Goldbarts Zettel!",
      text: "Josefine zieht vorsichtig den Korken heraus. Darin steckt eine funkelnde Rechen-Aufgabe mit Gold-Belohnung:"
    },
    {
      title: "Flaschenpost vom Riff!",
      text: "\u201EKr\xE4chz! Eine Schatz-Nachricht!\u201C, ruft Koko aufgeregt. L\xF6se das geheime Einmaleins-R\xE4tsel f\xFCr extra Goldm\xFCnzen:"
    },
    {
      title: "R\xE4tsel der Meeres-Schildkr\xF6te!",
      text: "Eine alte Glasflasche treibt vorbei! Auf dem gerollten Papier wartet eine knifflige Piraten-Frage auf Josefine und Koko:"
    }
  ];
  var RIDDLE_INTROS_EN = [
    {
      title: "Secret Number Riddle!",
      text: "Koko fishes a sparkling message in a bottle from the waves! Inside is a little pirate riddle for Josefine:"
    },
    {
      title: "Captain Goldbeard\u2019s Note!",
      text: "Josefine carefully pulls out the cork. Inside is a gleaming math puzzle with a golden reward:"
    },
    {
      title: "Bottle Mail from the Reef!",
      text: "\u201CSquawk! A treasure message!\u201D Koko cries excitedly. Solve the secret times-table riddle for extra gold coins:"
    },
    {
      title: "The Sea Turtle\u2019s Riddle!",
      text: "An old glass bottle drifts past! Rolled up inside is a tricky pirate question waiting for Josefine and Koko:"
    }
  ];
  var DIVISION_RIDDLE_INTROS = [
    {
      title: "Piraten-Teilungs-R\xE4tsel!",
      text: "Koko fischt eine glitzernde Flaschenpost aus den Wellen! Auf dem Pergament steht eine faire Schatz-Teilungs-Aufgabe f\xFCr Josefine:"
    },
    {
      title: "K\xE4pt\u2019n Goldbarts Zettel!",
      text: "Josefine zieht vorsichtig den Korken heraus. Darin steckt eine knifflige Geteilt-Aufgabe mit Gold-Belohnung:"
    },
    {
      title: "Flaschenpost vom Riff!",
      text: "\u201EKr\xE4chz! Eine Schatz-Nachricht!\u201C, ruft Koko aufgeregt. L\xF6se das geheime Teilungs-R\xE4tsel f\xFCr extra Goldm\xFCnzen:"
    },
    {
      title: "R\xE4tsel der Meeres-Schildkr\xF6te!",
      text: "Eine alte Glasflasche treibt vorbei! Auf dem gerollten Papier wartet eine spannende Teilungs-Frage auf Josefine und Koko:"
    }
  ];
  var DIVISION_RIDDLE_INTROS_EN = [
    {
      title: "Pirate Division Riddle!",
      text: "Koko fishes a sparkling message in a bottle from the waves! Inside is a fair treasure-sharing riddle for Josefine:"
    },
    {
      title: "Captain Goldbeard\u2019s Note!",
      text: "Josefine carefully pulls out the cork. Inside is a tricky division puzzle with a golden reward:"
    },
    {
      title: "Bottle Mail from the Reef!",
      text: "\u201CSquawk! A treasure message!\u201D Koko cries excitedly. Solve the secret division riddle for extra gold coins:"
    },
    {
      title: "The Sea Turtle\u2019s Riddle!",
      text: "An old glass bottle drifts past! Rolled up inside is an exciting sharing question waiting for Josefine and Koko:"
    }
  ];
  var TREASURE_FINDS = [
    {
      title: "Versunkener M\xFCnzbeutel!",
      text: "An der roten Schnur der Flaschenpost hing ein kleiner Samtbeutel! Koko zupft ihn geschickt auf und lauter blanke Goldm\xFCnzen kullern \xFCber das Deck \u2013 was f\xFCr ein Gl\xFCcksfund f\xFCr Josefine!"
    },
    {
      title: "Gru\xDF vom alten Kapit\xE4n!",
      text: "\u201EAhoi, tapfere Crew!\u201C, steht auf dem Pergament. \u201EWer diese Flasche findet, darf meinen geheimen Proviant-Schatz behalten!\u201C Darunter glitzern echte Piraten-Goldm\xFCnzen f\xFCr Josefine und Koko!"
    },
    {
      title: "Kokos Adleraugen!",
      text: "Koko flattert begeistert im Kreis: \u201EKr\xE4chz, Gold! Gold!\u201C Im Flaschenboden funkelten verborgene Dublonen im Sonnenlicht. Josefine verstaut den gl\xE4nzenden Fund sicher in der Schatztruhe!"
    },
    {
      title: "Dankesch\xF6n aus der Tiefe!",
      text: "Die kleine Meeresschildkr\xF6te aus der Zehner-Bucht hat Josefine eine geheimnisvolle Flaschenpost geschickt! Zwischen bunten Muscheln liegen funkelnde Goldm\xFCnzen als Dankesch\xF6n."
    },
    {
      title: "Schimmernde Sternen-Flasche!",
      text: "Als Josefine den Korken \xF6ffnet, duftet es nach Meer und Abenteuer. Auf dem Zettel glitzert eine kleine Schatzkarte \u2013 und direkt im Flaschenhals klemmte ein Stapel goldener M\xFCnzen!"
    },
    {
      title: "Flaschenpost vom Leuchtturm!",
      text: "Der freundliche Leuchtturmw\xE4rter schickt Josefine und Koko einen fr\xF6hlichen Gru\xDF \xFCber die Wellen: \u201EF\xFCr eure mutige Reise gibt es heute extra R\xFCckenwind und eine Handvoll Goldm\xFCnzen!\u201C"
    }
  ];
  var TREASURE_FINDS_EN = [
    {
      title: "Sunken Coin Pouch!",
      text: "A little velvet pouch was tied to the bottle\u2019s red string! Koko deftly tugs it open and shiny gold coins roll across the deck \u2014 what a lucky find for Josefine!"
    },
    {
      title: "Note from an Old Captain!",
      text: "\u201CAhoy, brave crew!\u201D the parchment reads. \u201CWhoever finds this bottle may keep my secret supply treasure!\u201D Underneath gleam real pirate gold coins for Josefine and Koko!"
    },
    {
      title: "Koko\u2019s Eagle Eyes!",
      text: "Koko flutters around in excitement: \u201CSquawk! Gold! Gold!\u201D Hidden doubloons sparkled at the bottom of the bottle in the sunlight. Josefine tucks the shiny find safely into the chest!"
    },
    {
      title: "A Thank-You from the Deep!",
      text: "The little sea turtle from Tenfold Bay sent Josefine a mysterious message in a bottle! Nestled among colorful shells are glittering gold coins as a thank-you."
    },
    {
      title: "Shimmering Star Bottle!",
      text: "As Josefine pops the cork, the scent of ocean air and adventure drifts out. A tiny treasure map sparkles on the note \u2014 and tucked right inside the neck is a stack of gold coins!"
    },
    {
      title: "Bottle Mail from the Lighthouse!",
      text: "The friendly lighthouse keeper sends Josefine and Koko a cheerful greeting across the waves: \u201CFor your brave voyage, here is a fair tailwind and a handful of gold coins!\u201D"
    }
  ];
  var INITIAL_SPAWN_DELAY_MIN_MS = 45e3;
  var INITIAL_SPAWN_DELAY_MAX_MS = 75e3;
  var POST_COLLECT_COOLDOWN_MIN_MS = 12e4;
  var POST_COLLECT_COOLDOWN_MAX_MS = 18e4;
  var POST_MISSION_MIN_SINCE_COLLECT_MS = 6e4;
  var POST_MISSION_SPAWN_CHANCE = 0.3;
  var POST_MISSION_DELAY_MIN_MS = 3500;
  var POST_MISSION_DELAY_MAX_MS = 7500;
  var POST_MISSION_COOLDOWN_SHAVE_MS = 15e3;
  var nextEligibleAtMs = 0;
  var lastCollectedAtMs = 0;
  var initialized = false;
  var collectedCount = 0;
  var lastKind = null;
  var sameKindStreak = 0;
  var lastRiddleIntroIdx = -1;
  var lastTreasureIdx = -1;
  function randomMs(minMs, maxMs) {
    return minMs + Math.floor(Math.random() * (maxMs - minMs + 1));
  }
  function shuffle2(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function buildBottleChoices(a, b, answer) {
    const candidates = /* @__PURE__ */ new Set();
    const neighborOffsets = [
      (a - 1) * b,
      (a + 1) * b,
      a * Math.max(1, b - 1),
      a * (b + 1),
      answer + b,
      answer - b,
      answer + 2,
      answer - 2,
      answer + 5,
      answer - 5,
      answer + 10,
      answer - 10
    ];
    for (const val of shuffle2(neighborOffsets)) {
      if (val > 0 && val !== answer && Number.isInteger(val)) {
        candidates.add(val);
      }
      if (candidates.size >= 3) break;
    }
    let offset = 3;
    while (candidates.size < 3) {
      const cand = answer + offset;
      if (cand > 0 && cand !== answer) {
        candidates.add(cand);
      }
      offset = offset > 0 ? -offset : -offset + 1;
    }
    return shuffle2([answer, ...Array.from(candidates).slice(0, 3)]);
  }
  function buildDivisionChoices(answer, divisor) {
    const candidates = /* @__PURE__ */ new Set();
    const nearOffsets = [
      answer - 1,
      answer + 1,
      answer - 2,
      answer + 2,
      answer + 3,
      answer - 3,
      divisor,
      answer + 4,
      answer - 4
    ];
    for (const val of shuffle2(nearOffsets)) {
      if (val >= 1 && val !== answer && Number.isInteger(val)) {
        candidates.add(val);
      }
      if (candidates.size >= 3) break;
    }
    let fallback = 1;
    while (candidates.size < 3) {
      if (fallback !== answer) {
        candidates.add(fallback);
      }
      fallback += 1;
    }
    return shuffle2([answer, ...Array.from(candidates).slice(0, 3)]);
  }
  function getUnlockedFactors(unlockedLevel) {
    const maxUnlocked = Math.max(1, Math.floor(unlockedLevel));
    if (maxUnlocked >= 10) {
      return [2, 3, 4, 5, 6, 7, 8, 9, 10];
    }
    const factors = [];
    for (const lvl of LEVELS) {
      if (lvl.id <= maxUnlocked && lvl.factor !== null) {
        factors.push(lvl.factor);
      }
    }
    return factors.length > 0 ? factors : [10];
  }
  function pickNonRepeatingIndex(length, lastIdx) {
    if (length <= 1) return 0;
    let idx = Math.floor(Math.random() * length);
    if (idx === lastIdx) {
      idx = (idx + 1 + Math.floor(Math.random() * (length - 1))) % length;
    }
    return idx;
  }
  function getBottleRemainingCooldownMs(now = Date.now()) {
    if (!initialized) {
      initialized = true;
      nextEligibleAtMs = now + randomMs(INITIAL_SPAWN_DELAY_MIN_MS, INITIAL_SPAWN_DELAY_MAX_MS);
    }
    return Math.max(0, nextEligibleAtMs - now);
  }
  function markBottleCollected(now = Date.now()) {
    initialized = true;
    collectedCount += 1;
    lastCollectedAtMs = now;
    nextEligibleAtMs = now + randomMs(POST_COLLECT_COOLDOWN_MIN_MS, POST_COLLECT_COOLDOWN_MAX_MS);
  }
  function notifyMissionCompletedForBottle(now = Date.now()) {
    if (!initialized) {
      initialized = true;
      nextEligibleAtMs = now + randomMs(INITIAL_SPAWN_DELAY_MIN_MS, INITIAL_SPAWN_DELAY_MAX_MS);
    }
    const longEnoughSinceLast = lastCollectedAtMs === 0 || now - lastCollectedAtMs >= POST_MISSION_MIN_SINCE_COLLECT_MS;
    if (longEnoughSinceLast && Math.random() < POST_MISSION_SPAWN_CHANCE) {
      nextEligibleAtMs = Math.min(
        nextEligibleAtMs,
        now + randomMs(POST_MISSION_DELAY_MIN_MS, POST_MISSION_DELAY_MAX_MS)
      );
    } else if (nextEligibleAtMs > now + POST_MISSION_COOLDOWN_SHAVE_MS) {
      nextEligibleAtMs -= POST_MISSION_COOLDOWN_SHAVE_MS;
    }
  }
  function getBottlesCollectedCount() {
    return collectedCount;
  }
  var DIVISION_RIDDLE_CHANCE = 0.45;
  function createBottleEncounter(unlockedLevel, forcedKind, forcedOperation) {
    let kind;
    if (forcedKind) {
      kind = forcedKind;
    } else if (lastKind === null) {
      kind = Math.random() < 0.6 ? "riddle" : "treasure";
    } else if (sameKindStreak >= 2) {
      kind = lastKind === "riddle" ? "treasure" : "riddle";
    } else {
      kind = Math.random() < 0.68 ? lastKind === "riddle" ? "treasure" : "riddle" : lastKind;
    }
    if (kind === lastKind) {
      sameKindStreak += 1;
    } else {
      lastKind = kind;
      sameKindStreak = 1;
    }
    if (kind === "riddle") {
      const operation = forcedOperation ?? (Math.random() < DIVISION_RIDDLE_CHANCE ? "divide" : "multiply");
      const factors = getUnlockedFactors(unlockedLevel);
      const factor = factors[Math.floor(Math.random() * factors.length)];
      let a;
      let b;
      let answer;
      let choices;
      let intros;
      if (operation === "divide") {
        const multiplier = 1 + Math.floor(Math.random() * 10);
        const product = factor * multiplier;
        const divideByFactor = Math.random() < 0.55;
        a = product;
        b = divideByFactor ? factor : multiplier;
        answer = divideByFactor ? multiplier : factor;
        choices = buildDivisionChoices(answer, b);
        intros = isEnglish() ? DIVISION_RIDDLE_INTROS_EN : DIVISION_RIDDLE_INTROS;
      } else {
        a = 2 + Math.floor(Math.random() * 9);
        b = factor;
        answer = a * b;
        choices = buildBottleChoices(a, b, answer);
        intros = isEnglish() ? RIDDLE_INTROS_EN : RIDDLE_INTROS;
      }
      const introIdx = pickNonRepeatingIndex(intros.length, lastRiddleIntroIdx);
      lastRiddleIntroIdx = introIdx;
      const intro = intros[introIdx];
      const rewardOptions2 = [15, 20, 25];
      const rewardCoins2 = rewardOptions2[Math.floor(Math.random() * rewardOptions2.length)];
      return {
        kind: "riddle",
        operation,
        title: intro.title,
        introText: formatPirateText(intro.text),
        a,
        b,
        answer,
        choices,
        rewardCoins: rewardCoins2,
        consolationCoins: 5
      };
    }
    const finds = isEnglish() ? TREASURE_FINDS_EN : TREASURE_FINDS;
    const treasureIdx = pickNonRepeatingIndex(finds.length, lastTreasureIdx);
    lastTreasureIdx = treasureIdx;
    const find = finds[treasureIdx];
    const rewardOptions = [10, 12, 15, 18, 20];
    const rewardCoins = rewardOptions[Math.floor(Math.random() * rewardOptions.length)];
    return {
      kind: "treasure",
      title: find.title,
      storyText: formatPirateText(find.text),
      rewardCoins
    };
  }

  // src/storyEn.ts
  var CARGO_ITEMS_EN = [
    {
      id: 2,
      name: "Supply Crate",
      description: "Crisp apples and fresh bread for the stormy voyage to Five-Star Reef",
      price: 45,
      iconFrame: 0
    },
    {
      id: 3,
      name: "Wooden Oars",
      description: "Sturdy oars for the calm mangrove channels of Twin Lagoon",
      price: 65,
      iconFrame: 1
    },
    {
      id: 4,
      name: "Turbo Sailcloth",
      description: "Bright striped turbo sail for speedy winds to Triple Isle",
      price: 80,
      iconFrame: 2
    },
    {
      id: 5,
      name: "Gold Compass",
      description: "Glowing compass for the foggy race around Four-Wind Cape",
      price: 95,
      iconFrame: 4
    },
    {
      id: 6,
      name: "Planks & Hammer",
      description: "Strong ship planks for the reef passage to Six-Gem Atoll",
      price: 110,
      iconFrame: 5
    },
    {
      id: 7,
      name: "Old Sea Chart",
      description: "Secret treasure chart to the hidden jungle temple on Seven-Palm Coast",
      price: 125,
      iconFrame: 6
    },
    {
      id: 8,
      name: "Brass Spyglass",
      description: "Crow\u2019s nest lookout and spyglass for the steep cliffs before Eight-Bell Harbor",
      price: 140,
      iconFrame: 8
    },
    {
      id: 9,
      name: "Storm Lantern",
      description: "Shines golden through thunderstorms and dark caves at Nine-Crag Rocks",
      price: 160,
      iconFrame: 9
    },
    {
      id: 10,
      name: "Iron Anchor",
      description: "Heavy iron anchor with golden bow trim for the grand Gold Treasure Isle",
      price: 180,
      iconFrame: 10
    }
  ];
  var STORY_CHAPTERS_EN = [
    {
      levelId: 1,
      chapterTitle: "Chapter 1: The Mysterious Bottle Mail",
      introText: "On the beach of Tenfold Bay, something glitters in the sand: an old message in a bottle with secret treasure writing! Suddenly the seagrass rustles \u2014 a little sea turtle is tangled in a net. Josefine and Parrot Koko rescue her together and follow her trail through the rising tide!",
      outroText: "Hooray! The little sea turtle swims happily away and shows Josefine the sparkling reef gate. But the next voyage will be long, and hungry pirates urgently need a full Supply Crate on deck!"
    },
    {
      levelId: 2,
      chapterTitle: "Chapter 2: Tropical Storm and Oscar the Octopus",
      introText: "No sooner does the ship set sail than dark clouds gather over Five-Star Reef! Tall waves rock the deck, and suddenly eight huge tentacles grab the rudder \u2014 luckily, it\u2019s friendly giant octopus Oscar! He wants to help Josefine rescue sunken treasure chests before the storm hits.",
      outroText: "What a ride through the waves! Oscar waves goodbye with all eight arms. Outside calm Twin Lagoon, however, the wind falls completely asleep \u2014 without sturdy Wooden Oars the ship can\u2019t move forward!"
    },
    {
      levelId: 3,
      chapterTitle: "Chapter 3: The Cheeky Compass Thief",
      introText: "Quietly the ship glides into turquoise Twin Lagoon. When Josefine looks away for a moment, cheeky little monkey Bongo zips out of the palms, grabs her compass, and climbs onto a rope bridge laughing! Now a wild chase begins across wobbly bridges and through secret shell caves.",
      outroText: "Got it! For a few tasty bananas, Bongo hands back the compass and points to a distant flash of light on the horizon. For the wide sea to Triple Isle, Josefine now needs a big new Turbo Sailcloth!"
    },
    {
      levelId: 4,
      chapterTitle: "Chapter 4: The Riddle of the Dark Lighthouse",
      introText: "At sunset the ship reaches Triple Isle, but high above, the old lighthouse is suddenly pitch-dark! A swarm of glowing jellyfish dances around the bow while swirling whirlpools bubble nearby. Josefine must climb the steep spiral stairs and relight the beacon in 3\xD7 rhythm!",
      outroText: "Whoosh! A golden beam of light sweeps across the sea and calms the whirlpools! Yet the next adventure is already waiting at Four-Wind Cape: in thick sea fog, a rival challenges Josefine to a race \u2014 she needs a Gold Compass!"
    },
    {
      levelId: 5,
      chapterTitle: "Chapter 5: Race Against Captain Scuttlebeard",
      introText: "Out of the wall of fog at Four-Wind Cape, Captain Scuttlebeard\u2019s ship suddenly appears! \u201CFirst to reach the bay gets the golden clue!\u201D he calls cheekily and hoists every sail. With her glowing Gold Compass, Josefine steers through narrow rock channels and roaring waves!",
      outroText: "With flags flying, Josefine zooms across the finish line first! Captain Scuttlebeard stares with his mouth wide open. A cheeky wave scratched the hull, though \u2014 with Planks & Hammer, Josefine makes the ship strong again for Six-Gem Atoll!"
    },
    {
      levelId: 6,
      chapterTitle: "Chapter 6: The Glowing Crystal Cave",
      introText: "Freshly repaired, Josefine sails into Six-Gem Atoll \u2014 and discovers a hidden, blue-sparkling crystal cave behind a waterfall! Funny treasure crabs click their claws and block the glittering stone bridges. Only those who solve their tricky 6\xD7 riddles may reach the secret cave exit!",
      outroText: "The crystals chime like magic bells, and the crabs bow in awe! In the cave\u2019s glow, Josefine finds a clue to an ancient jungle temple \u2014 for that she definitely needs the Old Sea Chart!"
    },
    {
      levelId: 7,
      chapterTitle: "Chapter 7: The Jungle Temple of Seven-Palm Coast",
      introText: "The Old Sea Chart leads through dense palm forests to Seven-Palm Coast, where an overgrown stone temple awaits! Koko flutters excitedly ahead with his colorful parrot friends while secret stone wheels grind. With every riddle solved, a huge stone gate slides a little wider!",
      outroText: "Rumble! The temple gate swings open and reveals the safe course to Eight-Bell Harbor! Ahead, however, razor-sharp cliffs jut from the water \u2014 for the lookout, Josefine now needs a good Brass Spyglass!"
    },
    {
      levelId: 8,
      chapterTitle: "Chapter 8: Rescue in the Harbor Bay",
      introText: "Already from the crow\u2019s nest, Josefine spots commotion outside Eight-Bell Harbor: a little dolphin is tangled in old fishing nets out by the cliffs! Together with the harbor sailors, Josefine rigs ropes, counts knots, and rows out in the rescue boat.",
      outroText: "The little dolphin leaps joyfully into the air and splashes Josefine! As a thank-you, he shows her the secret passage to dark Nine-Crag Rocks. Because barely any sunlight reaches there even at noon, the ship needs a bright Storm Lantern!"
    },
    {
      levelId: 9,
      chapterTitle: "Chapter 9: Thunder and Runes at Nine-Crag Rocks",
      introText: "Lightning flashes over black Nine-Crag Rocks while thunder rumbles! In the warm glow of the Storm Lantern, mysterious golden runes light up along the steep rock walls. Every 9\xD7 puzzle solved lights a new torch and opens the final sea gate!",
      outroText: "With a mighty rumble, the rocks part \u2014 before Josefine gleams the legendary Gold Treasure Isle in the sunlight! For the final landing in the strong current, only a heavy Iron Anchor is missing!"
    },
    {
      levelId: 10,
      chapterTitle: "Chapter 10: The Secret of Gold Treasure Isle",
      introText: "The Iron Anchor rattles into the crystal-clear water! Josefine and Koko hike along a jungle path right into the heart of Gold Treasure Isle. There, a giant clicking stone lock guards the legendary Rainbow Treasure Chest \u2014 now it\u2019s time to master all the times tables!",
      outroText: "CLICK \u2013 WHOOSH \u2013 HOORAY! The giant treasure chest springs open and showers Josefine and Koko with sparkling gold coins! At the very bottom lies a golden star chart \u2014 it leads to the legendary Crown Treasure in the Grand Finale!"
    },
    {
      levelId: 11,
      chapterTitle: "Chapter 11: The Grand Finale \u2013 The Crown Treasure",
      introText: "The golden star chart guides Josefine and Koko out to the fabled Crown Treasure Isle! There awaits the legendary Golden Pirate Treasure \u2014 the radiant Crown of the Seven Seas. Every times table from 1\xD7 to 10\xD7 now unites for the ultimate pirate test!",
      outroText: "FANFARE \u2013 GLITTER RAIN \u2013 TRIUMPH! The golden vault opens and the legendary Pirate Crown of the Seven Seas rises in the starlight! All your friends \u2014 the turtle, Oscar, Bongo, Finni, and the harbor sailors \u2014 cheer for Josefine and Koko: you are the undefeated Times Tables Legends!"
    }
  ];
  var LEVEL_STORY_BEATS_EN = {
    1: [
      {
        singular: (b) => `On the beach, Josefine finds 1 bottle with ${b} secret symbols.`,
        plural: (a, b) => `On the beach, Josefine discovers ${a} secret bottles with ${b} treasure symbols each.`
      },
      {
        singular: (b) => `1 little turtle is trapped under ${b} thick strands of seaweed!`,
        plural: (a, b) => `${a} seaweed nets hold the turtle with ${b} knots each!`
      },
      {
        singular: (b) => `Josefine unties 1 rope with ${b} shell knots to set her free.`,
        plural: (a, b) => `Josefine unties ${a} ropes with ${b} knots each \u2014 almost free!`
      },
      {
        singular: (b) => `The turtle swims ahead and shows 1 trail of ${b} golden shells.`,
        plural: (a, b) => `The turtle reveals ${a} glowing trails of ${b} golden shells each.`
      },
      {
        singular: (b) => `The tide rises fast! 1 wave carries ${b} sparkling starfish aboard.`,
        plural: (a, b) => `The tide rises! ${a} tall waves wash ${b} starfish each onto deck.`
      },
      {
        singular: (b) => `Koko flutters to the lookout and counts 1 flock of ${b} seagulls.`,
        plural: (a, b) => `Over the cliffs, Koko counts ${a} flocks of ${b} seagulls each.`
      },
      {
        singular: (b) => `Inside 1 hidden rock crevice glitter ${b} old pirate coins.`,
        plural: (a, b) => `Inside ${a} rock crevices glitter ${b} real pirate coins each!`
      },
      {
        singular: (b) => `1 wooden bridge over the bay needs ${b} new planks to cross.`,
        plural: (a, b) => `${a} wooden piers in the bay have ${b} sturdy planks each.`
      },
      {
        singular: (b) => `Before the reef gate glows 1 stone with ${b} golden runes.`,
        plural: (a, b) => `Before the reef gate glow ${a} stones with ${b} golden runes each!`
      },
      {
        singular: (b) => `Final step! 1 treasure chest pops open with ${b} gold coins.`,
        plural: (a, b) => `Bay finale! ${a} chests spring open \u2014 with ${b} gold coins each!`
      }
    ],
    2: [
      {
        singular: (b) => `Dark clouds roll in! 1 gust blows ${b} leaves across the deck.`,
        plural: (a, b) => `The tropical storm rages! ${a} strong gusts whip up ${b} waves each.`
      },
      {
        singular: (b) => `Suddenly 1 giant tentacle with ${b} suction cups rises from the sea!`,
        plural: (a, b) => `Oscar the Octopus lifts ${a} tentacles with ${b} suction cups each!`
      },
      {
        singular: (b) => `\u201CAhoy!\u201D calls Oscar, hoisting 1 sunken chest with ${b} rubies.`,
        plural: (a, b) => `Oscar helps salvage ${a} sunken chests with ${b} rubies each!`
      },
      {
        singular: (b) => `A giant wave approaches! 1 lifebuoy has ${b} strong ropes.`,
        plural: (a, b) => `${a} barrels roll on deck \u2014 Josefine ties them with ${b} ropes each!`
      },
      {
        singular: (b) => `Among the corals glows 1 tunnel with ${b} pearl lamps.`,
        plural: (a, b) => `Through ${a} coral arches shimmer ${b} colorful starfish each.`
      },
      {
        singular: (b) => `Oscar happily juggles 1 net with ${b} silver fish.`,
        plural: (a, b) => `With ${a} arms at once, Oscar catches ${b} speedy fish each!`
      },
      {
        singular: (b) => `The storm tugs at 1 sail tied with ${b} knots.`,
        plural: (a, b) => `Josefine and Koko pull ${a} sail ropes with ${b} knots each tight!`
      },
      {
        singular: (b) => `Underwater, 1 giant clam reveals ${b} shimmering pearls.`,
        plural: (a, b) => `On the seabed, ${a} giant clams reveal ${b} white pearls each.`
      },
      {
        singular: (b) => `The sun breaks through! 1 rainbow shines with ${b} golden drops.`,
        plural: (a, b) => `The storm clears! ${a} sunbeams wake up ${b} colorful fish each.`
      },
      {
        singular: (b) => `As a farewell gift, Oscar hands over 1 pouch of ${b} lucky coins!`,
        plural: (a, b) => `Oscar waves goodbye and offers ${a} treasure pouches with ${b} coins each!`
      }
    ],
    3: [
      {
        singular: (b) => `In the lagoon, monkey Bongo swipes 1 pouch with ${b} glass marbles!`,
        plural: (a, b) => `Splash! Bongo grabs the compass and leaps across ${a} stones with ${b} shells each.`
      },
      {
        singular: (b) => `Koko gives chase! 1 palm tree holds ${b} ripe coconuts.`,
        plural: (a, b) => `Bongo swings through ${a} tall palm trees with ${b} coconuts each!`
      },
      {
        singular: (b) => `A wobbly bridge by the waterfall has ${b} creaky steps.`,
        plural: (a, b) => `Josefine sprints across ${a} bridge sections with ${b} wooden steps each!`
      },
      {
        singular: (b) => `Bongo giggles on 1 branch with ${b} yellow bananas.`,
        plural: (a, b) => `Josefine tempts Bongo with ${a} banana bunches of ${b} sweet bananas each!`
      },
      {
        singular: (b) => `Outside a shell cave lies 1 carpet of ${b} mother-of-pearl stones.`,
        plural: (a, b) => `Inside the cave sparkle ${a} shell chains with ${b} white pearls each.`
      },
      {
        singular: (b) => `Bongo hides the compass behind 1 stone with ${b} markings.`,
        plural: (a, b) => `Behind ${a} secret stones with ${b} markings each, the compass ticks!`
      },
      {
        singular: (b) => `1 cheeky crab gently pinches Bongo on ${b} toes \u2014 he almost lets go!`,
        plural: (a, b) => `${a} little crabs dance around Bongo and snap their claws ${b} times each!`
      },
      {
        singular: (b) => `Bongo holds out his hand to trade for 1 basket of ${b} mangoes.`,
        plural: (a, b) => `For the compass, Bongo wants ${a} little baskets with ${b} bananas each!`
      },
      {
        singular: (b) => `At last! Bongo hands back the compass with ${b} proud flips!`,
        plural: (a, b) => `Got it! Bongo does ${a} sets of ${b} somersaults for joy!`
      },
      {
        singular: (b) => `The compass points to 1 treasure chest with ${b} silver pieces.`,
        plural: (a, b) => `At the lagoon exit gleam ${a} treasure boxes with ${b} coins each!`
      }
    ],
    4: [
      {
        singular: (b) => `The sun sinks! 1 glowing jellyfish drifts past with ${b} light spots.`,
        plural: (a, b) => `In the evening sea dance ${a} glowing jellyfish with ${b} light spots each!`
      },
      {
        singular: (b) => `The lighthouse is dark! 1 big door has ${b} rusty bolts.`,
        plural: (a, b) => `At the tower\u2019s base, Josefine unlocks ${a} heavy locks with ${b} bolts each.`
      },
      {
        singular: (b) => `The spiral stairs climb up \u2014 1 floor has ${b} tall steps.`,
        plural: (a, b) => `Up we go! Josefine climbs ${a} floors with ${b} steps each!`
      },
      {
        singular: (b) => `Outside swirls 1 sea whirlpool with ${b} foamy waves.`,
        plural: (a, b) => `Below spin ${a} swirling whirlpools with ${b} foaming rings each!`
      },
      {
        singular: (b) => `Up in the tower, Koko finds 1 mirror with ${b} golden frames.`,
        plural: (a, b) => `In the lamp room, Josefine polishes ${a} big mirrors with ${b} cloths each.`
      },
      {
        singular: (b) => `To light the beacon, the lamp needs 1 jug of ${b} drops of sun oil.`,
        plural: (a, b) => `Josefine pours ${a} golden oil jugs with ${b} glowing drops each!`
      },
      {
        singular: (b) => `1 flint strikes ${b} bright sparks \u2014 the wick is almost lit!`,
        plural: (a, b) => `Click, click! ${a} flints strike ${b} glowing sparks each!`
      },
      {
        singular: (b) => `The light flickers on! 1 signal sends ${b} wide beams.`,
        plural: (a, b) => `The tower awakens! ${a} mirror panels flash ${b} bright beams each!`
      },
      {
        singular: (b) => `The whirlpools calm down! 1 rescued boat waves ${b} times.`,
        plural: (a, b) => `Safe course! ${a} fishing boats salute Josefine with ${b} flags each.`
      },
      {
        singular: (b) => `In the tower\u2019s secret drawer waits 1 pouch of ${b} gold coins!`,
        plural: (a, b) => `In thanks, the keeper opens ${a} boxes with ${b} gold coins each!`
      }
    ],
    5: [
      {
        singular: (b) => `\u201CFull speed ahead!\u201D calls Captain Scuttlebeard with ${b} waving flags.`,
        plural: (a, b) => `The race is on! On ${a} masts, Josefine hoists ${b} turbo sails each!`
      },
      {
        singular: (b) => `Thick fog! The Gold Compass blinks ${b} times to starboard.`,
        plural: (a, b) => `Through the mist, ${a} compass needles shine with ${b} sparks each.`
      },
      {
        singular: (b) => `Scuttlebeard is ahead! 1 rowing command gives ${b} mighty strokes.`,
        plural: (a, b) => `Catch up! ${a} rowers pull ${b} powerful strokes each together!`
      },
      {
        singular: (b) => `A narrow rock channel! 1 side has ${b} sharp cliffs.`,
        plural: (a, b) => `Josefine steers deftly past ${a} rock towers with ${b} crags each!`
      },
      {
        singular: (b) => `Koko spots 1 shortcut marked by ${b} floating buoys.`,
        plural: (a, b) => `Secret shortcut! ${a} bright buoys mark ${b} meters of lead each.`
      },
      {
        singular: (b) => `Scuttlebeard tosses 1 net with ${b} splashy water balloons \u2014 dodge!`,
        plural: (a, b) => `Evasive turn! ${a} water spouts shoot ${b} meters high each!`
      },
      {
        singular: (b) => `Tailwind! 1 gust pushes the ship ${b} ship-lengths ahead.`,
        plural: (a, b) => `Neck and neck! ${a} strong gusts push Josefine ${b} lengths forward each!`
      },
      {
        singular: (b) => `Just 1 bend left to Four-Wind Cape with ${b} finish buoys!`,
        plural: (a, b) => `Along the finish line wait ${a} cheering boats with ${b} sailors each!`
      },
      {
        singular: (b) => `Final sprint! Josefine pulls 1 last rope tight in ${b} tugs.`,
        plural: (a, b) => `Give it all! ${a} sails catch the wind at ${b} knots of speed each!`
      },
      {
        singular: (b) => `FIRST PLACE! 1 winner\u2019s trophy sparkles with ${b} big gems.`,
        plural: (a, b) => `Victory! Scuttlebeard pays ${a} race bets with ${b} gold coins each!`
      }
    ],
    6: [
      {
        singular: (b) => `Behind the waterfall glows 1 crystal cave with ${b} blue gems.`,
        plural: (a, b) => `Inside the secret cave sparkle ${a} crystal pillars with ${b} blue gems each!`
      },
      {
        singular: (b) => `Snip-snap! 1 giant beach crab carries ${b} glittering shells.`,
        plural: (a, b) => `${a} funny crab guards march up carrying ${b} little gemstones each.`
      },
      {
        singular: (b) => `To lower the first stone bridge, 1 crystal glows for ${b} seconds.`,
        plural: (a, b) => `Josefine taps ${a} magic crystals \u2014 each chimes with ${b} notes!`
      },
      {
        singular: (b) => `Under the bridge flows 1 underground stream with ${b} goldfish.`,
        plural: (a, b) => `In the clear cave lake swim ${a} schools of ${b} glow-fish each.`
      },
      {
        singular: (b) => `A crab holds up 1 riddle tablet with ${b} carved dots!`,
        plural: (a, b) => `The crabs show ${a} stone tablets with ${b} glowing dots each.`
      },
      {
        singular: (b) => `Suddenly 1 stone sphere rolls ${b} paces down the tunnel \u2014 act fast!`,
        plural: (a, b) => `In the echo hall, ${a} steps leave ${b} glowing footprints each.`
      },
      {
        singular: (b) => `In 1 rocky nook, Koko finds ${b} rare moonstones.`,
        plural: (a, b) => `Koko flutters to ${a} nooks and finds ${b} sparkling moonstones each!`
      },
      {
        singular: (b) => `The Crab Queen wears 1 crown with ${b} shimmering pearls.`,
        plural: (a, b) => `The Crab Queen checks ${a} golden locks with ${b} pearls each.`
      },
      {
        singular: (b) => `The exit gate creaks! 1 lever needs ${b} strong turns.`,
        plural: (a, b) => `Almost out! ${a} stone pillars lower by ${b} centimeters each.`
      },
      {
        singular: (b) => `Free! The crabs present 1 chest filled with ${b} diamonds.`,
        plural: (a, b) => `The crabs cheer and gift ${a} bowls with ${b} gemstones each!`
      }
    ],
    7: [
      {
        singular: (b) => `On Seven-Palm Coast, Josefine and Koko land by 1 palm with ${b} parrots.`,
        plural: (a, b) => `Koko\u2019s family welcomes you! ${a} parrots show off ${b} bright feathers each!`
      },
      {
        singular: (b) => `Deeper in the jungle hangs 1 vine with ${b} giant leaves.`,
        plural: (a, b) => `Along the trail you pass ${a} jungle arches with ${b} blooming orchids each.`
      },
      {
        singular: (b) => `There\u2019s the temple! 1 carved parrot head has ${b} gem eyes.`,
        plural: (a, b) => `Before the temple stand ${a} statues with ${b} colorful gem eyes each.`
      },
      {
        singular: (b) => `Inside, Josefine turns 1 heavy stone wheel with ${b} teeth.`,
        plural: (a, b) => `Along the wall spin ${a} giant stone wheels with ${b} teeth each!`
      },
      {
        singular: (b) => `Koko calls his friends: 1 bird taps ${b} secret keys in rhythm!`,
        plural: (a, b) => `${a} bright parrots peck ${b} golden stone keys each in rhythm!`
      },
      {
        singular: (b) => `Floor tiles sink! 1 safe tile bears ${b} sun symbols.`,
        plural: (a, b) => `Watch out! Only ${a} stone tiles with ${b} suns each lead safely across!`
      },
      {
        singular: (b) => `A secret wall slides aside \u2014 behind it burn ${b} torches.`,
        plural: (a, b) => `In the golden hall, ${a} wall sconces ignite with ${b} flames each!`
      },
      {
        singular: (b) => `On 1 altar rests an ancient diary with ${b} riddle pages.`,
        plural: (a, b) => `The parrots bring ${a} scrolls with ${b} coded symbols each.`
      },
      {
        singular: (b) => `The main gate rattles! 1 golden chain has ${b} thick links.`,
        plural: (a, b) => `Almost open! ${a} heavy stone chains lift the gate ${b} handbreadths each!`
      },
      {
        singular: (b) => `Sunlight streams in! 1 temple hoard holds ${b} gold coins.`,
        plural: (a, b) => `The temple opens its secret vault: ${a} bowls with ${b} gold coins each!`
      }
    ],
    8: [
      {
        singular: (b) => `At Eight-Bell Harbor, sailors shout: 1 dolphin is stuck by ${b} rocks!`,
        plural: (a, b) => `Call for help! Out by ${a} rocky cliffs crash ${b} tall waves each.`
      },
      {
        singular: (b) => `Josefine grabs 1 rescue rope that is ${b} meters long.`,
        plural: (a, b) => `The sailors toss ${a} strong rescue ropes of ${b} meters each into the boat!`
      },
      {
        singular: (b) => `The rowboat launches! 1 wave carries it ${b} meters forward.`,
        plural: (a, b) => `Quick, to the dolphin! ${a} sailors row with ${b} strong strokes each.`
      },
      {
        singular: (b) => `There\u2019s the little dolphin! 1 old fishing net has ${b} tangled loops.`,
        plural: (a, b) => `Oh no! ${a} thick net strands with ${b} knots each trap his fin.`
      },
      {
        singular: (b) => `With 1 pocketknife, Josefine untangles ${b} knots at once.`,
        plural: (a, b) => `Josefine carefully cuts ${a} rope strands with ${b} tight knots each!`
      },
      {
        singular: (b) => `The little dolphin squeaks thankfully and blows ${b} funny bubbles!`,
        plural: (a, b) => `The whole dolphin family arrives: ${a} dolphins make ${b} leaps each!`
      },
      {
        singular: (b) => `On the way back, ${b} wooden crates from the market float past \u2014 scoop them up!`,
        plural: (a, b) => `The harbor crew helps out, handing ${a} lines with ${b} cork floats each.`
      },
      {
        singular: (b) => `The little dolphin nudges 1 sunken bell for ${b} clear chimes.`,
        plural: (a, b) => `Everyone celebrates! ${a} ship bells ring joyfully ${b} times each.`
      },
      {
        singular: (b) => `The harbormaster charts 1 safe route past ${b} glowing buoys.`,
        plural: (a, b) => `The dolphin shows a secret path past ${a} reefs with ${b} corals each.`
      },
      {
        singular: (b) => `In gratitude, the harbormaster gifts 1 pouch of ${b} silver coins!`,
        plural: (a, b) => `Big cheers at the pier! ${a} merchants gift ${b} sparkling gold coins each!`
      }
    ],
    9: [
      {
        singular: (b) => `Thunder rumbles! 1 flash of lightning lights up ${b} black rock spires.`,
        plural: (a, b) => `Storm over Nine-Crag Rocks! ${a} lightning bolts light up ${b} steep cliffs each!`
      },
      {
        singular: (b) => `The Storm Lantern flickers and reveals 1 cliff wall with ${b} runes.`,
        plural: (a, b) => `In the lantern glow, ${a} rock tablets shine with ${b} golden runes each!`
      },
      {
        singular: (b) => `A huge wave pushes the bow! 1 ship\u2019s wheel turns ${b} spokes.`,
        plural: (a, b) => `Hold tight! Josefine steers around ${a} sharp rock needles with ${b} eddies each.`
      },
      {
        singular: (b) => `In the gorge hangs 1 crystal icicle with ${b} sparkling facets.`,
        plural: (a, b) => `From the cavern roof glisten ${a} stalactites with ${b} water drops each.`
      },
      {
        singular: (b) => `Koko flutters ahead to 1 ancient brazier with ${b} oil stones.`,
        plural: (a, b) => `Josefine lights ${a} tall torch holders with ${b} bright flames each!`
      },
      {
        singular: (b) => `The rock echo answers! 1 thunderclap bounces back ${b} times.`,
        plural: (a, b) => `In the narrow cavern crackle ${a} crystal veins with ${b} blue sparks each.`
      },
      {
        singular: (b) => `A hidden mechanism! 1 stone block weighs ${b} boulders.`,
        plural: (a, b) => `The sea gate stirs! ${a} stone locks with ${b} bolts each click open!`
      },
      {
        singular: (b) => `1 mighty wave rolls in ${b} meters tall \u2014 bow straight ahead!`,
        plural: (a, b) => `Through the final ${a} rock arches with ${b} pillars each shoots the ship!`
      },
      {
        singular: (b) => `The clouds part! 1 golden sunbeam warms ${b} deck planks.`,
        plural: (a, b) => `Suddenly sunlight shines through ${a} rock clefts in ${b} bright beams each!`
      },
      {
        singular: (b) => `Ahead lies Gold Treasure Isle! 1 treasure buoy wears ${b} gold rings.`,
        plural: (a, b) => `You made it! Beyond the rocks gleam ${a} gold barrels with ${b} coins each!`
      }
    ],
    10: [
      {
        singular: (b) => `Anchor dropped! 1 footpath on Treasure Isle counts ${b} golden stones.`,
        plural: (a, b) => `On Gold Treasure Isle, ${a} mysterious paths cross ${b} golden stones each!`
      },
      {
        singular: (b) => `The gold volcano rumbles softly \u2014 1 spark shower has ${b} golden sparks.`,
        plural: (a, b) => `In the crater shimmer ${a} crystal streams with ${b} gold nuggets each!`
      },
      {
        singular: (b) => `A stone guardian awakens! 1 arm holds ${b} golden gears.`,
        plural: (a, b) => `The guardian tests you! ${a} golden gears with ${b} teeth each start turning!`
      },
      {
        singular: (b) => `Behind 1 waterfall, Koko spots ${b} glittering diamonds!`,
        plural: (a, b) => `In the treasure grotto hang ${a} lanterns with ${b} colorful gems each.`
      },
      {
        singular: (b) => `Before the vault spins 1 number dial with ${b} golden stars.`,
        plural: (a, b) => `The grand lock has ${a} spinning dials with ${b} golden symbols each!`
      },
      {
        singular: (b) => `Click! 1 heavy golden bolt slides back ${b} notches.`,
        plural: (a, b) => `Keep going! ${a} golden bolts with ${b} gems each glide open!`
      },
      {
        singular: (b) => `The guardian smiles and offers 1 ancient key with ${b} teeth.`,
        plural: (a, b) => `On the treasure altar rest ${a} royal crowns with ${b} sparkling rubies each!`
      },
      {
        singular: (b) => `Only a few locks left! 1 treasure pouch holds ${b} heavy doubloons.`,
        plural: (a, b) => `Around the chest stand ${a} golden chalices with ${b} jewels each!`
      },
      {
        singular: (b) => `The final lock glows! 1 golden key needs ${b} turns.`,
        plural: (a, b) => `Almost there! ${a} magic crystals above the chest flash ${b} times each!`
      },
      {
        singular: (b) => `FINALE! The giant treasure chest bursts open with ${b} royal coins!`,
        plural: (a, b) => `GRAND FINALE! ${a} brimming gold chests spray ${b} diamonds each!`
      }
    ],
    11: [
      {
        singular: (b) => `The golden star chart glows! 1 star gate shines with ${b} gold stars.`,
        plural: (a, b) => `Course for the Crown Treasure! ${a} glowing star gates shine with ${b} gold stars each!`
      },
      {
        singular: (b) => `All your friends sail along! 1 dolphin leaps ${b} times beside the bow.`,
        plural: (a, b) => `Escort of the seven seas! ${a} dolphins and Oscar wave with ${b} bubbles each!`
      },
      {
        singular: (b) => `Off Crown Treasure Isle sparkles 1 golden wave with ${b} pearls of light.`,
        plural: (a, b) => `Along Crown Treasure Isle gleam ${a} golden waves with ${b} pearls of light each!`
      },
      {
        singular: (b) => `A grand triumphal arch bears 1 crest with ${b} shimmering rubies.`,
        plural: (a, b) => `Over the festival path span ${a} golden arches with ${b} rubies each!`
      },
      {
        singular: (b) => `Koko flutters joyfully to 1 pirate bell that chimes ${b} times!`,
        plural: (a, b) => `For the Grand Finale, ${a} golden ship bells ring ${b} times each in rhythm!`
      },
      {
        singular: (b) => `In the Crown Hall glows 1 magic pillar with ${b} sparkling sapphires.`,
        plural: (a, b) => `In the grand Crown Hall gleam ${a} crystal pillars with ${b} sapphires each!`
      },
      {
        singular: (b) => `The ancient Crown Seal has 1 golden wheel with ${b} jeweled spokes.`,
        plural: (a, b) => `Test of the seven seas! ${a} golden wheels turn with ${b} gemstones each!`
      },
      {
        singular: (b) => `Nearly there! 1 floating beam carries ${b} star-sparks to the crown.`,
        plural: (a, b) => `Magic light! ${a} golden beams make ${b} star-sparks dance each!`
      },
      {
        singular: (b) => `The final chamber opens \u2014 1 golden step gleams with ${b} diamonds!`,
        plural: (a, b) => `The last step! ${a} golden steps to the crown shimmer with ${b} diamonds each!`
      },
      {
        singular: (b) => `CROWN TREASURE! The legendary Pirate Crown shines with ${b} royal jewels!`,
        plural: (a, b) => `GRAND FINALE! ${a} golden firework stars burst into ${b} magic sparks each above the crown!`
      }
    ]
  };
  var LOCK_STORY_INTROS_EN = {
    1: {
      title: "Secret Lock of Tenfold Bay",
      text: "In a shell grotto, Koko discovers a heavy captain\u2019s chest with a golden combination lock! Type the right 10\xD7 answers yourself on the number pad to pop the bolts open."
    },
    2: {
      title: "Storm Vault at Five-Star Reef",
      text: "Oscar the Octopus holds an old treasure capsule \u2014 secured with a clicking number lock! Work out the 5\xD7 puzzles and dial in the secret code yourself."
    },
    3: {
      title: "Bongo\u2019s Compass Lock",
      text: "Cheeky monkey Bongo locked the compass inside a box with a number lock! \u201CWhoever can type the 2\xD7 table gets it back!\u201D laughs Bongo. Crack every lock together!"
    },
    4: {
      title: "Lighthouse Code of Triple Isle",
      text: "The big lighthouse door is guarded by a secret 3\xD7 combination lock! Josefine and Koko need your number-pad input to light the beacon."
    },
    5: {
      title: "Scuttlebeard\u2019s Vault at Four-Wind Cape",
      text: "For the race, Captain Scuttlebeard locked the sea charts in an iron box with a 4\xD7 combination lock! Type in the code numbers and secure the lead!"
    },
    6: {
      title: "Crystal Lock of Six-Gem Atoll",
      text: "The crab guards watch over a sparkling crystal combination lock before the cave exit! Enter the right 6\xD7 code to lower the bridge."
    },
    7: {
      title: "Temple Lock of Seven-Palm Coast",
      text: "Inside the ancient jungle temple, stone number wheels turn! Only if you type the exact 7\xD7 codes yourself will the stone gate open."
    },
    8: {
      title: "Harbor Gate Code at Eight-Bell Harbor",
      text: "The rescue boats are moored behind the locked harbor gate! Type the right 8\xD7 numbers into the brass combination lock so you can row out to the little dolphin."
    },
    9: {
      title: "Rune Lock at Nine-Crag Rocks",
      text: "In the Storm Lantern\u2019s glow shines an ancient rune lock! Enter each 9\xD7 answer yourself to open the dark sea gate."
    },
    10: {
      title: "The Grand Rainbow Lock",
      text: "The fabled Rainbow Treasure Chest is protected by a ten-bolt pirate combination lock! Crack every code with your times-table skills!"
    },
    11: {
      title: "The Golden Crown Lock",
      text: "Before the legendary Crown Treasure Vault gleams a magnificent golden combination lock with ten sparkling bolts! Type every answer from the 1\xD7 to 10\xD7 tables yourself to free the Crown Treasure!"
    }
  };
  var BONUS_STORIES_EN = [
    {
      levelId: 1,
      bonusIslandName: "Turtle Cove",
      title: "Bonus Island 1: Rescue at Turtle Cove",
      introText: "Urgent message from Turtle Cove! A tiny baby sea turtle wandered onto a sandbar and the warm midday tide is rising! Help her reach deep water in 10\xD7 rhythm \u2014 the sparkling Star Bandana awaits as a thank-you!",
      outroText: "Splash \u2014 you did it! The baby sea turtle paddles happily back to her family and gifts Josefine the glittering Star Bandana!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 2,
      bonusIslandName: "Starfish Sandbar",
      title: "Bonus Island 2: The Starfish Concert",
      introText: "On Starfish Sandbar, Oscar the Octopus wants to host a grand underwater concert \u2014 but five glowing pearl shells are still buried in the sand! Find them with the 5\xD7 table before the wave rolls past and win Koko\u2019s Seashell Crown!",
      outroText: "Ting, tang, blub! All the shells sing in harmony, and the sea creatures proudly place the shimmering Seashell Crown on Parrot Koko!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 3,
      bonusIslandName: "Dolphin Lagoon",
      title: "Bonus Island 3: Race with Finni the Dolphin",
      introText: "Finni the Dolphin splashes water playfully onto the deck and challenges Josefine to a friendly lagoon race! \u201CCan you finish the 2\xD7 puzzles before my hourglass runs out?\u201D he squeaks. The stylish Captain Scarf is the prize!",
      outroText: "A tie with huge laughter! Finni the Dolphin flips in the air and presents Josefine with the silky turquoise-and-gold Captain Scarf!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 4,
      bonusIslandName: "Sunset Beacon",
      title: "Bonus Island 4: Signals Before Sunset",
      introText: "Three little fishing boats are sailing home at dusk \u2014 but the old signal lamps on the cliff still need 3\xD7 number power! Light the crystal lamps before nightfall and earn the magical Glowing Spyglass!",
      outroText: "The bay shines bright as day! Every boat finds the harbor safely, and the lighthouse keeper hands Josefine the sparkling Glowing Spyglass!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 5,
      bonusIslandName: "Windy Cliffs",
      title: "Bonus Island 5: Tailwind at Windy Cliffs",
      introText: "At tall Windy Cliffs, four extra-strong tailwinds are blowing today \u2014 perfect for a speedy sail! Catch the breezes with the 4\xD7 table before the wind shifts and earn Koko\u2019s Rainbow Feathers!",
      outroText: "Wheee, look how the ship dances over the waves! In the shimmering sunlight, Koko grows magnificent colorful Rainbow Feathers!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 6,
      bonusIslandName: "Snoozing Crab Reef",
      title: "Bonus Island 6: The Sleepy Giant Crab",
      introText: "At Snoozing Crab Reef, giant crab Kuno is taking a little afternoon nap \u2014 right in front of a colorful treasure chest! Sneak past quietly with quick 6\xD7 answers before Kuno wakes up, and grab Koko\u2019s Cool Sunglasses!",
      outroText: "Snore... Kuno didn\u2019t notice a thing and just rolls over cozily! Koko immediately puts on his cool golden sunglasses!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 7,
      bonusIslandName: "Parrot Waterfall",
      title: "Bonus Island 7: Festival at Parrot Waterfall",
      introText: "Koko\u2019s colorful parrot family is preparing a tropical party by the waterfall! Quickly help count the 7\xD7 berry baskets before the party starts \u2014 as a reward, Koko gets a real jungle Flower Garland!",
      outroText: "All the parrots dance happily in the waterfall\u2019s mist and drape the fragrant Flower Garland around Koko\u2019s neck!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 8,
      bonusIslandName: "Misty Buoy Bay",
      title: "Bonus Island 8: Through the Magic Mist",
      introText: "A friendly little baby whale is looking for the way out of Misty Buoy Bay! Light all the golden guide buoys with the 8\xD7 table before the sea mist thickens \u2014 Koko\u2019s glittering Starry Tail awaits as the prize!",
      outroText: "Tooooot! The baby whale waves happily with its tail in clear water, and Koko proudly fluffs his sparkling new Starry Tail!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 9,
      bonusIslandName: "Firefly Grotto",
      title: "Bonus Island 9: The Sunken Compass",
      introText: "Deep inside Firefly Grotto rests a forgotten gold compass on a coral pedestal! Solve the 9\xD7 puzzles by firefly light before the low-tide gate closes, and win the Compass Amulet!",
      outroText: "Click! The pedestal rises out of the clear water, and Josefine proudly puts on the shimmering Compass Amulet!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 10,
      bonusIslandName: "Rainbow Atoll",
      title: "Bonus Island 10: Treasure of Rainbow Atoll",
      introText: "A rare double rainbow arches over secret Rainbow Atoll! While it glows, the Champions\u2019 Gate opens for true times-table pros. Master the mixed puzzles and claim the fabled Rainbow Cape!",
      outroText: "MAGICAL! Down from the rainbow floats the splendid Rainbow Cape onto Josefine\u2019s shoulders \u2014 you are true legends of the seven seas!",
      timeLimitSec: 105,
      questionCount: 8
    },
    {
      levelId: 11,
      bonusIslandName: "Crown Lagoon",
      title: "Bonus Island 11: The Golden Crown Lagoon",
      introText: "In the starlight of secret Crown Lagoon, the sparkling Crown of the Seas hovers above the water! Solve mixed puzzles from the 1\xD7 to 10\xD7 tables at lightning speed before the shooting stars fade!",
      outroText: "LEGENDARY! Beneath a shower of golden stars, the Crown of the Seas settles onto Josefine\u2019s hat \u2014 a true royal treasure for real times-table pros!",
      timeLimitSec: 105,
      questionCount: 8
    }
  ];
  var BONUS_QUESTION_BEATS_EN = {
    1: [
      { singular: (b) => `The baby turtle waddles over 1 sand ripple with ${b} tiny crabs.`, plural: (a, b) => `On the sandbar lie ${a} shell rows with ${b} glittering pebbles each.` },
      { singular: (b) => `Quick! 1 bundle of seaweed has ${b} soft leaves to clear away.`, plural: (a, b) => `Josefine clears ${a} seaweed piles with ${b} leaves each from the path!` },
      { singular: (b) => `The tide glitters \u2014 1 wave foams ${b} meters toward the shore.`, plural: (a, b) => `${a} gentle waves carry ${b} golden shells each to the beach.` },
      { singular: (b) => `Koko shows the path over 1 coral bridge with ${b} steps.`, plural: (a, b) => `Koko counts ${a} coral steps with ${b} starfish each as signposts!` }
    ],
    2: [
      { singular: (b) => `Oscar taps the beat on 1 shell drum with ${b} pearls.`, plural: (a, b) => `Oscar plays ${a} shells at once with ${b} pearls each!` },
      { singular: (b) => `In the sand sparkles 1 hidden starfish with ${b} golden spots.`, plural: (a, b) => `On the sandbar dance ${a} starfish with ${b} glitter spots each!` },
      { singular: (b) => `1 little wave brings ${b} silver singing bowls ashore.`, plural: (a, b) => `${a} waves splash in 5\xD7 rhythm with ${b} droplets each!` },
      { singular: (b) => `The concert is about to start! 1 shell shows ${b} pearls.`, plural: (a, b) => `${a} big pearl shells glow with ${b} pearls each!` }
    ],
    3: [
      { singular: (b) => `Finni leaps through 1 water arc with ${b} splashes!`, plural: (a, b) => `Finni makes ${a} leaps and counts ${b} bubbles each time!` },
      { singular: (b) => `The sail catches 1 fresh breeze for ${b} knots of speed.`, plural: (a, b) => `${a} little fins zip ahead across ${b} waves each!` },
      { singular: (b) => `Before the finish buoy glides 1 school of ${b} flying fish.`, plural: (a, b) => `Along the lagoon cheer ${a} gull pairs with ${b} wingbeats each!` },
      { singular: (b) => `Final stretch! Just 1 lagoon bend with ${b} colorful buoys!`, plural: (a, b) => `Neck and neck through ${a} buoy gates with ${b} flags each!` }
    ],
    4: [
      { singular: (b) => `On the cliff glows 1 crystal lantern with ${b} sparks.`, plural: (a, b) => `Along the cliff, Josefine lights ${a} lanterns with ${b} sparks each!` },
      { singular: (b) => `Out at sea, 1 fishing boat waves ${b} signal flags.`, plural: (a, b) => `In the twilight, ${a} boats blink back with ${b} lights each!` },
      { singular: (b) => `Koko brings 1 twig with ${b} glowing fire-berries.`, plural: (a, b) => `In the tower, ${a} mirrors focus ${b} golden sunbeams each!` },
      { singular: (b) => `Final signal! 1 light beam reaches ${b} sea miles far!`, plural: (a, b) => `${a} beacons shine across the sea for ${b} seconds each!` }
    ],
    5: [
      { singular: (b) => `1 strong gust pushes the sail ${b} knots faster!`, plural: (a, b) => `${a} tailwinds push Josefine\u2019s ship ${b} meters forward each!` },
      { singular: (b) => `Over the cliffs glides 1 albatross with ${b} wingbeats.`, plural: (a, b) => `${a} windmills on the cliffs spin with ${b} blades each!` },
      { singular: (b) => `On the water dances 1 whitecap with ${b} foamy crests.`, plural: (a, b) => `On ${a} masts flutter ${b} colorful lucky ribbons each!` },
      { singular: (b) => `Rainbow course! 1 sunbeam paints ${b} colors on the water.`, plural: (a, b) => `${a} gusts swirl up ${b} shimmering droplets each!` }
    ],
    6: [
      { singular: (b) => `Shhh! Kuno snores 1 time and dreams of ${b} seashells.`, plural: (a, b) => `Quietly! Josefine tiptoes over ${a} stones with ${b} mossy cushions each.` },
      { singular: (b) => `Under a claw glints 1 little key with ${b} pearls.`, plural: (a, b) => `In the reef rest ${a} quiet baby crabs with ${b} tiny claws each.` },
      { singular: (b) => `Koko flutters silently over 1 coral with ${b} branches.`, plural: (a, b) => `${a} colorful fish swim on tiptoe in ${b} circles each!` },
      { singular: (b) => `Almost at the chest! 1 quiet lock has ${b} soft latches.`, plural: (a, b) => `Very softly, ${a} chest clasps open with ${b} tiny clicks each!` }
    ],
    7: [
      { singular: (b) => `1 colorful parrot brings ${b} sweet mango berries to the waterfall!`, plural: (a, b) => `${a} parrots gather ${b} red jungle berries each for the feast!` },
      { singular: (b) => `By the waterfall blooms 1 vine with ${b} fragrant blossoms.`, plural: (a, b) => `For the garlands, Josefine picks ${a} branches with ${b} blossoms each!` },
      { singular: (b) => `1 little toucan drums happily ${b} times on a bamboo.`, plural: (a, b) => `${a} jungle drums sound in 7\xD7 rhythm with ${b} beats each!` },
      { singular: (b) => `In the party basket lies 1 row of ${b} colorful fruits!`, plural: (a, b) => `On the feast table stand ${a} bowls with ${b} treats each!` }
    ],
    8: [
      { singular: (b) => `The baby whale squeaks 1 time and blows ${b} glitter bubbles.`, plural: (a, b) => `Through the mist glow ${a} buoys with ${b} warm lights each!` },
      { singular: (b) => `1 swirl of mist clears and reveals ${b} calm waves.`, plural: (a, b) => `${a} foghorns call gently in a beat of ${b} notes each.` },
      { singular: (b) => `Koko flies ahead to 1 golden buoy with ${b} little bells.`, plural: (a, b) => `Along the exit shine ${a} lantern posts with ${b} stars each!` },
      { singular: (b) => `Open sea! 1 wave carries the baby whale ${b} meters out!`, plural: (a, b) => `${a} little dolphins escort the baby whale with ${b} leaps each!` }
    ],
    9: [
      { singular: (b) => `In the grotto floats 1 firefly swarm with ${b} glowing lights.`, plural: (a, b) => `${a} firefly lanterns light up ${b} stalactites each!` },
      { singular: (b) => `On the coral stand gleams 1 rune ring with ${b} symbols.`, plural: (a, b) => `On the cave wall, ${a} crystals reflect ${b} golden beams each!` },
      { singular: (b) => `The tide ebbs gently by ${b} centimeters \u2014 still time!`, plural: (a, b) => `${a} glowing jellyfish light up ${b} safe stepping-stones each!` },
      { singular: (b) => `There gleams the sunken compass with ${b} golden points!`, plural: (a, b) => `${a} magic drops awaken the compass with ${b} sparks each!` }
    ],
    10: [
      { singular: (b) => `A rainbow beam touches 1 magic crystal with ${b} colors.`, plural: (a, b) => `Over the atoll shine ${a} rainbow arcs with ${b} light stars each!` },
      { singular: (b) => `On the bridge to the gate lie ${b} sparkling star coins.`, plural: (a, b) => `${a} golden seahorses dance through ${b} water hoops each!` },
      { singular: (b) => `The Champions\u2019 Gate has 1 star lock with ${b} points.`, plural: (a, b) => `In the treasure palace spin ${a} wheels with ${b} colorful gems each!` },
      { singular: (b) => `ATOLL FINALE! 1 beam of light wakes ${b} golden sparks!`, plural: (a, b) => `${a} rainbow chests shimmer with ${b} magic stars each!` }
    ],
    11: [
      { singular: (b) => `In Crown Lagoon glitters 1 shooting star with ${b} gold sparks!`, plural: (a, b) => `Across the lagoon streak ${a} shooting stars with ${b} gold sparks each!` },
      { singular: (b) => `1 golden wave reflects ${b} shimmering crown jewels.`, plural: (a, b) => `${a} glowing shells guard ${b} crown jewels each!` },
      { singular: (b) => `Koko circles above 1 magic buoy with ${b} starlights!`, plural: (a, b) => `Around the crown float ${a} magic buoys with ${b} starlights each!` },
      { singular: (b) => `CROWN FINALE! 1 final sunbeam wakes ${b} diamonds!`, plural: (a, b) => `${a} golden light arcs crown the lagoon with ${b} diamonds each!` }
    ]
  };

  // src/story.ts
  var CARGO_ITEMS = [
    {
      id: 2,
      name: "Proviantkiste",
      description: "Knackige \xC4pfel und frisches Brot f\xFCr die st\xFCrmische Fahrt zum F\xFCnfer-Riff",
      price: 45,
      iconFrame: 0
    },
    {
      id: 3,
      name: "Holz-Ruder",
      description: "Kr\xE4ftige Ruder f\xFCr die stillen Mangroven-Kan\xE4le der Zweier-Lagune",
      price: 65,
      iconFrame: 1
    },
    {
      id: 4,
      name: "Segeltuch",
      description: "Bunt gestreiftes Turbo-Segel f\xFCr rasanten Wind zur Dreier-Insel",
      price: 80,
      iconFrame: 2
    },
    {
      id: 5,
      name: "Goldkompass",
      description: "Leuchtender Kompass f\xFCr das Wettrennen durch den Nebel am Vierer-Kap",
      price: 95,
      iconFrame: 4
    },
    {
      id: 6,
      name: "Planken & Hammer",
      description: "Starke Schiffsplanken f\xFCr die Riff-Passage zum Sechser-Atoll",
      price: 110,
      iconFrame: 5
    },
    {
      id: 7,
      name: "Alte Seekarte",
      description: "Geheime Schatzkarte zum verborgenen Dschungeltempel an der Siebener-K\xFCste",
      price: 125,
      iconFrame: 6
    },
    {
      id: 8,
      name: "Fernrohr",
      description: "Messing-Ausguck und Fernrohr f\xFCr die steilen Klippen vor dem Achter-Hafen",
      price: 140,
      iconFrame: 8
    },
    {
      id: 9,
      name: "Sturmlaterne",
      description: "Leuchtet golden durch Gewitter und dunkle H\xF6hlen am Neuner-Felsen",
      price: 160,
      iconFrame: 9
    },
    {
      id: 10,
      name: "Eisenanker",
      description: "Schwerer Eisenanker mit goldener Bug-Zier f\xFCr die gro\xDFe Goldschatz-Insel",
      price: 180,
      iconFrame: 10
    }
  ];
  var STORY_CHAPTERS = [
    {
      levelId: 1,
      chapterTitle: "Kapitel 1: Die geheimnisvolle Flaschenpost",
      introText: "Am Strand der Zehner-Bucht glitzert etwas im Sand: eine alte Flaschenpost mit geheimer Schatzschrift! Pl\xF6tzlich raschelt es im Seegras \u2013 eine kleine Meeresschildkr\xF6te hat sich in einem Netz verheddert. Josefine und Papagei Koko retten sie gemeinsam und folgen ihrer Spur durch die steigende Flut!",
      outroText: "Juhu! Die kleine Schildkr\xF6te schwimmt gl\xFCcklich davon und zeigt Josefine das funkelnde Riff-Tor. Doch die n\xE4chste Seereise wird lang und hungrige Piraten brauchen dringend eine volle Proviantkiste an Deck!"
    },
    {
      levelId: 2,
      chapterTitle: "Kapitel 2: Tropensturm und Oktopus Oskar",
      introText: "Kaum sticht das Schiff in See, ziehen dunkle Wolken \xFCber dem F\xFCnfer-Riff auf! Hohe Wellen schaukeln das Deck, und pl\xF6tzlich greifen acht riesige Tentakel nach dem Ruder \u2013 doch zum Gl\xFCck ist es der freundliche Riesen-Oktopus Oskar! Er will Josefine helfen, versunkene Schatzkisten vor dem Sturm zu retten.",
      outroText: "Was f\xFCr ein Ritt durch die Wellen! Oskar winkt mit allen acht Armen zum Abschied. Vor der stillen Zweier-Lagune schl\xE4ft der Wind jedoch v\xF6llig ein \u2013 ohne kr\xE4ftige Holz-Ruder kommt das Schiff nicht weiter!"
    },
    {
      levelId: 3,
      chapterTitle: "Kapitel 3: Der freche Kompass-Dieb",
      introText: "Leise gleitet das Schiff in die t\xFCrkisblaue Zweier-Lagune. Als Josefine kurz wegschaut, flitzt das freche \xC4ffchen Bongo aus den Palmen, schnappt sich ihren Kompass und klettert lachend auf eine H\xE4ngebr\xFCcke! Jetzt beginnt eine wilde Verfolgungsjagd \xFCber Wackelbr\xFCcken und durch geheimnisvolle Muschelh\xF6hlen.",
      outroText: "Geschafft! F\xFCr ein paar leckere Bananen gibt Bongo den Kompass wieder her und zeigt auf einen fernen Lichtblitz am Horizont. F\xFCr das weite Meer zur Dreier-Insel braucht Josefine jetzt ein gro\xDFes, neues Segeltuch!"
    },
    {
      levelId: 4,
      chapterTitle: "Kapitel 4: Das R\xE4tsel des erloschenen Leuchtturms",
      introText: "Bei Sonnenuntergang erreicht das Schiff die Dreier-Insel, doch hoch oben ist der alte Leuchtturm pl\xF6tzlich stockdunkel! Ein Schwarm leuchtender Quallen tanzt um den Bug, w\xE4hrend gef\xE4hrliche Strudel brodeln. Josefine muss die steile Wendeltreppe hinaufklettern und das Leuchtfeuer im 3er-Takt wieder entz\xFCnden!",
      outroText: "Wusch! Ein goldener Lichtstrahl fegt \xFCber das Meer und beruhigt die Strudel! Doch am Vierer-Kap lauert schon das n\xE4chste Abenteuer: Im dichten Seenebel fordert ein Rivale Josefine zum Wettrennen heraus \u2013 sie braucht einen Goldkompass!"
    },
    {
      levelId: 5,
      chapterTitle: "Kapitel 5: Wettrennen gegen K\xE4pt\u2019n Krabbelbart",
      introText: "Aus der Nebelwand am Vierer-Kap taucht pl\xF6tzlich das Schiff von K\xE4pt\u2019n Krabbelbart auf! \u201EWer zuerst die Bucht erreicht, bekommt den goldenen Hinweis!\u201C, ruft er frech und setzt alle Segel. Mit dem leuchtenden Goldkompass steuert Josefine durch enge Felsenkan\xE4le und tosende Wellen!",
      outroText: "Mit wehenden Flaggen schie\xDFt Josefine als Erste ins Ziel! K\xE4pt\u2019n Krabbelbart staunt mit offenem Mund. Eine freche Welle hat aber an der Reling gekratzt \u2013 mit Planken und Hammer macht Josefine das Schiff wieder stark f\xFCr das Sechser-Atoll!"
    },
    {
      levelId: 6,
      chapterTitle: "Kapitel 6: Die leuchtende Kristallh\xF6hle",
      introText: "Frisch repariert steuert Josefine ins Sechser-Atoll \u2013 und entdeckt hinter einem Wasserfall eine verborgene, blau funkelnde Kristallh\xF6hle! Lustige Schatzkrabben klappern mit ihren Scheren und versperren die glitzernden Steinbr\xFCcken. Nur wer ihre kniffligen 6er-R\xE4tsel l\xF6st, darf zum geheimen H\xF6hlenausgang!",
      outroText: "Die Kristalle klingen wie Zauberglocken, und die Krabben verbeugen sich ehrf\xFCrchtig! Im H\xF6hlenlicht findet Josefine einen Hinweis auf einen alten Dschungeltempel \u2013 daf\xFCr braucht sie unbedingt die alte Seekarte!"
    },
    {
      levelId: 7,
      chapterTitle: "Kapitel 7: Der Dschungeltempel der Siebener-K\xFCste",
      introText: "Die alte Seekarte f\xFChrt durch dichte Palmenw\xE4lder zur Siebener-K\xFCste, wo ein \xFCberwucherter Steintempel wartet! Koko flattert aufgeregt mit seinen bunten Papageien-Freunden voraus, w\xE4hrend geheime Steinr\xE4der knirschen. Mit jedem gel\xF6sten R\xE4tsel r\xFCckt ein gro\xDFes Steintor ein St\xFCck weiter auf!",
      outroText: "Rumpel! Das Tempeltor schwingt auf und enth\xFCllt den sicheren Kurs zum Achter-Hafen! Davor ragen jedoch messerscharfe Klippen aus dem Wasser \u2013 f\xFCr den Ausguck braucht Josefine jetzt ein gutes Fernrohr!"
    },
    {
      levelId: 8,
      chapterTitle: "Kapitel 8: Rettung in der Hafenbucht",
      introText: "Schon vom Ausguck erkennt Josefine Aufregung vor dem Achter-Hafen: Ein kleiner Delfin hat sich drau\xDFen bei den Klippen in alten Fischernetzen verheddert! Gemeinsam mit den Hafen-Matrosen spannt Josefine Taue, z\xE4hlt Knoten ab und eilt mit dem Beiboot zur Rettung.",
      outroText: "Der kleine Delfin springt fr\xF6hlich hoch in die Luft und spritzt Josefine nass! Als Dank zeigt er ihr die geheime Passage zu den dunklen Neuner-Felsen. Weil dort selbst am Tag kaum Sonne scheint, braucht das Schiff eine helle Sturmlaterne!"
    },
    {
      levelId: 9,
      chapterTitle: "Kapitel 9: Donner und Runen am Neuner-Felsen",
      introText: "Blitze zucken \xFCber den schwarzen Neuner-Felsen, w\xE4hrend der Donner grollt! Im warmen Schein der Sturmlaterne leuchten an den steilen Felsw\xE4nden geheimnisvolle goldene Runen auf. Jede richtig gerechnete 9er-Aufgabe l\xE4sst eine neue Fackel aufflammen und \xF6ffnet das letzte Meerestor!",
      outroText: "Mit einem gewaltigen Rumoren teilen sich die Felsen \u2013 vor Josefine glitzert im Sonnenlicht die sagenhafte Goldschatz-Insel! F\xFCr die letzte Landung in der starken Str\xF6mung fehlt nur noch ein schwerer Eisenanker!"
    },
    {
      levelId: 10,
      chapterTitle: "Kapitel 10: Das Geheimnis der Goldschatz-Insel",
      introText: "Der Eisenanker rasselt ins klare Wasser! Josefine und Koko wandern \xFCber einen Dschungelpfad bis in das Herz der Goldschatz-Insel. Dort bewacht ein riesiges, klackerndes Steinschloss die legend\xE4re Regenbogen-Schatztruhe \u2013 jetzt gilt es, alle Einmaleins-Reihen zu meistern!",
      outroText: "KLACK \u2013 ZISCH \u2013 HURRA! Die riesige Schatztruhe springt auf und \xFCbersch\xFCttet Josefine und Koko mit funkelnden Goldm\xFCnzen! Ganz unten liegt eine goldene Sternenkarte \u2013 sie f\xFChrt zum legend\xE4ren Kronenschatz im Gro\xDFen Finale!"
    },
    {
      levelId: 11,
      chapterTitle: "Kapitel 11: Das Gro\xDFe Finale \u2013 Der Kronenschatz",
      introText: "Die goldene Sternenkarte weist Josefine und Koko den Weg hinaus zur sagenhaften Kronenschatz-Insel! Dort wartet der legend\xE4re Goldene Piratenschatz \u2013 die strahlende Krone der sieben Meere. Alle Einmaleins-Reihen von der 1er- bis zur 10er-Reihe vereinen sich jetzt zur letzten gro\xDFen Pr\xFCfung!",
      outroText: "FANFARE \u2013 GLITZERREGEN \u2013 TRIUMPH! Die goldene Schatzkammer \xF6ffnet sich und die legend\xE4re Piratenkrone der sieben Meere schwebt im Sternenlicht empor! Alle Freunde \u2013 Schildkr\xF6te, Oskar, Bongo, Finni und die Hafen-Matrosen \u2013 jubeln Josefine und Koko zu: Ihr seid die ungeschlagenen Einmaleins-Legenden!"
    }
  ];
  function getCargoItems() {
    return isEnglish() ? CARGO_ITEMS_EN : CARGO_ITEMS;
  }
  function getCargoForLevel(nextLevelId) {
    return getCargoItems().find((c) => c.id === nextLevelId);
  }
  function getStoryForLevel(levelId) {
    const list = isEnglish() ? STORY_CHAPTERS_EN : STORY_CHAPTERS;
    const base = list.find((s) => s.levelId === levelId) ?? list[0];
    return {
      ...base,
      chapterTitle: formatPirateText(base.chapterTitle),
      introText: formatPirateText(base.introText),
      outroText: formatPirateText(base.outroText)
    };
  }
  var LEVEL_STORY_BEATS = {
    1: [
      {
        singular: (b) => `Am Strand findet Josefine 1 Flaschenpost mit ${b} geheimen Zeichen.`,
        plural: (a, b) => `Am Strand entdeckt Josefine ${a} geheime Flaschen mit je ${b} Schatzzeichen.`
      },
      {
        singular: (b) => `1 kleine Schildkr\xF6te steckt unter ${b} dicken Algenstr\xE4ngen fest!`,
        plural: (a, b) => `${a} Algennetze halten die Schildkr\xF6te mit je ${b} Knoten fest!`
      },
      {
        singular: (b) => `Josefine l\xF6st 1 Schnur mit ${b} Muschelknoten, um ihr zu helfen.`,
        plural: (a, b) => `Josefine l\xF6st ${a} Schn\xFCre mit je ${b} Knoten \u2013 gleich ist sie frei!`
      },
      {
        singular: (b) => `Die Schildkr\xF6te schwimmt voran und zeigt 1 Spur aus ${b} Goldmuscheln.`,
        plural: (a, b) => `Die Schildkr\xF6te zeigt ${a} leuchtende Spuren aus je ${b} Goldmuscheln.`
      },
      {
        singular: (b) => `Die Flut steigt schnell! 1 Welle tr\xE4gt ${b} glitzernde Seesterne herbei.`,
        plural: (a, b) => `Die Flut steigt! ${a} hohe Wellen tragen je ${b} Seesterne an Bord.`
      },
      {
        singular: (b) => `Koko flattert zum Ausguck und z\xE4hlt 1 Schwarm von ${b} M\xF6wen.`,
        plural: (a, b) => `Koko z\xE4hlt \xFCber den Klippen ${a} M\xF6wenschw\xE4rme mit je ${b} V\xF6geln.`
      },
      {
        singular: (b) => `In 1 versteckten Felsspalte funkeln ${b} alte Piratentaler.`,
        plural: (a, b) => `In ${a} Felsspalten funkeln je ${b} echte Piratentaler!`
      },
      {
        singular: (b) => `1 Holzbr\xFCcke \xFCber die Bucht braucht ${b} neue Bretter zum \xDCberqueren.`,
        plural: (a, b) => `${a} Holzstege in der Bucht bestehen aus je ${b} stabilen Brettern.`
      },
      {
        singular: (b) => `Vor dem Riff-Tor leuchtet 1 Stein mit ${b} goldenen Runen.`,
        plural: (a, b) => `Vor dem Riff-Tor leuchten ${a} Steine mit je ${b} goldenen Runen!`
      },
      {
        singular: (b) => `Letzter Schritt! 1 Schatzkiste \xF6ffnet sich mit ${b} Goldm\xFCnzen.`,
        plural: (a, b) => `Finale der Bucht! ${a} Kisten springen auf \u2013 mit je ${b} Goldm\xFCnzen!`
      }
    ],
    2: [
      {
        singular: (b) => `Dunkle Wolken ziehen auf! 1 Windb\xF6e bl\xE4st ${b} Bl\xE4tter \xFCber Deck.`,
        plural: (a, b) => `Der Tropensturm tobt! ${a} starke Windb\xF6en peitschen je ${b} Wellen auf.`
      },
      {
        singular: (b) => `Pl\xF6tzlich taucht 1 riesiger Tentakel mit ${b} Saugn\xE4pfen aus dem Meer!`,
        plural: (a, b) => `Oktopus Oskar hebt ${a} Tentakel mit je ${b} Saugn\xE4pfen aus dem Wasser!`
      },
      {
        singular: (b) => `\u201EAhoi!\u201C, ruft Oskar und hebt 1 versunkene Kiste mit ${b} Rubinen hoch.`,
        plural: (a, b) => `Oskar hilft und birgt ${a} versunkene Kisten mit je ${b} Rubinen!`
      },
      {
        singular: (b) => `Eine Riesenwelle naht! 1 Rettungsring hat ${b} feste Seile.`,
        plural: (a, b) => `An Deck rollen ${a} F\xE4sser \u2013 Josefine sichert sie mit je ${b} Seilen!`
      },
      {
        singular: (b) => `Zwischen den Korallen leuchtet 1 Tunnel mit ${b} Perlenlampen.`,
        plural: (a, b) => `Durch ${a} Korallenb\xF6gen schimmern je ${b} bunte Seesterne.`
      },
      {
        singular: (b) => `Oskar jongliert fr\xF6hlich 1 Netz mit ${b} silbernen Fischen.`,
        plural: (a, b) => `Oskar f\xE4ngt mit ${a} Armen gleichzeitig je ${b} flinke Fische!`
      },
      {
        singular: (b) => `Der Sturm rei\xDFt an 1 Segel, das mit ${b} Knoten befestigt wird.`,
        plural: (a, b) => `Josefine und Koko ziehen ${a} Segeltaue mit je ${b} Knoten straff!`
      },
      {
        singular: (b) => `Unter Wasser zeigt 1 Riesenmuschel ${b} schillernde Perlen.`,
        plural: (a, b) => `Am Meeresgrund zeigen ${a} Riesenmuscheln je ${b} wei\xDFe Perlen.`
      },
      {
        singular: (b) => `Die Sonne bricht durch! 1 Regenbogen hat ${b} goldene Tropfen.`,
        plural: (a, b) => `Der Sturm verzieht sich! ${a} Sonnenstrahlen wecken je ${b} bunte Fische.`
      },
      {
        singular: (b) => `Zum Abschied schenkt Oskar 1 Beutel mit ${b} Gl\xFCcksm\xFCnzen!`,
        plural: (a, b) => `Oskar winkt fr\xF6hlich und reicht ${a} Schatzbeutel mit je ${b} M\xFCnzen!`
      }
    ],
    3: [
      {
        singular: (b) => `In der Lagune stiehlt \xC4ffchen Bongo 1 Beutel mit ${b} Glasmurmeln!`,
        plural: (a, b) => `Platsch! Bongo schnappt den Kompass und springt \xFCber ${a} Steine mit je ${b} Muscheln.`
      },
      {
        singular: (b) => `Koko jagt hinterher! 1 Palme tr\xE4gt ${b} reife Kokosn\xFCsse.`,
        plural: (a, b) => `Bongo schwingt sich durch ${a} hohe Palmen mit je ${b} Kokosn\xFCssen!`
      },
      {
        singular: (b) => `Eine Wackelbr\xFCcke vor dem Wasserfall hat ${b} morsche Stufen.`,
        plural: (a, b) => `Josefine sprintet \xFCber ${a} Br\xFCckenabschnitte mit je ${b} Holzstufen!`
      },
      {
        singular: (b) => `Bongo kichert auf 1 Ast mit ${b} gelben Bananen.`,
        plural: (a, b) => `Josefine lockt Bongo mit ${a} Bananenstauden zu je ${b} s\xFC\xDFen Bananen!`
      },
      {
        singular: (b) => `Vor einer Muschelh\xF6hle liegt 1 Teppich aus ${b} Perlmutt-Steinen.`,
        plural: (a, b) => `In der H\xF6hle glitzern ${a} Muschelketten mit je ${b} wei\xDFen Perlen.`
      },
      {
        singular: (b) => `Bongo versteckt den Kompass hinter 1 Stein mit ${b} Zeichen.`,
        plural: (a, b) => `Hinter ${a} Geheimsteinen mit je ${b} Zeichen tickt der Kompass!`
      },
      {
        singular: (b) => `1 frecher Krebs zwickt Bongo leicht in ${b} Zehen \u2013 er l\xE4sst fast los!`,
        plural: (a, b) => `${a} kleine Krebse tanzen um Bongo und klappern je ${b} Mal mit den Scheren!`
      },
      {
        singular: (b) => `Bongo streckt die Hand aus und will 1 Korb mit ${b} Mangos tauschen.`,
        plural: (a, b) => `F\xFCr den Kompass will Bongo ${a} kleine K\xF6rbe mit je ${b} Bananen!`
      },
      {
        singular: (b) => `Endlich! Bongo reicht den Kompass mit ${b} stolzen Saltos zur\xFCck!`,
        plural: (a, b) => `Geschafft! Bongo schl\xE4gt ${a} Mal je ${b} Purzelb\xE4ume vor Freude!`
      },
      {
        singular: (b) => `Der Kompass zeigt auf 1 Schatztruhe mit ${b} Silberst\xFCcken.`,
        plural: (a, b) => `Am Lagunen-Ausgang blinken ${a} Schatzk\xE4stchen mit je ${b} M\xFCnzen!`
      }
    ],
    4: [
      {
        singular: (b) => `Die Sonne sinkt! 1 leuchtende Qualle schwebt mit ${b} Lichtpunkten vorbei.`,
        plural: (a, b) => `Im Abendmeer tanzen ${a} leuchtende Quallen mit je ${b} Lichtpunkten!`
      },
      {
        singular: (b) => `Der Leuchtturm ist dunkel! 1 gro\xDFes Tor hat ${b} rostige Riegel.`,
        plural: (a, b) => `Am Fu\xDF des Turms \xF6ffnet Josefine ${a} schwere Schl\xF6sser mit je ${b} Riegeln.`
      },
      {
        singular: (b) => `Die Wendeltreppe f\xFChrt hinauf \u2013 1 Stockwerk hat ${b} hohe Stufen.`,
        plural: (a, b) => `Hinauf geht\u2019s! Josefine klettert ${a} Stockwerke mit je ${b} Stufen hoch!`
      },
      {
        singular: (b) => `Drau\xDFen brodelt 1 Meeresstrudel mit ${b} Wasserwellen.`,
        plural: (a, b) => `Unten drehen sich ${a} gef\xE4hrliche Strudel mit je ${b} sch\xE4umenden Ringen!`
      },
      {
        singular: (b) => `Oben im Turm findet Koko 1 Spiegel mit ${b} goldenen Rahmen.`,
        plural: (a, b) => `Im Lampenraum putzt Josefine ${a} gro\xDFe Spiegel mit je ${b} T\xFCchern.`
      },
      {
        singular: (b) => `F\xFCr das Feuer braucht die Lampe 1 Kanne mit ${b} Tropfen Sonnen\xF6l.`,
        plural: (a, b) => `Josefine f\xFCllt ${a} goldene \xD6lkannen mit je ${b} Tropfen Leucht\xF6l ein!`
      },
      {
        singular: (b) => `1 Feuerstein schl\xE4gt ${b} helle Funken \u2013 fast brennt der Docht!`,
        plural: (a, b) => `Klick, klick! ${a} Feuersteine schlagen je ${b} gl\xFChende Funken!`
      },
      {
        singular: (b) => `Das Licht zuckt auf! 1 Blinksignal sendet ${b} weite Strahlen.`,
        plural: (a, b) => `Der Turm erwacht! ${a} Spiegelfelder senden je ${b} helle Lichtblitze aus!`
      },
      {
        singular: (b) => `Die Strudel gl\xE4tten sich! 1 gerettetes Boot winkt ${b} Mal.`,
        plural: (a, b) => `Sicherer Kurs! ${a} Fischerboote gr\xFC\xDFen Josefine mit je ${b} Flaggen.`
      },
      {
        singular: (b) => `Im Geheimfach des Turms wartet 1 Beutel mit ${b} Goldtalern!`,
        plural: (a, b) => `Als Dank \xF6ffnet der Turmw\xE4chter ${a} K\xE4stchen mit je ${b} Goldtalern!`
      }
    ],
    5: [
      {
        singular: (b) => `\u201EVolle Fahrt!\u201C, ruft K\xE4pt\u2019n Krabbelbart mit ${b} wehenden Fahnen.`,
        plural: (a, b) => `Das Rennen beginnt! An ${a} Masten hisst Josefine je ${b} Turbo-Segel!`
      },
      {
        singular: (b) => `Dichter Nebel! Der Goldkompass blinkt ${b} Mal nach Steuerbord.`,
        plural: (a, b) => `Durch den Nebel leuchten ${a} Kompassnadeln mit je ${b} Funken.`
      },
      {
        singular: (b) => `Krabbelbart liegt vorn! 1 Ruderkommando gibt ${b} kr\xE4ftige Schl\xE4ge.`,
        plural: (a, b) => `Aufholen! ${a} Ruderer geben gleichzeitig je ${b} kraftvolle Schl\xE4ge!`
      },
      {
        singular: (b) => `Ein schmaler Felsenkanal! 1 Seite hat ${b} spitze Klippen.`,
        plural: (a, b) => `Josefine steuert geschickt an ${a} Felsent\xFCrmen mit je ${b} Klippen vorbei!`
      },
      {
        singular: (b) => `Koko ersp\xE4ht 1 Abk\xFCrzung mit ${b} schwimmenden Bojen.`,
        plural: (a, b) => `Geheime Abk\xFCrzung! ${a} bunte Bojen markieren je ${b} Meter Vorsprung.`
      },
      {
        singular: (b) => `Krabbelbart wirft 1 Netz mit ${b} klebrigen Wasserbomben \u2013 ausweichen!`,
        plural: (a, b) => `Ausweichman\xF6ver! ${a} Wasserfont\xE4nen spritzen je ${b} Meter hoch!`
      },
      {
        singular: (b) => `R\xFCckenwind! 1 B\xF6e treibt das Schiff ${b} Schiffsl\xE4ngen voran.`,
        plural: (a, b) => `Kopf an Kopf! ${a} starke Windst\xF6\xDFe schieben Josefine je ${b} L\xE4ngen nach vorn!`
      },
      {
        singular: (b) => `Nur noch 1 Kurve bis zum Vierer-Kap mit ${b} Zielbojen!`,
        plural: (a, b) => `Auf der Zielgeraden stehen ${a} jubelnde Zuschauerboote mit je ${b} Matrosen!`
      },
      {
        singular: (b) => `Zielsprint! Josefine zieht 1 letztes Seil mit ${b} Ruckbewegungen straff.`,
        plural: (a, b) => `Alles geben! ${a} Segel fangen den Wind mit je ${b} Knoten Geschwindigkeit!`
      },
      {
        singular: (b) => `ERSTE! 1 Siegerpokal gl\xE4nzt mit ${b} gro\xDFen Edelsteinen.`,
        plural: (a, b) => `Gewonnen! Krabbelbart zahlt ${a} Wetteins\xE4tze mit je ${b} Goldm\xFCnzen!`
      }
    ],
    6: [
      {
        singular: (b) => `Hinter dem Wasserfall gl\xFCht 1 Kristallh\xF6hle mit ${b} blauen Steinen.`,
        plural: (a, b) => `In der geheimen H\xF6hle funkeln ${a} Kristalls\xE4ulen mit je ${b} blauen Steinen!`
      },
      {
        singular: (b) => `Schnipp-schnapp! 1 riesige Strandkrabbe tr\xE4gt ${b} glitzernde Muscheln.`,
        plural: (a, b) => `${a} lustige Krabbenw\xE4chter marschieren mit je ${b} kleinen Edelsteinen auf.`
      },
      {
        singular: (b) => `Um die erste Steinbr\xFCcke zu senken, leuchtet 1 Kristall ${b} Sekunden.`,
        plural: (a, b) => `Josefine ber\xFChrt ${a} Zauberkristalle \u2013 jeder klingt mit ${b} T\xF6nen!`
      },
      {
        singular: (b) => `Unter der Br\xFCcke pl\xE4tschert 1 unterirdischer Fluss mit ${b} Goldfischen.`,
        plural: (a, b) => `Im klaren H\xF6hlensee schwimmen ${a} Schw\xE4rme von je ${b} Leuchtfischen.`
      },
      {
        singular: (b) => `Eine Krabbe h\xE4lt 1 R\xE4tseltafel mit ${b} eingemei\xDFelten Punkten hoch!`,
        plural: (a, b) => `Die Krabben zeigen ${a} Steintafeln mit je ${b} gl\xFChenden Punkten.`
      },
      {
        singular: (b) => `Pl\xF6tzlich rollt 1 Steinkugel ${b} Schritte durch den Gang \u2013 schnell handeln!`,
        plural: (a, b) => `Im Echo-Gang hallen ${a} Schritte mit je ${b} leuchtenden Fu\xDFspuren wider.`
      },
      {
        singular: (b) => `Koko findet in 1 Felsennische ${b} seltene Mondsteine.`,
        plural: (a, b) => `Koko flattert zu ${a} Nischen und entdeckt je ${b} funkelnde Mondsteine!`
      },
      {
        singular: (b) => `Die Krabbenk\xF6nigin tr\xE4gt 1 Krone mit ${b} schillernden Perlen.`,
        plural: (a, b) => `Die Krabbenk\xF6nigin pr\xFCft ${a} goldene Schl\xF6sser mit je ${b} Perlen.`
      },
      {
        singular: (b) => `Das Ausgangstor knarrt! 1 Hebel braucht ${b} kr\xE4ftige Drehungen.`,
        plural: (a, b) => `Gleich drau\xDFen! ${a} Steins\xE4ulen senken sich um je ${b} Zentimeter.`
      },
      {
        singular: (b) => `Frei! Die Krabben \xFCberreichen 1 Truhe mit ${b} Diamanten.`,
        plural: (a, b) => `Die Krabben jubeln und schenken ${a} Schalen mit je ${b} Edelsteinen!`
      }
    ],
    7: [
      {
        singular: (b) => `An der Siebener-K\xFCste landen Josefine und Koko bei 1 Palme mit ${b} Papageien.`,
        plural: (a, b) => `Kokos Verwandtschaft begr\xFC\xDFt euch! ${a} Papageien zeigen je ${b} bunte Federn!`
      },
      {
        singular: (b) => `Tiefer im Dschungel rankt 1 Liane mit ${b} riesigen Bl\xE4ttern.`,
        plural: (a, b) => `Auf dem Pfad durchquert ihr ${a} Dschungelb\xF6gen mit je ${b} bl\xFChenden Orchideen.`
      },
      {
        singular: (b) => `Da ist der Tempel! 1 steinerner Papageienkopf hat ${b} bunte Augensteine.`,
        plural: (a, b) => `Vor dem Tempel stehen ${a} Statuen mit je ${b} bunten Edelstein-Augen.`
      },
      {
        singular: (b) => `Im Inneren dreht Josefine 1 schweres Steinrad mit ${b} Zacken.`,
        plural: (a, b) => `An der Wand drehen sich ${a} riesige Steinr\xE4der mit je ${b} Zacken!`
      },
      {
        singular: (b) => `Koko ruft seine Freunde: 1 Vogel dr\xFCckt ${b} Geheimtasten im Takt!`,
        plural: (a, b) => `${a} bunte Papageien picken im Takt auf je ${b} goldene Steintasten!`
      },
      {
        singular: (b) => `Bodenplatten senken sich! 1 sicheres Feld tr\xE4gt ${b} Sonnensymbole.`,
        plural: (a, b) => `Vorsicht, Fallen! Nur \xFCber ${a} Steinplatten mit je ${b} Sonnen geht es weiter!`
      },
      {
        singular: (b) => `Eine Geheimwand schiebt sich weg \u2013 dahinter brennen ${b} Fackeln.`,
        plural: (a, b) => `Im goldenen Saal entz\xFCnden sich ${a} Wandleuchter mit je ${b} Flammen!`
      },
      {
        singular: (b) => `Auf 1 Altar liegt ein altes Tagebuch mit ${b} R\xE4tselseiten.`,
        plural: (a, b) => `Die Papageien bringen ${a} Schriftrollen mit je ${b} verschl\xFCsselten Zeichen.`
      },
      {
        singular: (b) => `Das Haupttor rattert! 1 goldene Kette hat ${b} dicke Glieder.`,
        plural: (a, b) => `Fast offen! ${a} schwere Steinketten ziehen das Tor je ${b} Handbreit hoch!`
      },
      {
        singular: (b) => `Sonnenlicht f\xE4llt herein! 1 Tempelschatz enth\xE4lt ${b} Goldm\xFCnzen.`,
        plural: (a, b) => `Der Tempel \xF6ffnet sein Geheimfach: ${a} Schalen mit je ${b} Goldm\xFCnzen!`
      }
    ],
    8: [
      {
        singular: (b) => `Im Achter-Hafen rufen die Matrosen: 1 Delfin h\xE4ngt bei ${b} Klippen fest!`,
        plural: (a, b) => `Hilferuf! Drau\xDFen bei ${a} Felsenklippen schlagen je ${b} hohe Wellen an.`
      },
      {
        singular: (b) => `Josefine schnappt sich 1 Rettungsseil, das ${b} Meter lang ist.`,
        plural: (a, b) => `Die Matrosen werfen ${a} starke Rettungsseile von je ${b} Metern ins Boot!`
      },
      {
        singular: (b) => `Das Beiboot rudert los! 1 Welle tr\xE4gt ${b} Meter weit nach vorn.`,
        plural: (a, b) => `Schnell zum Delfin! ${a} Matrosen rudern mit je ${b} kr\xE4ftigen Z\xFCgen.`
      },
      {
        singular: (b) => `Da ist der kleine Delfin! 1 altes Fischernetz hat ${b} verknotete Maschen.`,
        plural: (a, b) => `Oh weh! ${a} dicke Netzstr\xE4nge mit je ${b} Knoten halten seine Flosse fest.`
      },
      {
        singular: (b) => `Mit 1 scharfen Taschenmesser l\xF6st Josefine ${b} Knoten auf einmal.`,
        plural: (a, b) => `Josefine durchtrennt vorsichtig ${a} Seilst\xFCcke mit je ${b} festen Knoten!`
      },
      {
        singular: (b) => `Der kleine Delfin piepst dankbar und bl\xE4st ${b} lustige Wasserblasen!`,
        plural: (a, b) => `Die ganze Delfinfamilie schwimmt herbei: ${a} Delfine machen je ${b} Spr\xFCnge!`
      },
      {
        singular: (b) => `Auf dem R\xFCckweg treiben ${b} Holzkisten vom Hafenmarkt vorbei \u2013 einsammeln!`,
        plural: (a, b) => `Die Hafenleute helfen mit und reichen ${a} Seile mit je ${b} Korkbojen.`
      },
      {
        singular: (b) => `Der kleine Delfin st\xF6\xDFt 1 versunkene Glocke mit ${b} Kl\xE4ngen an.`,
        plural: (a, b) => `Im Hafen feiern alle! ${a} Schiffsglocken l\xE4uten je ${b} Mal fr\xF6hlich.`
      },
      {
        singular: (b) => `Der Hafenmeister zeichnet 1 sichere Route \xFCber ${b} Leuchtbojen ein.`,
        plural: (a, b) => `Der Delfin zeigt den Geheimpfad vorbei an ${a} Riffen mit je ${b} Korallen.`
      },
      {
        singular: (b) => `Zum Dank schenkt der Hafenmeister 1 Beutel mit ${b} Silberm\xFCnzen!`,
        plural: (a, b) => `Gro\xDFer Applaus im Hafen! ${a} H\xE4ndler spendieren je ${b} funkelnde Goldm\xFCnzen!`
      }
    ],
    9: [
      {
        singular: (b) => `Donner grollt! 1 Blitz erhellt ${b} schwarze Felsenspitzen.`,
        plural: (a, b) => `Gewitter \xFCber den Neuner-Felsen! ${a} Blitze erhellen je ${b} steile Klippen!`
      },
      {
        singular: (b) => `Die Sturmlaterne flackert und zeigt 1 Felswand mit ${b} Runen.`,
        plural: (a, b) => `Im Laternenlicht gl\xFChen ${a} Felsentafeln mit je ${b} goldenen Runen auf!`
      },
      {
        singular: (b) => `Eine Riesenwelle dr\xFCckt gegen den Bug! 1 Steuerrad dreht ${b} Speichen.`,
        plural: (a, b) => `Festhalten! Josefine steuert um ${a} spitze Felsnadeln mit je ${b} Strudeln.`
      },
      {
        singular: (b) => `In der Schlucht h\xE4ngt 1 Eiszapfen-Kristall mit ${b} funkelnden Kanten.`,
        plural: (a, b) => `Von der Felsendecke glitzern ${a} Tropfsteine mit je ${b} Wassertropfen.`
      },
      {
        singular: (b) => `Koko flattert voran zu 1 alten Feuerschale mit ${b} \xD6lsteinen.`,
        plural: (a, b) => `Josefine entz\xFCndet ${a} hohe Fackelhalter mit je ${b} leuchtenden Flammen!`
      },
      {
        singular: (b) => `Das Felsenecho antwortet! 1 Donnerschlag hallt ${b} Mal zur\xFCck.`,
        plural: (a, b) => `In der H\xF6hlenenge knistern ${a} Kristalladern mit je ${b} blauen Funken.`
      },
      {
        singular: (b) => `Ein verborgener Mechanismus! 1 Steinblock wiegt ${b} Zentner.`,
        plural: (a, b) => `Das Meerestor r\xFChrt sich! ${a} Steinschl\xF6sser mit je ${b} Riegeln klicken auf!`
      },
      {
        singular: (b) => `Noch 1 gewaltige Welle rollt mit ${b} Metern H\xF6he heran \u2013 Bug voraus!`,
        plural: (a, b) => `Durch die letzten ${a} Felstore mit je ${b} S\xE4ulen schie\xDFt das Schiff hindurch!`
      },
      {
        singular: (b) => `Die Wolken rei\xDFen auf! 1 goldener Sonnenstrahl w\xE4rmt ${b} Planken.`,
        plural: (a, b) => `Pl\xF6tzlich strahlt die Sonne durch ${a} Felsspalten mit je ${b} Lichtb\xF6gen!`
      },
      {
        singular: (b) => `Vor euch liegt die Goldschatz-Insel! 1 Schatzboje tr\xE4gt ${b} Goldringe.`,
        plural: (a, b) => `Geschafft! Am Ausgang der Felsen gl\xE4nzen ${a} Goldf\xE4sser mit je ${b} M\xFCnzen!`
      }
    ],
    10: [
      {
        singular: (b) => `Anker geworfen! 1 Fu\xDFpfad auf der Schatzinsel z\xE4hlt ${b} goldene Steine.`,
        plural: (a, b) => `Auf der Goldschatz-Insel f\xFChren ${a} geheimnisvolle Pfade \xFCber je ${b} Goldsteine!`
      },
      {
        singular: (b) => `Der Goldvulkan grummelt leise \u2013 1 Funkenregen hat ${b} goldene Funken.`,
        plural: (a, b) => `Im Vulkankrater schimmern ${a} kristallene B\xE4che mit je ${b} Goldk\xF6rnern!`
      },
      {
        singular: (b) => `Ein steinerner W\xE4chter erwacht! 1 Arm tr\xE4gt ${b} Zahnr\xE4der.`,
        plural: (a, b) => `Der W\xE4chter pr\xFCft euch! ${a} goldene Zahnr\xE4der mit je ${b} Z\xE4hnen drehen sich!`
      },
      {
        singular: (b) => `Koko entdeckt hinter 1 Wasserfall ${b} glitzernde Diamanten!`,
        plural: (a, b) => `In der Schatzgrotte h\xE4ngen ${a} Laternen mit je ${b} bunten Edelsteinen.`
      },
      {
        singular: (b) => `Vor der Schatzkammer dreht sich 1 Zahlenscheibe mit ${b} Goldsternen.`,
        plural: (a, b) => `Das gro\xDFe Zahlenschloss hat ${a} Drehscheiben mit je ${b} goldenen Symbolen!`
      },
      {
        singular: (b) => `Klick! 1 schwerer Riegel aus Gold schnappt ${b} Millimeter zur\xFCck.`,
        plural: (a, b) => `Weiter so! ${a} goldene Riegel mit je ${b} Edelsteinen gleiten zur Seite!`
      },
      {
        singular: (b) => `Der W\xE4chter l\xE4chelt und reicht 1 alten Schl\xFCssel mit ${b} Zacken.`,
        plural: (a, b) => `Auf dem Schatzaltar liegen ${a} K\xF6nigskronen mit je ${b} funkelnden Rubinen!`
      },
      {
        singular: (b) => `Nur noch wenige Schl\xF6sser! 1 Schatzbeutel h\xE4lt ${b} schwere Dublonen.`,
        plural: (a, b) => `Rund um die Truhe stehen ${a} goldene Kelche mit je ${b} Juwelen!`
      },
      {
        singular: (b) => `Das letzte Schloss gl\xFCht! 1 Goldschl\xFCssel braucht ${b} Umdrehungen.`,
        plural: (a, b) => `Gleich geschafft! ${a} Zauberkristalle \xFCber der Truhe blitzen je ${b} Mal auf!`
      },
      {
        singular: (b) => `FINALE! Die riesige Schatztruhe springt auf mit ${b} K\xF6nigsm\xFCnzen!`,
        plural: (a, b) => `GROSSES FINALE! ${a} prall gef\xFCllte Goldtruhen spr\xFChen je ${b} Diamanten!`
      }
    ],
    11: [
      {
        singular: (b) => `Die goldene Sternenkarte leuchtet auf! 1 Sternentor gl\xE4nzt mit ${b} Goldsternen.`,
        plural: (a, b) => `Der Kurs zum Kronenschatz! ${a} leuchtende Sternentore strahlen mit je ${b} Goldsternen!`
      },
      {
        singular: (b) => `Alle Freunde segeln mit! 1 Delfin springt ${b} Mal fr\xF6hlich neben dem Bug.`,
        plural: (a, b) => `Begleitschutz der sieben Meere! ${a} Delfine und Oskar winken mit je ${b} Luftblasen!`
      },
      {
        singular: (b) => `Vor der Kronenschatz-Insel funkelt 1 goldene Welle mit ${b} Lichtperlen.`,
        plural: (a, b) => `Am Ufer der Kronenschatz-Insel glitzern ${a} Goldwellen mit je ${b} Lichtperlen!`
      },
      {
        singular: (b) => `Ein prachtvoller Ehrenbogen tr\xE4gt 1 Wappen mit ${b} schimmernden Rubinen.`,
        plural: (a, b) => `\xDCber den Festpfad spannen sich ${a} goldene B\xF6gen mit je ${b} Rubinen!`
      },
      {
        singular: (b) => `Koko flattert jubelnd zu 1 alten Piratenglocke, die ${b} Mal klingt!`,
        plural: (a, b) => `Zum Gro\xDFen Finale l\xE4uten ${a} goldene Schiffsglocken je ${b} Mal im Takt!`
      },
      {
        singular: (b) => `Im Kronensaal leuchtet 1 Zaubers\xE4ule mit ${b} funkelnden Saphiren.`,
        plural: (a, b) => `Im pr\xE4chtigen Kronensaal strahlen ${a} Kristalls\xE4ulen mit je ${b} Saphiren!`
      },
      {
        singular: (b) => `Das uralte Kronen-Siegel hat 1 goldenes Rad mit ${b} Edelstein-Zacken.`,
        plural: (a, b) => `Die Pr\xFCfung der sieben Meere! ${a} goldene R\xE4der drehen sich mit je ${b} Edelsteinen!`
      },
      {
        singular: (b) => `Fast am Ziel! 1 schwebender Lichtstrahl tr\xE4gt ${b} Sternenfunken zur Krone.`,
        plural: (a, b) => `Magisches Licht! ${a} goldene Strahlen lassen je ${b} Sternenfunken tanzen!`
      },
      {
        singular: (b) => `Die letzte Kammer \xF6ffnet sich \u2013 1 goldene Stufe gl\xE4nzt mit ${b} Diamanten!`,
        plural: (a, b) => `Der letzte Schritt! ${a} goldene Stufen zur Krone schimmern mit je ${b} Diamanten!`
      },
      {
        singular: (b) => `KRONENSCHATZ! Die legend\xE4re Piratenkrone strahlt mit ${b} K\xF6nigsjuwelen!`,
        plural: (a, b) => `GROSSES FINALE! ${a} goldene Feuerwerks-Sterne spr\xFChen je ${b} Zauberfunken \xFCber die Krone!`
      }
    ]
  };
  function generateStoryPrompt(levelId, a, b, questionIdx) {
    const beats = isEnglish() ? LEVEL_STORY_BEATS_EN : LEVEL_STORY_BEATS;
    const list = beats[levelId] ?? beats[1];
    const tpl = list[questionIdx % list.length];
    return formatPirateText(a === 1 ? tpl.singular(b) : tpl.plural(a, b));
  }
  var LOCK_STORY_INTROS = {
    1: {
      title: "Geheimschloss der Zehner-Bucht",
      text: "In einer Muschelgrotte entdeckt Koko eine schwere Kapit\xE4ns-Truhe mit einem goldenen Zahlenschloss! Tippe die richtigen 10er-Zahlen selbst \xFCber die Zahlentasten ein, damit die Riegel aufschnappen."
    },
    2: {
      title: "Sturm-Tresor am F\xFCnfer-Riff",
      text: "Oktopus Oskar h\xE4lt eine alte Schatzkapsel fest \u2013 doch sie ist mit einem klackernden Zahlenschloss gesichert! Rechnet die 5er-Aufgaben aus und dreht den Geheimcode selbst ein."
    },
    3: {
      title: "Bongos Kompass-Zahlenschloss",
      text: "Das freche \xC4ffchen Bongo hat den Kompass in einer Kiste mit Zahlenschloss weggeschlossen! \u201EWer die 2er-Reihe selbst eintippen kann, bekommt ihn zur\xFCck!\u201C, lacht Bongo. Knackt gemeinsam alle Schl\xF6sser!"
    },
    4: {
      title: "Leuchtturm-Code der Dreier-Insel",
      text: "Die gro\xDFe Leuchtturm-T\xFCr wird von einem geheimen 3er-Zahlenschloss bewacht! Josefine und Koko brauchen deine Eingabe auf dem Zahlenschloss, um das Leuchtfeuer zu entz\xFCnden."
    },
    5: {
      title: "Krabbelbarts Tresor am Vierer-Kap",
      text: "F\xFCr das Wettrennen hat K\xE4pt\u2019n Krabbelbart die Seekarten in einer Eisenkiste mit 4er-Zahlenschloss verriegelt! Tippe die Code-Zahlen ein und sichere den Vorsprung!"
    },
    6: {
      title: "Kristall-Schloss im Sechser-Atoll",
      text: "Die Krabbenw\xE4chter bewachen ein funkelndes Kristall-Zahlenschloss vor dem H\xF6hlenausgang! Gib den passenden 6er-Code ein, um die Br\xFCcke zu senken."
    },
    7: {
      title: "Tempelschloss der Siebener-K\xFCste",
      text: "Im alten Dschungeltempel drehen sich steinerne Zahlenr\xE4der! Nur wenn ihr die exakten 7er-Codes selbst eintippt, \xF6ffnet sich das Steintor."
    },
    8: {
      title: "Hafentor-Code am Achter-Hafen",
      text: "Die Rettungsboote liegen hinter dem verschlossenen Hafentor! Tippt die richtigen 8er-Zahlen ins Messing-Zahlenschloss, damit ihr schnell zum kleinen Delfin rudern k\xF6nnt."
    },
    9: {
      title: "Runen-Zahlenschloss am Neuner-Felsen",
      text: "Im Schein der Sturmlaterne gl\xFCht ein uraltes Runen-Schloss! Gebt jede 9er-L\xF6sung selbst ein, um das dunkle Meerestor zu \xF6ffnen."
    },
    10: {
      title: "Das gro\xDFe Regenbogen-Zahlenschloss",
      text: "Die sagenhafte Regenbogen-Schatztruhe wird von einem zehnfach gesicherten Piraten-Zahlenschloss gesch\xFCtzt! Knackt jeden Code mit eurem Einmaleins-Wissen!"
    },
    11: {
      title: "Das Goldene Kronen-Zahlenschloss",
      text: "Vor der legend\xE4ren Kronenschatz-Kammer schimmert ein pr\xE4chtiges goldenes Zahlenschloss mit zehn funkelnden Riegeln! Tippt alle L\xF6sungen von der 1er- bis zur 10er-Reihe selbst ein, um den Kronenschatz zu befreien!"
    }
  };
  function getLockStoryForLevel(levelId) {
    const intros = isEnglish() ? LOCK_STORY_INTROS_EN : LOCK_STORY_INTROS;
    const base = intros[levelId] ?? intros[1];
    return {
      title: formatPirateText(base.title),
      text: formatPirateText(base.text)
    };
  }
  function generateLockStoryPrompt(levelId, a, b, questionIdx) {
    const beat = generateStoryPrompt(levelId, a, b, questionIdx);
    const prefixes = isEnglish() ? ["Lock code:", "Crack the bolt!", "Secret number:"] : ["Zahlenschloss-Code:", "Riegel knacken!", "Geheimzahl gefragt:"];
    const prefix = prefixes[questionIdx % prefixes.length];
    return formatPirateText(`${prefix} ${beat}`);
  }
  var BONUS_STORIES = [
    {
      levelId: 1,
      bonusIslandName: "Schildkr\xF6ten-Bucht",
      title: "Bonus-Insel 1: Rettung in der Schildkr\xF6ten-Bucht",
      introText: "Eil-Meldung von der Schildkr\xF6ten-Bucht! Eine kleine Babyschildkr\xF6te hat sich auf einer Sandbank verirrt, und gleich steigt die warme Mittagsflut! Helft ihr im 10er-Takt rechtzeitig zum tiefen Wasser \u2013 als Dank wartet das funkelnde Sternen-Bandana!",
      outroText: "Platsch \u2013 geschafft! Die kleine Babyschildkr\xF6te paddelt fr\xF6hlich zu ihrer Familie zur\xFCck und schenkt Josefine als Dank das glitzernde Sternen-Bandana!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 2,
      bonusIslandName: "Seestern-Sandbank",
      title: "Bonus-Insel 2: Das Seestern-Konzert",
      introText: "Auf der Seestern-Sandbank will Oskar der Oktopus ein gro\xDFes Unterwasser-Konzert geben \u2013 doch f\xFCnf leuchtende Perlmutt-Muscheln sind noch im Sand versteckt! Findet sie mit der 5er-Reihe, bevor die Welle vorbeirollt, und gewinnt Kokos Muschel-Krone!",
      outroText: "Kling, klang, blubb! Alle Muscheln singen im Chor, und die Meerestiere setzen Papagei Koko stolz die schimmernde Muschel-Krone auf!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 3,
      bonusIslandName: "Delfin-Lagune",
      title: "Bonus-Insel 3: Wettrennen mit Delfin Finni",
      introText: "Delfin Finni spritzt fr\xF6hlich Wasser ans Deck und fordert Josefine zum freundlichen Lagunen-Wettrennen heraus! \u201ESchaffst du die 2er-Aufgaben, bevor meine Sanduhr leer ist?\u201C, piepst er. Als Preis winkt der schicke Kapit\xE4ns-Schal!",
      outroText: "Unentschieden mit Riesengel\xE4chter! Delfin Finni macht einen Salto und \xFCberreicht Josefine den seidigen t\xFCrkis-goldenen Kapit\xE4ns-Schal!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 4,
      bonusIslandName: "Sonnen-Leuchtfeuer",
      title: "Bonus-Insel 4: Signale vor dem Sonnenuntergang",
      introText: "Drei kleine Fischerboote segeln bei D\xE4mmerung heim \u2013 doch die alten Signallampen auf der Klippe brauchen noch 3er-Zahlenkraft! Entz\xFCndet die Kristall-Lichter vor Einbruch der Nacht und erhaltet das magische Leucht-Fernrohr!",
      outroText: "Strahlend hell leuchtet die Bucht! Alle Boote finden sicher in den Hafen, und der Leuchtturmw\xE4chter \xFCberreicht Josefine das funkelnde Leucht-Fernrohr!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 5,
      bonusIslandName: "Wind-Klippen",
      title: "Bonus-Insel 5: R\xFCckenwind an den Wind-Klippen",
      introText: "An den hohen Wind-Klippen wehen heute vier besonders starke R\xFCckenwinde \u2013 genau richtig f\xFCr einen schnellen Segelflug! Fangt die Brisen mit der 4er-Reihe ein, bevor der Wind dreht, und holt euch Kokos Regenbogen-Federn!",
      outroText: "Hui, wie das Schiff \xFCber die Wellen tanzt! Im schillernden Sonnenlicht wachsen Koko die herrlichen bunten Regenbogen-Federn!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 6,
      bonusIslandName: "Schlummer-Krabben-Riff",
      title: "Bonus-Insel 6: Die verschlafene Riesenkrabbe",
      introText: "Am Schlummer-Krabben-Riff h\xE4lt Riesenkrabbe Kuno ein kleines Mittagsschl\xE4fchen \u2013 genau vor einer bunten Schatzkiste! Schleicht euch mit flinken 6er-Aufgaben leise vorbei, bevor Kuno aufwacht, und schnappt euch Kokos coole Sonnenbrille!",
      outroText: "Schnarch... Kuno hat nichts bemerkt und dreht sich nur gem\xFCtlich um! Koko setzt sofort seine schicke goldene Sonnenbrille auf!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 7,
      bonusIslandName: "Papageien-Wasserfall",
      title: "Bonus-Insel 7: Das Fest am Papageien-Wasserfall",
      introText: "Kokos bunte Papageien-Verwandtschaft bereitet am Wasserfall ein Tropenfest vor! Helft schnell beim Z\xE4hlen der 7er-Beerenk\xF6rbe, bevor die Party losgeht \u2013 zur Belohnung bekommt Koko eine echte Dschungel-Bl\xFCten-Kette!",
      outroText: "Alle Papageien tanzen fr\xF6hlich im Spr\xFChnebel des Wasserfalls und h\xE4ngen Koko die duftende Bl\xFCten-Kette um!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 8,
      bonusIslandName: "Nebel-Bojen-Bucht",
      title: "Bonus-Insel 8: Durch den Zaubernebel",
      introText: "Ein freundliches kleines Walbaby sucht den Ausgang aus der Nebel-Bojen-Bucht! Z\xFCndet mit der 8er-Reihe alle goldenen Leuchtbojen an, bevor der Seenebel zu dicht wird \u2013 als Schatz wartet Kokos glitzernder Sternen-Schweif!",
      outroText: "Tuuuut! Das Walbaby winkt fr\xF6hlich mit der Flosse im klaren Wasser, und Koko sch\xFCttelt stolz seinen neuen funkelnden Sternen-Schweif!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 9,
      bonusIslandName: "Gl\xFChwurm-Grotte",
      title: "Bonus-Insel 9: Der versunkene Kompass",
      introText: "Tief in der Gl\xFChwurm-Grotte liegt ein vergessener Goldkompass auf einem Korallenpodest! L\xF6st die 9er-Aufgaben im Schein der leuchtenden Gl\xFChw\xFCrmchen, bevor sich das Ebbe-Tor schlie\xDFt, und gewinnt den Kompass-Anh\xE4nger!",
      outroText: "Klick! Das Podest hebt sich aus dem klaren Wasser, und Josefine legt stolz den schimmernden Kompass-Anh\xE4nger an!",
      timeLimitSec: 90,
      questionCount: 8
    },
    {
      levelId: 10,
      bonusIslandName: "Regenbogen-Atoll",
      title: "Bonus-Insel 10: Schatz des Regenbogen-Atolls",
      introText: "Ein seltener Doppel-Regenbogen spannt sich \xFCber das geheime Regenbogen-Atoll! Solange er leuchtet, \xF6ffnet sich das Champions-Tor f\xFCr echte Einmaleins-Profis. Meistert die gemischten Aufgaben und holt euch den sagenhaften Regenbogen-Umhang!",
      outroText: "MAGISCH! Aus dem Regenbogen schwebt der pr\xE4chtige Regenbogen-Umhang herab auf Josefines Schultern \u2013 ihr seid wahre Legenden der sieben Meere!",
      timeLimitSec: 105,
      questionCount: 8
    },
    {
      levelId: 11,
      bonusIslandName: "Kronen-Lagune",
      title: "Bonus-Insel 11: Die goldene Kronen-Lagune",
      introText: "Im Sternenglanz der geheimen Kronen-Lagune schwebt die funkelnde Kronenschatz-Krone \xFCber dem Wasser! Meistert blitzschnell gemischte Aufgaben von der 1er- bis zur 10er-Reihe, bevor die Sternschnuppen vergl\xFChen!",
      outroText: "LEGEND\xC4R! Unter goldenem Sternenregen senkt sich die Kronenschatz-Krone auf Josefines Hut \u2013 ein wahrer K\xF6nigsschatz f\xFCr echte Einmaleins-Profis!",
      timeLimitSec: 105,
      questionCount: 8
    }
  ];
  function getBonusStories() {
    return isEnglish() ? BONUS_STORIES_EN : BONUS_STORIES;
  }
  function getBonusStoryForLevel(levelId) {
    const list = getBonusStories();
    const base = list.find((s) => s.levelId === levelId) ?? list[0];
    return {
      ...base,
      bonusIslandName: formatPirateText(base.bonusIslandName),
      title: formatPirateText(base.title),
      introText: formatPirateText(base.introText),
      outroText: formatPirateText(base.outroText)
    };
  }
  var BONUS_QUESTION_BEATS = {
    1: [
      { singular: (b) => `Die Babyschildkr\xF6te tapst \xFCber 1 Sandwelle mit ${b} kleinen Krebsen.`, plural: (a, b) => `Auf der Sandbank liegen ${a} Muschelreihen mit je ${b} glitzernden Steinen.` },
      { singular: (b) => `Schnell! 1 Algenb\xFCndel hat ${b} zarte Bl\xE4tter zum Wegr\xE4umen.`, plural: (a, b) => `Josefine r\xE4umt ${a} Seetang-Haufen mit je ${b} Bl\xE4ttern aus dem Weg!` },
      { singular: (b) => `Die Flut glitzert \u2013 1 Welle sch\xE4umt ${b} Meter Richtung Strand.`, plural: (a, b) => `${a} sanfte Wellen tragen je ${b} goldene Muscheln ans Ufer.` },
      { singular: (b) => `Koko zeigt den Pfad \xFCber 1 Korallenbr\xFCcke mit ${b} Stufen.`, plural: (a, b) => `Koko z\xE4hlt ${a} Korallenstufen mit je ${b} Seesternen als Wegweiser!` }
    ],
    2: [
      { singular: (b) => `Oskar klopft den Takt auf 1 Muscheltrommel mit ${b} Perlen.`, plural: (a, b) => `Oskar spielt gleichzeitig auf ${a} Muscheln mit je ${b} Perlen!` },
      { singular: (b) => `Im Sand blinkt 1 versteckter Seestern mit ${b} goldenen Punkten.`, plural: (a, b) => `Auf der Sandbank tanzen ${a} Seesterne mit je ${b} Glitzerpunkten!` },
      { singular: (b) => `1 kleine Welle bringt ${b} silberne Klangschalen heran.`, plural: (a, b) => `${a} Wellen pl\xE4tschern im 5er-Takt mit je ${b} Tropfen!` },
      { singular: (b) => `Gleich startet das Konzert! 1 Muschel zeigt ${b} Perlen.`, plural: (a, b) => `${a} gro\xDFe Perlmutt-Muscheln leuchten mit je ${b} Perlen!` }
    ],
    3: [
      { singular: (b) => `Finni springt durch 1 Wasserbogen mit ${b} Spritzern!`, plural: (a, b) => `Finni macht ${a} Spr\xFCnge und z\xE4hlt dabei je ${b} Wasserblasen!` },
      { singular: (b) => `Das Segel f\xE4ngt 1 frische Brise mit ${b} Knoten Fahrt ein.`, plural: (a, b) => `${a} kleine Segelflossen flitzen mit je ${b} Wellen voraus!` },
      { singular: (b) => `Vor der Zielboje liegt 1 Schwarm von ${b} fliegenden Fischen.`, plural: (a, b) => `Entlang der Lagune jubeln ${a} M\xF6wenpaare mit je ${b} Fl\xFCgelschl\xE4gen!` },
      { singular: (b) => `Endspurt! Noch 1 Lagunenkurve mit ${b} bunten Bojen!`, plural: (a, b) => `Kopf an Kopf durch ${a} Bojentore mit je ${b} Fahnen!` }
    ],
    4: [
      { singular: (b) => `Auf der Klippe glimmt 1 Kristall-Laterne mit ${b} Funken.`, plural: (a, b) => `Entlang der Klippe entz\xFCndet Josefine ${a} Laternen mit je ${b} Funken!` },
      { singular: (b) => `Drau\xDFen winkt 1 Fischerboot mit ${b} Signalflaggen.`, plural: (a, b) => `In der D\xE4mmerung blinken ${a} Boote mit je ${b} Lichtern zur\xFCck!` },
      { singular: (b) => `Koko bringt 1 Zweig mit ${b} leuchtenden Gl\xFChbeeren.`, plural: (a, b) => `Im Turm b\xFCndeln ${a} Spiegel je ${b} goldene Sonnenstrahlen!` },
      { singular: (b) => `Letztes Signal! 1 Lichtkegel reicht ${b} Seemeilen weit!`, plural: (a, b) => `${a} Leuchtfeuer strahlen je ${b} Sekunden \xFCbers Meer!` }
    ],
    5: [
      { singular: (b) => `1 starke Windb\xF6e bl\xE4st das Segel um ${b} Knoten schneller!`, plural: (a, b) => `${a} R\xFCckenwinde schieben Josefines Schiff um je ${b} Meter voran!` },
      { singular: (b) => `\xDCber den Klippen segelt 1 Albatros mit ${b} Fl\xFCgelschl\xE4gen.`, plural: (a, b) => `${a} Windr\xE4der auf den Klippen drehen sich mit je ${b} Schaufeln!` },
      { singular: (b) => `Auf dem Wasser tanzt 1 Schaumkrone mit ${b} wei\xDFen Spitzen.`, plural: (a, b) => `An ${a} Masten flattern je ${b} bunte Gl\xFCcksb\xE4nder im Wind!` },
      { singular: (b) => `Regenbogen-Kurs! 1 Sonnenstrahl malt ${b} Farben ins Wasser.`, plural: (a, b) => `${a} Windst\xF6\xDFe wirbeln je ${b} schillernde Tropfen auf!` }
    ],
    6: [
      { singular: (b) => `Pssst! Kuno schnarcht 1 Mal und tr\xE4umt von ${b} Muscheln.`, plural: (a, b) => `Leise! Josefine schleicht \xFCber ${a} Steine mit je ${b} Algenkissen.` },
      { singular: (b) => `Unter einer Schere funkelt 1 kleiner Schl\xFCssel mit ${b} Perlen.`, plural: (a, b) => `Im Riff liegen ${a} leise Krabbenbabys mit je ${b} kleinen Scheren.` },
      { singular: (b) => `Koko flattert ganz still \xFCber 1 Koralle mit ${b} Zacken.`, plural: (a, b) => `${a} bunte Fische schwimmen auf Zehenspitzen in je ${b} Kreisen!` },
      { singular: (b) => `Fast bei der Truhe! 1 leises Schloss hat ${b} weiche Riegel.`, plural: (a, b) => `Ganz sacht \xF6ffnen sich ${a} Kistenklammern mit je ${b} Klicks!` }
    ],
    7: [
      { singular: (b) => `1 bunter Papagei bringt ${b} s\xFC\xDFe Mangobeeren zum Wasserfall!`, plural: (a, b) => `${a} Papageien sammeln je ${b} rote Tropenbeeren f\xFCrs Fest!` },
      { singular: (b) => `Am Wasserfall bl\xFCht 1 Liane mit ${b} duftenden Bl\xFCten.`, plural: (a, b) => `F\xFCr die Kr\xE4nze pfl\xFCckt Josefine ${a} Zweige mit je ${b} Bl\xFCten!` },
      { singular: (b) => `1 kleiner Tukan trommelt fr\xF6hlich ${b} Mal auf einen Bambus.`, plural: (a, b) => `${a} Dschungeltrommeln klingen im 7er-Takt mit je ${b} Schl\xE4gen!` },
      { singular: (b) => `Im Festkorb liegt 1 Reihe mit ${b} bunten Fr\xFCchten!`, plural: (a, b) => `Auf dem Festtisch stehen ${a} Schalen mit je ${b} Leckereien!` }
    ],
    8: [
      { singular: (b) => `Das Walbaby piepst 1 Mal und bl\xE4st ${b} Glitzerblasen.`, plural: (a, b) => `Durch den Nebel leuchten ${a} Bojen mit je ${b} warmen Lichtern!` },
      { singular: (b) => `1 Nebelschwade lichtet sich und zeigt ${b} sichere Wellen.`, plural: (a, b) => `${a} Nebelh\xF6rner rufen freundlich im Takt von je ${b} T\xF6nen.` },
      { singular: (b) => `Koko fliegt voraus zu 1 goldenen Boje mit ${b} Gl\xF6ckchen.`, plural: (a, b) => `Entlang der Ausfahrt gl\xE4nzen ${a} Laternenpf\xE4hle mit je ${b} Sternen!` },
      { singular: (b) => `Freies Meer! 1 Welle tr\xE4gt das Walbaby ${b} Meter hinaus!`, plural: (a, b) => `${a} kleine Delfine begleiten das Walbaby mit je ${b} Spr\xFCngen!` }
    ],
    9: [
      { singular: (b) => `In der Grotte schwebt 1 Gl\xFChw\xFCrmchen-Schwarm mit ${b} Lichtern.`, plural: (a, b) => `${a} Gl\xFChw\xFCrmchen-Laternen erhellen je ${b} Tropfsteine!` },
      { singular: (b) => `Auf dem Korallenpodest gl\xE4nzt 1 Runenring mit ${b} Zeichen.`, plural: (a, b) => `An der H\xF6hlenwand spiegeln ${a} Kristalle je ${b} goldene Strahlen!` },
      { singular: (b) => `Die Ebbe sinkt leise um ${b} Zentimeter \u2013 noch ist Zeit!`, plural: (a, b) => `${a} leuchtende Quallen zeigen je ${b} sichere Trittsteine!` },
      { singular: (b) => `Da blinkt der versunkene Kompass mit ${b} goldenen Zacken!`, plural: (a, b) => `${a} Zaubertropfen wecken den Kompass mit je ${b} Funken!` }
    ],
    10: [
      { singular: (b) => `Ein Regenbogenstrahl ber\xFChrt 1 Zauberkristall mit ${b} Farben.`, plural: (a, b) => `\xDCber dem Atoll leuchten ${a} Regenbogenb\xF6gen mit je ${b} Lichtsternen!` },
      { singular: (b) => `Auf der Br\xFCcke zum Tor liegen ${b} funkelnde Sternentaler.`, plural: (a, b) => `${a} goldene Seepferdchen tanzen durch je ${b} Wasserreifen!` },
      { singular: (b) => `Das Champions-Tor hat 1 Sternenschloss mit ${b} Zacken.`, plural: (a, b) => `Im Schatzpalast drehen sich ${a} R\xE4der mit je ${b} bunten Edelsteinen!` },
      { singular: (b) => `FINALE DES ATOLLS! 1 Lichtstrahl weckt ${b} Goldfunken!`, plural: (a, b) => `${a} Regenbogen-Truhen schimmern mit je ${b} Zaubersternen!` }
    ],
    11: [
      { singular: (b) => `In der Kronen-Lagune glitzert 1 Sternschnuppe mit ${b} Goldfunken!`, plural: (a, b) => `\xDCber der Lagune ziehen ${a} Sternschnuppen mit je ${b} Goldfunken!` },
      { singular: (b) => `1 goldene Welle spiegelt ${b} schimmernde Kronenjuwelen.`, plural: (a, b) => `${a} leuchtende Muscheln bewachen je ${b} Kronenjuwelen!` },
      { singular: (b) => `Koko kreist \xFCber 1 Zauberboje mit ${b} Sternenlichtern!`, plural: (a, b) => `Rund um die Krone schweben ${a} Zauberbojen mit je ${b} Sternenlichtern!` },
      { singular: (b) => `KRONEN-FINALE! 1 letzter Lichtstrahl weckt ${b} Diamanten!`, plural: (a, b) => `${a} goldene Lichtb\xF6gen kr\xF6nen die Lagune mit je ${b} Diamanten!` }
    ]
  };
  function generateBonusStoryPrompt(levelId, a, b, questionIdx) {
    const beats = isEnglish() ? BONUS_QUESTION_BEATS_EN : BONUS_QUESTION_BEATS;
    const list = beats[levelId] ?? beats[1];
    const tpl = list[questionIdx % list.length];
    return formatPirateText(a === 1 ? tpl.singular(b) : tpl.plural(a, b));
  }

  // src/tts.ts
  function detectTtsSupport() {
    try {
      return typeof window !== "undefined" && "speechSynthesis" in window && typeof window.speechSynthesis?.speak === "function" && typeof window.speechSynthesis?.cancel === "function" && typeof window.SpeechSynthesisUtterance === "function";
    } catch {
      return false;
    }
  }
  function formatTextForSpeech(raw, lang = getLanguage()) {
    const stripped = raw.replace(/[★☆✓✔✕✖⏳☀🌙⛈🌫🌅🔊🔇⏹]/g, " ");
    if (lang === "en") {
      return stripped.replace(/(\d+)\s*[×x*]\s*(\d+)\s*=\s*\?/g, "$1 times $2 equals what?").replace(/(\d+)\s*[×x*]\s*(\d+)\s*=/g, "$1 times $2 equals").replace(/(\d+)\s*[×x*]\s*(\d+)/g, "$1 times $2").replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)\s*=\s*\?/g, "$1 divided by $2 equals what?").replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)\s*=/g, "$1 divided by $2 equals").replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)/g, "$1 divided by $2").replace(/\s*[–—]\s*/g, ", ").replace(/\n+/g, ". ").replace(/\s+/g, " ").trim();
    }
    return stripped.replace(/(\d+)\s*[×x*]\s*(\d+)\s*=\s*\?/g, "$1 mal $2 ist gleich wie viel?").replace(/(\d+)\s*[×x*]\s*(\d+)\s*=/g, "$1 mal $2 ist gleich").replace(/(\d+)\s*[×x*]\s*(\d+)/g, "$1 mal $2").replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)\s*=\s*\?/g, "$1 geteilt durch $2 ist gleich wie viel?").replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)\s*=/g, "$1 geteilt durch $2 ist gleich").replace(/(\d+)(?:\s*÷\s*|\s+:\s+)(\d+)/g, "$1 geteilt durch $2").replace(/\s*[–—]\s*/g, ", ").replace(/\n+/g, ". ").replace(/\s+/g, " ").trim();
  }
  function formatEquationForSpeech(a, b, lang = getLanguage(), operation = "multiply") {
    if (operation === "divide") {
      return lang === "en" ? `${a} divided by ${b}` : `${a} geteilt durch ${b}`;
    }
    return lang === "en" ? `${a} times ${b}` : `${a} mal ${b}`;
  }
  function scoreGermanVoice(voice) {
    const lang = (voice.lang || "").replace("_", "-").toLowerCase();
    if (!lang.startsWith("de")) return -1;
    const name = (voice.name || "").toLowerCase();
    let score = lang === "de-de" ? 30 : lang === "de" ? 20 : 10;
    if (/(espeak|mbrola|festival|pico|flite|compact)/i.test(name)) {
      score -= 60;
    } else if (!voice.localService) {
      score += 12;
    }
    if (name.includes("natural")) score += 50;
    if (/(neural|wavenet|premium|enhanced|erweitert)/i.test(name)) score += 45;
    if (name.includes("google")) score += 40;
    if (name.includes("online")) score += 25;
    if (name.includes("microsoft")) score += 15;
    if (/(apple|siri)/i.test(name)) score += 15;
    if (/(katja|amala|conrad|killian|seraphina|florian|anna|helena|petra|stefan|hedda|markus|vicki|yannick)/i.test(name)) {
      score += 20;
    }
    if (voice.default) score += 2;
    return Math.max(0, score);
  }
  function scoreEnglishVoice(voice) {
    const lang = (voice.lang || "").replace("_", "-").toLowerCase();
    if (!lang.startsWith("en")) return -1;
    const name = (voice.name || "").toLowerCase();
    let score = lang === "en-us" || lang === "en-gb" ? 30 : lang === "en" ? 20 : 12;
    if (/(espeak|mbrola|festival|pico|flite|compact)/i.test(name)) {
      score -= 60;
    } else if (!voice.localService) {
      score += 12;
    }
    if (name.includes("natural")) score += 50;
    if (/(neural|wavenet|premium|enhanced)/i.test(name)) score += 45;
    if (name.includes("google")) score += 40;
    if (name.includes("online")) score += 25;
    if (name.includes("microsoft")) score += 15;
    if (/(apple|siri)/i.test(name)) score += 15;
    if (/(samantha|aria|jenny|guy|davis|sonia|libby|ryan|karen|daniel|moira|tessa|serena|martha|ava|allison|susan|zoe|emma|olivia)/i.test(name)) {
      score += 20;
    }
    if (voice.default) score += 2;
    return Math.max(0, score);
  }
  var TextToSpeechController = class {
    supported;
    enabled = false;
    speaking = false;
    preferredVoiceByLang = {
      de: null,
      en: null
    };
    preferredHighQualityByLang = {
      de: false,
      en: false
    };
    listeners = /* @__PURE__ */ new Set();
    persistCallback;
    constructor() {
      this.supported = detectTtsSupport();
      if (this.supported) {
        this.refreshVoices();
        try {
          window.speechSynthesis.addEventListener?.("voiceschanged", () => {
            this.refreshVoices();
          });
        } catch {
        }
        onLanguageChange(() => {
          this.stop();
          this.refreshVoices();
        });
      }
    }
    isSupported() {
      return this.supported;
    }
    isEnabled() {
      return this.supported && this.enabled;
    }
    isSpeaking() {
      return this.supported && this.speaking;
    }
    init(enabled, onPersist) {
      this.persistCallback = onPersist;
      this.enabled = this.supported ? Boolean(enabled) : false;
      this.notify();
    }
    setEnabled(enabled) {
      if (!this.supported) {
        this.enabled = false;
        return false;
      }
      this.enabled = Boolean(enabled);
      if (!this.enabled) {
        this.stop();
      }
      this.persistCallback?.(this.enabled);
      this.notify();
      return this.enabled;
    }
    toggle() {
      return this.setEnabled(!this.enabled);
    }
    onStateChange(listener) {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    }
    speak(rawText, options) {
      if (!this.supported) return false;
      if (!options?.force && !this.enabled) return false;
      const lang = getLanguage();
      const clean = formatTextForSpeech(rawText, lang);
      if (!clean) return false;
      this.stop();
      try {
        this.refreshVoices();
        const voice = this.preferredVoiceByLang[lang];
        const highQuality = this.preferredHighQualityByLang[lang];
        const utterance = new window.SpeechSynthesisUtterance(clean);
        utterance.lang = voice?.lang || (lang === "en" ? "en-US" : "de-DE");
        if (voice) {
          utterance.voice = voice;
        }
        utterance.rate = highQuality ? 0.98 : 0.94;
        utterance.pitch = 1;
        utterance.volume = 1;
        utterance.onstart = () => {
          this.speaking = true;
          this.notify();
        };
        utterance.onend = () => {
          this.speaking = false;
          this.notify();
        };
        utterance.onerror = () => {
          this.speaking = false;
          this.notify();
        };
        this.speaking = true;
        this.notify();
        window.speechSynthesis.speak(utterance);
        return true;
      } catch {
        this.speaking = false;
        this.notify();
        return false;
      }
    }
    speakOrStop(rawText) {
      if (!this.supported) return false;
      if (this.speaking) {
        this.stop();
        return false;
      }
      return this.speak(rawText, { force: true });
    }
    stop() {
      if (!this.supported) return;
      try {
        window.speechSynthesis.cancel();
      } catch {
      }
      if (this.speaking) {
        this.speaking = false;
        this.notify();
      }
    }
    refreshVoices() {
      if (!this.supported) return;
      try {
        const voices = window.speechSynthesis.getVoices?.() ?? [];
        if (voices.length === 0) return;
        let bestDe = null;
        let bestDeScore = -Infinity;
        let bestEn = null;
        let bestEnScore = -Infinity;
        for (const voice of voices) {
          const sDe = scoreGermanVoice(voice);
          if (sDe >= 0 && sDe > bestDeScore) {
            bestDeScore = sDe;
            bestDe = voice;
          }
          const sEn = scoreEnglishVoice(voice);
          if (sEn >= 0 && sEn > bestEnScore) {
            bestEnScore = sEn;
            bestEn = voice;
          }
        }
        if (bestDe) {
          this.preferredVoiceByLang.de = bestDe;
          this.preferredHighQualityByLang.de = bestDeScore >= 45;
        }
        if (bestEn) {
          this.preferredVoiceByLang.en = bestEn;
          this.preferredHighQualityByLang.en = bestEnScore >= 45;
        }
      } catch {
      }
    }
    notify() {
      for (const listener of this.listeners) {
        try {
          listener();
        } catch {
        }
      }
    }
  };
  var ttsManager = new TextToSpeechController();

  // src/gameState.ts
  var GameRuntimeState = class {
    save = structuredClone(DEFAULT_SAVE);
    activeLevelId = 1;
    playMode = "choice";
    snapshot = {
      screen: "title",
      language: getLanguage(),
      score: 0,
      lives: 3,
      currentLevel: 1,
      questionIndex: 0,
      totalQuestions: 10,
      unlockedLevel: 1,
      muted: false,
      musicMuted: false,
      sfxMuted: false,
      ttsSupported: ttsManager.isSupported(),
      ttsEnabled: false,
      playMode: "choice",
      weather: "sunny",
      profileName: DEFAULT_PIRATE_NAME,
      pirateName: DEFAULT_PIRATE_NAME,
      currentEquation: "",
      typedAnswer: "",
      storyPrompt: "",
      storyIntroOpen: false,
      equippedCosmetics: [],
      purchasedCargo: [],
      bonusCompletedLevels: [],
      cannonCompletedLevels: [],
      player: {
        x: 0,
        y: 0,
        progress: 0
      }
    };
    applyLoadedSave(save) {
      this.save = save;
      if (save.language === "de" || save.language === "en") {
        setLanguage(save.language);
      }
      setActivePirateName(this.save.pirateName);
      this.recomputeUnlockedLevel();
      audioManager.init(this.save);
      const audioPrefs = getAudioPrefs();
      ttsManager.init(audioPrefs.ttsEnabled, (nextEnabled) => {
        this.save.ttsEnabled = nextEnabled;
        persistTtsPref(nextEnabled);
        this.syncSnapshotMeta();
      });
      this.syncSnapshotMeta();
    }
    setAppLanguage(lang) {
      const clean = setLanguage(lang);
      this.save.language = clean;
      persistLanguagePref(clean);
      this.syncSnapshotMeta();
      return clean;
    }
    syncSnapshotMeta() {
      setActivePirateName(this.save.pirateName);
      this.snapshot.language = getLanguage();
      this.snapshot.score = this.save.totalCoins;
      this.snapshot.unlockedLevel = this.save.unlockedLevel;
      this.snapshot.musicMuted = audioManager.isMusicMuted();
      this.snapshot.sfxMuted = audioManager.isSfxMuted();
      this.snapshot.muted = audioManager.isMuted();
      this.snapshot.ttsSupported = ttsManager.isSupported();
      this.snapshot.ttsEnabled = ttsManager.isEnabled();
      this.snapshot.musicTrack = audioManager.getCurrentTrack();
      this.snapshot.musicContext = audioManager.getCurrentContext();
      this.snapshot.playMode = this.playMode;
      this.snapshot.profileName = getActiveProfile().name;
      this.snapshot.pirateName = getPirateName();
      this.snapshot.purchasedCargo = [...this.save.purchasedCargo];
      this.snapshot.bonusCompletedLevels = [...this.save.bonusCompletedLevels];
      this.snapshot.cannonCompletedLevels = [...this.save.cannonCompletedLevels];
      this.snapshot.unlockedDivisionMissions = [...this.save.unlockedDivisionMissions];
      this.snapshot.completedDivisionMissions = [...this.save.completedDivisionMissions];
      this.snapshot.equippedCosmetics = Object.values(this.save.equippedCosmetics).filter(
        (v) => typeof v === "string"
      );
    }
    isDivisionMissionUnlocked(missionId) {
      return this.save.unlockedDivisionMissions.includes(missionId) || this.save.completedDivisionMissions.includes(missionId);
    }
    isDivisionMissionCompleted(missionId) {
      return this.save.completedDivisionMissions.includes(missionId) || (this.save.divisionStars[missionId] ?? 0) > 0;
    }
    getDivisionStars(missionId) {
      return this.save.divisionStars[missionId] ?? 0;
    }
    getFoundTreasuresCount() {
      return this.save.completedDivisionMissions.length;
    }
    unlockDivisionMission(missionId, cost) {
      if (this.isDivisionMissionUnlocked(missionId)) return true;
      const cleanCost = Math.max(0, Math.floor(cost));
      if (this.save.totalCoins < cleanCost) return false;
      this.save.totalCoins -= cleanCost;
      this.save.unlockedDivisionMissions.push(missionId);
      this.save.unlockedDivisionMissions.sort((a, b) => a - b);
      this.syncSnapshotMeta();
      persistSaveData(this.save);
      return true;
    }
    markDivisionMissionCompleted(missionId, starsEarned) {
      const newlyFoundTreasure = !this.save.completedDivisionMissions.includes(missionId);
      if (!this.save.unlockedDivisionMissions.includes(missionId)) {
        this.save.unlockedDivisionMissions.push(missionId);
        this.save.unlockedDivisionMissions.sort((a, b) => a - b);
      }
      if (newlyFoundTreasure) {
        this.save.completedDivisionMissions.push(missionId);
        this.save.completedDivisionMissions.sort((a, b) => a - b);
      }
      const prevStars = this.save.divisionStars[missionId] ?? 0;
      if (starsEarned > prevStars) {
        this.save.divisionStars[missionId] = starsEarned;
      }
      this.stampEarnedDate(`division_${missionId}`);
      notifyMissionCompletedForBottle();
      this.syncSnapshotMeta();
      persistSaveData(this.save);
      return { newlyFoundTreasure };
    }
    isLevelCompleted(levelId) {
      return this.save.completedLevels.includes(levelId) || (this.save.stars[levelId] ?? 0) > 0;
    }
    isLockCompleted(levelId) {
      return this.save.lockCompletedLevels.includes(levelId) || (this.save.lockStars[levelId] ?? 0) > 0;
    }
    isCannonCompleted(levelId) {
      return this.save.cannonCompletedLevels.includes(levelId) || (this.save.cannonStars[levelId] ?? 0) > 0;
    }
    isBonusUnlocked(levelId) {
      return levelId <= this.save.unlockedLevel;
    }
    isBonusCompleted(levelId) {
      return this.save.bonusCompletedLevels.includes(levelId);
    }
    getBonusBestTime(levelId) {
      return this.save.bonusBestTimes[levelId];
    }
    isCargoPurchased(nextLevelId) {
      if (nextLevelId <= 1) return true;
      return this.save.purchasedCargo.includes(nextLevelId);
    }
    formatTodayGerman() {
      const d = /* @__PURE__ */ new Date();
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const yyyy = d.getFullYear();
      return `${dd}.${mm}.${yyyy}`;
    }
    stampEarnedDate(key) {
      if (!this.save.earnedDates) {
        this.save.earnedDates = {};
      }
      if (!this.save.earnedDates[key]) {
        this.save.earnedDates[key] = this.formatTodayGerman();
      }
    }
    markLevelCompleted(levelId, starsEarned, mode = "choice") {
      if (mode === "bonus") {
        return;
      }
      if (!this.save.completedLevels.includes(levelId)) {
        this.save.completedLevels.push(levelId);
        this.save.completedLevels.sort((a, b) => a - b);
      }
      this.stampEarnedDate(`chapter_${levelId}`);
      if (levelId === 11) {
        this.stampEarnedDate("badge_finale");
      }
      const prevStars = this.save.stars[levelId] ?? 0;
      if (starsEarned > prevStars) {
        this.save.stars[levelId] = starsEarned;
      }
      const totalStars = Object.values(this.save.stars).reduce((a, b) => a + b, 0);
      if (totalStars >= 15) {
        this.stampEarnedDate("badge_stars");
      }
      if (mode === "lock") {
        if (!this.save.lockCompletedLevels.includes(levelId)) {
          this.save.lockCompletedLevels.push(levelId);
          this.save.lockCompletedLevels.sort((a, b) => a - b);
        }
        this.stampEarnedDate("badge_lock");
        const prevLockStars = this.save.lockStars[levelId] ?? 0;
        if (starsEarned > prevLockStars) {
          this.save.lockStars[levelId] = starsEarned;
        }
      }
      if (mode === "cannon") {
        if (!this.save.cannonCompletedLevels.includes(levelId)) {
          this.save.cannonCompletedLevels.push(levelId);
          this.save.cannonCompletedLevels.sort((a, b) => a - b);
        }
        this.stampEarnedDate("badge_cannon");
        const prevCannonStars = this.save.cannonStars[levelId] ?? 0;
        if (starsEarned > prevCannonStars) {
          this.save.cannonStars[levelId] = starsEarned;
        }
      }
      this.recomputeUnlockedLevel();
      notifyMissionCompletedForBottle();
      this.syncSnapshotMeta();
      persistSaveData(this.save);
    }
    markBonusCompleted(levelId, elapsedSec, rewardCosmeticId) {
      if (!this.save.bonusCompletedLevels.includes(levelId)) {
        this.save.bonusCompletedLevels.push(levelId);
        this.save.bonusCompletedLevels.sort((a, b) => a - b);
      }
      this.stampEarnedDate("badge_bonus");
      const cleanSec = Math.max(1, Math.round(elapsedSec));
      const prevBest = this.save.bonusBestTimes[levelId];
      const isNewRecord = prevBest === void 0 || cleanSec < prevBest;
      if (isNewRecord) {
        this.save.bonusBestTimes[levelId] = cleanSec;
      }
      let newlyUnlockedReward = false;
      if (rewardCosmeticId) {
        const item = getCosmeticById(rewardCosmeticId);
        if (item && !this.isCosmeticOwned(item.id)) {
          this.save.ownedCosmetics.push(item.id);
          this.save.equippedCosmetics[item.slot] = item.id;
          newlyUnlockedReward = true;
        }
      }
      notifyMissionCompletedForBottle();
      this.syncSnapshotMeta();
      persistSaveData(this.save);
      return { newlyUnlockedReward, isNewRecord };
    }
    recordBottleCollected() {
      const prev = Number.isFinite(this.save.bottlesCollected) ? this.save.bottlesCollected : 0;
      this.save.bottlesCollected = prev + 1;
      this.stampEarnedDate("badge_bottle");
      this.syncSnapshotMeta();
      persistSaveData(this.save);
    }
    addBonusCoins(amount) {
      const clean = Math.max(0, Math.floor(Number.isFinite(amount) ? amount : 0));
      if (clean > 0) {
        this.save.totalCoins += clean;
        this.syncSnapshotMeta();
        persistSaveData(this.save);
      }
      return this.save.totalCoins;
    }
    deductCoins(amount) {
      const clean = Math.max(0, Math.floor(Number.isFinite(amount) ? amount : 0));
      if (clean === 0) return true;
      if (this.save.totalCoins < clean) return false;
      this.save.totalCoins -= clean;
      this.syncSnapshotMeta();
      persistSaveData(this.save);
      return true;
    }
    recomputeUnlockedLevel() {
      let unlocked = 1;
      for (let next = 2; next <= 10; next++) {
        if (this.isLevelCompleted(next - 1) && this.isCargoPurchased(next)) {
          unlocked = next;
        } else {
          break;
        }
      }
      if (unlocked === 10 && this.isLevelCompleted(10)) {
        unlocked = 11;
      }
      this.save.unlockedLevel = unlocked;
      this.snapshot.unlockedLevel = unlocked;
      return unlocked;
    }
    getNextCargoRequirement() {
      const unlocked = this.recomputeUnlockedLevel();
      if (unlocked >= 10) return null;
      if (!this.isLevelCompleted(unlocked)) return null;
      const nextLevelId = unlocked + 1;
      if (this.isCargoPurchased(nextLevelId)) return null;
      const cargo = getCargoForLevel(nextLevelId);
      if (!cargo) return null;
      const missingCoins = Math.max(0, cargo.price - this.save.totalCoins);
      return {
        nextLevelId,
        cargo,
        missingCoins,
        canAfford: this.save.totalCoins >= cargo.price
      };
    }
    purchaseCargo(nextLevelId) {
      const cargo = getCargoForLevel(nextLevelId);
      if (!cargo) return false;
      if (!this.isLevelCompleted(nextLevelId - 1)) return false;
      if (this.isCargoPurchased(nextLevelId)) return true;
      if (this.save.totalCoins < cargo.price) return false;
      this.save.totalCoins -= cargo.price;
      this.save.purchasedCargo.push(nextLevelId);
      this.save.purchasedCargo.sort((a, b) => a - b);
      this.recomputeUnlockedLevel();
      this.syncSnapshotMeta();
      persistSaveData(this.save);
      return true;
    }
    isCosmeticOwned(id) {
      return this.save.ownedCosmetics.includes(id);
    }
    isCosmeticEquipped(id) {
      const item = getCosmeticById(id);
      if (!item) return false;
      return this.save.equippedCosmetics[item.slot] === id;
    }
    purchaseCosmetic(id) {
      const item = getCosmeticById(id);
      if (!item) return false;
      if (item.bonusLevelId !== void 0) return false;
      if (this.isCosmeticOwned(id)) return true;
      if (this.save.totalCoins < item.price) return false;
      this.save.totalCoins -= item.price;
      this.save.ownedCosmetics.push(id);
      this.save.equippedCosmetics[item.slot] = id;
      this.syncSnapshotMeta();
      persistSaveData(this.save);
      return true;
    }
    toggleEquipCosmetic(id) {
      const item = getCosmeticById(id);
      if (!item || !this.isCosmeticOwned(id)) return false;
      if (this.save.equippedCosmetics[item.slot] === id) {
        delete this.save.equippedCosmetics[item.slot];
      } else {
        this.save.equippedCosmetics[item.slot] = id;
      }
      this.syncSnapshotMeta();
      persistSaveData(this.save);
      return true;
    }
  };
  var gameState = new GameRuntimeState();

  // src/cosmetics.ts
  var COSMETIC_ITEMS = [
    // Für Josefine
    {
      id: "j_feather_hat",
      target: "josefine",
      slot: "j_hat",
      name: "Prunk-Federhut",
      description: "Eine gro\xDFe rote Prunkfeder und Goldborte f\xFCr deinen Kapit\xE4nshut!",
      price: 80
    },
    {
      id: "j_gold_hat",
      target: "josefine",
      slot: "j_hat",
      name: "Gold-Kapit\xE4nshut",
      description: "Ein schimmernder goldener Dreispitz mit funkelndem Rubin-Anker!",
      price: 240
    },
    {
      id: "j_red_cape",
      target: "josefine",
      slot: "j_cape",
      name: "Roter Umhang",
      description: "Ein stolzer roter Piratenumhang mit goldener Schlie\xDFe.",
      price: 125
    },
    {
      id: "j_star_cape",
      target: "josefine",
      slot: "j_cape",
      name: "Sternen-Umhang",
      description: "Ein k\xF6nigsblauer Umhang voller leuchtender Goldsterne!",
      price: 260
    },
    {
      id: "j_spyglass",
      target: "josefine",
      slot: "j_hand",
      name: "Gold-Fernrohr",
      description: "Ein gl\xE4nzendes Messing-Fernrohr in Josefines Hand.",
      price: 100
    },
    {
      id: "j_compass",
      target: "josefine",
      slot: "j_hand",
      name: "Zauber-Kompass",
      description: "Ein magischer Goldkompass, der immer zum Schatz zeigt!",
      price: 170
    },
    {
      id: "j_gold_boots",
      target: "josefine",
      slot: "j_boots",
      name: "Kapit\xE4ns-Stiefel",
      description: "Schicke rote Stiefel mit Goldschnallen und passendem Goldg\xFCrtel!",
      price: 145
    },
    // Für Papagei Koko
    {
      id: "p_scarf",
      target: "parrot",
      slot: "p_scarf",
      name: "Buntes Halstuch",
      description: "Ein fr\xF6hliches rotes Piraten-Halstuch mit Punkten f\xFCr Koko!",
      price: 60
    },
    {
      id: "p_mini_hat",
      target: "parrot",
      slot: "p_hat",
      name: "Mini-Piratenhut",
      description: "Ein s\xFC\xDFer kleiner Piraten-Dreispitz f\xFCr Papagei Koko!",
      price: 90
    },
    {
      id: "p_eyepatch",
      target: "parrot",
      slot: "p_face",
      name: "Mini-Augenklappe",
      description: "Eine coole kleine Piraten-Augenklappe f\xFCr Koko!",
      price: 75
    },
    {
      id: "p_crown",
      target: "parrot",
      slot: "p_hat",
      name: "Goldene Krone",
      description: "Eine funkelnde kleine K\xF6nigskrone mit Edelstein f\xFCr Koko!",
      price: 190
    },
    {
      id: "p_gold_wings",
      target: "parrot",
      slot: "p_wings",
      name: "Schiller-Fl\xFCgel",
      description: "Goldene und t\xFCrkise Glitzerfedern an Kokos Fl\xFCgeln!",
      price: 220
    },
    // Exklusive Bonus-Insel Schätze (nur auf Bonus-Inseln gewinnbar!)
    {
      id: "j_star_bandana",
      target: "josefine",
      slot: "j_bandana",
      name: "Sternen-Bandana",
      description: "Funkelndes Nachtblau-Kopftuch mit Goldsternen! Nur auf Bonus-Insel 1.",
      price: 0,
      bonusLevelId: 1
    },
    {
      id: "p_shell_crown",
      target: "parrot",
      slot: "p_hat",
      name: "Muschel-Krone",
      description: "Schimmernde Perlen- und Muschelkrone f\xFCr Koko! Nur auf Bonus-Insel 2.",
      price: 0,
      bonusLevelId: 2
    },
    {
      id: "j_captain_scarf",
      target: "josefine",
      slot: "j_neck",
      name: "Kapit\xE4ns-Schal",
      description: "T\xFCrkis-goldener Seefahrer-Schal mit Wellenmuster! Nur auf Bonus-Insel 3.",
      price: 0,
      bonusLevelId: 3
    },
    {
      id: "j_glow_spyglass",
      target: "josefine",
      slot: "j_hand",
      name: "Leucht-Fernrohr",
      description: "Magisches Sonnenkristall-Fernrohr mit goldenem Glanz! Nur auf Bonus-Insel 4.",
      price: 0,
      bonusLevelId: 4
    },
    {
      id: "p_rainbow_feathers",
      target: "parrot",
      slot: "p_wings",
      name: "Regenbogen-Federn",
      description: "Pr\xE4chtige bunte Regenbogen-Fl\xFCgelfedern f\xFCr Koko! Nur auf Bonus-Insel 5.",
      price: 0,
      bonusLevelId: 5
    },
    {
      id: "p_coral_glasses",
      target: "parrot",
      slot: "p_face",
      name: "Sonnenbrille",
      description: "Coole goldene Seestern-Sonnenbrille f\xFCr Koko! Nur auf Bonus-Insel 6.",
      price: 0,
      bonusLevelId: 6
    },
    {
      id: "p_flower_lei",
      target: "parrot",
      slot: "p_scarf",
      name: "Bl\xFCten-Kette",
      description: "Fr\xF6hliche Tropenblumen-Kette f\xFCr Koko! Nur auf Bonus-Insel 7.",
      price: 0,
      bonusLevelId: 7
    },
    {
      id: "p_star_tail",
      target: "parrot",
      slot: "p_tail",
      name: "Sternen-Schweif",
      description: "Langer glitzernder Gold-Schweif f\xFCr Koko! Nur auf Bonus-Insel 8.",
      price: 0,
      bonusLevelId: 8
    },
    {
      id: "j_compass_amulet",
      target: "josefine",
      slot: "j_neck",
      name: "Kompass-Anh\xE4nger",
      description: "Leuchtender Goldkompass-Anh\xE4nger aus der Grotte! Nur auf Bonus-Insel 9.",
      price: 0,
      bonusLevelId: 9
    },
    {
      id: "j_rainbow_cape",
      target: "josefine",
      slot: "j_cape",
      name: "Regenbogen-Umhang",
      description: "Der sagenhafte Champions-Umhang vom Regenbogen-Atoll! Nur auf Bonus-Insel 10.",
      price: 0,
      bonusLevelId: 10
    },
    {
      id: "j_legend_crown",
      target: "josefine",
      slot: "j_hat",
      name: "Kronenschatz-Krone",
      description: "Die legend\xE4re goldene Piratenkrone der sieben Meere! Nur auf Bonus-Insel 11.",
      price: 0,
      bonusLevelId: 11
    }
  ];
  var COSMETIC_EN = {
    j_feather_hat: {
      name: "Plumed Captain Hat",
      description: "A big red feather plume and golden trim for your captain hat!"
    },
    j_gold_hat: {
      name: "Golden Captain Hat",
      description: "A gleaming golden tricorn hat with a sparkling ruby anchor!"
    },
    j_red_cape: {
      name: "Red Pirate Cape",
      description: "A proud red pirate cape with a golden clasp."
    },
    j_star_cape: {
      name: "Starlight Cape",
      description: "A royal-blue cape covered in glowing golden stars!"
    },
    j_spyglass: {
      name: "Golden Spyglass",
      description: "A gleaming brass spyglass in Josefine\u2019s hand."
    },
    j_compass: {
      name: "Magic Compass",
      description: "A magical golden compass that always points to treasure!"
    },
    j_gold_boots: {
      name: "Captain Boots",
      description: "Stylish red boots with gold buckles and a matching belt!"
    },
    p_scarf: {
      name: "Polka-Dot Scarf",
      description: "A cheerful red spotted pirate neckerchief for Koko!"
    },
    p_mini_hat: {
      name: "Mini Pirate Hat",
      description: "A cute little pirate tricorn hat for Parrot Koko!"
    },
    p_eyepatch: {
      name: "Mini Eyepatch",
      description: "A cool little pirate eyepatch for Koko!"
    },
    p_crown: {
      name: "Golden Crown",
      description: "A sparkling little royal crown with a gem for Koko!"
    },
    p_gold_wings: {
      name: "Shimmer Wings",
      description: "Golden and turquoise glitter feathers on Koko\u2019s wings!"
    },
    j_star_bandana: {
      name: "Star Bandana",
      description: "Sparkling midnight-blue bandana with golden stars! Only on Bonus Island 1."
    },
    p_shell_crown: {
      name: "Seashell Crown",
      description: "Shimmering pearl and shell crown for Koko! Only on Bonus Island 2."
    },
    j_captain_scarf: {
      name: "Captain Scarf",
      description: "Turquoise-and-gold sailor scarf with wave trim! Only on Bonus Island 3."
    },
    j_glow_spyglass: {
      name: "Glowing Spyglass",
      description: "Magical sun-crystal spyglass with a golden shine! Only on Bonus Island 4."
    },
    p_rainbow_feathers: {
      name: "Rainbow Feathers",
      description: "Magnificent colorful rainbow wing feathers for Koko! Only on Bonus Island 5."
    },
    p_coral_glasses: {
      name: "Cool Sunglasses",
      description: "Cool golden starfish sunglasses for Koko! Only on Bonus Island 6."
    },
    p_flower_lei: {
      name: "Flower Garland",
      description: "A cheerful tropical flower garland for Koko! Only on Bonus Island 7."
    },
    p_star_tail: {
      name: "Starry Tail",
      description: "A long glittering golden tail plume for Koko! Only on Bonus Island 8."
    },
    j_compass_amulet: {
      name: "Compass Amulet",
      description: "Glowing golden compass pendant from the grotto! Only on Bonus Island 9."
    },
    j_rainbow_cape: {
      name: "Rainbow Cape",
      description: "The legendary champions\u2019 cape from Rainbow Atoll! Only on Bonus Island 10."
    },
    j_legend_crown: {
      name: "Crown of the Seas",
      description: "The legendary golden pirate crown of the seven seas! Only on Bonus Island 11."
    }
  };
  function localizeCosmetic(item) {
    if (!isEnglish()) return item;
    const tr = COSMETIC_EN[item.id];
    return tr ? { ...item, name: tr.name, description: tr.description } : item;
  }
  function getCosmeticItems() {
    return isEnglish() ? COSMETIC_ITEMS.map(localizeCosmetic) : COSMETIC_ITEMS;
  }
  function getCosmeticById(id) {
    const found = COSMETIC_ITEMS.find((c) => c.id === id);
    return found ? localizeCosmetic(found) : void 0;
  }
  function getExclusiveCosmeticForBonusLevel(levelId) {
    const found = COSMETIC_ITEMS.find((c) => c.bonusLevelId === levelId);
    return found ? localizeCosmetic(found) : void 0;
  }
  function drawCosmeticIcon(gfx, itemId, size) {
    gfx.clear();
    const s = size / 64;
    const outline = 4528643;
    switch (itemId) {
      case "j_feather_hat": {
        gfx.lineStyle(2.5 * s, outline, 1);
        gfx.fillStyle(4860957, 1);
        gfx.fillEllipse(0, 8 * s, 46 * s, 16 * s);
        gfx.strokeEllipse(0, 8 * s, 46 * s, 16 * s);
        gfx.fillTriangle(-20 * s, 8 * s, 0, -14 * s, 20 * s, 8 * s);
        gfx.strokeTriangle(-20 * s, 8 * s, 0, -14 * s, 20 * s, 8 * s);
        gfx.lineStyle(2 * s, 16498468, 1);
        gfx.strokeEllipse(0, 8 * s, 42 * s, 12 * s);
        gfx.lineStyle(2 * s, outline, 1);
        gfx.fillStyle(15680580, 1);
        gfx.fillEllipse(14 * s, -12 * s, 18 * s, 8 * s);
        gfx.strokeEllipse(14 * s, -12 * s, 18 * s, 8 * s);
        gfx.fillStyle(16707722, 1);
        gfx.fillCircle(20 * s, -14 * s, 3.5 * s);
        break;
      }
      case "j_gold_hat": {
        gfx.lineStyle(2.5 * s, outline, 1);
        gfx.fillStyle(16096779, 1);
        gfx.fillEllipse(0, 10 * s, 48 * s, 16 * s);
        gfx.strokeEllipse(0, 10 * s, 48 * s, 16 * s);
        gfx.fillStyle(16498468, 1);
        gfx.fillTriangle(-21 * s, 9 * s, 0, -16 * s, 21 * s, 9 * s);
        gfx.strokeTriangle(-21 * s, 9 * s, 0, -16 * s, 21 * s, 9 * s);
        gfx.fillStyle(15680580, 1);
        gfx.fillCircle(0, -1 * s, 5.5 * s);
        gfx.strokeCircle(0, -1 * s, 5.5 * s);
        break;
      }
      case "j_red_cape": {
        gfx.lineStyle(2.5 * s, outline, 1);
        gfx.fillStyle(14427686, 1);
        gfx.fillTriangle(-12 * s, -18 * s, 12 * s, -18 * s, 22 * s, 20 * s);
        gfx.fillTriangle(-12 * s, -18 * s, -22 * s, 20 * s, 22 * s, 20 * s);
        gfx.strokeTriangle(-12 * s, -18 * s, 22 * s, 20 * s, -22 * s, 20 * s);
        gfx.fillStyle(16498468, 1);
        gfx.fillCircle(-8 * s, -16 * s, 4.5 * s);
        gfx.fillCircle(8 * s, -16 * s, 4.5 * s);
        gfx.strokeCircle(-8 * s, -16 * s, 4.5 * s);
        gfx.strokeCircle(8 * s, -16 * s, 4.5 * s);
        break;
      }
      case "j_star_cape": {
        gfx.lineStyle(2.5 * s, outline, 1);
        gfx.fillStyle(1920728, 1);
        gfx.fillTriangle(-12 * s, -18 * s, 12 * s, -18 * s, 22 * s, 20 * s);
        gfx.fillTriangle(-12 * s, -18 * s, -22 * s, 20 * s, 22 * s, 20 * s);
        gfx.strokeTriangle(-12 * s, -18 * s, 22 * s, 20 * s, -22 * s, 20 * s);
        gfx.fillStyle(16707722, 1);
        gfx.fillCircle(0, 2 * s, 5 * s);
        gfx.fillCircle(-9 * s, 11 * s, 3.2 * s);
        gfx.fillCircle(9 * s, 11 * s, 3.2 * s);
        break;
      }
      case "j_spyglass": {
        gfx.lineStyle(2.2 * s, outline, 1);
        gfx.fillStyle(16498468, 1);
        gfx.fillRoundedRect(-20 * s, -6 * s, 14 * s, 12 * s, 3 * s);
        gfx.strokeRoundedRect(-20 * s, -6 * s, 14 * s, 12 * s, 3 * s);
        gfx.fillStyle(9584654, 1);
        gfx.fillRoundedRect(-7 * s, -8 * s, 18 * s, 16 * s, 3 * s);
        gfx.strokeRoundedRect(-7 * s, -8 * s, 18 * s, 16 * s, 3 * s);
        gfx.fillStyle(16096779, 1);
        gfx.fillRoundedRect(10 * s, -10 * s, 10 * s, 20 * s, 3 * s);
        gfx.strokeRoundedRect(10 * s, -10 * s, 10 * s, 20 * s, 3 * s);
        gfx.fillStyle(8246268, 1);
        gfx.fillEllipse(19 * s, 0, 5 * s, 14 * s);
        break;
      }
      case "j_compass": {
        gfx.lineStyle(2.5 * s, outline, 1);
        gfx.fillStyle(16498468, 1);
        gfx.fillCircle(0, 2 * s, 18 * s);
        gfx.strokeCircle(0, 2 * s, 18 * s);
        gfx.fillStyle(14742270, 1);
        gfx.fillCircle(0, 2 * s, 12 * s);
        gfx.strokeCircle(0, 2 * s, 12 * s);
        gfx.fillStyle(15680580, 1);
        gfx.fillTriangle(0, -8 * s, -4 * s, 2 * s, 4 * s, 2 * s);
        gfx.fillStyle(165063, 1);
        gfx.fillTriangle(0, 12 * s, -4 * s, 2 * s, 4 * s, 2 * s);
        gfx.fillStyle(16498468, 1);
        gfx.strokeCircle(0, -18 * s, 4 * s);
        break;
      }
      case "j_gold_boots": {
        gfx.lineStyle(2.4 * s, outline, 1);
        gfx.fillStyle(14427686, 1);
        gfx.fillRoundedRect(-12 * s, -18 * s, 18 * s, 24 * s, 4 * s);
        gfx.fillRoundedRect(-12 * s, 4 * s, 28 * s, 13 * s, 5 * s);
        gfx.strokeRoundedRect(-12 * s, -18 * s, 18 * s, 24 * s, 4 * s);
        gfx.strokeRoundedRect(-12 * s, 4 * s, 28 * s, 13 * s, 5 * s);
        gfx.fillStyle(16498468, 1);
        gfx.fillRoundedRect(-14 * s, -18 * s, 22 * s, 7 * s, 3 * s);
        gfx.strokeRoundedRect(-14 * s, -18 * s, 22 * s, 7 * s, 3 * s);
        break;
      }
      case "p_scarf": {
        gfx.lineStyle(2.4 * s, outline, 1);
        gfx.fillStyle(15680580, 1);
        gfx.fillRoundedRect(-18 * s, -12 * s, 36 * s, 12 * s, 6 * s);
        gfx.strokeRoundedRect(-18 * s, -12 * s, 36 * s, 12 * s, 6 * s);
        gfx.fillTriangle(-10 * s, 0, 10 * s, 0, 0, 18 * s);
        gfx.strokeTriangle(-10 * s, 0, 10 * s, 0, 0, 18 * s);
        gfx.fillStyle(16777215, 1);
        gfx.fillCircle(-6 * s, -6 * s, 2.5 * s);
        gfx.fillCircle(6 * s, -6 * s, 2.5 * s);
        gfx.fillCircle(0, 6 * s, 2.5 * s);
        break;
      }
      case "p_mini_hat": {
        gfx.lineStyle(2.4 * s, outline, 1);
        gfx.fillStyle(1976635, 1);
        gfx.fillEllipse(0, 7 * s, 42 * s, 14 * s);
        gfx.strokeEllipse(0, 7 * s, 42 * s, 14 * s);
        gfx.fillTriangle(-17 * s, 6 * s, 0, -14 * s, 17 * s, 6 * s);
        gfx.strokeTriangle(-17 * s, 6 * s, 0, -14 * s, 17 * s, 6 * s);
        gfx.fillStyle(16707722, 1);
        gfx.fillCircle(0, -1 * s, 4 * s);
        break;
      }
      case "p_eyepatch": {
        gfx.lineStyle(2.5 * s, outline, 1);
        gfx.beginPath();
        gfx.moveTo(-20 * s, -8 * s);
        gfx.lineTo(20 * s, 4 * s);
        gfx.strokePath();
        gfx.fillStyle(1976635, 1);
        gfx.fillCircle(0, -1 * s, 12 * s);
        gfx.strokeCircle(0, -1 * s, 12 * s);
        gfx.fillStyle(16498468, 1);
        gfx.fillCircle(0, -1 * s, 3 * s);
        break;
      }
      case "p_crown": {
        gfx.lineStyle(2.4 * s, outline, 1);
        gfx.fillStyle(16498468, 1);
        gfx.fillRect(-16 * s, 0, 32 * s, 12 * s);
        gfx.fillTriangle(-16 * s, 0, -10 * s, -15 * s, -4 * s, 0);
        gfx.fillTriangle(-6 * s, 0, 0, -18 * s, 6 * s, 0);
        gfx.fillTriangle(4 * s, 0, 10 * s, -15 * s, 16 * s, 0);
        gfx.strokeRect(-16 * s, 0, 32 * s, 12 * s);
        gfx.fillStyle(15680580, 1);
        gfx.fillCircle(0, 6 * s, 3.5 * s);
        break;
      }
      case "p_gold_wings": {
        gfx.lineStyle(2.2 * s, outline, 1);
        gfx.fillStyle(16498468, 1);
        gfx.fillEllipse(-4 * s, -6 * s, 28 * s, 14 * s);
        gfx.strokeEllipse(-4 * s, -6 * s, 28 * s, 14 * s);
        gfx.fillStyle(440020, 1);
        gfx.fillEllipse(-2 * s, 3 * s, 24 * s, 12 * s);
        gfx.strokeEllipse(-2 * s, 3 * s, 24 * s, 12 * s);
        gfx.fillStyle(16007006, 1);
        gfx.fillEllipse(0, 11 * s, 18 * s, 9 * s);
        gfx.strokeEllipse(0, 11 * s, 18 * s, 9 * s);
        break;
      }
      case "j_star_bandana": {
        gfx.lineStyle(2.4 * s, outline, 1);
        gfx.fillStyle(1920728, 1);
        gfx.fillRoundedRect(-20 * s, -12 * s, 40 * s, 16 * s, 7 * s);
        gfx.strokeRoundedRect(-20 * s, -12 * s, 40 * s, 16 * s, 7 * s);
        gfx.fillTriangle(-16 * s, 2 * s, -24 * s, 16 * s, -6 * s, 12 * s);
        gfx.strokeTriangle(-16 * s, 2 * s, -24 * s, 16 * s, -6 * s, 12 * s);
        gfx.fillStyle(16707722, 1);
        gfx.fillCircle(-6 * s, -4 * s, 3.2 * s);
        gfx.fillCircle(6 * s, -5 * s, 4 * s);
        gfx.fillCircle(14 * s, -2 * s, 2.5 * s);
        break;
      }
      case "p_shell_crown": {
        gfx.lineStyle(2.3 * s, outline, 1);
        gfx.fillStyle(16020150, 1);
        gfx.fillEllipse(-10 * s, 2 * s, 14 * s, 18 * s);
        gfx.strokeEllipse(-10 * s, 2 * s, 14 * s, 18 * s);
        gfx.fillEllipse(10 * s, 2 * s, 14 * s, 18 * s);
        gfx.strokeEllipse(10 * s, 2 * s, 14 * s, 18 * s);
        gfx.fillStyle(16498468, 1);
        gfx.fillEllipse(0, -3 * s, 18 * s, 24 * s);
        gfx.strokeEllipse(0, -3 * s, 18 * s, 24 * s);
        gfx.fillStyle(16777215, 1);
        gfx.fillCircle(0, 4 * s, 5 * s);
        gfx.strokeCircle(0, 4 * s, 5 * s);
        break;
      }
      case "j_captain_scarf": {
        gfx.lineStyle(2.3 * s, outline, 1);
        gfx.fillStyle(440020, 1);
        gfx.fillRoundedRect(-18 * s, -12 * s, 36 * s, 12 * s, 6 * s);
        gfx.strokeRoundedRect(-18 * s, -12 * s, 36 * s, 12 * s, 6 * s);
        gfx.fillRoundedRect(-7 * s, -2 * s, 14 * s, 20 * s, 5 * s);
        gfx.strokeRoundedRect(-7 * s, -2 * s, 14 * s, 20 * s, 5 * s);
        gfx.lineStyle(2 * s, 16707722, 1);
        gfx.beginPath();
        gfx.moveTo(-12 * s, -6 * s);
        gfx.lineTo(12 * s, -6 * s);
        gfx.strokePath();
        break;
      }
      case "j_glow_spyglass": {
        gfx.lineStyle(2.2 * s, outline, 1);
        gfx.fillStyle(16707722, 0.45);
        gfx.fillCircle(14 * s, 0, 14 * s);
        gfx.fillStyle(16498468, 1);
        gfx.fillRoundedRect(-20 * s, -6 * s, 14 * s, 12 * s, 3 * s);
        gfx.strokeRoundedRect(-20 * s, -6 * s, 14 * s, 12 * s, 3 * s);
        gfx.fillStyle(165063, 1);
        gfx.fillRoundedRect(-7 * s, -8 * s, 18 * s, 16 * s, 3 * s);
        gfx.strokeRoundedRect(-7 * s, -8 * s, 18 * s, 16 * s, 3 * s);
        gfx.fillStyle(16707722, 1);
        gfx.fillRoundedRect(10 * s, -10 * s, 10 * s, 20 * s, 4 * s);
        gfx.strokeRoundedRect(10 * s, -10 * s, 10 * s, 20 * s, 4 * s);
        break;
      }
      case "p_rainbow_feathers": {
        gfx.lineStyle(2 * s, outline, 1);
        const cols = [15680580, 16096779, 2278750, 3900150, 11032055];
        cols.forEach((c, idx) => {
          gfx.fillStyle(c, 1);
          gfx.fillEllipse((-6 + idx * 3) * s, (-10 + idx * 5) * s, 26 * s, 9 * s);
          gfx.strokeEllipse((-6 + idx * 3) * s, (-10 + idx * 5) * s, 26 * s, 9 * s);
        });
        break;
      }
      case "p_coral_glasses": {
        gfx.lineStyle(2.3 * s, outline, 1);
        gfx.fillStyle(16498468, 1);
        gfx.fillCircle(-10 * s, 0, 10 * s);
        gfx.fillCircle(10 * s, 0, 10 * s);
        gfx.strokeCircle(-10 * s, 0, 10 * s);
        gfx.strokeCircle(10 * s, 0, 10 * s);
        gfx.fillStyle(3718648, 1);
        gfx.fillCircle(-10 * s, 0, 6.5 * s);
        gfx.fillCircle(10 * s, 0, 6.5 * s);
        gfx.fillStyle(16498468, 1);
        gfx.fillRect(-3 * s, -2 * s, 6 * s, 4 * s);
        break;
      }
      case "p_flower_lei": {
        gfx.lineStyle(2 * s, outline, 1);
        const petals = [
          { x: -12, y: -4, c: 16007006 },
          { x: 0, y: 4, c: 16498468 },
          { x: 12, y: -4, c: 440020 },
          { x: -6, y: 10, c: 11032055 },
          { x: 6, y: 10, c: 2278750 }
        ];
        for (const p of petals) {
          gfx.fillStyle(p.c, 1);
          gfx.fillCircle(p.x * s, p.y * s, 6.5 * s);
          gfx.strokeCircle(p.x * s, p.y * s, 6.5 * s);
          gfx.fillStyle(16707722, 1);
          gfx.fillCircle(p.x * s, p.y * s, 2.2 * s);
        }
        break;
      }
      case "p_star_tail": {
        gfx.lineStyle(2.1 * s, outline, 1);
        gfx.fillStyle(16498468, 1);
        gfx.fillTriangle(8 * s, -16 * s, -16 * s, 6 * s, -6 * s, 14 * s);
        gfx.strokeTriangle(8 * s, -16 * s, -16 * s, 6 * s, -6 * s, 14 * s);
        gfx.fillStyle(440020, 1);
        gfx.fillTriangle(12 * s, -8 * s, -8 * s, 16 * s, 4 * s, 20 * s);
        gfx.strokeTriangle(12 * s, -8 * s, -8 * s, 16 * s, 4 * s, 20 * s);
        gfx.fillStyle(16707722, 1);
        gfx.fillCircle(-12 * s, 12 * s, 4.5 * s);
        break;
      }
      case "j_compass_amulet": {
        gfx.lineStyle(2.2 * s, 16498468, 1);
        gfx.beginPath();
        gfx.arc(0, -8 * s, 14 * s, Math.PI * 0.9, Math.PI * 0.1, true);
        gfx.strokePath();
        gfx.lineStyle(2.4 * s, outline, 1);
        gfx.fillStyle(16498468, 1);
        gfx.fillCircle(0, 6 * s, 14 * s);
        gfx.strokeCircle(0, 6 * s, 14 * s);
        gfx.fillStyle(8246268, 1);
        gfx.fillCircle(0, 6 * s, 8.5 * s);
        gfx.fillStyle(15680580, 1);
        gfx.fillTriangle(0, -1 * s, -3 * s, 6 * s, 3 * s, 6 * s);
        break;
      }
      case "j_rainbow_cape": {
        gfx.lineStyle(2.4 * s, outline, 1);
        gfx.fillStyle(15680580, 1);
        gfx.fillTriangle(-12 * s, -18 * s, 12 * s, -18 * s, 22 * s, 20 * s);
        gfx.fillTriangle(-12 * s, -18 * s, -22 * s, 20 * s, 22 * s, 20 * s);
        gfx.fillStyle(16096779, 1);
        gfx.fillRect(-14 * s, -6 * s, 28 * s, 8 * s);
        gfx.fillStyle(2278750, 1);
        gfx.fillRect(-17 * s, 2 * s, 34 * s, 8 * s);
        gfx.fillStyle(3900150, 1);
        gfx.fillRect(-20 * s, 10 * s, 40 * s, 8 * s);
        gfx.strokeTriangle(-12 * s, -18 * s, 22 * s, 20 * s, -22 * s, 20 * s);
        gfx.fillStyle(16707722, 1);
        gfx.fillCircle(-9 * s, -16 * s, 4 * s);
        gfx.fillCircle(9 * s, -16 * s, 4 * s);
        break;
      }
      case "j_legend_crown": {
        gfx.lineStyle(2.4 * s, outline, 1);
        gfx.fillStyle(16498468, 1);
        gfx.fillRoundedRect(-20 * s, 0, 40 * s, 14 * s, 4 * s);
        gfx.fillTriangle(-20 * s, 2 * s, -15 * s, -16 * s, -6 * s, 2 * s);
        gfx.fillTriangle(-8 * s, 2 * s, 0, -20 * s, 8 * s, 2 * s);
        gfx.fillTriangle(6 * s, 2 * s, 15 * s, -16 * s, 20 * s, 2 * s);
        gfx.strokeRoundedRect(-20 * s, 0, 40 * s, 14 * s, 4 * s);
        gfx.fillStyle(15680580, 1);
        gfx.fillCircle(0, 7 * s, 4.5 * s);
        gfx.fillStyle(3718648, 1);
        gfx.fillCircle(-11 * s, 7 * s, 3 * s);
        gfx.fillCircle(11 * s, 7 * s, 3 * s);
        gfx.fillStyle(16707722, 1);
        gfx.fillCircle(0, -20 * s, 3.2 * s);
        break;
      }
    }
  }
  var JosefineVisual = class {
    container;
    sprite;
    backGfx;
    frontGfx;
    mode;
    anchorBottom;
    constructor(scene, x, y, opts) {
      this.mode = opts.mode;
      this.anchorBottom = opts.anchorBottom ?? opts.mode === "animated";
      this.container = scene.add.container(x, y);
      if (opts.depth !== void 0) {
        this.container.setDepth(opts.depth);
      }
      this.backGfx = scene.add.graphics();
      this.frontGfx = scene.add.graphics();
      if (this.mode === "animated") {
        const sp = scene.add.sprite(0, 0, "josefine_cheer_sheet");
        sp.setOrigin(0.5, this.anchorBottom ? 1 : 0.5);
        sp.play("josefine_cheer");
        this.sprite = sp;
        const offsetY = this.anchorBottom ? -17 : 256 - 17;
        this.backGfx.setPosition(-15, offsetY).setScale(0.76);
        this.frontGfx.setPosition(-15, offsetY).setScale(0.76);
      } else {
        const img = scene.add.image(0, 0, "josefine");
        img.setOrigin(0.5, this.anchorBottom ? 1 : 0.5);
        this.sprite = img;
        const offsetY = this.anchorBottom ? 0 : 256;
        this.backGfx.setPosition(0, offsetY);
        this.frontGfx.setPosition(0, offsetY);
      }
      this.container.add([this.backGfx, this.sprite, this.frontGfx]);
      this.refreshEquipment();
    }
    setPosition(x, y) {
      this.container.setPosition(x, y);
      return this;
    }
    setScale(scale) {
      this.container.setScale(scale);
      return this;
    }
    setDisplaySize(w, h) {
      const s = Math.min(w, h) / 512;
      this.container.setScale(s);
      return this;
    }
    setVisible(v) {
      this.container.setVisible(v);
      return this;
    }
    setDepth(d) {
      this.container.setDepth(d);
      return this;
    }
    /**
     * Draws all equipped items for Josefine & Koko in 512x512 bottom-center coordinates
     * where (0, 0) is bottom-center of josefine.png and (0, -512) is top-center.
     */
    refreshEquipment(overrideEquipped) {
      const eq = overrideEquipped ?? gameState.save.equippedCosmetics ?? {};
      this.backGfx.clear();
      this.frontGfx.clear();
      const outline = 4528643;
      if (eq.j_cape === "j_red_cape" || eq.j_cape === "j_star_cape" || eq.j_cape === "j_rainbow_cape") {
        const isStar = eq.j_cape === "j_star_cape";
        const isRainbow = eq.j_cape === "j_rainbow_cape";
        const fill = isRainbow ? 15680580 : isStar ? 1920728 : 14427686;
        const trim = isRainbow || isStar ? 16707722 : 16498468;
        this.backGfx.lineStyle(5, outline, 1);
        this.backGfx.fillStyle(fill, 1);
        this.backGfx.beginPath();
        this.backGfx.moveTo(-62, -308);
        this.backGfx.lineTo(62, -308);
        this.backGfx.lineTo(134, -84);
        this.backGfx.lineTo(54, -68);
        this.backGfx.lineTo(0, -76);
        this.backGfx.lineTo(-54, -68);
        this.backGfx.lineTo(-134, -84);
        this.backGfx.closePath();
        this.backGfx.fillPath();
        if (isRainbow) {
          const bands = [
            { y0: -252, h: 40, col: 16096779, w0: 80, w1: 96 },
            { y0: -212, h: 42, col: 2278750, w0: 96, w1: 110 },
            { y0: -170, h: 44, col: 3900150, w0: 110, w1: 122 },
            { y0: -126, h: 46, col: 11032055, w0: 122, w1: 132 }
          ];
          for (const b of bands) {
            this.backGfx.fillStyle(b.col, 0.95);
            this.backGfx.beginPath();
            this.backGfx.moveTo(-b.w0, b.y0);
            this.backGfx.lineTo(b.w0, b.y0);
            this.backGfx.lineTo(b.w1, b.y0 + b.h);
            this.backGfx.lineTo(-b.w1, b.y0 + b.h);
            this.backGfx.closePath();
            this.backGfx.fillPath();
          }
        }
        this.backGfx.beginPath();
        this.backGfx.moveTo(-62, -308);
        this.backGfx.lineTo(62, -308);
        this.backGfx.lineTo(134, -84);
        this.backGfx.lineTo(54, -68);
        this.backGfx.lineTo(0, -76);
        this.backGfx.lineTo(-54, -68);
        this.backGfx.lineTo(-134, -84);
        this.backGfx.closePath();
        this.backGfx.strokePath();
        this.backGfx.lineStyle(4, trim, 0.9);
        this.backGfx.beginPath();
        this.backGfx.moveTo(-124, -92);
        this.backGfx.lineTo(-52, -77);
        this.backGfx.lineTo(0, -84);
        this.backGfx.lineTo(52, -77);
        this.backGfx.lineTo(124, -92);
        this.backGfx.strokePath();
        if (isStar || isRainbow) {
          this.backGfx.fillStyle(16707722, 1);
          const starSpots = [
            [-88, -125],
            [92, -128],
            [-75, -185],
            [82, -190],
            [-98, -98],
            [102, -100]
          ];
          for (const [sx, sy] of starSpots) {
            this.backGfx.fillCircle(sx, sy, 6);
          }
        }
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillCircle(-48, -300, 9);
        this.frontGfx.fillCircle(48, -300, 9);
        this.frontGfx.strokeCircle(-48, -300, 9);
        this.frontGfx.strokeCircle(48, -300, 9);
      }
      if (eq.j_boots === "j_gold_boots") {
        this.frontGfx.lineStyle(4, outline, 1);
        this.frontGfx.fillStyle(8138002, 1);
        this.frontGfx.fillRoundedRect(-56, -196, 112, 18, 6);
        this.frontGfx.strokeRoundedRect(-56, -196, 112, 18, 6);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillRoundedRect(-14, -199, 28, 24, 5);
        this.frontGfx.strokeRoundedRect(-14, -199, 28, 24, 5);
        this.frontGfx.fillStyle(8138002, 1);
        this.frontGfx.fillRect(-6, -192, 12, 10);
        for (const bx of [-36, 40]) {
          this.frontGfx.fillStyle(14427686, 1);
          this.frontGfx.fillRoundedRect(bx - 28, -96, 56, 32, 8);
          this.frontGfx.strokeRoundedRect(bx - 28, -96, 56, 32, 8);
          this.frontGfx.fillStyle(16498468, 1);
          this.frontGfx.fillRoundedRect(bx - 30, -98, 60, 12, 5);
          this.frontGfx.strokeRoundedRect(bx - 30, -98, 60, 12, 5);
          this.frontGfx.fillStyle(16707722, 1);
          this.frontGfx.fillRoundedRect(bx - 11, -54, 22, 14, 4);
          this.frontGfx.strokeRoundedRect(bx - 11, -54, 22, 14, 4);
        }
      }
      if (eq.j_neck === "j_captain_scarf") {
        this.frontGfx.lineStyle(4, outline, 1);
        this.frontGfx.fillStyle(440020, 1);
        this.frontGfx.fillRoundedRect(-38, -304, 76, 22, 10);
        this.frontGfx.strokeRoundedRect(-38, -304, 76, 22, 10);
        this.frontGfx.fillTriangle(-14, -284, 16, -284, 4, -238);
        this.frontGfx.strokeTriangle(-14, -284, 16, -284, 4, -238);
        this.frontGfx.fillStyle(16707722, 1);
        this.frontGfx.fillCircle(1, -278, 7);
        this.frontGfx.strokeCircle(1, -278, 7);
      } else if (eq.j_neck === "j_compass_amulet") {
        this.frontGfx.lineStyle(4, 16498468, 1);
        this.frontGfx.beginPath();
        this.frontGfx.arc(0, -296, 28, 0.25, Math.PI - 0.25);
        this.frontGfx.strokePath();
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(16707722, 0.35);
        this.frontGfx.fillCircle(0, -254, 24);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillCircle(0, -254, 16);
        this.frontGfx.strokeCircle(0, -254, 16);
        this.frontGfx.fillStyle(3718648, 1);
        this.frontGfx.fillCircle(0, -254, 10);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillTriangle(0, -262, -3.5, -254, 3.5, -254);
      }
      if (eq.j_hand === "j_spyglass" || eq.j_hand === "j_glow_spyglass") {
        const isGlow = eq.j_hand === "j_glow_spyglass";
        if (isGlow) {
          this.frontGfx.fillStyle(16707722, 0.42);
          this.frontGfx.fillCircle(146, -206, 24);
        }
        this.frontGfx.lineStyle(4, outline, 1);
        this.frontGfx.fillStyle(isGlow ? 165063 : 9584654, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(86, -172);
        this.frontGfx.lineTo(138, -212);
        this.frontGfx.lineTo(150, -196);
        this.frontGfx.lineTo(98, -156);
        this.frontGfx.closePath();
        this.frontGfx.fillPath();
        this.frontGfx.strokePath();
        this.frontGfx.fillStyle(isGlow ? 16707722 : 16498468, 1);
        this.frontGfx.fillCircle(144, -204, 11);
        this.frontGfx.strokeCircle(144, -204, 11);
        this.frontGfx.fillStyle(isGlow ? 3718648 : 8246268, 1);
        this.frontGfx.fillCircle(146, -206, 6);
      } else if (eq.j_hand === "j_compass") {
        this.frontGfx.lineStyle(4, outline, 1);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillCircle(104, -165, 24);
        this.frontGfx.strokeCircle(104, -165, 24);
        this.frontGfx.fillStyle(14742270, 1);
        this.frontGfx.fillCircle(104, -165, 16);
        this.frontGfx.strokeCircle(104, -165, 16);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillTriangle(104, -178, 99, -165, 109, -165);
        this.frontGfx.fillStyle(165063, 1);
        this.frontGfx.fillTriangle(104, -152, 99, -165, 109, -165);
      }
      if (eq.j_bandana === "j_star_bandana") {
        this.frontGfx.lineStyle(4, outline, 1);
        this.frontGfx.fillStyle(1920728, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(-76, -396);
        this.frontGfx.lineTo(0, -418);
        this.frontGfx.lineTo(76, -396);
        this.frontGfx.lineTo(72, -376);
        this.frontGfx.lineTo(0, -394);
        this.frontGfx.lineTo(-72, -376);
        this.frontGfx.closePath();
        this.frontGfx.fillPath();
        this.frontGfx.strokePath();
        this.frontGfx.fillTriangle(-74, -384, -104, -366, -78, -352);
        this.frontGfx.strokeTriangle(-74, -384, -104, -366, -78, -352);
        this.frontGfx.fillStyle(16707722, 1);
        this.frontGfx.fillCircle(-36, -396, 5.5);
        this.frontGfx.fillCircle(0, -406, 7);
        this.frontGfx.fillCircle(36, -396, 5.5);
      }
      if (eq.j_hat === "j_feather_hat") {
        this.frontGfx.lineStyle(5, 16498468, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(-104, -412);
        this.frontGfx.lineTo(0, -496);
        this.frontGfx.lineTo(104, -412);
        this.frontGfx.strokePath();
        this.frontGfx.lineStyle(4, outline, 1);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(58, -455);
        this.frontGfx.lineTo(118, -504);
        this.frontGfx.lineTo(148, -488);
        this.frontGfx.lineTo(112, -450);
        this.frontGfx.closePath();
        this.frontGfx.fillPath();
        this.frontGfx.strokePath();
        this.frontGfx.fillStyle(16707722, 1);
        this.frontGfx.fillCircle(122, -488, 10);
        this.frontGfx.strokeCircle(122, -488, 10);
      } else if (eq.j_hat === "j_gold_hat") {
        this.frontGfx.lineStyle(4.5, outline, 1);
        this.frontGfx.fillStyle(16498468, 0.96);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(-112, -408);
        this.frontGfx.lineTo(-42, -478);
        this.frontGfx.lineTo(0, -504);
        this.frontGfx.lineTo(42, -478);
        this.frontGfx.lineTo(112, -408);
        this.frontGfx.lineTo(68, -396);
        this.frontGfx.lineTo(0, -418);
        this.frontGfx.lineTo(-68, -396);
        this.frontGfx.closePath();
        this.frontGfx.fillPath();
        this.frontGfx.strokePath();
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillCircle(0, -452, 14);
        this.frontGfx.strokeCircle(0, -452, 14);
        this.frontGfx.fillStyle(16698058, 1);
        this.frontGfx.fillCircle(-4, -456, 4);
      } else if (eq.j_hat === "j_legend_crown") {
        this.frontGfx.lineStyle(4.5, outline, 1);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillRoundedRect(-64, -490, 128, 34, 8);
        this.frontGfx.fillTriangle(-64, -482, -52, -534, -20, -482);
        this.frontGfx.fillTriangle(-26, -482, 0, -548, 26, -482);
        this.frontGfx.fillTriangle(20, -482, 52, -534, 64, -482);
        this.frontGfx.strokeRoundedRect(-64, -490, 128, 34, 8);
        this.frontGfx.strokeTriangle(-64, -482, -52, -534, -20, -482);
        this.frontGfx.strokeTriangle(-26, -482, 0, -548, 26, -482);
        this.frontGfx.strokeTriangle(20, -482, 52, -534, 64, -482);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillCircle(0, -473, 10);
        this.frontGfx.strokeCircle(0, -473, 10);
        this.frontGfx.fillStyle(3718648, 1);
        this.frontGfx.fillCircle(-36, -473, 7);
        this.frontGfx.strokeCircle(-36, -473, 7);
        this.frontGfx.fillCircle(36, -473, 7);
        this.frontGfx.strokeCircle(36, -473, 7);
        this.frontGfx.fillStyle(16707722, 1);
        this.frontGfx.fillCircle(0, -548, 7);
        this.frontGfx.strokeCircle(0, -548, 7);
      }
      if (eq.p_tail === "p_star_tail") {
        this.frontGfx.lineStyle(3, outline, 1);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillTriangle(62, -264, 34, -220, 50, -214);
        this.frontGfx.strokeTriangle(62, -264, 34, -220, 50, -214);
        this.frontGfx.fillStyle(440020, 1);
        this.frontGfx.fillTriangle(68, -262, 52, -210, 68, -212);
        this.frontGfx.strokeTriangle(68, -262, 52, -210, 68, -212);
        this.frontGfx.fillStyle(16707722, 1);
        this.frontGfx.fillCircle(44, -218, 5);
        this.frontGfx.fillCircle(60, -212, 4.5);
      }
      if (eq.p_wings === "p_gold_wings") {
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillEllipse(76, -298, 36, 18);
        this.frontGfx.strokeEllipse(76, -298, 36, 18);
        this.frontGfx.fillStyle(440020, 1);
        this.frontGfx.fillEllipse(74, -284, 30, 14);
        this.frontGfx.strokeEllipse(74, -284, 30, 14);
        this.frontGfx.fillStyle(16007006, 1);
        this.frontGfx.fillEllipse(74, -272, 22, 11);
        this.frontGfx.strokeEllipse(74, -272, 22, 11);
      } else if (eq.p_wings === "p_rainbow_feathers") {
        this.frontGfx.lineStyle(3, outline, 1);
        const rCols = [15680580, 16498468, 2278750, 3900150, 11032055];
        rCols.forEach((c, idx) => {
          this.frontGfx.fillStyle(c, 1);
          this.frontGfx.fillEllipse(76 - idx * 1.5, -304 + idx * 8, 34 - idx * 3, 12);
          this.frontGfx.strokeEllipse(76 - idx * 1.5, -304 + idx * 8, 34 - idx * 3, 12);
        });
      }
      if (eq.p_scarf === "p_scarf") {
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillRoundedRect(68, -322, 34, 12, 5);
        this.frontGfx.strokeRoundedRect(68, -322, 34, 12, 5);
        this.frontGfx.fillTriangle(76, -312, 94, -312, 86, -294);
        this.frontGfx.strokeTriangle(76, -312, 94, -312, 86, -294);
        this.frontGfx.fillStyle(16777215, 1);
        this.frontGfx.fillCircle(85, -307, 3);
      } else if (eq.p_scarf === "p_flower_lei") {
        this.frontGfx.lineStyle(2.5, outline, 1);
        const flowers = [
          { x: 74, y: -316, c: 16007006 },
          { x: 84, y: -312, c: 16498468 },
          { x: 94, y: -315, c: 440020 },
          { x: 89, y: -304, c: 11032055 }
        ];
        for (const f of flowers) {
          this.frontGfx.fillStyle(f.c, 1);
          this.frontGfx.fillCircle(f.x, f.y, 7);
          this.frontGfx.strokeCircle(f.x, f.y, 7);
          this.frontGfx.fillStyle(16707722, 1);
          this.frontGfx.fillCircle(f.x, f.y, 2.5);
        }
      }
      if (eq.p_face === "p_eyepatch") {
        this.frontGfx.lineStyle(3, outline, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(74, -346);
        this.frontGfx.lineTo(108, -334);
        this.frontGfx.strokePath();
        this.frontGfx.fillStyle(1976635, 1);
        this.frontGfx.fillCircle(96, -338, 9);
        this.frontGfx.strokeCircle(96, -338, 9);
      } else if (eq.p_face === "p_coral_glasses") {
        this.frontGfx.lineStyle(3, outline, 1);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillCircle(88, -339, 9);
        this.frontGfx.fillCircle(103, -338, 9);
        this.frontGfx.strokeCircle(88, -339, 9);
        this.frontGfx.strokeCircle(103, -338, 9);
        this.frontGfx.fillStyle(3718648, 1);
        this.frontGfx.fillCircle(88, -339, 6);
        this.frontGfx.fillCircle(103, -338, 6);
      }
      if (eq.p_hat === "p_mini_hat") {
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(1976635, 1);
        this.frontGfx.fillEllipse(92, -356, 42, 14);
        this.frontGfx.strokeEllipse(92, -356, 42, 14);
        this.frontGfx.fillTriangle(74, -357, 92, -378, 110, -357);
        this.frontGfx.strokeTriangle(74, -357, 92, -378, 110, -357);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillCircle(92, -364, 4);
      } else if (eq.p_hat === "p_crown") {
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillRect(77, -368, 30, 12);
        this.frontGfx.fillTriangle(77, -368, 82, -382, 88, -368);
        this.frontGfx.fillTriangle(86, -368, 92, -386, 98, -368);
        this.frontGfx.fillTriangle(96, -368, 102, -382, 107, -368);
        this.frontGfx.strokeRect(77, -368, 30, 12);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillCircle(92, -362, 3.5);
      } else if (eq.p_hat === "p_shell_crown") {
        this.frontGfx.lineStyle(3, outline, 1);
        this.frontGfx.fillStyle(16020150, 1);
        this.frontGfx.fillEllipse(81, -362, 14, 18);
        this.frontGfx.strokeEllipse(81, -362, 14, 18);
        this.frontGfx.fillEllipse(103, -362, 14, 18);
        this.frontGfx.strokeEllipse(103, -362, 14, 18);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillEllipse(92, -366, 18, 22);
        this.frontGfx.strokeEllipse(92, -366, 18, 22);
        this.frontGfx.fillStyle(16777215, 1);
        this.frontGfx.fillCircle(92, -361, 5);
        this.frontGfx.strokeCircle(92, -361, 5);
      }
    }
  };

  // src/platform.ts
  var SAVE_KEY = "piraten_malreihe_save_v1";
  var PROFILES_KEY = "piraten_malreihe_profiles_v1";
  var AUDIO_KEY = "piraten_malreihe_audio_v1";
  var LANG_KEY = "piraten_malreihe_lang_v1";
  var DEFAULT_PROFILE_NAME = DEFAULT_PIRATE_NAME;
  var memoryFallback = /* @__PURE__ */ new Map();
  var VALID_SLOTS = /* @__PURE__ */ new Set([
    "j_hat",
    "j_bandana",
    "j_neck",
    "j_cape",
    "j_hand",
    "j_boots",
    "p_hat",
    "p_scarf",
    "p_face",
    "p_wings",
    "p_tail"
  ]);
  var DEFAULT_SAVE = {
    schemaVersion: 7,
    unlockedLevel: 1,
    completedLevels: [],
    purchasedCargo: [],
    stars: {},
    lockCompletedLevels: [],
    lockStars: {},
    cannonCompletedLevels: [],
    cannonStars: {},
    bonusCompletedLevels: [],
    bonusBestTimes: {},
    totalCoins: 0,
    pirateName: DEFAULT_PIRATE_NAME,
    muted: false,
    musicMuted: false,
    sfxMuted: false,
    ttsEnabled: false,
    ownedCosmetics: [],
    equippedCosmetics: {},
    bottlesCollected: 0,
    earnedDates: {},
    unlockedDivisionMissions: [],
    completedDivisionMissions: [],
    divisionStars: {}
  };
  var profilesBundle = {
    schemaVersion: 1,
    activeProfileId: "pirat_1",
    profiles: [
      {
        id: "pirat_1",
        name: DEFAULT_PROFILE_NAME,
        updatedAt: Date.now(),
        save: structuredClone(DEFAULT_SAVE)
      }
    ],
    musicMuted: false,
    sfxMuted: false,
    ttsEnabled: false
  };
  function sanitizeProfileName(raw) {
    if (typeof raw !== "string") return DEFAULT_PROFILE_NAME;
    const cleaned = raw.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 22);
    return cleaned.length > 0 ? cleaned : DEFAULT_PROFILE_NAME;
  }
  function sanitizeSave(raw) {
    if (!raw || typeof raw !== "object") {
      return structuredClone(DEFAULT_SAVE);
    }
    const obj = raw;
    const unlockedRaw = Number(obj.unlockedLevel);
    let unlockedLevel = Number.isFinite(unlockedRaw) && unlockedRaw >= 1 && unlockedRaw <= 11 ? Math.floor(unlockedRaw) : 1;
    const coinsRaw = Number(obj.totalCoins);
    const totalCoins = Number.isFinite(coinsRaw) && coinsRaw >= 0 ? Math.floor(coinsRaw) : 0;
    const stars = {};
    if (obj.stars && typeof obj.stars === "object") {
      for (const [k, v] of Object.entries(obj.stars)) {
        const lvl = Number(k);
        const st = Number(v);
        if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11 && Number.isFinite(st) && st >= 1 && st <= 3) {
          stars[lvl] = Math.floor(st);
        }
      }
    }
    const lockStars = {};
    if (obj.lockStars && typeof obj.lockStars === "object") {
      for (const [k, v] of Object.entries(obj.lockStars)) {
        const lvl = Number(k);
        const st = Number(v);
        if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11 && Number.isFinite(st) && st >= 1 && st <= 3) {
          lockStars[lvl] = Math.floor(st);
        }
      }
    }
    const completedSet = /* @__PURE__ */ new Set();
    if (Array.isArray(obj.completedLevels)) {
      for (const item of obj.completedLevels) {
        const lvl = Number(item);
        if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11) {
          completedSet.add(Math.floor(lvl));
        }
      }
    }
    for (const lvlStr of Object.keys(stars)) {
      completedSet.add(Number(lvlStr));
    }
    if (!Array.isArray(obj.completedLevels)) {
      for (let l = 1; l < unlockedLevel; l++) {
        completedSet.add(l);
      }
    }
    const lockCompletedSet = /* @__PURE__ */ new Set();
    if (Array.isArray(obj.lockCompletedLevels)) {
      for (const item of obj.lockCompletedLevels) {
        const lvl = Number(item);
        if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11) {
          lockCompletedSet.add(Math.floor(lvl));
          completedSet.add(Math.floor(lvl));
        }
      }
    }
    for (const lvlStr of Object.keys(lockStars)) {
      const lvl = Number(lvlStr);
      lockCompletedSet.add(lvl);
      completedSet.add(lvl);
      if ((lockStars[lvl] ?? 0) > (stars[lvl] ?? 0)) {
        stars[lvl] = lockStars[lvl];
      }
    }
    const cannonStars = {};
    if (obj.cannonStars && typeof obj.cannonStars === "object") {
      for (const [k, v] of Object.entries(obj.cannonStars)) {
        const lvl = Number(k);
        const st = Number(v);
        if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11 && Number.isFinite(st) && st >= 1 && st <= 3) {
          cannonStars[lvl] = Math.floor(st);
        }
      }
    }
    const cannonCompletedSet = /* @__PURE__ */ new Set();
    if (Array.isArray(obj.cannonCompletedLevels)) {
      for (const item of obj.cannonCompletedLevels) {
        const lvl = Number(item);
        if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11) {
          cannonCompletedSet.add(Math.floor(lvl));
          completedSet.add(Math.floor(lvl));
        }
      }
    }
    for (const lvlStr of Object.keys(cannonStars)) {
      const lvl = Number(lvlStr);
      cannonCompletedSet.add(lvl);
      completedSet.add(lvl);
      if ((cannonStars[lvl] ?? 0) > (stars[lvl] ?? 0)) {
        stars[lvl] = cannonStars[lvl];
      }
    }
    const bonusCompletedSet = /* @__PURE__ */ new Set();
    if (Array.isArray(obj.bonusCompletedLevels)) {
      for (const item of obj.bonusCompletedLevels) {
        const lvl = Number(item);
        if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11) {
          bonusCompletedSet.add(Math.floor(lvl));
        }
      }
    }
    const bonusBestTimes = {};
    if (obj.bonusBestTimes && typeof obj.bonusBestTimes === "object") {
      for (const [k, v] of Object.entries(obj.bonusBestTimes)) {
        const lvl = Number(k);
        const sec = Number(v);
        if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 11 && Number.isFinite(sec) && sec > 0) {
          bonusBestTimes[lvl] = Math.floor(sec);
          bonusCompletedSet.add(lvl);
        }
      }
    }
    const cargoSet = /* @__PURE__ */ new Set();
    if (Array.isArray(obj.purchasedCargo)) {
      for (const item of obj.purchasedCargo) {
        const id = Number(item);
        if (Number.isFinite(id) && id >= 2 && id <= 10) {
          cargoSet.add(Math.floor(id));
        }
      }
    } else if (unlockedLevel > 1) {
      for (let id = 2; id <= Math.min(10, unlockedLevel); id++) {
        cargoSet.add(id);
      }
    }
    let computedUnlocked = 1;
    for (let next = 2; next <= 10; next++) {
      if (completedSet.has(next - 1) && cargoSet.has(next)) {
        computedUnlocked = next;
      } else {
        break;
      }
    }
    if (computedUnlocked === 10 && completedSet.has(10)) {
      computedUnlocked = 11;
    }
    unlockedLevel = Math.max(1, computedUnlocked);
    const ownedSet = /* @__PURE__ */ new Set();
    if (Array.isArray(obj.ownedCosmetics)) {
      for (const item of obj.ownedCosmetics) {
        if (typeof item === "string" && getCosmeticById(item)) {
          ownedSet.add(item);
        }
      }
    }
    const equippedCosmetics = {};
    if (obj.equippedCosmetics && typeof obj.equippedCosmetics === "object") {
      for (const [slotRaw, itemId] of Object.entries(obj.equippedCosmetics)) {
        const slot = slotRaw;
        if (VALID_SLOTS.has(slot) && typeof itemId === "string" && ownedSet.has(itemId)) {
          const meta = getCosmeticById(itemId);
          if (meta && meta.slot === slot) {
            equippedCosmetics[slot] = itemId;
          }
        }
      }
    }
    const bottlesRaw = Number(obj.bottlesCollected);
    const bottlesCollected = Number.isFinite(bottlesRaw) && bottlesRaw >= 0 ? Math.floor(bottlesRaw) : 0;
    const earnedDates = {};
    if (obj.earnedDates && typeof obj.earnedDates === "object") {
      for (const [k, v] of Object.entries(obj.earnedDates)) {
        if (typeof k === "string" && k.length <= 32 && typeof v === "string" && v.length <= 24) {
          earnedDates[k] = v;
        }
      }
    }
    const divisionStars = {};
    if (obj.divisionStars && typeof obj.divisionStars === "object") {
      for (const [k, v] of Object.entries(obj.divisionStars)) {
        const mid = Number(k);
        const st = Number(v);
        if (Number.isFinite(mid) && mid >= 1 && mid <= 8 && Number.isFinite(st) && st >= 1 && st <= 3) {
          divisionStars[Math.floor(mid)] = Math.floor(st);
        }
      }
    }
    const completedDivisionSet = /* @__PURE__ */ new Set();
    if (Array.isArray(obj.completedDivisionMissions)) {
      for (const item of obj.completedDivisionMissions) {
        const mid = Number(item);
        if (Number.isFinite(mid) && mid >= 1 && mid <= 8) {
          completedDivisionSet.add(Math.floor(mid));
        }
      }
    }
    for (const midStr of Object.keys(divisionStars)) {
      completedDivisionSet.add(Number(midStr));
    }
    const unlockedDivisionSet = new Set(completedDivisionSet);
    if (Array.isArray(obj.unlockedDivisionMissions)) {
      for (const item of obj.unlockedDivisionMissions) {
        const mid = Number(item);
        if (Number.isFinite(mid) && mid >= 1 && mid <= 8) {
          unlockedDivisionSet.add(Math.floor(mid));
        }
      }
    }
    const legacyMuted = Boolean(obj.muted);
    const musicMuted = typeof obj.musicMuted === "boolean" ? obj.musicMuted : legacyMuted;
    const sfxMuted = typeof obj.sfxMuted === "boolean" ? obj.sfxMuted : legacyMuted;
    const ttsEnabled = typeof obj.ttsEnabled === "boolean" ? obj.ttsEnabled : false;
    const pirateName = sanitizePirateName(obj.pirateName);
    const language = sanitizeLanguage(obj.language);
    return {
      schemaVersion: 8,
      unlockedLevel,
      completedLevels: Array.from(completedSet).sort((a, b) => a - b),
      purchasedCargo: Array.from(cargoSet).sort((a, b) => a - b),
      stars,
      lockCompletedLevels: Array.from(lockCompletedSet).sort((a, b) => a - b),
      lockStars,
      cannonCompletedLevels: Array.from(cannonCompletedSet).sort((a, b) => a - b),
      cannonStars,
      bonusCompletedLevels: Array.from(bonusCompletedSet).sort((a, b) => a - b),
      bonusBestTimes,
      totalCoins,
      pirateName,
      muted: musicMuted && sfxMuted,
      musicMuted,
      sfxMuted,
      ttsEnabled,
      ownedCosmetics: Array.from(ownedSet),
      equippedCosmetics,
      bottlesCollected,
      earnedDates,
      unlockedDivisionMissions: Array.from(unlockedDivisionSet).sort((a, b) => a - b),
      completedDivisionMissions: Array.from(completedDivisionSet).sort((a, b) => a - b),
      divisionStars,
      language
    };
  }
  function readLocalKey(key) {
    try {
      const str = window.localStorage.getItem(key);
      if (str) return JSON.parse(str);
    } catch {
    }
    const mem = memoryFallback.get(key);
    if (!mem) return null;
    try {
      return JSON.parse(mem);
    } catch {
      return null;
    }
  }
  function writeLocalKey(key, value) {
    const serialized = JSON.stringify(value);
    memoryFallback.set(key, serialized);
    try {
      window.localStorage.setItem(key, serialized);
    } catch {
    }
  }
  async function readBridgeOrLocal(key) {
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        const raw = await Promise.race([
          storage.get(key, void 0),
          new Promise((resolve) => setTimeout(() => resolve(null), 350))
        ]);
        if (raw !== null && raw !== void 0) return raw;
      } catch {
      }
    }
    return readLocalKey(key);
  }
  function writeBridgeAndLocal(key, value) {
    writeLocalKey(key, value);
    const storage = window.pillowfort?.storage;
    if (storage) {
      storage.set(key, value).catch(() => {
      });
    }
  }
  function sanitizeBundle(raw, legacySave, audioRaw, langRaw) {
    const audioObj = audioRaw && typeof audioRaw === "object" ? audioRaw : null;
    const savedLangKey = sanitizeLanguage(
      typeof langRaw === "string" ? langRaw : langRaw && typeof langRaw === "object" ? langRaw.language : void 0
    );
    if (raw && typeof raw === "object") {
      const obj = raw;
      const rawProfiles = Array.isArray(obj.profiles) ? obj.profiles : [];
      const seenIds = /* @__PURE__ */ new Set();
      const profiles = [];
      for (let i = 0; i < rawProfiles.length; i++) {
        const item = rawProfiles[i];
        if (!item || typeof item !== "object") continue;
        const p = item;
        let id = typeof p.id === "string" && p.id.trim() ? p.id.trim().slice(0, 40) : `pirat_${i + 1}`;
        while (seenIds.has(id)) {
          id = `${id}_${i}`;
        }
        seenIds.add(id);
        const name = sanitizeProfileName(p.name);
        const updatedAt = Number.isFinite(Number(p.updatedAt)) ? Number(p.updatedAt) : Date.now();
        const save = sanitizeSave(p.save);
        profiles.push({ id, name, updatedAt, save });
      }
      if (profiles.length > 0) {
        const activeId = typeof obj.activeProfileId === "string" && profiles.some((p) => p.id === obj.activeProfileId) ? obj.activeProfileId : profiles[0].id;
        const active = profiles.find((p) => p.id === activeId) ?? profiles[0];
        const musicMuted2 = typeof audioObj?.musicMuted === "boolean" ? audioObj.musicMuted : typeof obj.musicMuted === "boolean" ? obj.musicMuted : active.save.musicMuted;
        const sfxMuted2 = typeof audioObj?.sfxMuted === "boolean" ? audioObj.sfxMuted : typeof obj.sfxMuted === "boolean" ? obj.sfxMuted : active.save.sfxMuted;
        const ttsEnabled2 = typeof audioObj?.ttsEnabled === "boolean" ? audioObj.ttsEnabled : typeof obj.ttsEnabled === "boolean" ? obj.ttsEnabled : active.save.ttsEnabled;
        const resolvedLang2 = active.save.language ?? sanitizeLanguage(obj.language) ?? savedLangKey ?? detectBrowserLanguage();
        active.save.musicMuted = musicMuted2;
        active.save.sfxMuted = sfxMuted2;
        active.save.muted = musicMuted2 && sfxMuted2;
        active.save.ttsEnabled = ttsEnabled2;
        active.save.language = resolvedLang2;
        return {
          schemaVersion: 1,
          activeProfileId: activeId,
          profiles,
          musicMuted: musicMuted2,
          sfxMuted: sfxMuted2,
          ttsEnabled: ttsEnabled2,
          language: resolvedLang2
        };
      }
    }
    const baseSave = legacySave ? sanitizeSave(legacySave) : structuredClone(DEFAULT_SAVE);
    const musicMuted = typeof audioObj?.musicMuted === "boolean" ? audioObj.musicMuted : baseSave.musicMuted;
    const sfxMuted = typeof audioObj?.sfxMuted === "boolean" ? audioObj.sfxMuted : baseSave.sfxMuted;
    const ttsEnabled = typeof audioObj?.ttsEnabled === "boolean" ? audioObj.ttsEnabled : baseSave.ttsEnabled;
    const resolvedLang = baseSave.language ?? savedLangKey ?? detectBrowserLanguage();
    baseSave.musicMuted = musicMuted;
    baseSave.sfxMuted = sfxMuted;
    baseSave.muted = musicMuted && sfxMuted;
    baseSave.ttsEnabled = ttsEnabled;
    baseSave.language = resolvedLang;
    return {
      schemaVersion: 1,
      activeProfileId: "pirat_1",
      profiles: [
        {
          id: "pirat_1",
          name: DEFAULT_PROFILE_NAME,
          updatedAt: Date.now(),
          save: baseSave
        }
      ],
      musicMuted,
      sfxMuted,
      ttsEnabled,
      language: resolvedLang
    };
  }
  function persistBundle() {
    const active = getActiveProfile();
    const lang = active.save.language ?? profilesBundle.language ?? getLanguage();
    active.save.musicMuted = profilesBundle.musicMuted;
    active.save.sfxMuted = profilesBundle.sfxMuted;
    active.save.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
    active.save.ttsEnabled = profilesBundle.ttsEnabled;
    active.save.language = lang;
    profilesBundle.language = lang;
    writeBridgeAndLocal(PROFILES_KEY, profilesBundle);
    writeBridgeAndLocal(SAVE_KEY, active.save);
    writeBridgeAndLocal(AUDIO_KEY, {
      musicMuted: profilesBundle.musicMuted,
      sfxMuted: profilesBundle.sfxMuted,
      ttsEnabled: profilesBundle.ttsEnabled
    });
    writeBridgeAndLocal(LANG_KEY, { language: lang });
  }
  async function loadSaveData() {
    const [rawBundle, rawLegacy, rawAudio, rawLang] = await Promise.all([
      readBridgeOrLocal(PROFILES_KEY),
      readBridgeOrLocal(SAVE_KEY),
      readBridgeOrLocal(AUDIO_KEY),
      readBridgeOrLocal(LANG_KEY)
    ]);
    const legacySave = rawLegacy ? sanitizeSave(rawLegacy) : null;
    profilesBundle = sanitizeBundle(rawBundle, legacySave, rawAudio, rawLang);
    const active = getActiveProfile();
    const resolvedLang = active.save.language ?? profilesBundle.language ?? detectBrowserLanguage();
    setLanguage(resolvedLang);
    active.save.language = resolvedLang;
    profilesBundle.language = resolvedLang;
    persistBundle();
    return structuredClone(active.save);
  }
  function persistSaveData(data) {
    const clean = sanitizeSave(data);
    clean.musicMuted = profilesBundle.musicMuted;
    clean.sfxMuted = profilesBundle.sfxMuted;
    clean.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
    clean.ttsEnabled = profilesBundle.ttsEnabled;
    clean.language = clean.language ?? profilesBundle.language ?? getLanguage();
    const active = getActiveProfile();
    active.save = clean;
    active.updatedAt = Date.now();
    persistBundle();
  }
  function persistAudioPrefs(musicMuted, sfxMuted) {
    profilesBundle.musicMuted = Boolean(musicMuted);
    profilesBundle.sfxMuted = Boolean(sfxMuted);
    persistBundle();
  }
  function persistTtsPref(ttsEnabled) {
    profilesBundle.ttsEnabled = Boolean(ttsEnabled);
    persistBundle();
  }
  function persistLanguagePref(lang) {
    const clean = lang === "en" ? "en" : "de";
    profilesBundle.language = clean;
    const active = getActiveProfile();
    active.save.language = clean;
    active.updatedAt = Date.now();
    persistBundle();
  }
  function getAudioPrefs() {
    return {
      musicMuted: profilesBundle.musicMuted,
      sfxMuted: profilesBundle.sfxMuted,
      ttsEnabled: profilesBundle.ttsEnabled
    };
  }
  function getProfilesState() {
    return {
      activeProfileId: profilesBundle.activeProfileId,
      profiles: profilesBundle.profiles.map((p) => ({
        id: p.id,
        name: p.name,
        updatedAt: p.updatedAt,
        save: structuredClone(p.save)
      }))
    };
  }
  function getActiveProfile() {
    const found = profilesBundle.profiles.find((p) => p.id === profilesBundle.activeProfileId);
    if (found) return found;
    profilesBundle.activeProfileId = profilesBundle.profiles[0].id;
    return profilesBundle.profiles[0];
  }
  function createProfile(nickname) {
    const name = sanitizeProfileName(nickname);
    const id = `pirat_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e3)}`;
    const save = structuredClone(DEFAULT_SAVE);
    save.pirateName = derivePirateNameFromNickname(name);
    save.musicMuted = profilesBundle.musicMuted;
    save.sfxMuted = profilesBundle.sfxMuted;
    save.muted = save.musicMuted && save.sfxMuted;
    save.ttsEnabled = profilesBundle.ttsEnabled;
    save.language = getLanguage();
    const profile = {
      id,
      name,
      updatedAt: Date.now(),
      save
    };
    profilesBundle.profiles.push(profile);
    profilesBundle.activeProfileId = id;
    persistBundle();
    return structuredClone(profile);
  }
  function switchProfile(profileId) {
    const target = profilesBundle.profiles.find((p) => p.id === profileId);
    if (!target) return null;
    profilesBundle.activeProfileId = target.id;
    target.save.musicMuted = profilesBundle.musicMuted;
    target.save.sfxMuted = profilesBundle.sfxMuted;
    target.save.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
    target.save.ttsEnabled = profilesBundle.ttsEnabled;
    const targetLang = target.save.language ?? profilesBundle.language ?? getLanguage();
    target.save.language = targetLang;
    profilesBundle.language = targetLang;
    setLanguage(targetLang);
    persistBundle();
    return structuredClone(target.save);
  }
  function updateActivePirateName(pirateNameRaw) {
    const active = getActiveProfile();
    const prevPirateName = sanitizePirateName(active.save.pirateName);
    const nextPirateName = sanitizePirateName(pirateNameRaw);
    active.save.pirateName = nextPirateName;
    const lowerActive = active.name.trim().toLowerCase();
    const prevLower = prevPirateName.toLowerCase();
    if (lowerActive === "kapit\xE4n josefine" || lowerActive === "kapit\xE4nin josefine" || lowerActive === "captain josefine" || lowerActive === prevLower || lowerActive === `kapit\xE4n ${prevLower}` || lowerActive === `kapit\xE4nin ${prevLower}` || lowerActive === `captain ${prevLower}`) {
      active.name = nextPirateName;
    }
    active.updatedAt = Date.now();
    persistBundle();
    return structuredClone(active);
  }
  function deleteProfile(profileId) {
    if (profilesBundle.profiles.length <= 1) return false;
    const idx = profilesBundle.profiles.findIndex((p) => p.id === profileId);
    if (idx < 0) return false;
    profilesBundle.profiles.splice(idx, 1);
    if (profilesBundle.activeProfileId === profileId) {
      profilesBundle.activeProfileId = profilesBundle.profiles[0].id;
    }
    persistBundle();
    return true;
  }
  function utf8ToBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }
  function base64ToUtf8(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }
  function exportProfileCode(profile) {
    const target = profile ?? getActiveProfile();
    const cleanSave = sanitizeSave(target.save);
    const payload = {
      v: 1,
      name: sanitizeProfileName(target.name),
      pirateName: cleanSave.pirateName,
      save: cleanSave
    };
    return `PIRAT1:${utf8ToBase64(JSON.stringify(payload))}`;
  }
  function importProfileCode(rawCode) {
    const trimmed = rawCode.trim();
    if (!trimmed) {
      return {
        ok: false,
        error: t(
          "Bitte f\xFCge zuerst einen Speicher-Code ein.",
          "Please paste a save code first."
        )
      };
    }
    const b64 = trimmed.startsWith("PIRAT1:") ? trimmed.slice(7).trim() : trimmed;
    let parsed;
    try {
      const json = base64ToUtf8(b64);
      parsed = JSON.parse(json);
    } catch {
      return {
        ok: false,
        error: t(
          "Ung\xFCltiger Speicher-Code! Bitte pr\xFCfe, ob der ganze Code kopiert wurde.",
          "Invalid save code! Please make sure the entire code was copied."
        )
      };
    }
    if (!parsed || typeof parsed !== "object") {
      return {
        ok: false,
        error: t(
          "Speicher-Code konnte nicht gelesen werden.",
          "Could not read the save code."
        )
      };
    }
    const obj = parsed;
    const rawSave = obj.save && typeof obj.save === "object" ? obj.save : obj;
    const saveObj = rawSave;
    const hasKnownFields = "unlockedLevel" in saveObj || "totalCoins" in saveObj || "completedLevels" in saveObj || "stars" in saveObj;
    if (!hasKnownFields) {
      return {
        ok: false,
        error: t(
          "Dieser Code geh\xF6rt nicht zu Piraten Malreihe.",
          "This code does not belong to Pirate Times Tables."
        )
      };
    }
    const importedName = sanitizeProfileName(obj.name ?? getActiveProfile().name);
    const cleanSave = sanitizeSave(rawSave);
    if (typeof saveObj.pirateName === "string" && saveObj.pirateName.trim()) {
      cleanSave.pirateName = sanitizePirateName(saveObj.pirateName);
    } else if (typeof obj.pirateName === "string" && obj.pirateName.trim()) {
      cleanSave.pirateName = sanitizePirateName(obj.pirateName);
    } else if (typeof obj.name === "string" && obj.name.trim()) {
      cleanSave.pirateName = derivePirateNameFromNickname(importedName);
    }
    cleanSave.musicMuted = profilesBundle.musicMuted;
    cleanSave.sfxMuted = profilesBundle.sfxMuted;
    cleanSave.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
    cleanSave.ttsEnabled = profilesBundle.ttsEnabled;
    cleanSave.language = cleanSave.language ?? getLanguage();
    const existing = profilesBundle.profiles.find(
      (p) => p.name.toLowerCase() === importedName.toLowerCase()
    );
    let resultProfile;
    if (existing) {
      existing.name = importedName;
      existing.save = cleanSave;
      existing.updatedAt = Date.now();
      profilesBundle.activeProfileId = existing.id;
      resultProfile = existing;
    } else {
      const id = `pirat_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e3)}`;
      resultProfile = {
        id,
        name: importedName,
        updatedAt: Date.now(),
        save: cleanSave
      };
      profilesBundle.profiles.push(resultProfile);
      profilesBundle.activeProfileId = id;
    }
    persistBundle();
    return {
      ok: true,
      profile: structuredClone(resultProfile),
      save: structuredClone(resultProfile.save)
    };
  }
  function registerAutoSave(getSave) {
    const storage = window.pillowfort?.storage;
    if (storage?.onAutoSave) {
      return storage.onAutoSave(
        () => {
          const clean = sanitizeSave(getSave());
          const lang = clean.language ?? profilesBundle.language ?? getLanguage();
          clean.musicMuted = profilesBundle.musicMuted;
          clean.sfxMuted = profilesBundle.sfxMuted;
          clean.muted = profilesBundle.musicMuted && profilesBundle.sfxMuted;
          clean.ttsEnabled = profilesBundle.ttsEnabled;
          clean.language = lang;
          profilesBundle.language = lang;
          const active = getActiveProfile();
          active.save = clean;
          active.updatedAt = Date.now();
          writeLocalKey(PROFILES_KEY, profilesBundle);
          writeLocalKey(SAVE_KEY, clean);
          writeLocalKey(LANG_KEY, { language: lang });
          return {
            [PROFILES_KEY]: profilesBundle,
            [SAVE_KEY]: clean,
            [AUDIO_KEY]: {
              musicMuted: profilesBundle.musicMuted,
              sfxMuted: profilesBundle.sfxMuted,
              ttsEnabled: profilesBundle.ttsEnabled
            },
            [LANG_KEY]: { language: lang }
          };
        },
        { intervalMs: 1e4 }
      );
    }
    return () => {
    };
  }

  // src/audio.ts
  var BGM_TARGET_VOLUME = 0.32;
  var CONTEXT_CROSSFADE_MS = 1600;
  var END_CROSSFADE_MS = 1800;
  var END_CROSSFADE_S = END_CROSSFADE_MS / 1e3;
  var END_FINISH_WINDOW_S = 5;
  var MAX_CONTEXT_WAIT_S = 3.6;
  var QUICK_FADE_IN_MS = 450;
  var CONTEXT_ROTATE_MIN_PLAY_MS = 6e3;
  var MIN_ROTATABLE_TRACK_SECONDS = 2;
  var MONITOR_INTERVAL_MS = 35;
  var TRACK_META = {
    pirate_theme: { bpm: 112.3, beatsPerBar: 4 },
    pirate_harbor: { bpm: 107.7, beatsPerBar: 4 },
    pirate_market: { bpm: 103.4, beatsPerBar: 4 },
    pirate_voyage: { bpm: 117.5, beatsPerBar: 4 },
    pirate_puzzle: { bpm: 112.3, beatsPerBar: 4 },
    pirate_bonus: { bpm: 129.2, beatsPerBar: 4 },
    pirate_shanty: { bpm: 112.3, beatsPerBar: 6 },
    pirate_storm: { bpm: 129.2, beatsPerBar: 4 },
    pirate_lagoon: { bpm: 117.5, beatsPerBar: 4 },
    pirate_tavern: { bpm: 107.7, beatsPerBar: 4 },
    pirate_compass: { bpm: 103.4, beatsPerBar: 4 },
    pirate_victory: { bpm: 117.5, beatsPerBar: 4 },
    piko_flight: { bpm: 120, beatsPerBar: 4 },
    piko_ruins: { bpm: 114, beatsPerBar: 4 }
  };
  var TRACK_URLS = {
    pirate_theme: "assets/audio/pirate_theme.mp3",
    pirate_harbor: "assets/audio/pirate_harbor.mp3",
    pirate_market: "assets/audio/pirate_market.mp3",
    pirate_voyage: "assets/audio/pirate_voyage.mp3",
    pirate_puzzle: "assets/audio/pirate_puzzle.mp3",
    pirate_bonus: "assets/audio/pirate_bonus.mp3",
    pirate_shanty: "assets/audio/pirate_shanty.mp3",
    pirate_storm: "assets/audio/pirate_storm.mp3",
    pirate_lagoon: "assets/audio/pirate_lagoon.mp3",
    pirate_tavern: "assets/audio/pirate_tavern.mp3",
    pirate_compass: "assets/audio/pirate_compass.mp3",
    pirate_victory: "assets/audio/pirate_victory.mp3",
    piko_flight: "assets/audio/piko_flight.mp3",
    piko_ruins: "assets/audio/piko_ruins.mp3"
  };
  var CONTEXT_PLAYLISTS = {
    title: ["pirate_theme", "pirate_shanty", "pirate_harbor"],
    map: ["pirate_harbor", "pirate_shanty", "pirate_theme", "pirate_lagoon"],
    shop: ["pirate_tavern", "pirate_market", "pirate_harbor"],
    voyage: ["pirate_voyage", "pirate_shanty", "pirate_theme", "pirate_compass"],
    lock: ["pirate_compass", "pirate_puzzle", "pirate_voyage"],
    bonus: ["pirate_lagoon", "pirate_bonus", "pirate_shanty", "pirate_victory"],
    cannon: ["pirate_storm", "pirate_voyage", "pirate_bonus"],
    piko: ["piko_flight", "piko_ruins"],
    victory: ["pirate_victory", "pirate_shanty", "pirate_theme"]
  };
  var SFX_VARIANTS = {
    sfx_click: ["sfx_click", "sfx_click_2", "sfx_click_3"],
    sfx_correct: ["sfx_correct", "sfx_correct_2", "sfx_correct_3"],
    sfx_wrong: ["sfx_wrong", "sfx_wrong_2", "sfx_wrong_3"],
    sfx_cannon: ["sfx_cannon", "sfx_cannon_2", "sfx_cannon_3"],
    sfx_splash: ["sfx_splash_1", "sfx_splash_2"],
    sfx_coin: ["sfx_coin_1", "sfx_coin_2", "sfx_coin_3"],
    sfx_purchase: ["sfx_purchase_1", "sfx_purchase_2"],
    sfx_fanfare: ["sfx_fanfare", "sfx_fanfare_2"]
  };
  var RATE_VARIATION_KEYS = /* @__PURE__ */ new Set(["sfx_click", "sfx_coin", "sfx_splash", "sfx_cannon"]);
  var AudioController = class {
    soundManager;
    audioCache;
    currentBgm;
    currentTrackKey = null;
    currentContext = "title";
    trackStartedAt = 0;
    isCurrentTrackTinyStub = false;
    endCrossfadeTriggered = false;
    pendingTransition = null;
    recentTracks = [];
    contextIndices = {
      title: 0,
      map: 0,
      shop: 0,
      voyage: 0,
      lock: 0,
      bonus: 0,
      cannon: 0,
      piko: 0,
      victory: 0
    };
    activeFades = [];
    monitorTimerId;
    completeHandlers = /* @__PURE__ */ new WeakMap();
    lastSfxVariant = {};
    saveRef;
    musicMuted = false;
    sfxMuted = false;
    unlocked = false;
    init(saveData) {
      this.saveRef = saveData;
      const prefs = getAudioPrefs();
      this.musicMuted = prefs.musicMuted;
      this.sfxMuted = prefs.sfxMuted;
      saveData.musicMuted = this.musicMuted;
      saveData.sfxMuted = this.sfxMuted;
      saveData.muted = this.musicMuted && this.sfxMuted;
    }
    isMusicMuted() {
      return this.musicMuted;
    }
    isSfxMuted() {
      return this.sfxMuted;
    }
    isMuted() {
      return this.musicMuted && this.sfxMuted;
    }
    getCurrentTrack() {
      return this.currentTrackKey;
    }
    getCurrentContext() {
      return this.currentContext;
    }
    bindSceneRefs(scene) {
      this.soundManager = scene.sound;
      this.audioCache = scene.cache.audio;
    }
    ensureAudioContext(scene) {
      this.bindSceneRefs(scene);
      this.unlocked = true;
      try {
        if (scene.sound && "context" in scene.sound) {
          const ctx = scene.sound.context;
          if (ctx && ctx.state === "suspended") {
            ctx.resume().catch(() => {
            });
          }
        }
      } catch {
      }
    }
    preloadMissingTracks(scene, priorityContext) {
      try {
        if (!scene.load || !scene.cache?.audio || scene.load.isLoading()) return;
        const priorityList = CONTEXT_PLAYLISTS[priorityContext] ?? [];
        const allKeys = Object.keys(TRACK_URLS);
        const ordered = [
          ...priorityList,
          ...allKeys.filter((k) => !priorityList.includes(k))
        ];
        let queued = 0;
        for (const key of ordered) {
          if (!scene.cache.audio.exists(key)) {
            scene.load.audio(key, TRACK_URLS[key]);
            queued++;
            if (queued >= 3) break;
          }
        }
        if (queued > 0) {
          scene.load.once("complete", () => {
            if (scene.sys && scene.sys.isActive()) {
              this.preloadMissingTracks(scene, this.currentContext);
            }
          });
          scene.load.start();
        }
      } catch {
      }
    }
    setContext(scene, context) {
      this.bindSceneRefs(scene);
      this.preloadMissingTracks(scene, context);
      const prevContext = this.currentContext;
      if (prevContext !== context && this.currentBgm && this.currentBgm.isPlaying) {
        const elapsed = performance.now() - this.trackStartedAt;
        if (elapsed >= CONTEXT_ROTATE_MIN_PLAY_MS) {
          const prevList = CONTEXT_PLAYLISTS[prevContext];
          this.contextIndices[prevContext] = (this.contextIndices[prevContext] + 1) % prevList.length;
        }
      }
      this.currentContext = context;
      if (this.musicMuted || !this.unlocked) {
        this.pendingTransition = null;
        if (prevContext !== context && this.currentBgm) {
          const list = CONTEXT_PLAYLISTS[context];
          if (!this.currentTrackKey || !list.includes(this.currentTrackKey)) {
            this.stopAndDestroySound(this.currentBgm);
            this.currentBgm = void 0;
            this.currentTrackKey = null;
          }
        }
        return;
      }
      const newPlaylist = CONTEXT_PLAYLISTS[context];
      if (this.currentBgm && this.currentTrackKey && newPlaylist.includes(this.currentTrackKey)) {
        this.pendingTransition = null;
        if (this.currentBgm.isPaused) {
          this.resumeCurrentBgm();
        } else if (!this.currentBgm.isPlaying) {
          this.playTrack(this.currentTrackKey, QUICK_FADE_IN_MS);
        }
        return;
      }
      const targetKey = this.pickTrackForContext(context, false);
      if (!targetKey) return;
      if (!this.currentBgm || !this.currentBgm.isPlaying) {
        this.pendingTransition = null;
        this.playTrack(targetKey, QUICK_FADE_IN_MS);
        return;
      }
      const elapsedSinceStart = performance.now() - this.trackStartedAt;
      if (this.isCurrentTrackTinyStub || elapsedSinceStart < 350) {
        this.pendingTransition = null;
        this.stopAndDestroySound(this.currentBgm);
        this.currentBgm = void 0;
        this.currentTrackKey = null;
        this.playTrack(targetKey, QUICK_FADE_IN_MS);
        return;
      }
      const delayMs = this.computeNextBoundaryDelayMs();
      if (delayMs <= 60) {
        this.pendingTransition = null;
        this.playTrack(targetKey, CONTEXT_CROSSFADE_MS);
      } else {
        this.pendingTransition = {
          targetContext: context,
          targetKey,
          triggerAtMs: performance.now() + delayMs,
          fadeMs: CONTEXT_CROSSFADE_MS
        };
        this.ensureMonitorTimer();
      }
    }
    unlockAndStartMusic(scene) {
      this.ensureAudioContext(scene);
      if (this.musicMuted) return;
      try {
        if (this.currentBgm) {
          if (this.currentBgm.isPaused) {
            this.resumeCurrentBgm();
            return;
          }
          if (this.currentBgm.isPlaying) {
            return;
          }
        }
        const key = this.pickTrackForContext(this.currentContext, false);
        if (key) {
          this.playTrack(key, QUICK_FADE_IN_MS);
        }
      } catch {
      }
    }
    toggleMusic(scene) {
      this.musicMuted = !this.musicMuted;
      this.syncSaveFlags();
      persistAudioPrefs(this.musicMuted, this.sfxMuted);
      try {
        if (this.musicMuted) {
          this.pendingTransition = null;
          this.stopAllFadingOutSounds();
          if (this.currentBgm) {
            this.removeFadeForSound(this.currentBgm);
            if (this.currentBgm.isPlaying) {
              this.currentBgm.pause();
            }
          }
          this.maybeClearMonitorTimer();
        } else {
          this.unlockAndStartMusic(scene);
        }
      } catch {
      }
      return this.musicMuted;
    }
    toggleSfx(scene) {
      this.sfxMuted = !this.sfxMuted;
      this.syncSaveFlags();
      persistAudioPrefs(this.musicMuted, this.sfxMuted);
      if (!this.sfxMuted) {
        this.ensureAudioContext(scene);
      }
      return this.sfxMuted;
    }
    toggleMute(scene) {
      const nextMuted = !(this.musicMuted && this.sfxMuted);
      this.musicMuted = nextMuted;
      this.sfxMuted = nextMuted;
      this.syncSaveFlags();
      persistAudioPrefs(this.musicMuted, this.sfxMuted);
      try {
        if (this.musicMuted) {
          this.pendingTransition = null;
          this.stopAllFadingOutSounds();
          if (this.currentBgm) {
            this.removeFadeForSound(this.currentBgm);
            if (this.currentBgm.isPlaying) {
              this.currentBgm.pause();
            }
          }
          this.maybeClearMonitorTimer();
        } else {
          this.unlockAndStartMusic(scene);
        }
      } catch {
      }
      return this.isMuted();
    }
    syncSaveFlags() {
      if (this.saveRef) {
        this.saveRef.musicMuted = this.musicMuted;
        this.saveRef.sfxMuted = this.sfxMuted;
        this.saveRef.muted = this.musicMuted && this.sfxMuted;
      }
    }
    pickSfxVariant(scene, key) {
      const candidates = (SFX_VARIANTS[key] ?? [key]).filter((k) => scene.cache.audio.exists(k));
      if (candidates.length === 0) return null;
      if (candidates.length === 1) {
        this.lastSfxVariant[key] = candidates[0];
        return candidates[0];
      }
      const prev = this.lastSfxVariant[key];
      const pool = prev ? candidates.filter((k) => k !== prev) : candidates;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      this.lastSfxVariant[key] = chosen;
      return chosen;
    }
    playSfx(scene, key, volume = 0.7) {
      if (this.sfxMuted) return;
      if (!this.unlocked) {
        this.ensureAudioContext(scene);
      }
      try {
        const variant = this.pickSfxVariant(scene, key);
        if (variant) {
          const rate = RATE_VARIATION_KEYS.has(key) ? 0.96 + Math.random() * 0.08 : 1;
          scene.sound.play(variant, { volume, rate });
        }
      } catch {
      }
    }
    getWebAudioContext(scene) {
      try {
        if (scene.sound && "context" in scene.sound) {
          const ctx = scene.sound.context;
          if (ctx && ctx.state !== "closed") {
            if (ctx.state === "suspended") {
              ctx.resume().catch(() => {
              });
            }
            return ctx;
          }
        }
      } catch {
      }
      return null;
    }
    createNoiseBuffer(ctx, durationSec) {
      const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }
    /**
     * Rich procedural Web Audio API sound effect for opening a treasure chest ("Schatztruhe"),
     * cracking a chest padlock ("Zahlenschloss"), or claiming a treasure reward.
     * Respects the separate "Effekte" (sfxMuted) toggle.
     */
    playChestOpenSfx(scene, style = "chest", volume = 0.82) {
      if (this.sfxMuted) return;
      if (!this.unlocked) {
        this.ensureAudioContext(scene);
      }
      const ctx = this.getWebAudioContext(scene);
      if (!ctx) {
        this.playSfx(scene, style === "chest" ? "sfx_fanfare" : "sfx_coin", volume * 0.8);
        return;
      }
      try {
        const now = ctx.currentTime + 8e-3;
        const master = ctx.createGain();
        master.gain.setValueAtTime(Math.max(0.05, Math.min(1, volume)) * 0.44, now);
        master.connect(ctx.destination);
        const transposeChoices = [1, 1.05946, 1.12246];
        const rootMult = transposeChoices[Math.floor(Math.random() * transposeChoices.length)];
        if (style === "chest" || style === "lock") {
          const latchOsc = ctx.createOscillator();
          const latchGain = ctx.createGain();
          latchOsc.type = "triangle";
          latchOsc.frequency.setValueAtTime(1420 * rootMult, now);
          latchOsc.frequency.exponentialRampToValueAtTime(2280 * rootMult, now + 0.042);
          latchGain.gain.setValueAtTime(1e-4, now);
          latchGain.gain.linearRampToValueAtTime(0.45, now + 4e-3);
          latchGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.055);
          latchOsc.connect(latchGain);
          latchGain.connect(master);
          latchOsc.start(now);
          latchOsc.stop(now + 0.06);
          const clickSrc = ctx.createBufferSource();
          clickSrc.buffer = this.createNoiseBuffer(ctx, 0.045);
          const clickFilter = ctx.createBiquadFilter();
          clickFilter.type = "bandpass";
          clickFilter.frequency.setValueAtTime(2400, now);
          clickFilter.Q.setValueAtTime(2.5, now);
          const clickGain = ctx.createGain();
          clickGain.gain.setValueAtTime(0.32, now);
          clickGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.04);
          clickSrc.connect(clickFilter);
          clickFilter.connect(clickGain);
          clickGain.connect(master);
          clickSrc.start(now);
        }
        if (style === "chest") {
          const creakStart = now + 0.025;
          const creakOsc = ctx.createOscillator();
          const creakFilter = ctx.createBiquadFilter();
          const creakGain = ctx.createGain();
          creakOsc.type = "sawtooth";
          creakOsc.frequency.setValueAtTime(190, creakStart);
          creakOsc.frequency.exponentialRampToValueAtTime(340, creakStart + 0.11);
          creakOsc.frequency.exponentialRampToValueAtTime(260, creakStart + 0.17);
          creakFilter.type = "bandpass";
          creakFilter.frequency.setValueAtTime(520, creakStart);
          creakFilter.frequency.exponentialRampToValueAtTime(980, creakStart + 0.14);
          creakFilter.Q.setValueAtTime(4.5, creakStart);
          creakGain.gain.setValueAtTime(1e-4, creakStart);
          creakGain.gain.linearRampToValueAtTime(0.24, creakStart + 0.03);
          creakGain.gain.exponentialRampToValueAtTime(1e-4, creakStart + 0.175);
          creakOsc.connect(creakFilter);
          creakFilter.connect(creakGain);
          creakGain.connect(master);
          creakOsc.start(creakStart);
          creakOsc.stop(creakStart + 0.185);
        }
        const coinStart = style === "chest" ? now + 0.11 : now + 0.04;
        const coinCount = style === "chest" ? 6 : style === "reward" ? 5 : 3;
        for (let i = 0; i < coinCount; i++) {
          const t2 = coinStart + i * 0.048 + Math.random() * 0.012;
          const baseFreq = (2550 + i * 240 + Math.random() * 220) * rootMult;
          const cOsc = ctx.createOscillator();
          const cGain = ctx.createGain();
          cOsc.type = "sine";
          cOsc.frequency.setValueAtTime(baseFreq, t2);
          cOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.06, t2 + 0.075);
          cGain.gain.setValueAtTime(1e-4, t2);
          cGain.gain.linearRampToValueAtTime(0.18, t2 + 5e-3);
          cGain.gain.exponentialRampToValueAtTime(1e-4, t2 + 0.11);
          cOsc.connect(cGain);
          cGain.connect(master);
          cOsc.start(t2);
          cOsc.stop(t2 + 0.12);
        }
        const notes = style === "chest" ? [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51, 1567.98] : style === "reward" ? [587.33, 739.99, 880, 1174.66, 1479.98] : [523.25, 659.25, 783.99, 1046.5];
        const arpStart = style === "chest" ? now + 0.12 : now + 0.05;
        const stepSec = style === "chest" ? 0.068 : 0.058;
        notes.forEach((freq, idx) => {
          const t2 = arpStart + idx * stepSec;
          const isFinal = idx === notes.length - 1;
          const f = freq * rootMult * (0.996 + Math.random() * 8e-3);
          const decay = isFinal ? 0.68 : 0.36;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, t2);
          gain.gain.setValueAtTime(1e-4, t2);
          gain.gain.linearRampToValueAtTime(isFinal ? 0.34 : 0.25, t2 + 0.01);
          gain.gain.exponentialRampToValueAtTime(1e-4, t2 + decay);
          osc.connect(gain);
          gain.connect(master);
          osc.start(t2);
          osc.stop(t2 + decay + 0.02);
          const shim = ctx.createOscillator();
          const shimGain = ctx.createGain();
          shim.type = "triangle";
          shim.frequency.setValueAtTime(f * 2, t2);
          shimGain.gain.setValueAtTime(1e-4, t2);
          shimGain.gain.linearRampToValueAtTime(isFinal ? 0.13 : 0.085, t2 + 8e-3);
          shimGain.gain.exponentialRampToValueAtTime(1e-4, t2 + decay * 0.72);
          shim.connect(shimGain);
          shimGain.connect(master);
          shim.start(t2);
          shim.stop(t2 + decay * 0.75 + 0.02);
        });
      } catch {
      }
    }
    /**
     * Playful, shimmering Web Audio API sound effect for opening a bottle mail ("Flaschenpost"):
     * hollow cork "POP!" + delicate glass/sea-foam sparkle + aquatic harp chime arpeggio.
     * Respects the separate "Effekte" (sfxMuted) toggle.
     */
    playBottleOpenSfx(scene, style = "open", volume = 0.8) {
      if (this.sfxMuted) return;
      if (!this.unlocked) {
        this.ensureAudioContext(scene);
      }
      const ctx = this.getWebAudioContext(scene);
      if (!ctx) {
        this.playSfx(scene, "sfx_coin", volume * 0.8);
        return;
      }
      try {
        const now = ctx.currentTime + 8e-3;
        const master = ctx.createGain();
        master.gain.setValueAtTime(Math.max(0.05, Math.min(1, volume)) * 0.44, now);
        master.connect(ctx.destination);
        const pitchVar = 0.96 + Math.random() * 0.08;
        if (style === "open") {
          const popOsc = ctx.createOscillator();
          const popGain = ctx.createGain();
          popOsc.type = "sine";
          popOsc.frequency.setValueAtTime(175 * pitchVar, now);
          popOsc.frequency.exponentialRampToValueAtTime(720 * pitchVar, now + 0.036);
          popOsc.frequency.exponentialRampToValueAtTime(480 * pitchVar, now + 0.095);
          popGain.gain.setValueAtTime(1e-4, now);
          popGain.gain.linearRampToValueAtTime(0.68, now + 8e-3);
          popGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.1);
          popOsc.connect(popGain);
          popGain.connect(master);
          popOsc.start(now);
          popOsc.stop(now + 0.11);
          const puffStart = now + 0.022;
          const puffSrc = ctx.createBufferSource();
          puffSrc.buffer = this.createNoiseBuffer(ctx, 0.12);
          const puffFilter = ctx.createBiquadFilter();
          puffFilter.type = "bandpass";
          puffFilter.frequency.setValueAtTime(1850, puffStart);
          puffFilter.frequency.exponentialRampToValueAtTime(3600, puffStart + 0.1);
          puffFilter.Q.setValueAtTime(1.8, puffStart);
          const puffGain = ctx.createGain();
          puffGain.gain.setValueAtTime(1e-4, puffStart);
          puffGain.gain.linearRampToValueAtTime(0.24, puffStart + 0.014);
          puffGain.gain.exponentialRampToValueAtTime(1e-4, puffStart + 0.11);
          puffSrc.connect(puffFilter);
          puffFilter.connect(puffGain);
          puffGain.connect(master);
          puffSrc.start(puffStart);
          const glassOsc = ctx.createOscillator();
          const glassGain = ctx.createGain();
          glassOsc.type = "sine";
          glassOsc.frequency.setValueAtTime(1760 * pitchVar, now + 0.03);
          glassGain.gain.setValueAtTime(1e-4, now + 0.03);
          glassGain.gain.linearRampToValueAtTime(0.16, now + 0.038);
          glassGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.24);
          glassOsc.connect(glassGain);
          glassGain.connect(master);
          glassOsc.start(now + 0.03);
          glassOsc.stop(now + 0.25);
        }
        const notes = style === "open" ? [783.99, 987.77, 1174.66, 1479.98, 1567.98, 1975.53] : [783.99, 987.77, 1174.66, 1567.98, 1975.53, 2349.32];
        const arpStart = style === "open" ? now + 0.075 : now + 0.02;
        const stepSec = 0.056;
        notes.forEach((freq, idx) => {
          const t2 = arpStart + idx * stepSec;
          const isFinal = idx === notes.length - 1;
          const f = freq * pitchVar;
          const decay = isFinal ? 0.62 : 0.34;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, t2);
          gain.gain.setValueAtTime(1e-4, t2);
          gain.gain.linearRampToValueAtTime(isFinal ? 0.3 : 0.22, t2 + 8e-3);
          gain.gain.exponentialRampToValueAtTime(1e-4, t2 + decay);
          osc.connect(gain);
          gain.connect(master);
          osc.start(t2);
          osc.stop(t2 + decay + 0.02);
          const over = ctx.createOscillator();
          const overGain = ctx.createGain();
          over.type = "triangle";
          over.frequency.setValueAtTime(f * 2, t2);
          overGain.gain.setValueAtTime(1e-4, t2);
          overGain.gain.linearRampToValueAtTime(isFinal ? 0.1 : 0.065, t2 + 6e-3);
          overGain.gain.exponentialRampToValueAtTime(1e-4, t2 + decay * 0.65);
          over.connect(overGain);
          overGain.connect(master);
          over.start(t2);
          over.stop(t2 + decay * 0.68 + 0.02);
        });
      } catch {
      }
    }
    pickTrackForContext(context, advance) {
      const list = CONTEXT_PLAYLISTS[context];
      if (!list || list.length === 0) return null;
      if (advance) {
        this.contextIndices[context] = (this.contextIndices[context] + 1) % list.length;
      }
      const startIdx = this.contextIndices[context] % list.length;
      for (let offset = 0; offset < list.length; offset++) {
        const idx = (startIdx + offset) % list.length;
        const candidate = list[idx];
        if (!this.audioCache || this.audioCache.exists(candidate)) {
          if (list.length > 1 && (candidate === this.currentTrackKey || advance && this.recentTracks.includes(candidate)) && offset < list.length - 1) {
            continue;
          }
          this.contextIndices[context] = idx;
          return candidate;
        }
      }
      for (let offset = 0; offset < list.length; offset++) {
        const idx = (startIdx + offset) % list.length;
        const candidate = list[idx];
        if (!this.audioCache || this.audioCache.exists(candidate)) {
          if (list.length > 1 && candidate === this.currentTrackKey && offset < list.length - 1) {
            continue;
          }
          this.contextIndices[context] = idx;
          return candidate;
        }
      }
      return null;
    }
    recordRecentTrack(key) {
      this.recentTracks = [key, ...this.recentTracks.filter((k) => k !== key)].slice(0, 2);
    }
    getTrackDurationSec(sound) {
      if (typeof sound.totalDuration === "number" && Number.isFinite(sound.totalDuration) && sound.totalDuration > 0) {
        return sound.totalDuration;
      }
      return 0;
    }
    getTrackPositionSec(sound) {
      if (typeof sound.seek === "number" && Number.isFinite(sound.seek) && sound.seek > 0) {
        return sound.seek;
      }
      return Math.max(0, (performance.now() - this.trackStartedAt) / 1e3);
    }
    computeNextBoundaryDelayMs() {
      if (!this.currentBgm || !this.currentTrackKey) return 0;
      const posSec = this.getTrackPositionSec(this.currentBgm);
      const durSec = this.getTrackDurationSec(this.currentBgm);
      if (durSec >= MIN_ROTATABLE_TRACK_SECONDS) {
        const remaining = durSec - posSec;
        if (remaining <= END_FINISH_WINDOW_S) {
          const untilOutro = Math.max(0, remaining - END_CROSSFADE_S);
          return Math.round(untilOutro * 1e3);
        }
      }
      const meta = TRACK_META[this.currentTrackKey] ?? { bpm: 112, beatsPerBar: 4 };
      const barSec = 60 / meta.bpm * meta.beatsPerBar;
      const phraseSec = meta.beatsPerBar >= 6 ? barSec : barSec * 2;
      const minLead = 0.18;
      const nextPhrase = Math.ceil((posSec + minLead) / phraseSec) * phraseSec;
      const waitForPhrase = nextPhrase - posSec;
      if (waitForPhrase <= MAX_CONTEXT_WAIT_S) {
        return Math.round(waitForPhrase * 1e3);
      }
      const nextBar = Math.ceil((posSec + minLead) / barSec) * barSec;
      const waitForBar = Math.min(MAX_CONTEXT_WAIT_S, Math.max(minLead, nextBar - posSec));
      return Math.round(waitForBar * 1e3);
    }
    playTrack(key, fadeInMs) {
      if (!this.soundManager || this.audioCache && !this.audioCache.exists(key)) {
        return;
      }
      this.pendingTransition = null;
      this.endCrossfadeTriggered = false;
      const prevBgm = this.currentBgm;
      if (prevBgm) {
        this.detachCompleteListener(prevBgm);
        this.removeFadeForSound(prevBgm);
        if (prevBgm.isPlaying) {
          const curVol = this.getSoundVolume(prevBgm);
          this.enqueueFade(prevBgm, curVol, 0, Math.min(fadeInMs, END_CROSSFADE_MS), true);
        } else {
          this.stopAndDestroySound(prevBgm);
        }
        this.currentBgm = void 0;
      }
      const nextBgm = this.soundManager.add(key, {
        loop: false,
        volume: 0
      });
      const durSec = this.getTrackDurationSec(nextBgm);
      const isTinyStub = durSec > 0 && durSec < MIN_ROTATABLE_TRACK_SECONDS;
      if (isTinyStub && typeof nextBgm.setLoop === "function") {
        nextBgm.setLoop(true);
      }
      this.currentBgm = nextBgm;
      this.currentTrackKey = key;
      this.trackStartedAt = performance.now();
      this.isCurrentTrackTinyStub = isTinyStub;
      this.recordRecentTrack(key);
      if (!isTinyStub) {
        const onComplete = () => {
          if (this.currentBgm !== nextBgm) return;
          this.onCurrentTrackCompleted();
        };
        this.completeHandlers.set(nextBgm, onComplete);
        nextBgm.once("complete", onComplete);
      }
      nextBgm.play();
      this.enqueueFade(nextBgm, 0, BGM_TARGET_VOLUME, fadeInMs, false);
      this.ensureMonitorTimer();
    }
    onCurrentTrackCompleted() {
      this.pendingTransition = null;
      this.endCrossfadeTriggered = false;
      if (this.currentBgm) {
        this.detachCompleteListener(this.currentBgm);
        this.removeFadeForSound(this.currentBgm);
        try {
          this.currentBgm.destroy();
        } catch {
        }
        this.currentBgm = void 0;
      }
      if (this.musicMuted || !this.unlocked) {
        this.maybeClearMonitorTimer();
        return;
      }
      const nextKey = this.pickTrackForContext(this.currentContext, true);
      if (nextKey) {
        this.playTrack(nextKey, QUICK_FADE_IN_MS);
      }
    }
    resumeCurrentBgm() {
      if (!this.currentBgm) return;
      this.removeFadeForSound(this.currentBgm);
      this.setSoundVolume(this.currentBgm, 0);
      this.currentBgm.resume();
      this.enqueueFade(this.currentBgm, 0, BGM_TARGET_VOLUME, QUICK_FADE_IN_MS, false);
      this.ensureMonitorTimer();
    }
    enqueueFade(sound, from, to, durationMs, stopOnComplete) {
      this.removeFadeForSound(sound);
      if (durationMs <= 0) {
        this.setSoundVolume(sound, to);
        if (stopOnComplete) {
          this.stopAndDestroySound(sound);
        }
        return;
      }
      this.setSoundVolume(sound, from);
      this.activeFades.push({
        sound,
        from,
        to,
        startTime: performance.now(),
        durationMs,
        stopOnComplete
      });
      this.ensureMonitorTimer();
    }
    removeFadeForSound(sound) {
      this.activeFades = this.activeFades.filter((f) => f.sound !== sound);
    }
    stopAllFadingOutSounds() {
      const toStop = this.activeFades.filter((f) => f.stopOnComplete).map((f) => f.sound);
      this.activeFades = this.activeFades.filter((f) => !f.stopOnComplete);
      for (const s of toStop) {
        this.stopAndDestroySound(s);
      }
      this.maybeClearMonitorTimer();
    }
    ensureMonitorTimer() {
      if (this.monitorTimerId !== void 0) return;
      this.monitorTimerId = window.setInterval(() => this.tickMonitor(), MONITOR_INTERVAL_MS);
    }
    maybeClearMonitorTimer() {
      const needsMonitor = this.activeFades.length > 0 || this.pendingTransition !== null || this.currentBgm !== void 0 && this.currentBgm.isPlaying && !this.isCurrentTrackTinyStub && !this.musicMuted;
      if (!needsMonitor && this.monitorTimerId !== void 0) {
        window.clearInterval(this.monitorTimerId);
        this.monitorTimerId = void 0;
      }
    }
    tickMonitor() {
      const now = performance.now();
      if (this.activeFades.length > 0) {
        const remaining = [];
        for (const fade of this.activeFades) {
          const t2 = Math.min(1, Math.max(0, (now - fade.startTime) / fade.durationMs));
          const ease = fade.to > fade.from ? Math.sin(t2 * Math.PI * 0.5) : 1 - Math.cos(t2 * Math.PI * 0.5);
          const vol = fade.from + (fade.to - fade.from) * ease;
          try {
            this.setSoundVolume(fade.sound, vol);
          } catch {
            continue;
          }
          if (t2 >= 1) {
            if (fade.stopOnComplete) {
              this.stopAndDestroySound(fade.sound);
            }
          } else {
            remaining.push(fade);
          }
        }
        this.activeFades = remaining;
      }
      if (this.pendingTransition && now >= this.pendingTransition.triggerAtMs) {
        const pending = this.pendingTransition;
        this.pendingTransition = null;
        if (!this.musicMuted && this.unlocked && this.currentContext === pending.targetContext) {
          this.playTrack(pending.targetKey, pending.fadeMs);
          return;
        }
      }
      if (this.currentBgm && this.currentBgm.isPlaying && !this.isCurrentTrackTinyStub && !this.endCrossfadeTriggered && !this.musicMuted && this.unlocked) {
        const durSec = this.getTrackDurationSec(this.currentBgm);
        if (durSec >= MIN_ROTATABLE_TRACK_SECONDS + END_CROSSFADE_S) {
          const posSec = this.getTrackPositionSec(this.currentBgm);
          const remainingSec = durSec - posSec;
          if (remainingSec <= END_CROSSFADE_S && remainingSec > 0.05) {
            this.endCrossfadeTriggered = true;
            this.pendingTransition = null;
            const nextKey = this.pickTrackForContext(this.currentContext, true);
            if (nextKey) {
              this.playTrack(nextKey, END_CROSSFADE_MS);
              return;
            }
          }
        }
      }
      this.maybeClearMonitorTimer();
    }
    detachCompleteListener(sound) {
      const handler = this.completeHandlers.get(sound);
      if (handler) {
        try {
          sound.off("complete", handler);
        } catch {
        }
        this.completeHandlers.delete(sound);
      }
    }
    stopAndDestroySound(sound) {
      this.detachCompleteListener(sound);
      this.removeFadeForSound(sound);
      try {
        if (sound.isPlaying || sound.isPaused) {
          sound.stop();
        }
      } catch {
      }
      try {
        sound.destroy();
      } catch {
      }
    }
    getSoundVolume(sound) {
      return typeof sound.volume === "number" ? sound.volume : BGM_TARGET_VOLUME;
    }
    setSoundVolume(sound, value) {
      const clamped = Math.max(0, Math.min(1, value));
      if (typeof sound.setVolume === "function") {
        sound.setVolume(clamped);
      } else if ("volume" in sound) {
        sound.volume = clamped;
      }
    }
  };
  var audioManager = new AudioController();

  // src/infoModal.ts
  var modalOverlay = null;
  var keydownHandler = null;
  var MIT_LICENSE_TEXT = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;
  var APACHE_2_NOTICE = `Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.`;
  var OFL_1_1_NOTICE = `This Font Software is licensed under the SIL Open Font License, Version 1.1 (OFL-1.1).

Permission is hereby granted, free of charge, to any person obtaining a copy of the Font Software, to use, study, copy, merge, embed, modify, redistribute, and sell modified and unmodified copies of the Font Software, subject to the conditions of the SIL Open Font License 1.1 (http://scripts.sil.org/OFL).

THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.`;
  function getOpenSourceLicenses() {
    return [
      {
        name: "Phaser",
        version: "4.2.1",
        licenseBadge: t("MIT-Lizenz", "MIT License"),
        copyright: "\xA9 Richard Davey / Phaser Studio Inc.",
        role: t("2D-HTML5-Spiel-Engine (Laufzeitbibliothek)", "2D HTML5 Game Engine (Runtime Library)"),
        licenseText: `Copyright (c) 2013-2026 Richard Davey, Phaser Studio Inc.

${MIT_LICENSE_TEXT}`
      },
      {
        name: "TypeScript",
        version: "5.9.3",
        licenseBadge: "Apache-2.0",
        copyright: "\xA9 Microsoft Corporation",
        role: t("Programmiersprache & Typpr\xFCfung (Build-Werkzeug)", "Programming Language & Type Checker (Build Tool)"),
        licenseText: `Copyright (c) Microsoft Corporation.

${APACHE_2_NOTICE}`
      },
      {
        name: "esbuild",
        version: "0.28.2",
        licenseBadge: t("MIT-Lizenz", "MIT License"),
        copyright: "\xA9 Evan Wallace",
        role: t("JavaScript-/TypeScript-Bundler (Build-Werkzeug)", "JavaScript/TypeScript Bundler (Build Tool)"),
        licenseText: `Copyright (c) 2020 Evan Wallace

${MIT_LICENSE_TEXT}`
      },
      {
        name: "Lilita One & Varela Round",
        version: "OFL 1.1",
        licenseBadge: "SIL OFL 1.1",
        copyright: "Lilita One \xA9 Juan Montoreano \xB7 Varela Round \xA9 Admix Designs / Joe Prince",
        role: t("Eingebettete Spiel-Schriftarten (Offline-Fonts)", "Embedded Game Fonts (Offline Fonts)"),
        licenseText: OFL_1_1_NOTICE
      }
    ];
  }
  function injectStyles() {
    if (document.getElementById("pirate-info-styles")) return;
    const style = document.createElement("style");
    style.id = "pirate-info-styles";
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
  function isInfoModalOpen() {
    return modalOverlay !== null;
  }
  function closeInfoModal() {
    if (keydownHandler) {
      window.removeEventListener("keydown", keydownHandler);
      keydownHandler = null;
    }
    if (modalOverlay) {
      modalOverlay.remove();
      modalOverlay = null;
    }
    gameState.snapshot.infoModalOpen = false;
  }
  function openInfoModal(options) {
    injectStyles();
    closeInfoModal();
    ttsManager.stop();
    const scrim = document.createElement("div");
    scrim.className = "pi-scrim";
    scrim.id = "pirate-info-modal";
    scrim.setAttribute("role", "dialog");
    scrim.setAttribute("aria-modal", "true");
    scrim.setAttribute("aria-label", t("\xDCber & Lizenzen", "About & Licenses"));
    const panel = document.createElement("div");
    panel.className = "pi-panel";
    panel.addEventListener("pointerdown", (e) => e.stopPropagation());
    panel.addEventListener("click", (e) => e.stopPropagation());
    const header = document.createElement("div");
    header.className = "pi-header";
    const title = document.createElement("h2");
    title.className = "pi-title";
    title.textContent = t("\xDCber & Lizenzen", "About & Licenses");
    const closeX = document.createElement("button");
    closeX.type = "button";
    closeX.className = "pi-close-x";
    closeX.textContent = "\u2715";
    closeX.setAttribute("aria-label", t("Schlie\xDFen", "Close"));
    closeX.addEventListener("click", () => {
      options?.onClickSfx?.();
      closeInfoModal();
    });
    header.append(title, closeX);
    const body = document.createElement("div");
    body.className = "pi-body";
    const devSec = document.createElement("section");
    devSec.className = "pi-section";
    const devTitle = document.createElement("h3");
    devTitle.className = "pi-section-title";
    devTitle.textContent = t(
      "Piraten Malreihe \u2013 \xDCber das Spiel",
      "Pirate Times Tables \u2013 About the Game"
    );
    const kvGrid = document.createElement("div");
    kvGrid.className = "pi-kv-grid";
    const addKv = (label, value) => {
      const l = document.createElement("div");
      l.className = "pi-kv-label";
      l.textContent = label;
      const v = document.createElement("div");
      v.className = "pi-kv-value";
      v.textContent = value;
      kvGrid.append(l, v);
    };
    addKv(
      t("Titel:", "Title:"),
      t(
        "Piraten Malreihe \u2013 Das Einmaleins-Abenteuer",
        "Pirate Times Tables \u2013 The Multiplication Adventure"
      )
    );
    addKv(t("Entwickler:", "Developer:"), "Andreas Jakl");
    addKv(
      t("Credits:", "Credits:"),
      t("Erstellt mit Pillowfort (Google Labs)", "Created with Pillowfort (Google Labs)")
    );
    const aboutDesc = document.createElement("p");
    aboutDesc.className = "pi-text";
    aboutDesc.textContent = t(
      "Ein liebevoll gestaltetes Lernspiel zum \xDCben des kleinen Einmaleins (1\xD71 bis 10\xD710) mit 11 Schatzkarten-Inseln, Sammel-Urkunden und Schiff-Ausr\xFCstung.",
      "A lovingly crafted educational game for practicing multiplication tables (1\xD71 to 10\xD710) with 11 treasure map islands, collectible certificates, and ship upgrades."
    );
    devSec.append(devTitle, kvGrid, aboutDesc);
    const privacySec = document.createElement("section");
    privacySec.className = "pi-section privacy";
    const privacyTitle = document.createElement("h3");
    privacyTitle.className = "pi-section-title";
    privacyTitle.textContent = t(
      "Datenschutz & Kinderfreundlichkeit",
      "Privacy & Child Safety"
    );
    const privacyList = document.createElement("ul");
    privacyList.className = "pi-list";
    const privacyItems = [
      [
        t("100 % lokal auf dem Ger\xE4t:", "100% local on this device:"),
        t(
          "Alle Spielst\xE4nde, Piraten-Profile, Urkunden und Einstellungen werden ausschlie\xDFlich lokal auf diesem Ger\xE4t gespeichert.",
          "All save data, pirate profiles, certificates, and settings are stored exclusively on this device."
        )
      ],
      [
        t("Kein Konto erforderlich:", "No account required:"),
        t(
          "Es wird kein Benutzerkonto, keine E-Mail-Adresse und kein Passwort ben\xF6tigt.",
          "No user account, email address, or password is needed."
        )
      ],
      [
        t("Keine Datenerhebung:", "No data collection:"),
        t(
          "Es werden keine personenbezogenen Daten erhoben, \xFCbertragen oder an Dritte weitergegeben.",
          "No personal data is collected, transmitted, or shared with third parties."
        )
      ],
      [
        t("Werbefrei & ohne Tracking:", "Ad-free & no tracking:"),
        t(
          "Keine Werbung, keine In-App-K\xE4ufe und keine Analyse- oder Tracking-Dienste.",
          "No ads, no in-app purchases, and no analytics or tracking services."
        )
      ],
      [
        t("Optionaler Speicher-Code:", "Optional save code:"),
        t(
          "Der Speicher-Code im Profil-Men\xFC dient nur zur manuellen Sicherung oder \xDCbertragung zwischen eigenen Ger\xE4ten.",
          "The save code in the Profile menu is only for manual backup or transferring progress between your own devices."
        )
      ]
    ];
    for (const [lead, detail] of privacyItems) {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${lead} `;
      li.append(strong, document.createTextNode(detail));
      privacyList.appendChild(li);
    }
    privacySec.append(privacyTitle, privacyList);
    const licSec = document.createElement("section");
    licSec.className = "pi-section";
    const licTitle = document.createElement("h3");
    licTitle.className = "pi-section-title";
    licTitle.textContent = t("Software-Lizenzen (Open Source)", "Open-Source Software Licenses");
    const licIntro = document.createElement("p");
    licIntro.className = "pi-text";
    licIntro.textContent = t(
      "Dieses Spiel verwendet die folgenden Open-Source-Bibliotheken, Werkzeuge und Schriftarten:",
      "This game uses the following open-source libraries, tools, and fonts:"
    );
    const licList = document.createElement("div");
    licList.className = "pi-license-list";
    for (const entry of getOpenSourceLicenses()) {
      const card = document.createElement("div");
      card.className = "pi-license-card";
      const top = document.createElement("div");
      top.className = "pi-license-top";
      const name = document.createElement("span");
      name.className = "pi-license-name";
      name.textContent = `${entry.name} (${entry.version})`;
      const badge = document.createElement("span");
      badge.className = "pi-license-badge";
      badge.textContent = entry.licenseBadge;
      top.append(name, badge);
      const meta = document.createElement("div");
      meta.className = "pi-license-meta";
      meta.textContent = `${entry.role} \xB7 ${entry.copyright}`;
      const details = document.createElement("details");
      details.className = "pi-details";
      const summary = document.createElement("summary");
      summary.textContent = t("Lizenztext anzeigen", "Show license text");
      const pre = document.createElement("pre");
      pre.textContent = entry.licenseText;
      details.append(summary, pre);
      card.append(top, meta, details);
      licList.appendChild(card);
    }
    licSec.append(licTitle, licIntro, licList);
    body.append(devSec, privacySec, licSec);
    const footer = document.createElement("div");
    footer.className = "pi-footer";
    const footerNote = document.createElement("span");
    footerNote.className = "pi-footer-note";
    footerNote.textContent = t(
      "\xA9 Andreas Jakl \xB7 Piraten Malreihe",
      "\xA9 Andreas Jakl \xB7 Pirate Times Tables"
    );
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "pi-btn";
    closeBtn.id = "pi-close-btn";
    closeBtn.textContent = t("Schlie\xDFen", "Close");
    closeBtn.addEventListener("click", () => {
      options?.onClickSfx?.();
      closeInfoModal();
    });
    footer.append(footerNote, closeBtn);
    panel.append(header, body, footer);
    scrim.appendChild(panel);
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim) {
        options?.onClickSfx?.();
        closeInfoModal();
      }
    });
    keydownHandler = (e) => {
      if (e.key === "Escape") {
        closeInfoModal();
      }
    };
    window.addEventListener("keydown", keydownHandler);
    document.body.appendChild(scrim);
    modalOverlay = scrim;
    gameState.snapshot.infoModalOpen = true;
  }

  // src/scenes/BootScene.ts
  var import_phaser2 = __toESM(require_phaser(), 1);

  // src/uiHelpers.ts
  var import_phaser = __toESM(require_phaser(), 1);
  var FONT_DISPLAY = "LilitaOne, VarelaRound, sans-serif";
  var FONT_BODY = "VarelaRound, sans-serif";
  function getRenderDpr() {
    const raw = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    return Math.max(1, Math.min(4, raw));
  }
  function getTextResolution() {
    return Math.max(1, Math.min(4, Math.ceil(getRenderDpr())));
  }
  var safeAreaProbe = null;
  function ensureSafeAreaProbe() {
    if (typeof document === "undefined" || !document.body) return null;
    if (!safeAreaProbe || !safeAreaProbe.isConnected) {
      safeAreaProbe = document.createElement("div");
      safeAreaProbe.id = "pf-safe-area-probe";
      safeAreaProbe.setAttribute("aria-hidden", "true");
      safeAreaProbe.style.cssText = [
        "position:fixed",
        "top:0",
        "left:0",
        "width:0",
        "height:0",
        "visibility:hidden",
        "pointer-events:none",
        "padding-top:env(safe-area-inset-top, 0px)",
        "padding-right:env(safe-area-inset-right, 0px)",
        "padding-bottom:env(safe-area-inset-bottom, 0px)",
        "padding-left:env(safe-area-inset-left, 0px)"
      ].join(";");
      document.body.appendChild(safeAreaProbe);
    }
    return safeAreaProbe;
  }
  function getSafeAreaInsets() {
    const probe = ensureSafeAreaProbe();
    if (!probe || typeof window === "undefined") {
      return { top: 0, right: 0, bottom: 0, left: 0 };
    }
    const cs = window.getComputedStyle(probe);
    const rootCs = window.getComputedStyle(document.documentElement);
    const parsePx = (v) => {
      const n = parseFloat(v);
      return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
    };
    return {
      top: Math.max(parsePx(cs.paddingTop), parsePx(rootCs.getPropertyValue("--pf-safe-top"))),
      right: Math.max(parsePx(cs.paddingRight), parsePx(rootCs.getPropertyValue("--pf-safe-right"))),
      bottom: Math.max(parsePx(cs.paddingBottom), parsePx(rootCs.getPropertyValue("--pf-safe-bottom"))),
      left: Math.max(parsePx(cs.paddingLeft), parsePx(rootCs.getPropertyValue("--pf-safe-left")))
    };
  }
  function spawnSparkleBurst(scene, x, y, options) {
    const depth = options?.depth ?? 55;
    const count = options?.count ?? 14;
    const radius = options?.radius ?? 76;
    const colors = options?.colors ?? [16707722, 16498468, 16777215, 3718648, 4906624];
    const ring = scene.add.graphics().setPosition(x, y).setDepth(depth);
    ring.lineStyle(4, 16707722, 0.95);
    ring.strokeCircle(0, 0, 18);
    scene.tweens.add({
      targets: ring,
      scaleX: 3.1,
      scaleY: 3.1,
      alpha: 0,
      duration: 460,
      ease: "Quad.easeOut",
      onComplete: () => ring.destroy()
    });
    for (let i = 0; i < count; i++) {
      const angle = Math.PI * 2 * i / count + import_phaser.default.Math.FloatBetween(-0.22, 0.22);
      const dist = import_phaser.default.Math.FloatBetween(radius * 0.52, radius * 1.15);
      const col = colors[i % colors.length];
      const size = import_phaser.default.Math.FloatBetween(5, 9);
      const star = scene.add.graphics().setPosition(x, y).setDepth(depth + 1);
      star.fillStyle(col, 1);
      star.fillTriangle(0, -size, size * 0.36, 0, -size * 0.36, 0);
      star.fillTriangle(0, size, size * 0.36, 0, -size * 0.36, 0);
      star.fillTriangle(-size, 0, 0, -size * 0.36, 0, size * 0.36);
      star.fillTriangle(size, 0, 0, -size * 0.36, 0, size * 0.36);
      scene.tweens.add({
        targets: star,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist - 8,
        angle: import_phaser.default.Math.Between(-90, 90),
        scaleX: 0.2,
        scaleY: 0.2,
        alpha: 0,
        duration: import_phaser.default.Math.Between(420, 680),
        ease: "Cubic.easeOut",
        onComplete: () => star.destroy()
      });
    }
  }
  function createPirateButton(scene, x, y, width, height, label, onClick, options) {
    const fill = options?.fillColor ?? 16096779;
    const border = options?.borderColor ?? 4528643;
    const highlight = options?.highlightColor ?? 16639626;
    const textColor = options?.textColor ?? "#451a03";
    const fontSize = options?.fontSize ?? Math.round(height * 0.45);
    const container = scene.add.container(x, y);
    container.setDepth(options?.depth ?? 30);
    const shadow = scene.add.graphics();
    shadow.fillStyle(2691074, 0.42);
    shadow.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, Math.min(20, height * 0.35));
    const bg = scene.add.graphics();
    const radius = Math.min(20, height * 0.35);
    bg.fillStyle(fill, 1);
    bg.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
    bg.fillStyle(highlight, 0.35);
    bg.fillRoundedRect(-width / 2 + 5, -height / 2 + 4, width - 10, height * 0.38, Math.max(6, radius - 4));
    bg.lineStyle(4, border, 1);
    bg.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);
    const txt = scene.add.text(0, 0, label, {
      fontFamily: FONT_DISPLAY,
      fontSize: `${fontSize}px`,
      color: textColor,
      align: "center"
    }).setOrigin(0.5);
    container.add([shadow, bg, txt]);
    const hitZone = scene.add.zone(0, 0, width, height).setInteractive({ useHandCursor: true });
    container.add(hitZone);
    hitZone.on("pointerover", () => {
      scene.tweens.add({
        targets: container,
        scaleX: 1.05,
        scaleY: 1.05,
        duration: 90,
        ease: "Back.easeOut"
      });
    });
    hitZone.on("pointerout", () => {
      scene.tweens.add({
        targets: container,
        scaleX: 1,
        scaleY: 1,
        duration: 100
      });
    });
    hitZone.on("pointerdown", () => {
      container.setScale(0.95);
    });
    hitZone.on("pointerup", () => {
      container.setScale(1.03);
      audioManager.unlockAndStartMusic(scene);
      audioManager.playSfx(scene, "sfx_click", 0.65);
      onClick();
    });
    const handle = {
      container,
      setLabel: (t2) => {
        txt.setText(t2);
        return handle;
      },
      setPosition: (nx, ny) => {
        container.setPosition(nx, ny);
        return handle;
      },
      setScale: (s) => {
        container.setScale(s);
        return handle;
      }
    };
    return handle;
  }
  function createCoinBadge(scene, x, y, depth = 30) {
    const container = scene.add.container(x, y).setDepth(depth);
    const w = 130;
    const h = 44;
    const bg = scene.add.graphics();
    bg.fillStyle(4528643, 0.88);
    bg.fillRoundedRect(-w / 2, -h / 2, w, h, 22);
    bg.lineStyle(3, 16498468, 1);
    bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 22);
    const icon = scene.add.image(-w / 2 + 23, 0, "gold_coin").setDisplaySize(30, 30);
    const txt = scene.add.text(14, 0, String(gameState.save.totalCoins), {
      fontFamily: FONT_DISPLAY,
      fontSize: "23px",
      color: "#fef08a"
    }).setOrigin(0.5);
    container.add([bg, icon, txt]);
    return {
      container,
      setCoins: (coins) => txt.setText(String(coins))
    };
  }
  function createAudioControls(scene, x, y, depth = 30, options) {
    const container = scene.add.container(x, y).setDepth(depth);
    const showTts = ttsManager.isSupported();
    const btnW = showTts ? 52 : 54;
    const btnH = 44;
    const gap = showTts ? 5 : 6;
    const totalWidth = showTts ? btnW * 3 + gap * 2 : btnW * 2 + gap;
    const musicX = showTts ? -(btnW + gap) : -(btnW + gap) / 2;
    const sfxX = showTts ? 0 : (btnW + gap) / 2;
    const ttsX = btnW + gap;
    const musicGroup = scene.add.container(musicX, 0);
    const musicBg = scene.add.graphics();
    const musicIcon = scene.add.graphics();
    const musicLabel = scene.add.text(0, 13, "Musik", {
      fontFamily: FONT_BODY,
      fontSize: "10px",
      fontStyle: "bold",
      color: "#fef3c7"
    }).setOrigin(0.5);
    const musicZone = scene.add.zone(0, 0, btnW, btnH).setInteractive({ useHandCursor: true });
    musicGroup.add([musicBg, musicIcon, musicLabel, musicZone]);
    const sfxGroup = scene.add.container(sfxX, 0);
    const sfxBg = scene.add.graphics();
    const sfxIcon = scene.add.graphics();
    const sfxLabel = scene.add.text(0, 13, "Effekte", {
      fontFamily: FONT_BODY,
      fontSize: "10px",
      fontStyle: "bold",
      color: "#fef3c7"
    }).setOrigin(0.5);
    const sfxZone = scene.add.zone(0, 0, btnW, btnH).setInteractive({ useHandCursor: true });
    sfxGroup.add([sfxBg, sfxIcon, sfxLabel, sfxZone]);
    let ttsGroup;
    let ttsBg;
    let ttsIcon;
    let ttsLabel;
    let ttsZone;
    if (showTts) {
      ttsGroup = scene.add.container(ttsX, 0);
      ttsBg = scene.add.graphics();
      ttsIcon = scene.add.graphics();
      ttsLabel = scene.add.text(0, 13, "Vorlesen", {
        fontFamily: FONT_BODY,
        fontSize: "9.5px",
        fontStyle: "bold",
        color: "#fef3c7"
      }).setOrigin(0.5);
      ttsZone = scene.add.zone(0, 0, btnW, btnH).setInteractive({ useHandCursor: true });
      ttsGroup.add([ttsBg, ttsIcon, ttsLabel, ttsZone]);
    }
    const draw = () => {
      const musicMuted = audioManager.isMusicMuted();
      const sfxMuted = audioManager.isSfxMuted();
      musicLabel.setText(t("Musik", "Music"));
      sfxLabel.setText(t("Effekte", "SFX"));
      if (ttsLabel) {
        ttsLabel.setText(t("Vorlesen", "Read"));
      }
      musicBg.clear();
      musicBg.fillStyle(musicMuted ? 7877903 : 4528643, 0.9);
      musicBg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
      musicBg.lineStyle(2.5, musicMuted ? 16557477 : 16498468, 1);
      musicBg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
      musicIcon.clear();
      const mColor = musicMuted ? 16557477 : 16707722;
      musicIcon.fillStyle(mColor, 1);
      musicIcon.fillEllipse(-6, -1, 7, 5);
      musicIcon.fillEllipse(5, -3, 7, 5);
      musicIcon.fillRect(-4, -15, 2.5, 14);
      musicIcon.fillRect(7, -17, 2.5, 14);
      musicIcon.beginPath();
      musicIcon.lineStyle(3, mColor, 1);
      musicIcon.moveTo(-4, -15);
      musicIcon.lineTo(9.5, -17);
      musicIcon.strokePath();
      if (musicMuted) {
        musicIcon.lineStyle(2.8, 15680580, 1);
        musicIcon.beginPath();
        musicIcon.moveTo(-12, -16);
        musicIcon.lineTo(12, 2);
        musicIcon.strokePath();
        musicLabel.setColor("#fecaca");
      } else {
        musicLabel.setColor("#fef3c7");
      }
      sfxBg.clear();
      sfxBg.fillStyle(sfxMuted ? 7877903 : 4528643, 0.9);
      sfxBg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
      sfxBg.lineStyle(2.5, sfxMuted ? 16557477 : 16498468, 1);
      sfxBg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
      sfxIcon.clear();
      const sColor = sfxMuted ? 16557477 : 16707722;
      const sx = -4;
      const sy = -7;
      sfxIcon.fillStyle(sColor, 1);
      sfxIcon.fillRect(sx - 9, sy - 4, 5, 8);
      sfxIcon.fillTriangle(sx - 4, sy - 4, sx + 3, sy - 9, sx + 3, sy + 9);
      sfxIcon.fillTriangle(sx - 4, sy - 4, sx - 4, sy + 4, sx + 3, sy + 9);
      if (sfxMuted) {
        sfxIcon.lineStyle(2.6, 15680580, 1);
        sfxIcon.beginPath();
        sfxIcon.moveTo(sx + 6, sy - 5);
        sfxIcon.lineTo(sx + 13, sy + 5);
        sfxIcon.moveTo(sx + 13, sy - 5);
        sfxIcon.lineTo(sx + 6, sy + 5);
        sfxIcon.strokePath();
        sfxLabel.setColor("#fecaca");
      } else {
        sfxIcon.lineStyle(2, sColor, 1);
        sfxIcon.beginPath();
        sfxIcon.arc(sx + 4, sy, 4.5, -0.75, 0.75);
        sfxIcon.strokePath();
        sfxIcon.beginPath();
        sfxIcon.arc(sx + 4, sy, 8, -0.75, 0.75);
        sfxIcon.strokePath();
        sfxLabel.setColor("#fef3c7");
      }
      if (showTts && ttsBg && ttsIcon && ttsLabel) {
        const ttsOn = ttsManager.isEnabled();
        const speaking = ttsManager.isSpeaking();
        ttsBg.clear();
        ttsBg.fillStyle(speaking ? 165063 : ttsOn ? 1409085 : 4528643, 0.92);
        ttsBg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
        ttsBg.lineStyle(2.5, speaking ? 16707722 : ttsOn ? 8843180 : 9741240, 1);
        ttsBg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 16);
        ttsIcon.clear();
        const tColor = speaking ? 16707722 : ttsOn ? 16777215 : 13358561;
        ttsIcon.fillStyle(tColor, 1);
        ttsIcon.fillRoundedRect(-12, -16, 16, 12, 4);
        ttsIcon.fillTriangle(-8, -4, -3, -4, -10, 1);
        ttsIcon.fillStyle(speaking ? 165063 : ttsOn ? 1409085 : 4528643, 1);
        ttsIcon.fillCircle(-8, -10, 1.4);
        ttsIcon.fillCircle(-4, -10, 1.4);
        ttsIcon.fillCircle(0, -10, 1.4);
        if (ttsOn || speaking) {
          ttsIcon.lineStyle(2, tColor, 1);
          ttsIcon.beginPath();
          ttsIcon.arc(5, -10, 4.2, -0.7, 0.7);
          ttsIcon.strokePath();
          ttsIcon.beginPath();
          ttsIcon.arc(5, -10, 7.6, -0.7, 0.7);
          ttsIcon.strokePath();
          ttsLabel.setColor("#ffffff");
        } else {
          ttsIcon.lineStyle(2.2, 9741240, 1);
          ttsIcon.beginPath();
          ttsIcon.moveTo(7, -14);
          ttsIcon.lineTo(13, -6);
          ttsIcon.moveTo(13, -14);
          ttsIcon.lineTo(7, -6);
          ttsIcon.strokePath();
          ttsLabel.setColor("#cbd5e1");
        }
      }
    };
    draw();
    musicZone.on("pointerover", () => musicGroup.setScale(1.06));
    musicZone.on("pointerout", () => musicGroup.setScale(1));
    musicZone.on("pointerup", () => {
      audioManager.toggleMusic(scene);
      gameState.syncSnapshotMeta();
      draw();
      audioManager.playSfx(scene, "sfx_click", 0.6);
    });
    sfxZone.on("pointerover", () => sfxGroup.setScale(1.06));
    sfxZone.on("pointerout", () => sfxGroup.setScale(1));
    sfxZone.on("pointerup", () => {
      audioManager.toggleSfx(scene);
      gameState.syncSnapshotMeta();
      draw();
      audioManager.playSfx(scene, "sfx_click", 0.6);
    });
    if (showTts && ttsGroup && ttsZone) {
      ttsZone.on("pointerover", () => ttsGroup.setScale(1.06));
      ttsZone.on("pointerout", () => ttsGroup.setScale(1));
      ttsZone.on("pointerup", () => {
        const next = ttsManager.toggle();
        gameState.syncSnapshotMeta();
        draw();
        audioManager.playSfx(scene, "sfx_click", 0.6);
        options?.onTtsToggle?.(next);
      });
      const unsub = ttsManager.onStateChange(() => {
        if (scene.sys.isActive()) draw();
      });
      scene.events.once("shutdown", unsub);
      container.add([musicGroup, sfxGroup, ttsGroup]);
    } else {
      container.add([musicGroup, sfxGroup]);
    }
    return { container, width: totalWidth, refresh: draw };
  }
  function createSpeakButton(scene, x, y, depth, onClick, options) {
    const compact = Boolean(options?.compact);
    const w = compact ? 36 : 114;
    const h = compact ? 34 : 34;
    const container = scene.add.container(x, y).setDepth(depth);
    const supported = ttsManager.isSupported();
    container.setVisible(supported);
    const bg = scene.add.graphics();
    const icon = scene.add.graphics();
    const label = compact ? void 0 : scene.add.text(11, 0, t("Vorlesen", "Read"), {
      fontFamily: FONT_DISPLAY,
      fontSize: "15px",
      color: "#ffffff"
    }).setOrigin(0.5);
    const hitZone = scene.add.zone(0, 0, w, h).setInteractive({ useHandCursor: true });
    const draw = () => {
      if (!supported) return;
      const speaking = ttsManager.isSpeaking();
      const radius = compact ? 11 : 14;
      bg.clear();
      bg.fillStyle(speaking ? 14427686 : 165063, 0.96);
      bg.fillRoundedRect(-w / 2, -h / 2, w, h, radius);
      bg.lineStyle(2.5, speaking ? 16698058 : 805486, 1);
      bg.strokeRoundedRect(-w / 2, -h / 2, w, h, radius);
      icon.clear();
      const ix = compact ? -2 : -39;
      if (speaking) {
        icon.fillStyle(16777215, 1);
        icon.fillRoundedRect(ix - 5, -6, 12, 12, 2);
        label?.setText(t("Stopp", "Stop"));
      } else {
        icon.fillStyle(16707722, 1);
        icon.fillRect(ix - 7, -4, 4.5, 8);
        icon.fillTriangle(ix - 2.5, -4, ix + 3.5, -8.5, ix + 3.5, 8.5);
        icon.fillTriangle(ix - 2.5, -4, ix - 2.5, 4, ix + 3.5, 8.5);
        icon.lineStyle(2, 16707722, 1);
        icon.beginPath();
        icon.arc(ix + 4.5, 0, 4.2, -0.7, 0.7);
        icon.strokePath();
        icon.beginPath();
        icon.arc(ix + 4.5, 0, 7.2, -0.7, 0.7);
        icon.strokePath();
        label?.setText(t("Vorlesen", "Read"));
      }
    };
    draw();
    if (supported) {
      hitZone.on("pointerover", () => container.setScale(container.scaleX * 1.06));
      hitZone.on("pointerout", () => {
        const base = container.getData("baseScale") ?? 1;
        container.setScale(base);
      });
      hitZone.on("pointerup", () => {
        const base = container.getData("baseScale") ?? 1;
        container.setScale(base);
        audioManager.playSfx(scene, "sfx_click", 0.55);
        onClick();
      });
      const unsub = ttsManager.onStateChange(() => {
        if (scene.sys.isActive()) draw();
      });
      scene.events.once("shutdown", unsub);
    }
    container.add(label ? [bg, icon, label, hitZone] : [bg, icon, hitZone]);
    const handle = {
      container,
      setPosition: (nx, ny) => {
        container.setPosition(nx, ny);
        return handle;
      },
      setScale: (s) => {
        container.setData("baseScale", s);
        container.setScale(s);
        return handle;
      },
      setVisible: (v) => {
        container.setVisible(supported && v);
        return handle;
      },
      refresh: draw
    };
    return handle;
  }
  function createProfileButton(scene, x, y, depth, onClick) {
    return createPirateButton(scene, x, y, 96, 44, t("Profil", "Profile"), onClick, {
      fillColor: 1013358,
      highlightColor: 6220500,
      borderColor: 1265226,
      textColor: "#ffffff",
      fontSize: 19,
      depth
    });
  }
  function createInfoButton(scene, x, y, depth, onClick, compact = false) {
    const width = compact ? 44 : 80;
    const label = compact ? "i" : "Info";
    return createPirateButton(scene, x, y, width, 44, label, onClick, {
      fillColor: 16708551,
      highlightColor: 16777215,
      borderColor: 7877903,
      textColor: "#451a03",
      fontSize: compact ? 22 : 18,
      depth
    });
  }
  function createLanguageToggleButton(scene, x, y, depth, onToggle) {
    const w = 78;
    const h = 44;
    const container = scene.add.container(x, y).setDepth(depth);
    const bg = scene.add.graphics();
    const activePill = scene.add.graphics();
    const deText = scene.add.text(-18, 0, "DE", {
      fontFamily: FONT_DISPLAY,
      fontSize: "15px",
      color: "#451a03"
    }).setOrigin(0.5);
    const enText = scene.add.text(18, 0, "EN", {
      fontFamily: FONT_DISPLAY,
      fontSize: "15px",
      color: "#fef3c7"
    }).setOrigin(0.5);
    const hitZone = scene.add.zone(0, 0, w, h).setInteractive({ useHandCursor: true });
    const draw = () => {
      const lang = getLanguage();
      bg.clear();
      bg.fillStyle(4528643, 0.9);
      bg.fillRoundedRect(-w / 2, -h / 2, w, h, 16);
      bg.lineStyle(2.5, 16498468, 1);
      bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 16);
      activePill.clear();
      activePill.fillStyle(16096779, 1);
      const pillX = lang === "de" ? -w / 2 + 4 : 1;
      activePill.fillRoundedRect(pillX, -h / 2 + 4, w / 2 - 5, h - 8, 12);
      deText.setColor(lang === "de" ? "#451a03" : "#fde68a");
      enText.setColor(lang === "en" ? "#451a03" : "#fde68a");
    };
    draw();
    hitZone.on("pointerover", () => {
      const base = container.getData("baseScale") ?? 1;
      container.setScale(base * 1.05);
    });
    hitZone.on("pointerout", () => {
      const base = container.getData("baseScale") ?? 1;
      container.setScale(base);
    });
    hitZone.on("pointerup", () => {
      const base = container.getData("baseScale") ?? 1;
      container.setScale(base);
      audioManager.unlockAndStartMusic(scene);
      audioManager.playSfx(scene, "sfx_click", 0.65);
      const next = getLanguage() === "de" ? "en" : "de";
      gameState.setAppLanguage(next);
      draw();
      onToggle(next);
    });
    container.add([bg, activePill, deText, enText, hitZone]);
    const handle = {
      container,
      width: w,
      setPosition: (nx, ny) => {
        container.setPosition(nx, ny);
        return handle;
      },
      setScale: (s) => {
        container.setData("baseScale", s);
        container.setScale(s);
        return handle;
      },
      refresh: draw
    };
    return handle;
  }

  // src/scenes/BootScene.ts
  var BootScene = class extends import_phaser2.default.Scene {
    fontsReady = false;
    saveReady = false;
    assetsReady = false;
    launched = false;
    constructor() {
      super({ key: "BootScene" });
    }
    preload() {
      const { width, height } = this.scale;
      const cx = width / 2;
      const cy = height / 2;
      const bg = this.add.graphics();
      bg.fillGradientStyle(165063, 165063, 947344, 947344, 1);
      bg.fillRect(0, 0, width, height);
      const loadingText = this.add.text(cx, cy - 36, t("Das Piratenschiff wird beladen...", "Loading the pirate ship..."), {
        fontFamily: FONT_DISPLAY,
        fontSize: "28px",
        color: "#fef3c7",
        stroke: "#451a03",
        strokeThickness: 6
      }).setOrigin(0.5);
      const barW = Math.min(340, width * 0.72);
      const barH = 26;
      const barBg = this.add.graphics();
      barBg.fillStyle(4528643, 0.85);
      barBg.fillRoundedRect(cx - barW / 2, cy, barW, barH, 13);
      barBg.lineStyle(3, 16498468, 1);
      barBg.strokeRoundedRect(cx - barW / 2, cy, barW, barH, 13);
      const barFill = this.add.graphics();
      this.load.on("progress", (val) => {
        barFill.clear();
        barFill.fillStyle(16498468, 1);
        const fillW = Math.max(12, (barW - 8) * val);
        barFill.fillRoundedRect(cx - barW / 2 + 4, cy + 4, fillW, barH - 8, 9);
      });
      this.load.on("complete", () => {
        loadingText.setText(t("Leinen los!", "Cast off!"));
        this.assetsReady = true;
        this.tryLaunch();
      });
      this.load.image("ocean_sky", "assets/backgrounds/ocean_sky.png");
      this.load.image("treasure_map", "assets/backgrounds/treasure_map.png");
      this.load.image("ocean_waves", "assets/backgrounds/ocean_waves.png");
      this.load.image("josefine", "assets/sprites/josefine.png");
      this.load.image("pirate_ship", "assets/sprites/pirate_ship.png");
      this.load.image("treasure_island", "assets/sprites/treasure_island.png");
      this.load.image("wooden_barrel", "assets/sprites/wooden_barrel.png");
      this.load.image("gold_coin", "assets/sprites/gold_coin.png");
      this.load.image("wood_plank_banner", "assets/sprites/wood_plank_banner.png");
      this.load.image("star_badge", "assets/sprites/star_badge.png");
      this.load.image("lock_icon", "assets/sprites/lock_icon.png");
      this.load.image("map_island", "assets/sprites/map_island.png");
      this.load.image("message_bottle", "assets/sprites/message_bottle.png");
      this.load.spritesheet("cargo_items", "assets/sprites/cargo_items_4x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("treasure_chest", "assets/sprites/treasure_chest_states_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("josefine_cheer_sheet", "assets/sprites/josefine_cheer_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("ship_sail_sheet", "assets/sprites/pirate_ship_sail_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("coin_spin_sheet", "assets/sprites/gold_coin_spin_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.audio("pirate_theme", "assets/audio/pirate_theme.mp3");
      this.load.audio("pirate_harbor", "assets/audio/pirate_harbor.mp3");
      this.load.audio("sfx_click", "assets/audio/sfx_click.wav");
      this.load.audio("sfx_click_2", "assets/audio/sfx_click_2.wav");
      this.load.audio("sfx_click_3", "assets/audio/sfx_click_3.wav");
      this.load.audio("sfx_correct", "assets/audio/sfx_correct.wav");
      this.load.audio("sfx_correct_2", "assets/audio/sfx_correct_2.wav");
      this.load.audio("sfx_correct_3", "assets/audio/sfx_correct_3.wav");
      this.load.audio("sfx_wrong", "assets/audio/sfx_wrong.wav");
      this.load.audio("sfx_wrong_2", "assets/audio/sfx_wrong_2.wav");
      this.load.audio("sfx_wrong_3", "assets/audio/sfx_wrong_3.wav");
      this.load.audio("sfx_cannon", "assets/audio/sfx_cannon.wav");
      this.load.audio("sfx_cannon_2", "assets/audio/sfx_cannon_2.wav");
      this.load.audio("sfx_cannon_3", "assets/audio/sfx_cannon_3.wav");
      this.load.audio("sfx_splash_1", "assets/audio/sfx_splash_1.wav");
      this.load.audio("sfx_splash_2", "assets/audio/sfx_splash_2.wav");
      this.load.audio("sfx_coin_1", "assets/audio/sfx_coin_1.wav");
      this.load.audio("sfx_coin_2", "assets/audio/sfx_coin_2.wav");
      this.load.audio("sfx_coin_3", "assets/audio/sfx_coin_3.wav");
      this.load.audio("sfx_purchase_1", "assets/audio/sfx_purchase_1.wav");
      this.load.audio("sfx_purchase_2", "assets/audio/sfx_purchase_2.wav");
      this.load.audio("sfx_fanfare", "assets/audio/sfx_fanfare.wav");
      this.load.audio("sfx_fanfare_2", "assets/audio/sfx_fanfare_2.wav");
      if (document.fonts && document.fonts.ready) {
        Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 600))
        ]).then(() => {
          this.fontsReady = true;
          this.tryLaunch();
        });
      } else {
        this.fontsReady = true;
      }
      loadSaveData().then((save) => {
        gameState.applyLoadedSave(save);
        registerAutoSave(() => gameState.save);
        this.saveReady = true;
        this.tryLaunch();
      });
    }
    create() {
      this.createAnimations();
      this.assetsReady = true;
      this.tryLaunch();
    }
    createAnimations() {
      if (!this.anims.exists("josefine_cheer")) {
        this.anims.create({
          key: "josefine_cheer",
          frames: this.anims.generateFrameNumbers("josefine_cheer_sheet", { start: 0, end: 23 }),
          frameRate: 10,
          repeat: -1
        });
      }
      if (!this.anims.exists("ship_sail")) {
        this.anims.create({
          key: "ship_sail",
          frames: this.anims.generateFrameNumbers("ship_sail_sheet", { start: 0, end: 27 }),
          frameRate: 10,
          repeat: -1
        });
      }
      if (!this.anims.exists("coin_spin")) {
        this.anims.create({
          key: "coin_spin",
          frames: this.anims.generateFrameNumbers("coin_spin_sheet", { start: 0, end: 27 }),
          frameRate: 14,
          repeat: -1
        });
      }
    }
    tryLaunch() {
      if (this.launched || !this.assetsReady || !this.fontsReady || !this.saveReady) {
        return;
      }
      this.launched = true;
      this.scene.start("TitleScene");
    }
  };

  // src/scenes/DivisionPlayScene.ts
  var import_phaser4 = __toESM(require_phaser(), 1);

  // src/celebrationEffects.ts
  var import_phaser3 = __toESM(require_phaser(), 1);
  var GOLD_STAR_COLORS = [16707722, 16498468, 16638023, 16777215, 16096779];
  var GEM_COLORS = [
    { body: 16007006, highlight: 16698835, edge: 10424889 },
    // Ruby
    { body: 3462041, highlight: 13761253, edge: 417606 },
    // Emerald
    { body: 3718648, highlight: 14742270, edge: 481669 },
    // Sapphire
    { body: 12616956, highlight: 15984895, edge: 7020968 },
    // Amethyst
    { body: 16498468, highlight: 16710083, edge: 9584654 }
    // Topaz
  ];
  var BOTTLE_SPARKLE_COLORS = [16707722, 16777215, 8246268, 3718648, 16498468, 7268279];
  function isSceneAlive(scene) {
    return Boolean(scene && scene.sys && scene.sys.isActive());
  }
  function drawFourPointStar(gfx, size, color) {
    const inner = size * 0.34;
    gfx.fillStyle(color, 1);
    gfx.fillTriangle(0, -size, inner, 0, -inner, 0);
    gfx.fillTriangle(0, size, inner, 0, -inner, 0);
    gfx.fillTriangle(-size, 0, 0, -inner, 0, inner);
    gfx.fillTriangle(size, 0, 0, -inner, 0, inner);
    gfx.fillStyle(16777215, 0.9);
    gfx.fillCircle(0, 0, Math.max(1.4, size * 0.22));
  }
  function drawFivePointStar(gfx, outerR, color) {
    const innerR = outerR * 0.44;
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      pts.push({ x: Math.cos(angle) * r, y: Math.sin(angle) * r });
    }
    gfx.fillStyle(color, 1);
    gfx.beginPath();
    gfx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      gfx.lineTo(pts[i].x, pts[i].y);
    }
    gfx.closePath();
    gfx.fillPath();
    gfx.lineStyle(1.2, 16777215, 0.75);
    gfx.strokePath();
  }
  function drawFacetedGem(gfx, size, palette) {
    const w = size * 0.78;
    const h = size;
    gfx.fillStyle(palette.body, 1);
    gfx.beginPath();
    gfx.moveTo(0, -h);
    gfx.lineTo(w, -h * 0.24);
    gfx.lineTo(w * 0.62, h);
    gfx.lineTo(-w * 0.62, h);
    gfx.lineTo(-w, -h * 0.24);
    gfx.closePath();
    gfx.fillPath();
    gfx.fillStyle(palette.highlight, 0.85);
    gfx.fillTriangle(0, -h * 0.86, w * 0.66, -h * 0.22, -w * 0.66, -h * 0.22);
    gfx.lineStyle(1.4, palette.edge, 0.9);
    gfx.beginPath();
    gfx.moveTo(0, -h);
    gfx.lineTo(w, -h * 0.24);
    gfx.lineTo(w * 0.62, h);
    gfx.lineTo(-w * 0.62, h);
    gfx.lineTo(-w, -h * 0.24);
    gfx.closePath();
    gfx.strokePath();
  }
  function drawGlowMote(gfx, radius, color) {
    gfx.fillStyle(color, 0.25);
    gfx.fillCircle(0, 0, radius * 2.1);
    gfx.fillStyle(color, 0.65);
    gfx.fillCircle(0, 0, radius * 1.15);
    gfx.fillStyle(16777215, 0.95);
    gfx.fillCircle(0, 0, radius * 0.52);
  }
  function drawSeaBubble(gfx, radius) {
    gfx.fillStyle(8246268, 0.22);
    gfx.fillCircle(0, 0, radius);
    gfx.lineStyle(1.8, 14742270, 0.88);
    gfx.strokeCircle(0, 0, radius);
    gfx.fillStyle(16777215, 0.92);
    gfx.fillCircle(-radius * 0.34, -radius * 0.34, Math.max(1.3, radius * 0.25));
  }
  function spawnRadialGlowAndRings(scene, x, y, depth, primaryColor, secondaryColor, maxRadius) {
    const glow = scene.add.graphics().setPosition(x, y).setDepth(depth);
    glow.fillStyle(primaryColor, 0.34);
    glow.fillCircle(0, 0, 28);
    glow.fillStyle(16777215, 0.36);
    glow.fillCircle(0, 0, 14);
    glow.setScale(0.35);
    scene.tweens.add({
      targets: glow,
      scaleX: Math.max(2.2, maxRadius / 34),
      scaleY: Math.max(2.2, maxRadius / 34),
      alpha: 0,
      duration: 520,
      ease: "Quad.easeOut",
      onComplete: () => glow.destroy()
    });
    const ringConfigs = [
      { color: primaryColor, lineW: 4, delay: 0, targetScale: 3.4, duration: 500 },
      { color: secondaryColor, lineW: 2.8, delay: 95, targetScale: 4.1, duration: 560 }
    ];
    for (const cfg of ringConfigs) {
      const ring = scene.add.graphics().setPosition(x, y).setDepth(depth + 1);
      ring.lineStyle(cfg.lineW, cfg.color, 0.95);
      ring.strokeCircle(0, 0, 18);
      ring.setScale(0.45);
      scene.tweens.add({
        targets: ring,
        scaleX: cfg.targetScale,
        scaleY: cfg.targetScale,
        alpha: 0,
        delay: cfg.delay,
        duration: cfg.duration,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
    }
  }
  function spawnCoinFountain(scene, x, y, depth, count, spreadX, riseY) {
    const hasAnimSheet = scene.textures.exists("coin_spin_sheet") && scene.anims.exists("coin_spin");
    const hasStaticCoin = scene.textures.exists("gold_coin");
    if (!hasAnimSheet && !hasStaticCoin) return;
    for (let i = 0; i < count; i++) {
      const delay = i * 38;
      const coinSize = import_phaser3.default.Math.Between(20, 28);
      const startX = x + import_phaser3.default.Math.FloatBetween(-12, 12);
      const startY = y + import_phaser3.default.Math.FloatBetween(-8, 6);
      const dx = import_phaser3.default.Math.FloatBetween(-spreadX, spreadX);
      const peakY = startY - import_phaser3.default.Math.FloatBetween(riseY * 0.65, riseY);
      const endY = startY + import_phaser3.default.Math.FloatBetween(10, 42);
      const upDur = import_phaser3.default.Math.Between(270, 380);
      const downDur = import_phaser3.default.Math.Between(320, 440);
      const coin = hasAnimSheet ? scene.add.sprite(startX, startY, "coin_spin_sheet").setDisplaySize(coinSize, coinSize) : scene.add.image(startX, startY, "gold_coin").setDisplaySize(coinSize, coinSize);
      coin.setDepth(depth).setAlpha(0);
      if (hasAnimSheet && coin instanceof import_phaser3.default.GameObjects.Sprite) {
        coin.play("coin_spin");
      }
      scene.tweens.add({
        targets: coin,
        x: startX + dx,
        delay,
        duration: upDur + downDur,
        ease: "Sine.easeOut"
      });
      scene.tweens.add({
        targets: coin,
        y: peakY,
        alpha: 1,
        delay,
        duration: upDur,
        ease: "Quad.easeOut",
        onComplete: () => {
          if (!coin.active) return;
          scene.tweens.add({
            targets: coin,
            y: endY,
            alpha: 0,
            duration: downDur,
            ease: "Quad.easeIn",
            onComplete: () => coin.destroy()
          });
        }
      });
    }
  }
  function spawnDriftingMotes(scene, x, y, depth, count, spreadX, riseY, colors, includeBubbles) {
    for (let i = 0; i < count; i++) {
      const startX = x + import_phaser3.default.Math.FloatBetween(-spreadX * 0.48, spreadX * 0.48);
      const startY = y + import_phaser3.default.Math.FloatBetween(-16, 16);
      const isBubble = includeBubbles && i % 3 === 0;
      const radius = isBubble ? import_phaser3.default.Math.FloatBetween(4.5, 8.5) : import_phaser3.default.Math.FloatBetween(2.8, 5.2);
      const mote = scene.add.graphics().setPosition(startX, startY).setDepth(depth);
      if (isBubble) {
        drawSeaBubble(mote, radius);
      } else {
        drawGlowMote(mote, radius, colors[i % colors.length]);
      }
      mote.setAlpha(0);
      const delay = import_phaser3.default.Math.Between(30, 260);
      const dur = import_phaser3.default.Math.Between(760, 1260);
      const driftX = import_phaser3.default.Math.FloatBetween(-26, 26);
      const travelY = import_phaser3.default.Math.FloatBetween(riseY * 0.55, riseY * 1.15);
      scene.tweens.add({
        targets: mote,
        x: startX + driftX,
        y: startY - travelY,
        scaleX: isBubble ? 1.15 : 0.35,
        scaleY: isBubble ? 1.15 : 0.35,
        delay,
        duration: dur,
        ease: "Sine.easeOut",
        onComplete: () => mote.destroy()
      });
      scene.tweens.add({
        targets: mote,
        alpha: 0.95,
        delay,
        duration: Math.round(dur * 0.24),
        ease: "Quad.easeOut",
        onComplete: () => {
          if (!mote.active) return;
          scene.tweens.add({
            targets: mote,
            alpha: 0,
            duration: Math.round(dur * 0.74),
            ease: "Sine.easeIn"
          });
        }
      });
    }
  }
  function spawnTreasureChestCelebration(scene, x, y, options) {
    if (!isSceneAlive(scene)) return;
    const intensity = options?.intensity ?? "high";
    const depth = options?.depth ?? 56;
    const radius = options?.radius ?? (intensity === "high" ? 112 : 82);
    spawnRadialGlowAndRings(scene, x, y, depth, 16707722, 16498468, radius);
    const starCount = intensity === "high" ? 22 : 14;
    const gemCount = intensity === "high" ? 8 : 5;
    const coinCount = intensity === "high" ? 6 : 3;
    const moteCount = intensity === "high" ? 14 : 9;
    for (let i = 0; i < starCount; i++) {
      const angle = Math.PI * 2 * i / starCount + import_phaser3.default.Math.FloatBetween(-0.18, 0.18);
      const dist = import_phaser3.default.Math.FloatBetween(radius * 0.45, radius * 1.18);
      const color = GOLD_STAR_COLORS[i % GOLD_STAR_COLORS.length];
      const size = import_phaser3.default.Math.FloatBetween(5.5, 10.5);
      const star = scene.add.graphics().setPosition(x, y).setDepth(depth + 2);
      if (i % 3 === 0) {
        drawFivePointStar(star, size, color);
      } else {
        drawFourPointStar(star, size, color);
      }
      const dur = import_phaser3.default.Math.Between(520, 860);
      scene.tweens.add({
        targets: star,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist - 18,
        angle: import_phaser3.default.Math.Between(-150, 150),
        scaleX: 0.15,
        scaleY: 0.15,
        alpha: 0,
        duration: dur,
        ease: "Cubic.easeOut",
        onComplete: () => star.destroy()
      });
    }
    for (let i = 0; i < gemCount; i++) {
      const palette = GEM_COLORS[i % GEM_COLORS.length];
      const size = import_phaser3.default.Math.FloatBetween(6.5, 9.5);
      const gem = scene.add.graphics().setPosition(x, y).setDepth(depth + 3);
      drawFacetedGem(gem, size, palette);
      const dx = import_phaser3.default.Math.FloatBetween(-radius * 0.95, radius * 0.95);
      const peakY = y - import_phaser3.default.Math.FloatBetween(radius * 0.62, radius * 1.12);
      const endY = y + import_phaser3.default.Math.FloatBetween(12, 48);
      const upDur = import_phaser3.default.Math.Between(280, 390);
      const downDur = import_phaser3.default.Math.Between(340, 480);
      scene.tweens.add({
        targets: gem,
        x: x + dx,
        angle: import_phaser3.default.Math.Between(-220, 220),
        duration: upDur + downDur,
        ease: "Sine.easeOut"
      });
      scene.tweens.add({
        targets: gem,
        y: peakY,
        duration: upDur,
        ease: "Quad.easeOut",
        onComplete: () => {
          if (!gem.active) return;
          scene.tweens.add({
            targets: gem,
            y: endY,
            scaleX: 0.3,
            scaleY: 0.3,
            alpha: 0,
            duration: downDur,
            ease: "Quad.easeIn",
            onComplete: () => gem.destroy()
          });
        }
      });
    }
    spawnCoinFountain(scene, x, y, depth + 4, coinCount, radius * 0.85, radius * 0.95);
    spawnDriftingMotes(
      scene,
      x,
      y,
      depth + 2,
      moteCount,
      radius * 0.9,
      radius * 1.05,
      [16707722, 16498468, 16777215],
      false
    );
    if (intensity === "high") {
      scene.time.delayedCall(150, () => {
        if (!isSceneAlive(scene)) return;
        for (let i = 0; i < 12; i++) {
          const angle = import_phaser3.default.Math.FloatBetween(0, Math.PI * 2);
          const dist = import_phaser3.default.Math.FloatBetween(radius * 0.35, radius * 0.95);
          const star = scene.add.graphics().setPosition(x + import_phaser3.default.Math.FloatBetween(-14, 14), y - 6).setDepth(depth + 3);
          drawFourPointStar(star, import_phaser3.default.Math.FloatBetween(4.5, 8.5), GOLD_STAR_COLORS[i % GOLD_STAR_COLORS.length]);
          scene.tweens.add({
            targets: star,
            x: x + Math.cos(angle) * dist,
            y: y + Math.sin(angle) * dist - 22,
            angle: import_phaser3.default.Math.Between(-120, 120),
            scaleX: 0.1,
            scaleY: 0.1,
            alpha: 0,
            duration: import_phaser3.default.Math.Between(480, 740),
            ease: "Quad.easeOut",
            onComplete: () => star.destroy()
          });
        }
      });
    }
  }
  function spawnBottleOpenCelebration(scene, x, y, options) {
    if (!isSceneAlive(scene)) return;
    const variant = options?.variant ?? "open";
    const depth = options?.depth ?? 62;
    const radius = options?.radius ?? (variant === "reward" ? 104 : 88);
    const primaryRing = variant === "reward" ? 16707722 : 3718648;
    const secondaryRing = variant === "reward" ? 3718648 : 16707722;
    spawnRadialGlowAndRings(scene, x, y, depth, primaryRing, secondaryRing, radius);
    const starCount = variant === "reward" ? 20 : 16;
    const moteCount = variant === "reward" ? 14 : 12;
    for (let i = 0; i < starCount; i++) {
      const angle = Math.PI * 2 * i / starCount + import_phaser3.default.Math.FloatBetween(-0.2, 0.2);
      const dist = import_phaser3.default.Math.FloatBetween(radius * 0.42, radius * 1.16);
      const color = BOTTLE_SPARKLE_COLORS[i % BOTTLE_SPARKLE_COLORS.length];
      const size = import_phaser3.default.Math.FloatBetween(5, 9.5);
      const star = scene.add.graphics().setPosition(x, y).setDepth(depth + 2);
      if (i % 4 === 0) {
        drawFivePointStar(star, size, color);
      } else {
        drawFourPointStar(star, size, color);
      }
      scene.tweens.add({
        targets: star,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist - 16,
        angle: import_phaser3.default.Math.Between(-130, 130),
        scaleX: 0.15,
        scaleY: 0.15,
        alpha: 0,
        duration: import_phaser3.default.Math.Between(500, 820),
        ease: "Cubic.easeOut",
        onComplete: () => star.destroy()
      });
    }
    spawnDriftingMotes(
      scene,
      x,
      y,
      depth + 2,
      moteCount,
      radius * 0.9,
      radius * 1.08,
      [16707722, 8246268, 16777215, 7268279],
      true
    );
    const gemCount = variant === "reward" ? 6 : 3;
    const coinCount = variant === "reward" ? 5 : 2;
    for (let i = 0; i < gemCount; i++) {
      const palette = GEM_COLORS[(i + 2) % GEM_COLORS.length];
      const gem = scene.add.graphics().setPosition(x, y).setDepth(depth + 3);
      drawFacetedGem(gem, import_phaser3.default.Math.FloatBetween(5.5, 8.5), palette);
      const dx = import_phaser3.default.Math.FloatBetween(-radius * 0.85, radius * 0.85);
      const peakY = y - import_phaser3.default.Math.FloatBetween(radius * 0.55, radius * 0.98);
      const endY = y + import_phaser3.default.Math.FloatBetween(8, 36);
      const upDur = import_phaser3.default.Math.Between(260, 360);
      const downDur = import_phaser3.default.Math.Between(300, 420);
      scene.tweens.add({
        targets: gem,
        x: x + dx,
        angle: import_phaser3.default.Math.Between(-180, 180),
        duration: upDur + downDur,
        ease: "Sine.easeOut"
      });
      scene.tweens.add({
        targets: gem,
        y: peakY,
        duration: upDur,
        ease: "Quad.easeOut",
        onComplete: () => {
          if (!gem.active) return;
          scene.tweens.add({
            targets: gem,
            y: endY,
            scaleX: 0.25,
            scaleY: 0.25,
            alpha: 0,
            duration: downDur,
            ease: "Quad.easeIn",
            onComplete: () => gem.destroy()
          });
        }
      });
    }
    spawnCoinFountain(scene, x, y, depth + 4, coinCount, radius * 0.78, radius * 0.86);
  }

  // src/divisionMissions.ts
  var DIVISION_MISSIONS_DE = [
    {
      id: 1,
      divisors: [10],
      divisorLabel: "Geteilt durch 10",
      title: "Flug zur Sonnentempel-Insel",
      islandName: "Sonnentempel-Insel",
      unlockCost: 25,
      questionCount: 8,
      introStory: "Piko breitet seine gr\xFCnen Fl\xFCgel aus und steigt hoch \xFCber das Archipel! In den Kronen der Sonnentempel-Insel glitzert das alte Sonnen-Amulett. L\xF6se die 10er-Teilungsr\xE4tsel auf den fliegenden Runensteinen, damit sich das goldene Tempeltor \xF6ffnet!",
      outroStory: "Juhu! Piko landet elegant auf dem sonnigen Tempeldach und schnappt sich das strahlende Sonnen-Amulett f\xFCr Josefines Schatzkammer!",
      treasureName: "Goldenes Sonnen-Amulett",
      treasureLore: "Ein warm leuchtendes Medaillon aus dem alten Sonnentempel, das jedem Entdecker den Weg durch die Wolken weist.",
      treasureFrame: 0,
      accentColor: "#f59e0b"
    },
    {
      id: 2,
      divisors: [5],
      divisorLabel: "Geteilt durch 5",
      title: "\xDCber die Dschungel-Br\xFCcke",
      islandName: "Smaragd-Dschungelruine",
      unlockCost: 40,
      questionCount: 8,
      introStory: "Zwischen hohen Wasserf\xE4llen und rankenden Lianen entdeckt Piko eine verborgene Dschungelruine! Auf f\xFCnf steinernen S\xE4ulen ruht ein uralter Hinweis. Teile fair durch 5, um Piko sicher durch die Baumwipfel zur Smaragd-Krone zu lotsen!",
      outroStory: "Bravour\xF6s geflogen! Zwischen Farnen und goldenen Bl\xFCten birgt Piko die funkelnde Smaragd-Krone und bringt sie stolz aufs Schiff!",
      treasureName: "Smaragd-Krone",
      treasureLore: "Aus gl\xE4nzenden Dschungelbl\xE4ttern und Gold geflochten \u2013 das geheime Zeichen der alten Inselw\xE4chter.",
      treasureFrame: 1,
      accentColor: "#16a34a"
    },
    {
      id: 3,
      divisors: [2],
      divisorLabel: "Geteilt durch 2",
      title: "R\xE4tsel der Zwillingsturm-Burg",
      islandName: "Zwillingsturm-Burg",
      unlockCost: 55,
      questionCount: 8,
      introStory: "Auf einem steilen Felsen ragen zwei uralte Burgt\xFCrme in den Himmel! Piko kreist um die verwitterten Zinnen und ersp\xE4ht im linken und rechten Turm geheimnisvolle Zahlentafeln. Halbiere jede Zahl genau durch 2, um den Kristall-Kompass zu finden!",
      outroStory: "Volltreffer! Die beiden Burgtore schwingen gleichzeitig auf, und Piko tr\xE4gt den funkelnden Kristall-Kompass sicher durch die L\xFCfte!",
      treasureName: "Kristall-Kompass",
      treasureLore: "Sein gl\xE4serner Stern zeigt nicht nur nach Norden, sondern auch direkt zu vergessenen Inselsch\xE4tzen.",
      treasureFrame: 2,
      accentColor: "#0284c7"
    },
    {
      id: 4,
      divisors: [3],
      divisorLabel: "Geteilt durch 3",
      title: "Geheimnis der Moos-Zitadelle",
      islandName: "Moos-Zitadelle",
      unlockCost: 70,
      questionCount: 8,
      introStory: "Hoch \xFCber drei smaragdgr\xFCnen H\xFCgeln thront die geheimnisvolle Moos-Zitadelle! \xDCber den moosbewachsenen Mauern schweben drei Windb\xF6en mit alten Zahlen-R\xE4tseln. Hilf Piko mit der 3er-Teilung, den Weg zum Sternen-Kelch zu entschl\xFCsseln!",
      outroStory: "Fantastisch! Im sonnigen Burghof funkelt der goldene Sternen-Kelch \u2013 Piko hebt ihn vorsichtig mit den Krallen empor!",
      treasureName: "Sternen-Kelch",
      treasureLore: "Ein antiker Goldkelch mit einem achtzackigen Stern, der im Sonnenlicht wie tausend Funken gl\xE4nzt.",
      treasureFrame: 3,
      accentColor: "#d97706"
    },
    {
      id: 5,
      divisors: [4],
      divisorLabel: "Geteilt durch 4",
      title: "Flug zur Windm\xFChlen-Ruine",
      islandName: "Vier-Winde-Burgruine",
      unlockCost: 85,
      questionCount: 8,
      introStory: "Vier kr\xE4ftige Inselwinde wehen um die alte Burgruine auf der Klippe! Piko nutzt die Aufwinde f\xFCr mutige Loopings und entdeckt eine verschlossene Schatzkammer. L\xF6se die 4er-Divisionsaufgaben, um den Saphir-Burgschl\xFCssel zu befreien!",
      outroStory: "Was f\xFCr ein Flugkunstst\xFCck! Der glitzernde Saphir-Burgschl\xFCssel schwebt direkt in Pikos kleine Entdecker-Tasche!",
      treasureName: "Saphir-Burgschl\xFCssel",
      treasureLore: "Ein meisterhaft geschmiedeter Schl\xFCssel mit leuchtendem Saphir, der selbst die \xE4ltesten Burgtore \xF6ffnet.",
      treasureFrame: 4,
      accentColor: "#2563eb"
    },
    {
      id: 6,
      divisors: [6],
      divisorLabel: "Geteilt durch 6",
      title: "Schatzjagd an den Kristall-Klippen",
      islandName: "Kristall-Klippen-Ruine",
      unlockCost: 100,
      questionCount: 8,
      introStory: "An den schimmernden Kristall-Klippen gl\xE4nzen sechs steinerne Torb\xF6gen \xFCber dem t\xFCrkisen Meer! Piko gleitet geschickt durch die Felsen und sp\xFCrt eine seltene Rubin-Feder auf. Teile sicher durch 6, damit die Runensteine den Schatz freigeben!",
      outroStory: "Wunderbar gel\xF6st! Hoch oben auf dem Klippenbogen erobert Piko die kostbare Rubin-Feder \u2013 ein echtes Prachtst\xFCck!",
      treasureName: "Rubin-Feder",
      treasureLore: "Eine in Gold gefasste Schmuckfeder mit tiefrotem Rubin, gefunden auf den h\xF6chsten Klippen des Archipels.",
      treasureFrame: 5,
      accentColor: "#e11d48"
    },
    {
      id: 7,
      divisors: [7, 8],
      divisorLabel: "Geteilt durch 7 & 8",
      title: "\xDCber die Nebel-Festung",
      islandName: "Wolken-Nebel-Festung",
      unlockCost: 120,
      questionCount: 8,
      introStory: "Zwischen wei\xDFen Wolkenb\xE4nken ragt die sagenumwobene Nebel-Festung empor! Piko zieht sein rotes Halstuch zurecht und fliegt mutig durch die goldenen Lichtstrahlen. Meistere die 7er- und 8er-Division, um die Perlen-Himmelslaterne zu bergen!",
      outroStory: "Sensationell! Die Perlen-Himmelslaterne erstrahlt warm im Sonnenlicht und leuchtet Piko den Weg zur\xFCck zu Josefine!",
      treasureName: "Perlen-Himmelslaterne",
      treasureLore: "Eine zarte goldene Himmelslaterne mit schimmernden Perlen, die selbst \xFCber den Wolken nie erlischt.",
      treasureFrame: 6,
      accentColor: "#0d9488"
    },
    {
      id: 8,
      divisors: [9, 6, 7, 8, 4, 3],
      divisorLabel: "9er & Meister-Teilung",
      title: "Die K\xF6nigsburg im Himmel",
      islandName: "Himmels-K\xF6nigsburg",
      unlockCost: 150,
      questionCount: 8,
      introStory: "Ganz am Ende des Archipels erhebt sich die legend\xE4re K\xF6nigsburg hoch \xFCber den Wolken! Hier wartet der gr\xF6\xDFte Schatz aller Vogel-Missionen: das Archipel-Diadem! Zeige dein ganzes Divisions-K\xF6nnen mit der 9er-Reihe und gemischten Meister-Aufgaben!",
      outroStory: "Unglaublich! Piko kreist jubelnd um den h\xF6chsten Turm der K\xF6nigsburg und bringt das k\xF6nigliche Archipel-Diadem sicher nach Hause!",
      treasureName: "Archipel-Diadem",
      treasureLore: "Das legend\xE4re goldene Diadem mit T\xFCrkis-Edelsteinen \u2013 der h\xF6chste Ehrenschatz f\xFCr wahre Divisions-Meister!",
      treasureFrame: 7,
      accentColor: "#9333ea"
    }
  ];
  var DIVISION_MISSIONS_EN = [
    {
      id: 1,
      divisors: [10],
      divisorLabel: "Divide by 10",
      title: "Flight to Sun Temple Isle",
      islandName: "Sun Temple Isle",
      unlockCost: 25,
      questionCount: 8,
      introStory: "Piko spreads his green wings and soars high above the archipelago! Among the palms of Sun Temple Isle gleams the ancient Sun Amulet. Solve the divide-by-10 riddles on the floating rune stones to open the golden temple gate!",
      outroStory: "Hooray! Piko lands gracefully on the sunlit temple roof and claims the gleaming Sun Amulet for Josefine\u2019s Treasure Vault!",
      treasureName: "Golden Sun Amulet",
      treasureLore: "A warm glowing medallion from the ancient Sun Temple that guides explorers through the clouds.",
      treasureFrame: 0,
      accentColor: "#f59e0b"
    },
    {
      id: 2,
      divisors: [5],
      divisorLabel: "Divide by 5",
      title: "Over the Jungle Bridge",
      islandName: "Emerald Jungle Ruins",
      unlockCost: 40,
      questionCount: 8,
      introStory: "Between tall waterfalls and hanging vines, Piko spots a hidden jungle ruin! An ancient clue rests on five mossy stone pillars. Divide cleanly by 5 to guide Piko through the treetops to the Emerald Crown!",
      outroStory: "Brilliant flying! Amid ferns and golden blossoms, Piko lifts the sparkling Emerald Crown and carries it proudly back!",
      treasureName: "Emerald Crown",
      treasureLore: "Woven from gleaming jungle leaves and gold \u2014 the secret crest of the ancient island guardians.",
      treasureFrame: 1,
      accentColor: "#16a34a"
    },
    {
      id: 3,
      divisors: [2],
      divisorLabel: "Divide by 2",
      title: "Riddle of Twin Tower Keep",
      islandName: "Twin Tower Keep",
      unlockCost: 55,
      questionCount: 8,
      introStory: "Two ancient stone towers rise high above a steep sea cliff! Piko circles the weathered battlements and spots carved number plaques on both towers. Halve each number by 2 to uncover the Crystal Compass!",
      outroStory: "Direct hit! Both castle gates swing open together, and Piko carries the glittering Crystal Compass safely through the sky!",
      treasureName: "Crystal Compass",
      treasureLore: "Its crystal star points not only north, but straight toward forgotten island treasures.",
      treasureFrame: 2,
      accentColor: "#0284c7"
    },
    {
      id: 4,
      divisors: [3],
      divisorLabel: "Divide by 3",
      title: "Secret of the Moss Citadel",
      islandName: "Moss Citadel",
      unlockCost: 70,
      questionCount: 8,
      introStory: "High above three emerald hills stands the mysterious Moss Citadel! Three breezy updrafts carry old number riddles above the mossy castle walls. Help Piko divide by 3 to unlock the path to the Star Chalice!",
      outroStory: "Fantastic! In the sunny courtyard gleams the golden Star Chalice \u2014 Piko lifts it gently into the sky!",
      treasureName: "Star Chalice",
      treasureLore: "An antique golden goblet bearing an eight-pointed star that sparkles like sunlight on waves.",
      treasureFrame: 3,
      accentColor: "#d97706"
    },
    {
      id: 5,
      divisors: [4],
      divisorLabel: "Divide by 4",
      title: "Flight to the Windmill Ruins",
      islandName: "Four-Wind Castle Ruins",
      unlockCost: 85,
      questionCount: 8,
      introStory: "Four lively island breezes swirl around the clifftop castle ruins! Piko rides the updrafts in daring loops and spots a locked treasure chamber. Solve the divide-by-4 riddles to free the Sapphire Castle Key!",
      outroStory: "What an aerial stunt! The glittering Sapphire Castle Key glides right into Piko\u2019s little explorer satchel!",
      treasureName: "Sapphire Castle Key",
      treasureLore: "A masterfully forged key crowned with a bright sapphire that opens even the oldest castle vaults.",
      treasureFrame: 4,
      accentColor: "#2563eb"
    },
    {
      id: 6,
      divisors: [6],
      divisorLabel: "Divide by 6",
      title: "Treasure Hunt at Crystal Cliffs",
      islandName: "Crystal Cliff Ruins",
      unlockCost: 100,
      questionCount: 8,
      introStory: "Along the shimmering Crystal Cliffs stand six stone arches overlooking the turquoise sea! Piko glides deftly through the rocks and spots a rare Ruby Feather. Divide by 6 so the rune stones release the treasure!",
      outroStory: "Wonderfully solved! High atop the cliff arch, Piko claims the precious Ruby Feather \u2014 a true masterpiece!",
      treasureName: "Ruby Feather",
      treasureLore: "A golden filigree feather set with a deep red ruby, discovered on the highest cliffs of the archipelago.",
      treasureFrame: 5,
      accentColor: "#e11d48"
    },
    {
      id: 7,
      divisors: [7, 8],
      divisorLabel: "Divide by 7 & 8",
      title: "Above the Mist Fortress",
      islandName: "Cloud Mist Fortress",
      unlockCost: 120,
      questionCount: 8,
      introStory: "Between bright white cloud banks rises the fabled Mist Fortress! Piko adjusts his red bandana and flies boldly through the golden sunbeams. Master dividing by 7 and 8 to rescue the Pearl Sky Lantern!",
      outroStory: "Sensational! The Pearl Sky Lantern glows warmly in the sunlight and lights Piko\u2019s flight back to Josefine!",
      treasureName: "Pearl Sky Lantern",
      treasureLore: "A delicate golden sky lantern inlaid with shimmering pearls that never dims above the clouds.",
      treasureFrame: 6,
      accentColor: "#0d9488"
    },
    {
      id: 8,
      divisors: [9, 6, 7, 8, 4, 3],
      divisorLabel: "\xF7 9 & Master Mix",
      title: "The Sky Crown Castle",
      islandName: "Sky Crown Castle",
      unlockCost: 150,
      questionCount: 8,
      introStory: "At the far edge of the archipelago stands the legendary Sky Crown Castle above the clouds! Here awaits the grandest treasure of all flight missions: the Archipelago Diadem! Show your full division mastery with \xF7 9 and mixed challenges!",
      outroStory: "Incredible! Piko circles the highest castle tower in triumph and carries the royal Archipelago Diadem safely home!",
      treasureName: "Archipelago Diadem",
      treasureLore: "The legendary golden diadem adorned with turquoise gems \u2014 the highest honor for true division masters!",
      treasureFrame: 7,
      accentColor: "#9333ea"
    }
  ];
  function getDivisionMissions() {
    const list = isEnglish() ? DIVISION_MISSIONS_EN : DIVISION_MISSIONS_DE;
    return list.map((m) => ({
      ...m,
      introStory: formatPirateText(m.introStory),
      outroStory: formatPirateText(m.outroStory)
    }));
  }
  function getDivisionMissionById(id) {
    const list = getDivisionMissions();
    return list.find((m) => m.id === id) ?? list[0];
  }
  function getDivisionSymbol() {
    return getLanguage() === "en" ? "\xF7" : ":";
  }
  function formatDivisionEquation(dividend, divisor, withQuestion = true) {
    const sym = getDivisionSymbol();
    return withQuestion ? `${dividend} ${sym} ${divisor} = ?` : `${dividend} ${sym} ${divisor}`;
  }
  function shuffle3(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function buildDivisionChoices2(answer) {
    const candidates = /* @__PURE__ */ new Set();
    const offsets = [answer - 1, answer + 1, answer - 2, answer + 2, answer + 3, answer - 3, answer + 4, answer - 4];
    for (const val of shuffle3(offsets)) {
      if (val >= 1 && val <= 12 && val !== answer) {
        candidates.add(val);
      }
      if (candidates.size >= 3) break;
    }
    let fallback = 1;
    while (candidates.size < 3) {
      if (fallback !== answer) candidates.add(fallback);
      fallback++;
    }
    return shuffle3([answer, ...Array.from(candidates).slice(0, 3)]);
  }
  function generateDivisionQuestions(mission) {
    const count = mission.questionCount;
    const pairs = [];
    const usedKeys = /* @__PURE__ */ new Set();
    if (mission.divisors.length === 1) {
      const d = mission.divisors[0];
      const quotients = shuffle3([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, count);
      for (const q of quotients) {
        pairs.push({ dividend: q * d, divisor: d, quotient: q });
      }
    } else {
      const primaryDivisor = mission.divisors[0];
      const primaryCount = mission.divisors.length === 2 ? Math.ceil(count / 2) : Math.ceil(count / 2);
      const primaryQs = shuffle3([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, primaryCount);
      for (const q of primaryQs) {
        const key = `${q * primaryDivisor}:${primaryDivisor}`;
        usedKeys.add(key);
        pairs.push({ dividend: q * primaryDivisor, divisor: primaryDivisor, quotient: q });
      }
      const otherDivisors = mission.divisors.slice(1);
      const pool = [];
      for (const d of otherDivisors) {
        for (let q = 2; q <= 10; q++) {
          const key = `${q * d}:${d}`;
          if (!usedKeys.has(key)) {
            pool.push({ dividend: q * d, divisor: d, quotient: q });
          }
        }
      }
      for (const item of shuffle3(pool)) {
        if (pairs.length >= count) break;
        pairs.push(item);
      }
    }
    return shuffle3(pairs).map(({ dividend, divisor, quotient }) => ({
      a: dividend,
      b: divisor,
      answer: quotient,
      choices: buildDivisionChoices2(quotient)
    }));
  }
  var FLIGHT_PROMPTS_DE = [
    (a, b, island) => `Piko entdeckt ${a} glitzernde Steine vor ${island} und teilt sie auf ${b} S\xE4ulen auf!`,
    (a, b) => `\xDCber der alten Burgmauer liegen ${a} goldene Federn f\xFCr ${b} Vogelnester \u2013 wie viele pro Nest?`,
    (a, b) => `Auf einer verwachsenen Dschungelbr\xFCcke teilt Piko ${a} alte M\xFCnzen gerecht durch ${b}!`,
    (a, b, island) => `Ein Windsto\xDF wirbelt ${a} Runenbl\xE4tter \xFCber ${island} in ${b} gleiche Stapel!`,
    (a, b) => `Am Burgtor leuchten ${a} Kristalle in ${b} gleichen Reihen \u2013 wie viele sind in jeder Reihe?`,
    (a, b) => `Piko z\xE4hlt ${a} funkelnde Beeren f\xFCr ${b} Dschungelfreunde \u2013 wie viele bekommt jeder?`,
    (a, b, island) => `Im alten Turm von ${island} warten ${a} Schatzkarten in ${b} gleich gro\xDFen B\xFCndeln!`,
    (a, b) => `Letzter Aufwind! Teile ${a} durch ${b}, damit sich die Schatzkammer der Ruine \xF6ffnet!`
  ];
  var FLIGHT_PROMPTS_EN = [
    (a, b, island) => `Piko spots ${a} glowing stones near ${island} and splits them across ${b} pillars!`,
    (a, b) => `Above the old castle wall lie ${a} golden feathers for ${b} nests \u2014 how many per nest?`,
    (a, b) => `On a leafy jungle bridge, Piko shares ${a} ancient coins fairly into ${b} piles!`,
    (a, b, island) => `A breeze swirls ${a} rune leaves over ${island} into ${b} equal stacks!`,
    (a, b) => `At the castle gate shine ${a} crystals in ${b} equal rows \u2014 how many in each row?`,
    (a, b) => `Piko counts ${a} bright berries for ${b} jungle friends \u2014 how many does each get?`,
    (a, b, island) => `Inside the old tower of ${island} wait ${a} map scrolls in ${b} equal bundles!`,
    (a, b) => `Final updraft! Divide ${a} by ${b} so the ruin\u2019s treasure chamber swings open!`
  ];
  function generateDivisionStoryPrompt(mission, questionIndex, dividend, divisor) {
    const list = isEnglish() ? FLIGHT_PROMPTS_EN : FLIGHT_PROMPTS_DE;
    const fn = list[questionIndex % list.length];
    return fn(dividend, divisor, mission.islandName);
  }
  function getDivisionPraiseMessages() {
    return isEnglish() ? [
      "Soaring high, Piko!",
      "Spot-on division!",
      "Updraft unlocked!",
      "Clever bird math!",
      "Brilliant flight!"
    ] : [
      "Hoch hinaus, Piko!",
      "Perfekt geteilt!",
      "Aufwind frei!",
      "Schlau gerechnet!",
      "Klasse geflogen!"
    ];
  }
  function getDivisionEncourageMessages() {
    return isEnglish() ? [
      "Almost! Try another rune stone (+2 coins)!",
      "Close glide! Check the division once more!",
      "Oops! Piko circles back \u2014 try again!"
    ] : [
      "Fast! Probier einen anderen Runenstein (+2 M\xFCnzen)!",
      "Knapp daneben! Schau noch mal genau hin!",
      "Hoppla! Piko dreht eine Schleife \u2013 noch mal!"
    ];
  }
  function getDivisionQuestionCoins(mistakes) {
    if (mistakes >= 2) return 0;
    if (mistakes === 1) return 2;
    return 5;
  }
  function getDivisionCompletionBonus(stars, missionId) {
    const base = stars === 3 ? 16 : stars === 2 ? 10 : 6;
    return base + (missionId >= 7 ? 6 : 0);
  }

  // src/scenes/DivisionPlayScene.ts
  var DivisionPlayScene = class extends import_phaser4.default.Scene {
    mission;
    questions = [];
    questionIndex = 0;
    firstTryCorrect = 0;
    mistakesOnCurrent = 0;
    coinsEarned = 0;
    lastBonusCoins = 0;
    inputLocked = true;
    storyIntroOpen = true;
    victoryShown = false;
    newlyFoundTreasure = false;
    // Background & World
    bg;
    clouds = [];
    pathGfx;
    castleImg;
    pikoSprite;
    // Flight geometry
    startX = 140;
    endX = 960;
    pathBaseY = 200;
    pathArcHeight = 46;
    currentProgress = 0;
    bobTime = 0;
    // Top HUD
    backBtn;
    missionPillBg;
    missionPillText;
    progressBg;
    progressFill;
    progressText;
    coinBadge;
    audioControls;
    // Prompt & Equation
    storyCardBg;
    storyCardText;
    storySpeakBtn;
    plankImg;
    equationText;
    feedbackContainer;
    feedbackBg;
    feedbackText;
    currentFeedbackBg = 15531509;
    currentFeedbackColor = "#065f46";
    // Floating Rune Stones
    stones = [];
    // Intro Modal
    introContainer;
    introScrim;
    introPanel;
    introHeaderText;
    introBirdImg;
    introTreasureImg;
    introBodyText;
    introTreasureHint;
    introSpeakBtn;
    introStartBtn;
    // Victory Modal
    victoryContainer;
    victoryScrim;
    victoryPanel;
    victoryTitle;
    victoryGlow;
    victoryTreasureSprite;
    victoryTreasureLabel;
    victoryStars = [];
    victoryOutroText;
    victoryStatsText;
    victorySpeakBtn;
    victoryVaultBtn;
    victoryNextBtn;
    victoryMapBtn;
    nextMissionId = null;
    constructor() {
      super({ key: "DivisionPlayScene" });
    }
    init(data) {
      const id = data?.missionId ?? 1;
      this.mission = getDivisionMissionById(id);
      this.questions = generateDivisionQuestions(this.mission);
      this.questionIndex = 0;
      this.firstTryCorrect = 0;
      this.mistakesOnCurrent = 0;
      this.coinsEarned = 0;
      this.lastBonusCoins = 0;
      this.inputLocked = true;
      this.storyIntroOpen = true;
      this.victoryShown = false;
      this.newlyFoundTreasure = false;
      this.currentProgress = 0;
      this.bobTime = 0;
      this.stones = [];
      this.clouds = [];
      this.victoryStars = [];
      this.nextMissionId = null;
      gameState.playMode = "division";
      gameState.snapshot.screen = "playing";
      gameState.snapshot.playMode = "division";
      gameState.snapshot.divisionMissionId = this.mission.id;
      gameState.snapshot.questionIndex = 0;
      gameState.snapshot.totalQuestions = this.questions.length;
      gameState.snapshot.storyIntroOpen = true;
      gameState.snapshot.currentEquation = "";
      gameState.snapshot.lives = 3;
      gameState.syncSnapshotMeta();
    }
    preload() {
      if (!this.textures.exists("ruins_sky")) {
        this.load.image("ruins_sky", "assets/backgrounds/ruins_sky.png");
      }
      if (!this.textures.exists("piko_bird")) {
        this.load.image("piko_bird", "assets/sprites/piko_bird.png");
      }
      if (!this.textures.exists("ruin_castle")) {
        this.load.image("ruin_castle", "assets/sprites/ruin_castle.png");
      }
      if (!this.textures.exists("rune_stone")) {
        this.load.image("rune_stone", "assets/sprites/rune_stone.png");
      }
      if (!this.textures.exists("piko_fly_sheet")) {
        this.load.spritesheet("piko_fly_sheet", "assets/sprites/piko_bird_fly_8x4.png", {
          frameWidth: 512,
          frameHeight: 512
        });
      }
      if (!this.textures.exists("piko_treasures")) {
        this.load.spritesheet("piko_treasures", "assets/sprites/piko_treasures_4x2.png", {
          frameWidth: 1024,
          frameHeight: 1024
        });
      }
      if (!this.cache.audio.exists("piko_flight")) {
        this.load.audio("piko_flight", "assets/audio/piko_flight.mp3");
      }
    }
    create() {
      if (!this.anims.exists("piko_fly") && this.textures.exists("piko_fly_sheet")) {
        this.anims.create({
          key: "piko_fly",
          frames: this.anims.generateFrameNumbers("piko_fly_sheet", { start: 0, end: 23 }),
          frameRate: 10,
          repeat: -1
        });
      }
      this.bg = this.add.image(0, 0, "ruins_sky").setOrigin(0.5).setDepth(0);
      for (let i = 0; i < 4; i++) {
        const c = this.add.graphics().setDepth(1);
        c.fillStyle(16777215, 0.42);
        c.fillEllipse(0, 0, 120, 40);
        c.fillEllipse(-34, 6, 70, 30);
        c.fillEllipse(34, 8, 76, 30);
        c.setData("speed", 8 + i * 3.5);
        c.setData("yFrac", 0.14 + i * 0.08);
        c.setPosition(i * 340 % Math.max(800, this.scale.width), 100);
        this.clouds.push(c);
      }
      this.pathGfx = this.add.graphics().setDepth(3);
      this.castleImg = this.add.image(0, 0, "ruin_castle").setOrigin(0.5).setDepth(4);
      this.pikoSprite = this.add.sprite(0, 0, "piko_fly_sheet", 0).setOrigin(0.5).setDepth(7);
      if (this.anims.exists("piko_fly")) {
        this.pikoSprite.play("piko_fly");
      }
      this.backBtn = createPirateButton(
        this,
        0,
        0,
        98,
        44,
        t("Karte", "Map"),
        () => this.scene.start("MapScene"),
        {
          fillColor: 14251782,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#ffffff",
          fontSize: 19,
          depth: 30
        }
      );
      this.missionPillBg = this.add.graphics().setDepth(28);
      this.missionPillText = this.add.text(0, 0, `${t("Flug", "Flight")} ${this.mission.id} \xB7 ${this.mission.divisorLabel}`, {
        fontFamily: FONT_DISPLAY,
        fontSize: "19px",
        color: "#fef08a",
        stroke: "#064e3b",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(29);
      this.progressBg = this.add.graphics().setDepth(28);
      this.progressFill = this.add.graphics().setDepth(29);
      this.progressText = this.add.text(0, 0, `1 / ${this.questions.length}`, {
        fontFamily: FONT_DISPLAY,
        fontSize: "16px",
        color: "#ffffff",
        stroke: "#064e3b",
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(30);
      this.coinBadge = createCoinBadge(this, 0, 0, 30);
      this.audioControls = createAudioControls(this, 0, 0, 30, {
        onTtsToggle: (enabled) => {
          if (!enabled) return;
          if (this.storyIntroOpen) {
            ttsManager.speak(`${this.mission.title}. ${this.mission.introStory}`);
          } else if (this.victoryShown) {
            ttsManager.speak(`${this.victoryTitle.text}. ${this.victoryOutroText.text}`);
          } else {
            this.speakCurrentQuestion(false);
          }
        }
      });
      this.storyCardBg = this.add.graphics().setDepth(14);
      this.storyCardText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: "#064e3b",
        fontStyle: "bold",
        align: "center"
      }).setOrigin(0.5).setDepth(15);
      this.storySpeakBtn = createSpeakButton(
        this,
        0,
        0,
        16,
        () => this.speakCurrentQuestion(true),
        { compact: true }
      );
      this.plankImg = this.add.image(0, 0, "wood_plank_banner").setDepth(15);
      this.equationText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "42px",
        color: "#451a03",
        stroke: "#fef3c7",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(16);
      this.feedbackContainer = this.add.container(0, 0).setDepth(22).setAlpha(0);
      this.feedbackBg = this.add.graphics();
      this.feedbackText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#065f46",
        align: "center"
      }).setOrigin(0.5);
      this.feedbackContainer.add([this.feedbackBg, this.feedbackText]);
      this.createAnswerStones();
      this.createIntroModal();
      this.createVictoryModal();
      const onKeyDown = (ev) => {
        if (this.victoryShown) return;
        if (this.storyIntroOpen) {
          if (ev.key === "Enter" || ev.key === " ") {
            this.dismissIntro();
          }
          return;
        }
        if (this.inputLocked) return;
        const idx = ["1", "2", "3", "4"].indexOf(ev.key);
        if (idx >= 0 && this.stones[idx] && !this.stones[idx].disabled) {
          this.onStoneSelected(this.stones[idx]);
        }
      };
      this.input.keyboard?.on("keydown", onKeyDown);
      const onResize = (size) => {
        this.applyLayout(size.width, size.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        this.input.keyboard?.off("keydown", onKeyDown);
        ttsManager.stop();
      });
      this.loadCurrentQuestion(false);
      this.applyLayout(this.scale.width, this.scale.height);
      audioManager.setContext(this, "piko");
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.bobTime += dt;
      const w = this.scale.width;
      for (const cloud of this.clouds) {
        const speed = cloud.getData("speed") || 10;
        cloud.x += speed * dt;
        if (cloud.x > w + 130) {
          cloud.x = -130;
        }
      }
      const targetProgress = this.questionIndex / Math.max(1, this.questions.length);
      this.currentProgress = import_phaser4.default.Math.Linear(this.currentProgress, targetProgress, Math.min(1, dt * 5.2));
      const px = import_phaser4.default.Math.Linear(this.startX, this.endX, this.currentProgress);
      const arcY = -Math.sin(this.currentProgress * Math.PI) * this.pathArcHeight;
      const bobY = Math.sin(this.bobTime * 4.2) * 7;
      this.pikoSprite.setPosition(px, this.pathBaseY + arcY + bobY);
      this.pikoSprite.setAngle(Math.sin(this.bobTime * 3.1) * 4);
      gameState.snapshot.player = {
        x: Math.round(px),
        y: Math.round(this.pikoSprite.y),
        progress: Number(this.currentProgress.toFixed(2))
      };
      if (!this.storyIntroOpen && !this.victoryShown) {
        for (const st of this.stones) {
          if (!st.disabled) {
            st.container.y = st.baseY + Math.sin(this.bobTime * 2.5 + st.bobPhase) * 5;
          }
        }
      }
    }
    createAnswerStones() {
      for (let i = 0; i < 4; i++) {
        const container = this.add.container(0, 0).setDepth(18);
        const stoneImg = this.add.image(0, 0, "rune_stone").setOrigin(0.5);
        const valueText = this.add.text(0, 0, "0", {
          fontFamily: FONT_DISPLAY,
          fontSize: "36px",
          color: "#451a03",
          stroke: "#fef3c7",
          strokeThickness: 4
        }).setOrigin(0.5);
        const hitZone = this.add.zone(0, 0, 118, 118).setInteractive({ useHandCursor: true });
        container.add([stoneImg, valueText, hitZone]);
        const stone = {
          container,
          stoneImg,
          valueText,
          hitZone,
          value: 0,
          disabled: false,
          baseX: 0,
          baseY: 0,
          bobPhase: i * 1.4
        };
        hitZone.on("pointerover", () => {
          if (this.inputLocked || stone.disabled) return;
          this.tweens.add({ targets: container, scaleX: 1.09, scaleY: 1.09, duration: 90, ease: "Back.easeOut" });
        });
        hitZone.on("pointerout", () => {
          if (stone.disabled) return;
          this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 90 });
        });
        hitZone.on("pointerdown", () => {
          if (this.inputLocked || stone.disabled) return;
          container.setScale(0.94);
        });
        hitZone.on("pointerup", () => {
          if (this.inputLocked || stone.disabled) return;
          container.setScale(1);
          audioManager.unlockAndStartMusic(this);
          this.onStoneSelected(stone);
        });
        this.stones.push(stone);
      }
    }
    createIntroModal() {
      this.introContainer = this.add.container(0, 0).setDepth(50);
      this.introScrim = this.add.graphics();
      this.introPanel = this.add.graphics();
      this.introHeaderText = this.add.text(0, 0, this.mission.title, {
        fontFamily: FONT_DISPLAY,
        fontSize: "24px",
        color: "#fef08a",
        stroke: "#064e3b",
        strokeThickness: 5,
        align: "center"
      }).setOrigin(0.5);
      this.introBirdImg = this.add.image(0, 0, "piko_bird").setOrigin(0.5);
      this.introTreasureImg = this.add.sprite(0, 0, "piko_treasures", this.mission.treasureFrame).setOrigin(0.5);
      if (!gameState.isDivisionMissionCompleted(this.mission.id)) {
        this.introTreasureImg.setTint(1976635).setAlpha(0.75);
      }
      this.introBodyText = this.add.text(0, 0, this.mission.introStory, {
        fontFamily: FONT_BODY,
        fontSize: "15.5px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 4
      }).setOrigin(0.5);
      this.introTreasureHint = this.add.text(
        0,
        0,
        t(
          `Ziel: ${this.mission.islandName} \xB7 ${this.mission.divisorLabel}`,
          `Goal: ${this.mission.islandName} \xB7 ${this.mission.divisorLabel}`
        ),
        {
          fontFamily: FONT_DISPLAY,
          fontSize: "15px",
          color: "#065f46",
          align: "center"
        }
      ).setOrigin(0.5);
      this.introSpeakBtn = createSpeakButton(this, 0, 0, 52, () => {
        ttsManager.speakOrStop(`${this.mission.title}. ${this.mission.introStory}`);
      });
      this.introStartBtn = createPirateButton(
        this,
        0,
        0,
        210,
        50,
        t("Losfliegen!", "Take Off!"),
        () => this.dismissIntro(),
        {
          fillColor: 1096065,
          highlightColor: 7268279,
          borderColor: 413243,
          textColor: "#ffffff",
          fontSize: 22,
          depth: 52
        }
      );
      this.introContainer.add([
        this.introScrim,
        this.introPanel,
        this.introHeaderText,
        this.introBirdImg,
        this.introTreasureImg,
        this.introBodyText,
        this.introTreasureHint,
        this.introSpeakBtn.container,
        this.introStartBtn.container
      ]);
    }
    dismissIntro() {
      if (!this.storyIntroOpen) return;
      this.storyIntroOpen = false;
      this.inputLocked = false;
      this.introContainer.setVisible(false);
      gameState.snapshot.storyIntroOpen = false;
      audioManager.unlockAndStartMusic(this);
      ttsManager.stop();
      if (ttsManager.isEnabled()) {
        this.speakCurrentQuestion(false);
      }
    }
    createVictoryModal() {
      this.victoryContainer = this.add.container(0, 0).setDepth(55).setVisible(false);
      this.victoryScrim = this.add.graphics();
      this.victoryPanel = this.add.graphics();
      this.victoryTitle = this.add.text(0, 0, t("SCHATZ GEBORGEN!", "TREASURE FOUND!"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "28px",
        color: "#fef08a",
        stroke: "#064e3b",
        strokeThickness: 6,
        align: "center"
      }).setOrigin(0.5);
      this.victoryGlow = this.add.graphics();
      this.victoryTreasureSprite = this.add.sprite(0, 0, "piko_treasures", this.mission.treasureFrame).setOrigin(0.5);
      this.victoryTreasureLabel = this.add.text(0, 0, this.mission.treasureName, {
        fontFamily: FONT_DISPLAY,
        fontSize: "21px",
        color: "#b45309",
        align: "center"
      }).setOrigin(0.5);
      for (let i = 0; i < 3; i++) {
        const s = this.add.image(0, 0, "star_badge").setDisplaySize(38, 38);
        this.victoryStars.push(s);
      }
      this.victoryOutroText = this.add.text(0, 0, this.mission.outroStory, {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 4
      }).setOrigin(0.5);
      this.victoryStatsText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "18px",
        color: "#065f46",
        align: "center"
      }).setOrigin(0.5);
      this.victorySpeakBtn = createSpeakButton(this, 0, 0, 57, () => {
        ttsManager.speakOrStop(
          `${this.victoryTitle.text}. ${this.mission.treasureName}. ${this.victoryOutroText.text}`
        );
      });
      this.victoryVaultBtn = createPirateButton(
        this,
        0,
        0,
        174,
        46,
        t("Schatzkammer", "Treasure Vault"),
        () => {
          this.scene.start("MapScene", { openVaultTab: "vault" });
        },
        {
          fillColor: 16096779,
          highlightColor: 16707722,
          borderColor: 7877903,
          textColor: "#451a03",
          fontSize: 18,
          depth: 57
        }
      );
      this.victoryNextBtn = createPirateButton(
        this,
        0,
        0,
        166,
        46,
        t("Nochmal fliegen", "Fly Again"),
        () => {
          const targetId = this.nextMissionId ?? this.mission.id;
          this.scene.restart({ missionId: targetId });
        },
        {
          fillColor: 1096065,
          highlightColor: 7268279,
          borderColor: 413243,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 57
        }
      );
      this.victoryMapBtn = createPirateButton(
        this,
        0,
        0,
        118,
        46,
        t("Karte", "Map"),
        () => this.scene.start("MapScene"),
        {
          fillColor: 165063,
          highlightColor: 8246268,
          borderColor: 805486,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 57
        }
      );
      this.victoryContainer.add([
        this.victoryScrim,
        this.victoryPanel,
        this.victoryTitle,
        this.victoryGlow,
        this.victoryTreasureSprite,
        this.victoryTreasureLabel,
        ...this.victoryStars,
        this.victoryOutroText,
        this.victoryStatsText,
        this.victorySpeakBtn.container,
        this.victoryVaultBtn.container,
        this.victoryNextBtn.container,
        this.victoryMapBtn.container
      ]);
    }
    loadCurrentQuestion(speakNow) {
      const q = this.questions[this.questionIndex];
      if (!q) return;
      this.mistakesOnCurrent = 0;
      const eqStr = formatDivisionEquation(q.a, q.b, true);
      const prompt = generateDivisionStoryPrompt(this.mission, this.questionIndex, q.a, q.b);
      this.equationText.setText(eqStr);
      this.storyCardText.setText(prompt);
      this.progressText.setText(`${this.questionIndex + 1} / ${this.questions.length}`);
      q.choices.forEach((val, idx) => {
        const st = this.stones[idx];
        if (!st) return;
        st.value = val;
        st.disabled = false;
        st.valueText.setText(String(val));
        st.container.setAlpha(1).setScale(1);
        st.stoneImg.clearTint();
      });
      gameState.snapshot.questionIndex = this.questionIndex;
      gameState.snapshot.currentEquation = eqStr;
      gameState.snapshot.storyPrompt = prompt;
      gameState.snapshot.choices = [...q.choices];
      this.redrawProgressBar();
      this.redrawStoryCard(this.scale.width, this.scale.height);
      if (speakNow && ttsManager.isEnabled()) {
        this.speakCurrentQuestion(false);
      }
    }
    speakCurrentQuestion(forceToggle) {
      const q = this.questions[this.questionIndex];
      if (!q) return;
      const spoken = formatEquationForSpeech(q.a, q.b, void 0, "divide");
      if (forceToggle) {
        ttsManager.speakOrStop(`${this.storyCardText.text} ${spoken}`);
      } else {
        ttsManager.speak(spoken);
      }
    }
    onStoneSelected(stone) {
      const q = this.questions[this.questionIndex];
      if (!q) return;
      if (stone.value === q.answer) {
        this.inputLocked = true;
        audioManager.playSfx(this, "sfx_correct", 0.78);
        const gained = getDivisionQuestionCoins(this.mistakesOnCurrent);
        if (this.mistakesOnCurrent === 0) {
          this.firstTryCorrect++;
        }
        if (gained > 0) {
          this.coinsEarned += gained;
          gameState.addBonusCoins(gained);
          this.coinBadge.setCoins(gameState.save.totalCoins);
          audioManager.playSfx(this, "sfx_coin", 0.65);
        }
        spawnSparkleBurst(this, stone.container.x, stone.container.y, {
          depth: 42,
          count: 14,
          radius: 64
        });
        const praises = getDivisionPraiseMessages();
        const msg = praises[this.questionIndex % praises.length];
        this.showFeedback(
          gained > 0 ? `${msg}  +${gained} \u{1FA99}` : msg,
          14482663,
          "#14532d"
        );
        this.tweens.add({
          targets: this.pikoSprite,
          scaleX: this.pikoSprite.scaleX * 1.16,
          scaleY: this.pikoSprite.scaleY * 1.16,
          duration: 180,
          yoyo: true,
          ease: "Back.easeOut"
        });
        this.questionIndex++;
        this.time.delayedCall(820, () => {
          if (!this.sys || !this.sys.isActive()) return;
          if (this.questionIndex >= this.questions.length) {
            this.showVictory();
          } else {
            this.inputLocked = false;
            this.loadCurrentQuestion(true);
          }
        });
      } else {
        this.mistakesOnCurrent++;
        stone.disabled = true;
        stone.container.setAlpha(0.45);
        stone.stoneImg.setTint(9741240);
        audioManager.playSfx(this, "sfx_wrong", 0.6);
        this.tweens.add({
          targets: stone.container,
          x: stone.baseX + 8,
          duration: 50,
          yoyo: true,
          repeat: 3,
          onComplete: () => stone.container.setX(stone.baseX)
        });
        const encourages = getDivisionEncourageMessages();
        this.showFeedback(
          encourages[(this.mistakesOnCurrent - 1) % encourages.length],
          16708551,
          "#92400e"
        );
      }
    }
    showFeedback(text, bgColor, textColor) {
      this.currentFeedbackBg = bgColor;
      this.currentFeedbackColor = textColor;
      this.feedbackText.setText(text).setColor(textColor);
      const w = Math.max(200, this.feedbackText.width + 36);
      const h = 38;
      this.feedbackBg.clear();
      this.feedbackBg.fillStyle(bgColor, 0.96);
      this.feedbackBg.fillRoundedRect(-w / 2, -h / 2, w, h, 16);
      this.feedbackBg.lineStyle(3, 417606, 1);
      this.feedbackBg.strokeRoundedRect(-w / 2, -h / 2, w, h, 16);
      this.tweens.killTweensOf(this.feedbackContainer);
      this.feedbackContainer.setAlpha(1).setScale(0.88);
      this.tweens.add({
        targets: this.feedbackContainer,
        scaleX: 1,
        scaleY: 1,
        duration: 160,
        ease: "Back.easeOut"
      });
    }
    showVictory() {
      this.victoryShown = true;
      this.inputLocked = true;
      gameState.snapshot.screen = "victory";
      const stars = calculateStars(this.firstTryCorrect, this.questions.length);
      this.lastBonusCoins = getDivisionCompletionBonus(stars, this.mission.id);
      this.coinsEarned += this.lastBonusCoins;
      gameState.addBonusCoins(this.lastBonusCoins);
      const { newlyFoundTreasure } = gameState.markDivisionMissionCompleted(this.mission.id, stars);
      this.newlyFoundTreasure = newlyFoundTreasure;
      this.coinBadge.setCoins(gameState.save.totalCoins);
      const allMissions = getDivisionMissions();
      const next = allMissions.find((m) => m.id === this.mission.id + 1);
      if (next && gameState.isDivisionMissionUnlocked(next.id)) {
        this.nextMissionId = next.id;
        this.victoryNextBtn.setLabel(t("N\xE4chster Flug", "Next Flight"));
      } else {
        this.nextMissionId = null;
        this.victoryNextBtn.setLabel(t("Nochmal fliegen", "Fly Again"));
      }
      this.victoryTitle.setText(
        newlyFoundTreasure ? t("NEUER SCHATZ GEBORGEN!", "NEW TREASURE FOUND!") : t("FLUG GEMEISTERT!", "FLIGHT MASTERED!")
      );
      this.victoryTreasureLabel.setText(this.mission.treasureName);
      this.victoryStatsText.setText(
        t(
          `+${this.coinsEarned} Goldm\xFCnzen \xB7 ${this.firstTryCorrect}/${this.questions.length} sofort richtig`,
          `+${this.coinsEarned} Gold Coins \xB7 ${this.firstTryCorrect}/${this.questions.length} first try`
        )
      );
      this.victoryStars.forEach((star, i) => {
        star.setTint(i < stars ? 16777215 : 6583435).setAlpha(i < stars ? 1 : 0.45);
      });
      this.victoryContainer.setVisible(true);
      this.layoutVictoryModal(this.scale.width, this.scale.height);
      audioManager.setContext(this, "victory");
      audioManager.playChestOpenSfx(this, "chest", 0.85);
      spawnTreasureChestCelebration(this, this.victoryTreasureSprite.x, this.victoryTreasureSprite.y, {
        depth: 62,
        radius: 120
      });
      if (ttsManager.isEnabled()) {
        ttsManager.speak(`${this.victoryTitle.text}. ${this.mission.treasureName}. ${this.victoryOutroText.text}`);
      }
    }
    redrawProgressBar() {
      const w = this.scale.width;
      const isNarrow = w < 640;
      const barW = isNarrow ? 112 : 160;
      const barH = 24;
      const bx = this.progressText.x;
      const by = this.progressText.y;
      this.progressBg.clear();
      this.progressBg.fillStyle(413243, 0.88);
      this.progressBg.fillRoundedRect(bx - barW / 2, by - barH / 2, barW, barH, 12);
      this.progressBg.lineStyle(2.5, 16498468, 1);
      this.progressBg.strokeRoundedRect(bx - barW / 2, by - barH / 2, barW, barH, 12);
      const frac = Math.min(1, this.questionIndex / Math.max(1, this.questions.length));
      this.progressFill.clear();
      if (frac > 0) {
        this.progressFill.fillStyle(1096065, 1);
        this.progressFill.fillRoundedRect(
          bx - barW / 2 + 3,
          by - barH / 2 + 3,
          Math.max(14, (barW - 6) * frac),
          barH - 6,
          9
        );
      }
    }
    redrawStoryCard(w, h) {
      const safe = getSafeAreaInsets();
      const safeW = Math.max(260, w - safe.left - safe.right - 24);
      const cardW = Math.min(safeW, 660);
      const hasSpeak = ttsManager.isSupported();
      const textWrapW = cardW - (hasSpeak ? 74 : 28);
      const isShort = h < 480;
      this.storyCardText.setFontSize(isShort ? "12.5px" : w < 520 ? "13.5px" : "15px").setWordWrapWidth(textWrapW);
      const cardH = Math.max(isShort ? 36 : 42, this.storyCardText.height + 14);
      const cx = safe.left + (w - safe.left - safe.right) / 2;
      const cy = this.storyCardText.y;
      this.storyCardBg.clear();
      this.storyCardBg.fillStyle(16776171, 0.94);
      this.storyCardBg.fillRoundedRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 14);
      this.storyCardBg.lineStyle(2.5, 366185, 1);
      this.storyCardBg.strokeRoundedRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 14);
      if (hasSpeak) {
        this.storyCardText.setX(cx - 18);
        this.storySpeakBtn.setPosition(cx + cardW / 2 - 24, cy).setScale(isShort ? 0.85 : 0.95);
      } else {
        this.storyCardText.setX(cx);
      }
    }
    applyLayout(w, h) {
      const pad = Math.max(10, Math.round(Math.min(w, h) * 0.022));
      const safe = getSafeAreaInsets();
      const padLeft = pad + safe.left;
      const padRight = pad + safe.right;
      const padTop = pad + safe.top;
      const padBottom = pad + safe.bottom;
      const safeW = Math.max(240, w - padLeft - padRight);
      const centerX = padLeft + safeW / 2;
      const isShort = h < 480;
      const isNarrow = w < 680;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(w / 2, h / 2).setScale(bgScale);
      for (const cloud of this.clouds) {
        const yFrac = cloud.getData("yFrac") || 0.2;
        cloud.setY(padTop + h * yFrac);
      }
      const audioW = this.audioControls.width;
      const hudY = padTop + 22;
      const neededHudW = 104 + 130 + audioW + 24;
      const hudScale = Math.min(isShort ? 0.86 : 1, Math.max(0.6, safeW / neededHudW));
      this.backBtn.setScale(hudScale).setPosition(padLeft + 49 * hudScale, hudY);
      this.audioControls.container.setScale(hudScale).setPosition(w - padRight - audioW / 2 * hudScale, hudY);
      this.coinBadge.container.setScale(hudScale).setPosition(w - padRight - (audioW + 71) * hudScale, hudY);
      const pillY = isNarrow ? padTop + 68 : hudY;
      this.missionPillText.setFontSize(isShort ? "14px" : isNarrow ? "15px" : "18px");
      const pillW = Math.min(safeW * 0.62, Math.max(180, this.missionPillText.width + 28));
      const pillH = isShort ? 32 : 38;
      const pillX = isNarrow ? centerX - 58 : centerX - 64;
      this.missionPillBg.clear();
      this.missionPillBg.fillStyle(417606, 0.92);
      this.missionPillBg.fillRoundedRect(pillX - pillW / 2, pillY - pillH / 2, pillW, pillH, 16);
      this.missionPillBg.lineStyle(2.5, 16498468, 1);
      this.missionPillBg.strokeRoundedRect(pillX - pillW / 2, pillY - pillH / 2, pillW, pillH, 16);
      this.missionPillText.setPosition(pillX, pillY);
      const progX = Math.min(
        w - padRight - (isNarrow ? 62 : (audioW + 145) * hudScale + 88),
        pillX + pillW / 2 + (isNarrow ? 66 : 92)
      );
      this.progressText.setPosition(progX, pillY);
      this.redrawProgressBar();
      const skyTop = pillY + pillH / 2 + (isShort ? 18 : 28);
      const skyH = isShort ? h * 0.23 : h * 0.25;
      this.pathBaseY = skyTop + skyH * 0.62;
      this.pathArcHeight = Math.min(48, skyH * 0.34);
      this.startX = padLeft + Math.min(110, safeW * 0.14);
      this.endX = w - padRight - Math.min(115, safeW * 0.15);
      const castleSize = isShort ? Math.min(96, h * 0.24) : Math.max(96, Math.min(152, Math.round(Math.min(w * 0.16, h * 0.24))));
      this.castleImg.setPosition(this.endX + 10, this.pathBaseY - 4).setDisplaySize(castleSize, castleSize);
      const pikoSize = isShort ? 72 : Math.max(76, Math.min(118, Math.round(Math.min(w * 0.12, h * 0.18))));
      this.pikoSprite.setDisplaySize(pikoSize, pikoSize);
      this.pathGfx.clear();
      const steps = 18;
      for (let i = 0; i <= steps; i++) {
        const frac = i / steps;
        const x = import_phaser4.default.Math.Linear(this.startX, this.endX - castleSize * 0.22, frac);
        const y = this.pathBaseY - Math.sin(frac * Math.PI) * this.pathArcHeight;
        this.pathGfx.fillStyle(16777215, 0.72);
        this.pathGfx.fillCircle(x, y, i % 2 === 0 ? 4.5 : 3);
        this.pathGfx.fillStyle(16707722, 0.9);
        this.pathGfx.fillCircle(x, y, i % 2 === 0 ? 3 : 2);
      }
      const storyY = this.pathBaseY + (isShort ? 38 : 58);
      this.storyCardText.setPosition(centerX, storyY);
      this.redrawStoryCard(w, h);
      const plankY = storyY + (isShort ? 48 : 66);
      const plankW = Math.min(safeW * 0.82, isShort ? 310 : 410);
      const plankH = isShort ? 58 : 78;
      this.plankImg.setPosition(centerX, plankY).setDisplaySize(plankW, plankH);
      this.equationText.setPosition(centerX, plankY - 2).setFontSize(isShort ? "28px" : w < 440 ? "32px" : "40px");
      this.feedbackContainer.setPosition(centerX, plankY + plankH / 2 + (isShort ? 18 : 24));
      const stonesAreaTop = plankY + plankH / 2 + (isShort ? 34 : 50);
      const stonesAreaBottom = h - padBottom - (isShort ? 10 : 18);
      const availH = Math.max(84, stonesAreaBottom - stonesAreaTop);
      const useGrid2x2 = w < 520 && h > 560;
      if (useGrid2x2) {
        const stoneSize = Math.max(82, Math.min(118, Math.floor(Math.min(safeW * 0.38, availH * 0.44))));
        const colGap = Math.min(168, safeW * 0.42);
        const rowGap = Math.min(126, availH * 0.48);
        const midY = stonesAreaTop + availH / 2;
        this.stones.forEach((st, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          st.baseX = centerX + (col === 0 ? -colGap / 2 : colGap / 2);
          st.baseY = midY + (row === 0 ? -rowGap / 2 : rowGap / 2);
          st.container.setPosition(st.baseX, st.baseY);
          st.stoneImg.setDisplaySize(stoneSize, stoneSize);
          st.valueText.setFontSize(`${Math.round(stoneSize * 0.38)}px`);
          st.hitZone.setSize(stoneSize + 10, stoneSize + 10);
        });
      } else {
        const stoneSize = Math.max(
          74,
          Math.min(isShort ? 88 : 124, Math.floor(Math.min((safeW - 48) / 4.2, availH * 0.88)))
        );
        const spacing = Math.min(stoneSize + 36, safeW / 4.15);
        const rowY = stonesAreaTop + availH / 2;
        this.stones.forEach((st, i) => {
          st.baseX = centerX + (i - 1.5) * spacing;
          st.baseY = rowY;
          st.container.setPosition(st.baseX, st.baseY);
          st.stoneImg.setDisplaySize(stoneSize, stoneSize);
          st.valueText.setFontSize(`${Math.round(stoneSize * 0.38)}px`);
          st.hitZone.setSize(stoneSize + 10, stoneSize + 10);
        });
      }
      if (this.storyIntroOpen) this.layoutIntroModal(w, h);
      if (this.victoryShown) this.layoutVictoryModal(w, h);
    }
    layoutIntroModal(w, h) {
      const safe = getSafeAreaInsets();
      this.introScrim.clear();
      this.introScrim.fillStyle(988970, 0.68);
      this.introScrim.fillRect(0, 0, w, h);
      const pw = Math.min(w - safe.left - safe.right - 24, 560);
      const ph = Math.min(h - safe.top - safe.bottom - 24, 460);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      this.introPanel.clear();
      this.introPanel.fillStyle(16776171, 0.98);
      this.introPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
      this.introPanel.lineStyle(5, 417606, 1);
      this.introPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
      this.introPanel.fillStyle(1096065, 1);
      this.introPanel.fillRoundedRect(px - pw / 2 + 10, py - ph / 2 + 10, pw - 20, 50, 16);
      this.introHeaderText.setPosition(px, py - ph / 2 + 35).setFontSize(pw < 360 ? "18px" : "22px").setWordWrapWidth(pw - 36);
      const artY = py - ph * 0.17;
      const birdSize = Math.min(106, ph * 0.24);
      const trSize = Math.min(82, ph * 0.19);
      this.introBirdImg.setPosition(px - pw * 0.17, artY).setDisplaySize(birdSize, birdSize);
      this.introTreasureImg.setPosition(px + pw * 0.17, artY).setDisplaySize(trSize, trSize);
      this.introTreasureHint.setPosition(px, artY + birdSize * 0.52 + 8).setFontSize(pw < 380 ? "13px" : "15px").setWordWrapWidth(pw - 40);
      const btnY = py + ph / 2 - 38;
      const bodyTop = this.introTreasureHint.y + 18;
      const bodyBottom = btnY - 38;
      const availBodyH = Math.max(60, bodyBottom - bodyTop);
      let fSize = pw < 380 ? 13 : 15;
      this.introBodyText.setFontSize(`${fSize}px`).setWordWrapWidth(pw - 44);
      while (this.introBodyText.height > availBodyH && fSize > 10.5) {
        fSize -= 0.5;
        this.introBodyText.setFontSize(`${fSize}px`);
      }
      this.introBodyText.setPosition(px, bodyTop + availBodyH / 2);
      const btnScale = Math.min(1, (pw - 36) / 360);
      if (ttsManager.isSupported()) {
        this.introSpeakBtn.setScale(btnScale).setPosition(px - 116 * btnScale, btnY);
        this.introStartBtn.setScale(btnScale).setPosition(px + 60 * btnScale, btnY);
      } else {
        this.introStartBtn.setScale(btnScale).setPosition(px, btnY);
      }
    }
    layoutVictoryModal(w, h) {
      const safe = getSafeAreaInsets();
      this.victoryScrim.clear();
      this.victoryScrim.fillStyle(988970, 0.72);
      this.victoryScrim.fillRect(0, 0, w, h);
      const pw = Math.min(w - safe.left - safe.right - 24, 580);
      const ph = Math.min(h - safe.top - safe.bottom - 20, 500);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      this.victoryPanel.clear();
      this.victoryPanel.fillStyle(16776171, 0.98);
      this.victoryPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
      this.victoryPanel.lineStyle(5, 417606, 1);
      this.victoryPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
      this.victoryPanel.fillStyle(1096065, 1);
      this.victoryPanel.fillRoundedRect(px - pw / 2 + 10, py - ph / 2 + 10, pw - 20, 50, 16);
      this.victoryTitle.setPosition(px, py - ph / 2 + 35).setFontSize(pw < 360 ? "19px" : "24px");
      const trY = py - ph * 0.17;
      const trSize = Math.min(112, ph * 0.24);
      this.victoryGlow.clear();
      this.victoryGlow.fillStyle(16707722, 0.55);
      this.victoryGlow.fillCircle(px, trY, trSize * 0.56);
      this.victoryGlow.lineStyle(3, 16096779, 0.9);
      this.victoryGlow.strokeCircle(px, trY, trSize * 0.56);
      this.victoryTreasureSprite.setPosition(px, trY).setDisplaySize(trSize, trSize);
      this.victoryTreasureLabel.setPosition(px, trY + trSize * 0.56 + 14).setFontSize(pw < 360 ? "17px" : "21px");
      const starsY = this.victoryTreasureLabel.y + 30;
      const starSize = Math.min(34, ph * 0.075);
      this.victoryStars.forEach((s, i) => {
        s.setPosition(px + (i - 1) * (starSize + 10), starsY).setDisplaySize(starSize, starSize);
      });
      const btnY = py + ph / 2 - 36;
      const statsY = btnY - 40;
      this.victoryStatsText.setPosition(px, statsY).setFontSize(pw < 380 ? "14px" : "17px");
      const outroTop = starsY + starSize * 0.6 + 8;
      const outroAvailH = Math.max(46, statsY - 16 - outroTop);
      let fSize = pw < 380 ? 12.5 : 14.5;
      this.victoryOutroText.setFontSize(`${fSize}px`).setWordWrapWidth(pw - 44);
      while (this.victoryOutroText.height > outroAvailH && fSize > 10) {
        fSize -= 0.5;
        this.victoryOutroText.setFontSize(`${fSize}px`);
      }
      this.victoryOutroText.setPosition(px, outroTop + outroAvailH / 2);
      this.victorySpeakBtn.setScale(0.85).setPosition(px + pw / 2 - 64, py - ph / 2 + 86);
      const btnScale = Math.min(0.95, (pw - 32) / 486);
      this.victoryVaultBtn.setScale(btnScale).setPosition(px - 144 * btnScale, btnY);
      this.victoryNextBtn.setScale(btnScale).setPosition(px + 28 * btnScale, btnY);
      this.victoryMapBtn.setScale(btnScale).setPosition(px + 178 * btnScale, btnY);
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser6 = __toESM(require_phaser(), 1);

  // src/certificates.ts
  function formatTodayDate() {
    const d = /* @__PURE__ */ new Date();
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return isEnglish() ? `${mm}/${dd}/${yyyy}` : `${dd}.${mm}.${yyyy}`;
  }
  function formatStoredDate(raw) {
    if (!isEnglish()) return raw;
    const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(raw.trim());
    if (m) {
      return `${m[2]}/${m[1]}/${m[3]}`;
    }
    return raw;
  }
  function getDateFor(save, id) {
    const stored = save.earnedDates?.[id];
    return stored && stored.trim().length > 0 ? formatStoredDate(stored) : formatTodayDate();
  }
  var CHAPTER_HONORS = {
    1: {
      honorTitle: "Seefahrerin der Zehner-Bucht",
      honorTitleEn: "Voyager of Tenfold Bay",
      dedication: "hat die 10er-Reihe in der Zehner-Bucht gemeistert und die kleine Meeresschildkr\xF6te mutig gerettet!",
      dedicationEn: "mastered the 10\xD7 table in Tenfold Bay and bravely rescued the little sea turtle!",
      sealText: "10er",
      sealTextEn: "10\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    2: {
      honorTitle: "Sturmbezwingerin vom F\xFCnfer-Riff",
      honorTitleEn: "Storm Tamer of Five-Star Reef",
      dedication: "hat die 5er-Reihe am F\xFCnfer-Riff geknackt und gemeinsam mit Oktopus Oskar die Schatzkisten geborgen!",
      dedicationEn: "cracked the 5\xD7 table at Five-Star Reef and rescued the sunken treasure chests with Oscar the Octopus!",
      sealText: "5er",
      sealTextEn: "5\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    3: {
      honorTitle: "Kompass-Retterin der Zweier-Lagune",
      honorTitleEn: "Compass Hero of Twin Lagoon",
      dedication: "hat die 2er-Reihe in der Zweier-Lagune gemeistert und den Kompass vom frechen \xC4ffchen Bongo zur\xFCckgeholt!",
      dedicationEn: "mastered the 2\xD7 table in Twin Lagoon and won the compass back from cheeky monkey Bongo!",
      sealText: "2er",
      sealTextEn: "2\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    4: {
      honorTitle: "Leuchtturm-W\xE4chterin der Dreier-Insel",
      honorTitleEn: "Lighthouse Keeper of Triple Isle",
      dedication: "hat die 3er-Reihe auf der Dreier-Insel gel\xF6st und das goldene Leuchtfeuer \xFCber dem Meer entz\xFCndet!",
      dedicationEn: "solved the 3\xD7 table on Triple Isle and lit the golden lighthouse beacon across the sea!",
      sealText: "3er",
      sealTextEn: "3\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    5: {
      honorTitle: "Wettrennen-Siegerin vom Vierer-Kap",
      honorTitleEn: "Race Champion of Four-Wind Cape",
      dedication: "hat die 4er-Reihe am Vierer-Kap bezwungen und das gro\xDFe Nebel-Wettrennen gegen K\xE4pt\u2019n Krabbelbart gewonnen!",
      dedicationEn: "conquered the 4\xD7 table at Four-Wind Cape and won the great fog race against Captain Scuttlebeard!",
      sealText: "4er",
      sealTextEn: "4\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    6: {
      honorTitle: "Kristall-Entdeckerin vom Sechser-Atoll",
      honorTitleEn: "Crystal Explorer of Six-Gem Atoll",
      dedication: "hat die 6er-Reihe im Sechser-Atoll bravour\xF6s gel\xF6st und die leuchtende Kristallh\xF6hle erkundet!",
      dedicationEn: "brilliantly solved the 6\xD7 table at Six-Gem Atoll and explored the glowing crystal cave!",
      sealText: "6er",
      sealTextEn: "6\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    7: {
      honorTitle: "Tempel-Forscherin der Siebener-K\xFCste",
      honorTitleEn: "Temple Explorer of Seven-Palm Coast",
      dedication: "hat die 7er-Reihe an der Siebener-K\xFCste gemeistert und das alte Steintor des Dschungeltempels ge\xF6ffnet!",
      dedicationEn: "mastered the 7\xD7 table on Seven-Palm Coast and opened the ancient stone gate of the jungle temple!",
      sealText: "7er",
      sealTextEn: "7\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    8: {
      honorTitle: "Delfin-Retterin vom Achter-Hafen",
      honorTitleEn: "Dolphin Rescuer of Eight-Bell Harbor",
      dedication: "hat die 8er-Reihe im Achter-Hafen sicher gerechnet und den kleinen Delfin aus dem Netz befreit!",
      dedicationEn: "confidently solved the 8\xD7 table at Eight-Bell Harbor and freed the little dolphin from the net!",
      sealText: "8er",
      sealTextEn: "8\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    9: {
      honorTitle: "Runen-Meisterin am Neuner-Felsen",
      honorTitleEn: "Rune Master of Nine-Crag Rocks",
      dedication: "hat die 9er-Reihe am Neuner-Felsen bei Blitz und Donner gel\xF6st und alle goldenen Runen erweckt!",
      dedicationEn: "solved the 9\xD7 table at Nine-Crag Rocks through thunder and lightning and awakened all golden runes!",
      sealText: "9er",
      sealTextEn: "9\xD7",
      spritePath: "assets/sprites/map_island.png"
    },
    10: {
      honorTitle: "Heldin der Goldschatz-Insel",
      honorTitleEn: "Hero of Gold Treasure Isle",
      dedication: "hat das Schatz-Finale auf der Goldschatz-Insel bestanden und die legend\xE4re Regenbogen-Schatztruhe ge\xF6ffnet!",
      dedicationEn: "triumphed in the Treasure Finale on Gold Treasure Isle and opened the legendary Rainbow Treasure Chest!",
      sealText: "SCHATZ",
      sealTextEn: "GOLD",
      spritePath: "assets/sprites/treasure_island.png"
    },
    11: {
      honorTitle: "Legende der Kronenschatz-Insel",
      honorTitleEn: "Legend of Crown Treasure Isle",
      dedication: "hat im Gro\xDFen Finale alle Einmaleins-Reihen von 1er bis 10er gemeistert und die Krone der sieben Meere errungen!",
      dedicationEn: "mastered every times table from 1\xD7 to 10\xD7 in the Grand Finale and claimed the Crown of the Seven Seas!",
      sealText: "KRONE",
      sealTextEn: "CROWN",
      spritePath: "assets/sprites/treasure_chest_states_2x1.png",
      spriteHalf: "right"
    }
  };
  function getChapterCertificates() {
    const en = isEnglish();
    return getLevels().map((lvl) => {
      const honor = CHAPTER_HONORS[lvl.id];
      const isFinale = lvl.id === 11;
      return {
        id: `chapter_${lvl.id}`,
        kind: "chapter",
        levelId: lvl.id,
        badgeLabel: isFinale ? en ? "Chapter 11 \xB7 Finale" : "Kapitel 11 \xB7 Finale" : en ? `Chapter ${lvl.id}` : `Kapitel ${lvl.id}`,
        title: lvl.title,
        subtitle: lvl.islandName,
        honorTitle: en ? honor.honorTitleEn : honor.honorTitle,
        dedicationTemplate: en ? honor.dedicationEn : honor.dedication,
        lockedHint: en ? `Complete Chapter ${lvl.id} (${lvl.title}) on the treasure map.` : `Schlie\xDFe Kapitel ${lvl.id} (${lvl.title}) auf der Schatzkarte ab.`,
        spritePath: honor.spritePath,
        spriteHalf: honor.spriteHalf,
        theme: isFinale ? "finale" : "parchment",
        downloadFilename: en ? `pirate-certificate-chapter-${lvl.id}.png` : `piraten-urkunde-kapitel-${lvl.id}.png`,
        evaluate: (save) => {
          const unlocked = save.completedLevels.includes(lvl.id) || (save.stars[lvl.id] ?? 0) > 0;
          const stars = Math.max(
            unlocked ? 1 : 0,
            save.stars[lvl.id] ?? 0,
            save.lockStars[lvl.id] ?? 0,
            save.cannonStars[lvl.id] ?? 0
          );
          const extraBadges = [];
          if (save.lockCompletedLevels.includes(lvl.id))
            extraBadges.push(t("Zahlenschloss \u2713", "Number Lock \u2713"));
          if (save.cannonCompletedLevels.includes(lvl.id))
            extraBadges.push(t("Kanone \u2713", "Cannon \u2713"));
          if (save.bonusCompletedLevels.includes(lvl.id))
            extraBadges.push(t("Bonus-Insel \u2713", "Bonus Island \u2713"));
          const milestoneText = unlocked ? t(
            `${stars} von 3 Sternen${extraBadges.length > 0 ? ` \xB7 ${extraBadges.join(" \xB7 ")}` : ""}`,
            `${stars} of 3 Stars${extraBadges.length > 0 ? ` \xB7 ${extraBadges.join(" \xB7 ")}` : ""}`
          ) : t(`Noch gesperrt \xB7 ${lvl.subtitle}`, `Still locked \xB7 ${lvl.subtitle}`);
          return {
            unlocked,
            stars: unlocked ? stars : 0,
            milestoneText,
            extraBadges,
            sealText: isEnglish() ? honor.sealTextEn : honor.sealText,
            earnedDate: getDateFor(save, `chapter_${lvl.id}`)
          };
        }
      };
    });
  }
  function getSpecialBadges() {
    const en = isEnglish();
    return [
      {
        id: "badge_finale",
        kind: "badge",
        badgeLabel: en ? "Grand Finale" : "Gro\xDFes Finale",
        title: en ? "Crown Treasure Legend" : "Kronenschatz-Legende",
        subtitle: en ? "Chapter 11 Badge" : "Kapitel 11 Abzeichen",
        honorTitle: en ? "Grand Captain of the Crown Treasure" : "Gro\xDFkapit\xE4nin des Kronenschatzes",
        dedicationTemplate: en ? "conquered all 11 chapters and claimed the legendary Golden Crown Treasure of the seven seas!" : "hat alle 11 Kapitel bezwungen und den sagenhaften Goldenen Kronenschatz der sieben Meere gehoben!",
        lockedHint: en ? "Master Chapter 11 on Crown Treasure Isle." : "Meistere Kapitel 11 auf der Kronenschatz-Insel.",
        spritePath: "assets/sprites/treasure_chest_states_2x1.png",
        spriteHalf: "right",
        theme: "finale",
        downloadFilename: en ? "pirate-badge-crown-legend.png" : "piraten-abzeichen-kronenschatz-legende.png",
        evaluate: (save) => {
          const unlocked = save.completedLevels.includes(11) || (save.stars[11] ?? 0) > 0;
          const stars = Math.max(unlocked ? 1 : 0, save.stars[11] ?? 0);
          return {
            unlocked,
            stars: unlocked ? stars : 0,
            milestoneText: unlocked ? t(
              `Alle 11 Kapitel & Gro\xDFes Finale gemeistert (${stars}/3 \u2605)`,
              `All 11 Chapters & Grand Finale mastered (${stars}/3 \u2605)`
            ) : t(
              `${save.completedLevels.length} / 11 Kapitel abgeschlossen`,
              `${save.completedLevels.length} / 11 Chapters completed`
            ),
            extraBadges: unlocked ? [t("Kronenschatz", "Crown Treasure"), t("1er\u201310er Reihen", "1\xD7\u201310\xD7 Tables")] : [],
            sealText: t("LEGENDE", "LEGEND"),
            earnedDate: getDateFor(save, "badge_finale")
          };
        }
      },
      {
        id: "badge_bonus",
        kind: "badge",
        badgeLabel: en ? "Time Trial" : "Zeit-Abenteuer",
        title: en ? "Bonus Island Master" : "Bonus-Insel-Meister",
        subtitle: en ? "Speed Math Badge" : "Schnellrechner-Abzeichen",
        honorTitle: en ? "Lightning-Fast Bonus Island Master" : "Blitzschnelle Bonus-Insel-Meisterin",
        dedicationTemplate: en ? "bravely raced against the hourglass and claimed secret treasures on Bonus Island!" : "hat mutig gegen die Sanduhr gerechnet und geheime Sch\xE4tze auf der Bonus-Insel erobert!",
        lockedHint: en ? "Complete at least one Bonus Island against the clock." : "Meistere mindestens eine Bonus-Insel auf Zeit.",
        spritePath: "assets/sprites/treasure_island.png",
        theme: "bonus",
        downloadFilename: en ? "pirate-badge-bonus-master.png" : "piraten-abzeichen-bonus-insel-meister.png",
        evaluate: (save) => {
          const count = save.bonusCompletedLevels.length;
          const unlocked = count >= 1;
          return {
            unlocked,
            milestoneText: unlocked ? t(
              `${count} / 11 Bonus-Inseln auf Zeit gemeistert`,
              `${count} / 11 Bonus Islands beat the clock`
            ) : t("0 / 11 Bonus-Inseln gemeistert", "0 / 11 Bonus Islands completed"),
            extraBadges: count >= 11 ? [t("Alle 11 Bonus-Inseln!", "All 11 Bonus Islands!")] : count >= 5 ? [t("Tempo-Profi", "Speed Pro")] : [],
            sealText: `${Math.max(1, count)}/11`,
            earnedDate: getDateFor(save, "badge_bonus")
          };
        }
      },
      {
        id: "badge_cannon",
        kind: "badge",
        badgeLabel: en ? "Storm Voyage" : "Sturm-Fahrt",
        title: en ? "Storm Cannon Captain" : "Sturm-Kanonen-Kapit\xE4n",
        subtitle: en ? "Cannon Voyage Badge" : "Kanonen-Fahrt Abzeichen",
        honorTitle: en ? "Sharpshooting Storm Cannon Captain" : "Treffsichere Sturm-Kanonen-Kapit\xE4nin",
        dedicationTemplate: en ? "aimed at the right number buoys through a raging pirate storm and hit the target!" : "hat im tobenden Piraten-Sturm die richtigen Zahlen-Ziele anvisiert und zielsicher getroffen!",
        lockedHint: en ? "Win at least one Cannon Voyage in the storm." : "Gewinne mindestens eine Kanonen-Fahrt im Sturm.",
        spritePath: "assets/sprites/pirate_ship.png",
        theme: "cannon",
        downloadFilename: en ? "pirate-badge-storm-cannon-captain.png" : "piraten-abzeichen-sturm-kanonen-kapitaen.png",
        evaluate: (save) => {
          const count = save.cannonCompletedLevels.length;
          const unlocked = count >= 1;
          return {
            unlocked,
            milestoneText: unlocked ? t(
              `${count} / 11 Kanonen-Fahrten im Sturm gewonnen`,
              `${count} / 11 Storm Cannon Voyages won`
            ) : t("0 / 11 Kanonen-Fahrten gewonnen", "0 / 11 Cannon Voyages won"),
            extraBadges: count >= 11 ? [t("Sturm-Legende!", "Storm Legend!")] : count >= 5 ? [t("Meister-Sch\xFCtzin", "Master Gunner")] : [],
            sealText: t("STURM", "STORM"),
            earnedDate: getDateFor(save, "badge_cannon")
          };
        }
      },
      {
        id: "badge_bottle",
        kind: "badge",
        badgeLabel: en ? "Secret Find" : "Geheimfund",
        title: en ? "Bottle Mail Explorer" : "Flaschenpost-Entdecker",
        subtitle: en ? "Treasure Hunt at Sea" : "Schatzsuche auf See",
        honorTitle: en ? "Eagle-Eyed Bottle Mail Explorer" : "Adler\xE4ugige Flaschenpost-Entdeckerin",
        dedicationTemplate: en ? "fished a sparkling secret message in a bottle from the wide ocean waves with Koko!" : "hat mit Kokos Hilfe eine glitzernde geheime Flaschenpost aus den weiten Wellen gefischt!",
        lockedHint: en ? "Fish a secret message in a bottle from the ocean on the treasure map." : "Fische eine geheime Flaschenpost aus dem Meer auf der Schatzkarte.",
        spritePath: "assets/sprites/message_bottle.png",
        theme: "bottle",
        downloadFilename: en ? "pirate-badge-bottle-explorer.png" : "piraten-abzeichen-flaschenpost-entdecker.png",
        evaluate: (save) => {
          const count = Math.max(save.bottlesCollected ?? 0, getBottlesCollectedCount());
          const unlocked = count >= 1;
          return {
            unlocked,
            milestoneText: unlocked ? t(
              `${count} geheime ${count === 1 ? "Flaschenpost" : "Flaschenposten"} entdeckt`,
              `${count} secret ${count === 1 ? "bottle message" : "bottle messages"} found`
            ) : t("Noch keine Flaschenpost entdeckt", "No bottle mail found yet"),
            extraBadges: count >= 5 ? [t("Meeres-Sp\xFCrnase", "Sea Sleuth")] : [],
            sealText: t("FUND", "FIND"),
            earnedDate: getDateFor(save, "badge_bottle")
          };
        }
      },
      {
        id: "badge_lock",
        kind: "badge",
        badgeLabel: en ? "Code Cracker" : "Zahlen-Knacker",
        title: en ? "Number Lock Pro" : "Zahlenschloss-Profi",
        subtitle: en ? "Mental Math Challenge" : "Freies Kopfrechnen",
        honorTitle: en ? "Master Number Lock Cracker" : "Meisterhafte Zahlenschloss-Knackerin",
        dedicationTemplate: en ? "cracked a heavy pirate combination lock completely from memory without multiple choice!" : "hat ein schweres Piraten-Zahlenschloss ganz ohne Antwort-Auswahl im Kopf geknackt!",
        lockedHint: en ? "Crack at least one Number Lock using the number pad." : "Knacke mindestens ein Zahlenschloss mit der Zifferntastatur.",
        spritePath: "assets/sprites/lock_icon.png",
        theme: "lock",
        downloadFilename: en ? "pirate-badge-number-lock-pro.png" : "piraten-abzeichen-zahlenschloss-profi.png",
        evaluate: (save) => {
          const count = save.lockCompletedLevels.length;
          const unlocked = count >= 1;
          return {
            unlocked,
            milestoneText: unlocked ? t(
              `${count} / 11 Zahlenschl\xF6sser geknackt`,
              `${count} / 11 Number Locks cracked`
            ) : t("0 / 11 Zahlenschl\xF6sser geknackt", "0 / 11 Number Locks cracked"),
            extraBadges: count >= 11 ? [t("Alle 11 Schl\xF6sser!", "All 11 Locks!")] : count >= 5 ? [t("Kopfrechen-Ass", "Mental Math Ace")] : [],
            sealText: t("PROFI", "PRO"),
            earnedDate: getDateFor(save, "badge_lock")
          };
        }
      },
      {
        id: "badge_stars",
        kind: "badge",
        badgeLabel: en ? "Star Treasure" : "Sternen-Schatz",
        title: en ? "Master of the Stars" : "Schatzmeister der Sterne",
        subtitle: en ? "15+ Stars Collected" : "15+ Sterne gesammelt",
        honorTitle: en ? "Radiant Master of the Stars" : "Strahlende Schatzmeisterin der Sterne",
        dedicationTemplate: en ? "collected a dazzling hoard of golden pirate stars across the seven seas!" : "hat \xFCber die sieben Meere hinweg besonders viele goldene Piraten-Sterne gesammelt!",
        lockedHint: en ? "Collect at least 15 stars across your island adventures." : "Sammle mindestens 15 Sterne auf deinen Insel-Abenteuern.",
        spritePath: "assets/sprites/star_badge.png",
        theme: "stars",
        downloadFilename: en ? "pirate-badge-star-master.png" : "piraten-abzeichen-schatzmeister-sterne.png",
        evaluate: (save) => {
          const totalStars = Object.values(save.stars).reduce((sum, s) => sum + s, 0);
          const unlocked = totalStars >= 15;
          return {
            unlocked,
            stars: totalStars >= 33 ? 3 : totalStars >= 24 ? 2 : unlocked ? 1 : 0,
            milestoneText: t(
              `${totalStars} / 33 Sterne gesammelt`,
              `${totalStars} / 33 Stars collected`
            ),
            extraBadges: totalStars >= 33 ? [t("Alle 33 Sterne!", "All 33 Stars!")] : [],
            sealText: `${totalStars}\u2605`,
            earnedDate: getDateFor(save, "badge_stars")
          };
        }
      }
    ];
  }
  function getAllCertificates() {
    return [...getChapterCertificates(), ...getSpecialBadges()];
  }
  function getDedicationText(cert) {
    return formatPirateText(cert.dedicationTemplate);
  }
  function getUnlockedCertificateCount(save) {
    const all = getAllCertificates();
    let unlocked = 0;
    for (const cert of all) {
      if (cert.evaluate(save).unlocked) {
        unlocked += 1;
      }
    }
    return { unlocked, total: all.length };
  }

  // src/certificateRenderer.ts
  var CERT_WIDTH = 1400;
  var CERT_HEIGHT = 980;
  var imageCache = /* @__PURE__ */ new Map();
  function loadSpriteImage(src) {
    const existing = imageCache.get(src);
    if (existing) return existing;
    const p = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
    imageCache.set(src, p);
    return p;
  }
  var THEME_PALETTES = {
    parchment: {
      bannerTop: "#f59e0b",
      bannerBottom: "#b45309",
      bannerBorder: "#451a03",
      bannerText: "#fef08a",
      accent: "#b45309",
      sealOuter: "#b91c1c",
      sealInner: "#dc2626",
      sealText: "#fef08a",
      pillBg: "#fef3c7",
      pillBorder: "#d97706",
      pillText: "#78350f",
      paperTop: "#fffdf2",
      paperMid: "#fef7dc",
      paperBot: "#f6e4b5",
      headerTag: "SCHATZKARTEN-URKUNDE"
    },
    finale: {
      bannerTop: "#eab308",
      bannerBottom: "#a16207",
      bannerBorder: "#422006",
      bannerText: "#ffffff",
      accent: "#92400e",
      sealOuter: "#991b1b",
      sealInner: "#e11d48",
      sealText: "#fef08a",
      pillBg: "#fef9c3",
      pillBorder: "#ca8a04",
      pillText: "#713f12",
      paperTop: "#fffef5",
      paperMid: "#fef3c7",
      paperBot: "#fde68a",
      headerTag: "GOLDENE FINALE-URKUNDE"
    },
    bonus: {
      bannerTop: "#9333ea",
      bannerBottom: "#6b21a8",
      bannerBorder: "#3b0764",
      bannerText: "#fef08a",
      accent: "#7e22ce",
      sealOuter: "#7e22ce",
      sealInner: "#a855f7",
      sealText: "#fef08a",
      pillBg: "#f3e8ff",
      pillBorder: "#9333ea",
      pillText: "#581c87",
      paperTop: "#fffdf7",
      paperMid: "#faf5ff",
      paperBot: "#f3e8ff",
      headerTag: "PIRATEN-ABZEICHEN"
    },
    cannon: {
      bannerTop: "#334155",
      bannerBottom: "#0f172a",
      bannerBorder: "#020617",
      bannerText: "#fef08a",
      accent: "#1e293b",
      sealOuter: "#b45309",
      sealInner: "#d97706",
      sealText: "#fffbeb",
      pillBg: "#f1f5f9",
      pillBorder: "#475569",
      pillText: "#1e293b",
      paperTop: "#fffdf5",
      paperMid: "#fef6e0",
      paperBot: "#f3e3bd",
      headerTag: "PIRATEN-ABZEICHEN"
    },
    bottle: {
      bannerTop: "#0284c7",
      bannerBottom: "#0e7490",
      bannerBorder: "#164e63",
      bannerText: "#fef08a",
      accent: "#0e7490",
      sealOuter: "#0369a1",
      sealInner: "#0284c7",
      sealText: "#fef08a",
      pillBg: "#e0f2fe",
      pillBorder: "#0284c7",
      pillText: "#0c4a6e",
      paperTop: "#fffdf6",
      paperMid: "#f4f9fa",
      paperBot: "#e5f1f5",
      headerTag: "PIRATEN-ABZEICHEN"
    },
    lock: {
      bannerTop: "#0f766e",
      bannerBottom: "#115e59",
      bannerBorder: "#134e4a",
      bannerText: "#fef08a",
      accent: "#0f766e",
      sealOuter: "#0f766e",
      sealInner: "#14b8a6",
      sealText: "#fef08a",
      pillBg: "#ccfbf1",
      pillBorder: "#0d9488",
      pillText: "#115e59",
      paperTop: "#fffdf6",
      paperMid: "#f4faf7",
      paperBot: "#e3f3ec",
      headerTag: "PIRATEN-ABZEICHEN"
    },
    stars: {
      bannerTop: "#d97706",
      bannerBottom: "#92400e",
      bannerBorder: "#451a03",
      bannerText: "#fef08a",
      accent: "#b45309",
      sealOuter: "#b45309",
      sealInner: "#f59e0b",
      sealText: "#451a03",
      pillBg: "#fef3c7",
      pillBorder: "#f59e0b",
      pillText: "#78350f",
      paperTop: "#fffdf2",
      paperMid: "#fef6d8",
      paperBot: "#f9e3a8",
      headerTag: "PIRATEN-ABZEICHEN"
    }
  };
  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }
  function drawStar(ctx, cx, cy, outerR, innerR, filled) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = filled ? "#fbbf24" : "#e5d5b0";
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = filled ? "#78350f" : "#a8926a";
    ctx.stroke();
  }
  function drawCompassWatermark(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = "rgba(180, 120, 40, 0.11)";
    ctx.fillStyle = "rgba(180, 120, 40, 0.08)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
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
  function drawCornerOrnament(ctx, x, y, sx, sy) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.fillStyle = "#d97706";
    ctx.strokeStyle = "#451a03";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(66, 0);
    ctx.moveTo(0, 22);
    ctx.lineTo(0, 66);
    ctx.stroke();
    ctx.restore();
  }
  function drawWaxSeal(ctx, cx, cy, palette, sealText) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.08);
    ctx.fillStyle = palette.sealOuter;
    ctx.strokeStyle = "#451a03";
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
    const spikes = 22;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? 74 : 66;
      const a = i * Math.PI / spikes;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = palette.sealOuter;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#451a03";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.fillStyle = palette.sealInner;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#fef08a";
    ctx.stroke();
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, 47, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(254, 240, 138, 0.75)";
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = palette.sealText;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = 'bold 11.5px "VarelaRound", sans-serif';
    ctx.fillText(t("PIRATEN-SIEGEL", "PIRATE SEAL"), 0, -25);
    ctx.font = `400 ${sealText.length > 5 ? 19 : 25}px "LilitaOne", "VarelaRound", sans-serif`;
    ctx.fillText(sealText, 0, 2);
    ctx.font = 'bold 11px "VarelaRound", sans-serif';
    ctx.fillText(t("\u2605 GEPR\xDCFT \u2605", "\u2605 VERIFIED \u2605"), 0, 27);
    ctx.restore();
  }
  function wrapTextLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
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
  function drawMedallionImage(ctx, cx, cy, radius, img, bgColor, borderColor, half) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy + 5, radius + 4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(69, 26, 3, 0.22)";
    ctx.fill();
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
      const srcX = half === "right" ? img.naturalWidth / 2 : 0;
      const srcW = half ? img.naturalWidth / 2 : img.naturalWidth;
      const srcH = img.naturalHeight;
      const maxDraw = (radius - 10) * 1.92;
      const scale = Math.min(maxDraw / srcW, maxDraw / srcH);
      const dw = srcW * scale;
      const dh = srcH * scale;
      ctx.drawImage(img, srcX, 0, srcW, srcH, cx - dw / 2, cy - dh / 2, dw, dh);
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 5, 0, Math.PI * 2);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#fef08a";
    ctx.stroke();
    ctx.restore();
  }
  async function renderCertificateToCanvas(canvas, cert, save) {
    if (typeof document !== "undefined" && document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    canvas.width = CERT_WIDTH;
    canvas.height = CERT_HEIGHT;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const status = cert.evaluate(save);
    const palette = THEME_PALETTES[cert.theme];
    const pirateName = getPirateName();
    const dedication = getDedicationText(cert);
    const [josefineImg, subjectImg] = await Promise.all([
      loadSpriteImage("assets/sprites/josefine.png"),
      loadSpriteImage(cert.spritePath)
    ]);
    ctx.clearRect(0, 0, CERT_WIDTH, CERT_HEIGHT);
    const woodGrad = ctx.createLinearGradient(0, 0, 0, CERT_HEIGHT);
    woodGrad.addColorStop(0, "#78350f");
    woodGrad.addColorStop(0.5, "#5c280a");
    woodGrad.addColorStop(1, "#451a03");
    drawRoundedRect(ctx, 0, 0, CERT_WIDTH, CERT_HEIGHT, 36);
    ctx.fillStyle = woodGrad;
    ctx.fill();
    drawRoundedRect(ctx, 18, 18, CERT_WIDTH - 36, CERT_HEIGHT - 36, 28);
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#fbbf24";
    ctx.stroke();
    const paperGrad = ctx.createLinearGradient(0, 32, 0, CERT_HEIGHT - 32);
    paperGrad.addColorStop(0, palette.paperTop);
    paperGrad.addColorStop(0.55, palette.paperMid);
    paperGrad.addColorStop(1, palette.paperBot);
    drawRoundedRect(ctx, 32, 32, CERT_WIDTH - 64, CERT_HEIGHT - 64, 22);
    ctx.fillStyle = paperGrad;
    ctx.fill();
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
    vig.addColorStop(0, "rgba(180, 83, 9, 0)");
    vig.addColorStop(1, "rgba(120, 53, 15, 0.14)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);
    drawCompassWatermark(ctx, CERT_WIDTH / 2, CERT_HEIGHT / 2 + 24, 230);
    ctx.restore();
    drawRoundedRect(ctx, 52, 52, CERT_WIDTH - 104, CERT_HEIGHT - 104, 16);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#b45309";
    ctx.stroke();
    drawRoundedRect(ctx, 64, 64, CERT_WIDTH - 128, CERT_HEIGHT - 128, 12);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(180, 83, 9, 0.48)";
    ctx.stroke();
    drawCornerOrnament(ctx, 78, 78, 1, 1);
    drawCornerOrnament(ctx, CERT_WIDTH - 78, 78, -1, 1);
    drawCornerOrnament(ctx, 78, CERT_HEIGHT - 78, 1, -1);
    drawCornerOrnament(ctx, CERT_WIDTH - 78, CERT_HEIGHT - 78, -1, -1);
    const bannerW = 820;
    const bannerH = 92;
    const bannerX = (CERT_WIDTH - bannerW) / 2;
    const bannerY = 82;
    ctx.save();
    ctx.shadowColor = "rgba(69, 26, 3, 0.28)";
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
    const headerTag = cert.theme === "parchment" ? t("SCHATZKARTEN-URKUNDE", "TREASURE MAP CERTIFICATE") : cert.theme === "finale" ? t("GOLDENE FINALE-URKUNDE", "GOLDEN FINALE CERTIFICATE") : t("PIRATEN-ABZEICHEN", "PIRATE BADGE");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '400 44px "LilitaOne", "VarelaRound", sans-serif';
    ctx.lineWidth = 6;
    ctx.strokeStyle = palette.bannerBorder;
    ctx.strokeText(headerTag, CERT_WIDTH / 2, bannerY + 40);
    ctx.fillStyle = palette.bannerText;
    ctx.fillText(headerTag, CERT_WIDTH / 2, bannerY + 40);
    ctx.font = 'bold 17px "VarelaRound", sans-serif';
    ctx.fillStyle = "#fffbeb";
    ctx.fillText(
      t(
        "PIRATEN MALREIHE \xB7 DAS EINMALEINS-ABENTEUER",
        "PIRATE TIMES TABLES \xB7 THE MULTIPLICATION ADVENTURE"
      ),
      CERT_WIDTH / 2,
      bannerY + 74
    );
    drawMedallionImage(ctx, 214, 430, 108, josefineImg, "#fef3c7", "#78350f");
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
    ctx.font = 'bold 16px "VarelaRound", sans-serif';
    ctx.fillStyle = "#78350f";
    ctx.fillText(`${pirateName} & Koko`, 214, 560);
    ctx.fillText(cert.subtitle, CERT_WIDTH - 214, 560);
    const cx = CERT_WIDTH / 2;
    ctx.font = 'bold 24px "VarelaRound", sans-serif';
    ctx.fillStyle = "#78350f";
    ctx.fillText(
      t("Hiermit wird feierlich best\xE4tigt, dass", "This proudly certifies that"),
      cx,
      232
    );
    ctx.font = '400 72px "LilitaOne", "VarelaRound", sans-serif';
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#fffbeb";
    ctx.strokeText(pirateName, cx, 306);
    ctx.fillStyle = "#451a03";
    ctx.fillText(pirateName, cx, 306);
    const nameMetrics = ctx.measureText(pirateName);
    const lineHalf = Math.max(150, Math.min(270, nameMetrics.width / 2 + 28));
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - lineHalf, 350);
    ctx.lineTo(cx + lineHalf, 350);
    ctx.stroke();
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
    ctx.font = 'bold 23px "VarelaRound", sans-serif';
    ctx.fillStyle = palette.accent;
    ctx.fillText(`${cert.badgeLabel} \xB7 ${cert.title}`, cx, 470);
    ctx.font = 'bold 23px "VarelaRound", sans-serif';
    ctx.fillStyle = "#451a03";
    const lines = wrapTextLines(ctx, dedication, 690);
    const startY = 516;
    const lineH = 34;
    lines.forEach((line, i) => {
      ctx.fillText(line, cx, startY + i * lineH);
    });
    const starsY = 642;
    if (typeof status.stars === "number" && status.stars > 0) {
      for (let s = 0; s < 3; s++) {
        drawStar(ctx, cx + (s - 1) * 74, starsY, 28, 12, s < status.stars);
      }
    } else {
      drawStar(ctx, cx, starsY, 28, 12, true);
    }
    const mileY = 708;
    ctx.font = 'bold 21px "VarelaRound", sans-serif';
    const mileText = status.milestoneText;
    const mileW = Math.min(760, Math.max(340, ctx.measureText(mileText).width + 54));
    drawRoundedRect(ctx, cx - mileW / 2, mileY - 24, mileW, 48, 24);
    ctx.fillStyle = "#fffbeb";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#d97706";
    ctx.stroke();
    ctx.fillStyle = "#78350f";
    ctx.fillText(mileText, cx, mileY + 1);
    ctx.textAlign = "left";
    ctx.font = 'bold 20px "VarelaRound", sans-serif';
    ctx.fillStyle = "#78350f";
    ctx.fillText(`${t("Verliehen am:", "Awarded on:")} ${status.earnedDate}`, 128, 816);
    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(128, 868);
    ctx.lineTo(440, 868);
    ctx.stroke();
    ctx.font = 'italic bold 20px "VarelaRound", sans-serif';
    ctx.fillStyle = "#451a03";
    ctx.fillText(t("Papagei Koko & die Piraten-Crew", "Parrot Koko & the Pirate Crew"), 128, 852);
    ctx.font = 'bold 15px "VarelaRound", sans-serif';
    ctx.fillStyle = "#92400e";
    ctx.fillText(
      t("Offizielle Schatzkarten-Best\xE4tigung", "Official Treasure Map Confirmation"),
      128,
      890
    );
    drawWaxSeal(ctx, CERT_WIDTH - 220, 792, palette, status.sealText);
  }
  async function downloadCertificatePng(cert, save) {
    const offscreen = document.createElement("canvas");
    await renderCertificateToCanvas(offscreen, cert, save);
    return new Promise((resolve) => {
      const triggerAnchor = (href, revoke) => {
        const a = document.createElement("a");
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
        if (typeof offscreen.toBlob === "function") {
          offscreen.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              triggerAnchor(url, true);
            } else {
              try {
                triggerAnchor(offscreen.toDataURL("image/png"), false);
              } catch {
                resolve(false);
              }
            }
          }, "image/png");
        } else {
          triggerAnchor(offscreen.toDataURL("image/png"), false);
        }
      } catch {
        resolve(false);
      }
    });
  }

  // src/certificatesModal.ts
  var modalOverlay2 = null;
  var toastTimeout;
  var keydownHandler2 = null;
  function injectStyles2() {
    if (document.getElementById("pirate-cert-styles")) return;
    const style = document.createElement("style");
    style.id = "pirate-cert-styles";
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
  function isCertificatesModalOpen() {
    return modalOverlay2 !== null;
  }
  function closeCertificatesModal() {
    if (keydownHandler2) {
      window.removeEventListener("keydown", keydownHandler2);
      keydownHandler2 = null;
    }
    if (modalOverlay2) {
      modalOverlay2.remove();
      modalOverlay2 = null;
    }
    if (toastTimeout !== void 0) {
      window.clearTimeout(toastTimeout);
      toastTimeout = void 0;
    }
    gameState.snapshot.certificatesModalOpen = false;
  }
  function openCertificatesModal(options) {
    injectStyles2();
    closeCertificatesModal();
    ttsManager.stop();
    const save = gameState.save;
    let activeFilter = "all";
    let selectedCert = null;
    const scrim = document.createElement("div");
    scrim.className = "pc-scrim";
    scrim.id = "pirate-certificates-modal";
    scrim.setAttribute("role", "dialog");
    scrim.setAttribute("aria-modal", "true");
    scrim.setAttribute("aria-label", t("Urkunden-Galerie", "Certificate Gallery"));
    const panel = document.createElement("div");
    panel.className = "pc-panel";
    panel.addEventListener("pointerdown", (e) => e.stopPropagation());
    panel.addEventListener("click", (e) => e.stopPropagation());
    const header = document.createElement("div");
    header.className = "pc-header";
    const headerLeft = document.createElement("div");
    headerLeft.className = "pc-header-left";
    const title = document.createElement("h2");
    title.className = "pc-title";
    title.textContent = t(
      `${getPiratePossessive()} Urkunden-Galerie`,
      `${getPiratePossessive()} Certificate Gallery`
    );
    const counts = getUnlockedCertificateCount(save);
    const counterPill = document.createElement("span");
    counterPill.className = "pc-counter-pill";
    counterPill.textContent = t(
      `${counts.unlocked} / ${counts.total} freigeschaltet`,
      `${counts.unlocked} / ${counts.total} unlocked`
    );
    headerLeft.append(title, counterPill);
    const closeX = document.createElement("button");
    closeX.type = "button";
    closeX.className = "pc-close-x";
    closeX.textContent = "\u2715";
    closeX.setAttribute("aria-label", t("Schlie\xDFen", "Close"));
    closeX.addEventListener("click", () => {
      options?.onClickSfx?.();
      closeCertificatesModal();
    });
    header.append(headerLeft, closeX);
    const body = document.createElement("div");
    body.className = "pc-body";
    const toastEl = document.createElement("div");
    toastEl.className = "pc-toast";
    const showToast = (msg, isInfo = false) => {
      toastEl.textContent = msg;
      toastEl.className = `pc-toast show${isInfo ? " info" : ""}`;
      if (toastTimeout !== void 0) window.clearTimeout(toastTimeout);
      toastTimeout = window.setTimeout(() => {
        toastEl.className = "pc-toast";
      }, 3200);
    };
    const contentHost = document.createElement("div");
    contentHost.style.display = "flex";
    contentHost.style.flexDirection = "column";
    contentHost.style.gap = "12px";
    const buildCard = (cert) => {
      const status = cert.evaluate(save);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pc-card${status.unlocked ? "" : " locked"}${cert.theme === "finale" && status.unlocked ? " finale" : ""}`;
      btn.dataset.certId = cert.id;
      btn.dataset.unlocked = status.unlocked ? "1" : "0";
      const badge = document.createElement("span");
      badge.className = "pc-card-badge";
      badge.textContent = cert.badgeLabel;
      const artWrap = document.createElement("div");
      artWrap.className = "pc-card-art-wrap";
      const img = document.createElement("img");
      img.className = `pc-card-art${cert.spriteHalf === "right" ? " half-right" : ""}`;
      img.src = cert.spritePath;
      img.alt = cert.title;
      artWrap.appendChild(img);
      if (!status.unlocked) {
        const lockImg = document.createElement("img");
        lockImg.className = "pc-card-lock-overlay";
        lockImg.src = "assets/sprites/lock_icon.png";
        lockImg.alt = t("Gesperrt", "Locked");
        artWrap.appendChild(lockImg);
      }
      const titleEl = document.createElement("div");
      titleEl.className = "pc-card-title";
      titleEl.textContent = cert.title;
      const subEl = document.createElement("div");
      subEl.className = "pc-card-sub";
      subEl.textContent = status.unlocked ? cert.subtitle : cert.lockedHint;
      btn.append(badge, artWrap, titleEl, subEl);
      if (status.unlocked) {
        if (typeof status.stars === "number" && status.stars > 0) {
          const starsEl = document.createElement("div");
          starsEl.className = "pc-card-stars";
          starsEl.textContent = "\u2605".repeat(status.stars) + "\u2606".repeat(Math.max(0, 3 - status.stars));
          btn.appendChild(starsEl);
        }
        const cta = document.createElement("span");
        cta.className = "pc-card-cta";
        cta.textContent = t("Urkunde ansehen", "View Certificate");
        btn.appendChild(cta);
      }
      btn.addEventListener("click", () => {
        options?.onClickSfx?.();
        if (!status.unlocked) {
          showToast(t(`Noch gesperrt: ${cert.lockedHint}`, `Still locked: ${cert.lockedHint}`), true);
          return;
        }
        selectedCert = cert;
        render();
      });
      return btn;
    };
    const renderGallery = () => {
      contentHost.innerHTML = "";
      const allCerts = getAllCertificates();
      const chapterCerts = getChapterCertificates();
      const specialBadges = getSpecialBadges();
      const tabsBar = document.createElement("div");
      tabsBar.className = "pc-tabs";
      const tabGroup = document.createElement("div");
      tabGroup.className = "pc-tab-group";
      const tabDefs = [
        { id: "all", label: t(`Alle (${allCerts.length})`, `All (${allCerts.length})`) },
        { id: "chapters", label: t(`Schatzkarten (${chapterCerts.length})`, `Chapters (${chapterCerts.length})`) },
        { id: "badges", label: t(`Abzeichen (${specialBadges.length})`, `Badges (${specialBadges.length})`) }
      ];
      for (const tab of tabDefs) {
        const tabBtn = document.createElement("button");
        tabBtn.type = "button";
        tabBtn.className = `pc-tab${activeFilter === tab.id ? " active" : ""}`;
        tabBtn.textContent = tab.label;
        tabBtn.addEventListener("click", () => {
          options?.onClickSfx?.();
          activeFilter = tab.id;
          renderGallery();
        });
        tabGroup.appendChild(tabBtn);
      }
      const hint = document.createElement("div");
      hint.className = "pc-subtitle-hint";
      hint.textContent = t(
        "Tippe auf eine Urkunde, um sie anzusehen und zu speichern!",
        "Tap a certificate to view and save it!"
      );
      tabsBar.append(tabGroup, hint);
      contentHost.appendChild(tabsBar);
      if (activeFilter === "all" || activeFilter === "chapters") {
        const chHeading = document.createElement("h3");
        chHeading.className = "pc-section-heading";
        chHeading.textContent = t(
          "Schatzkarten-Urkunden (Kapitel 1\u201311)",
          "Treasure Map Certificates (Chapters 1\u201311)"
        );
        contentHost.appendChild(chHeading);
        const chGrid = document.createElement("div");
        chGrid.className = "pc-grid";
        for (const cert of chapterCerts) {
          chGrid.appendChild(buildCard(cert));
        }
        contentHost.appendChild(chGrid);
      }
      if (activeFilter === "all" || activeFilter === "badges") {
        const bHeading = document.createElement("h3");
        bHeading.className = "pc-section-heading";
        bHeading.textContent = t("Besondere Piraten-Abzeichen", "Special Pirate Badges");
        contentHost.appendChild(bHeading);
        const bGrid = document.createElement("div");
        bGrid.className = "pc-grid";
        for (const cert of specialBadges) {
          bGrid.appendChild(buildCard(cert));
        }
        contentHost.appendChild(bGrid);
      }
    };
    const renderDetail = (cert) => {
      contentHost.innerHTML = "";
      const topBar = document.createElement("div");
      topBar.className = "pc-detail-bar";
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "pc-btn blue";
      backBtn.textContent = t("\u2190 Zur Galerie", "\u2190 Back to Gallery");
      backBtn.addEventListener("click", () => {
        options?.onClickSfx?.();
        selectedCert = null;
        render();
      });
      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "pc-btn green";
      saveBtn.id = "pc-download-cert-btn";
      const saveLabel = t("Als Bild speichern (PNG)", "Save as Image (PNG)");
      saveBtn.textContent = saveLabel;
      saveBtn.addEventListener("click", async () => {
        saveBtn.disabled = true;
        saveBtn.textContent = t("Wird gespeichert \u2026", "Saving \u2026");
        const ok = await downloadCertificatePng(cert, save);
        saveBtn.disabled = false;
        saveBtn.textContent = saveLabel;
        if (ok) {
          options?.onSaveSfx?.();
          showToast(
            t(
              `Urkunde \u201E${cert.title}\u201C als PNG-Erinnerung gespeichert!`,
              `Certificate \u201C${cert.title}\u201D saved as PNG keepsake!`
            )
          );
        } else {
          showToast(
            t(
              "Speichern hat leider nicht geklappt. Versuch es noch mal!",
              "Saving did not work. Please try again!"
            ),
            true
          );
        }
      });
      topBar.append(backBtn, saveBtn);
      contentHost.appendChild(topBar);
      const frame = document.createElement("div");
      frame.className = "pc-canvas-frame";
      const canvas = document.createElement("canvas");
      canvas.className = "pc-canvas";
      canvas.id = "pc-certificate-canvas";
      frame.appendChild(canvas);
      contentHost.appendChild(frame);
      const meta = document.createElement("div");
      meta.className = "pc-detail-meta";
      meta.textContent = t(
        `Datei: ${cert.downloadFilename} \xB7 Hohe Aufl\xF6sung zum Ausdrucken & Aufheben!`,
        `File: ${cert.downloadFilename} \xB7 High resolution for printing & keeping!`
      );
      contentHost.appendChild(meta);
      renderCertificateToCanvas(canvas, cert, save).catch(() => {
      });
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
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim) {
        options?.onClickSfx?.();
        closeCertificatesModal();
      }
    });
    keydownHandler2 = (e) => {
      if (e.key === "Escape") {
        if (selectedCert) {
          selectedCert = null;
          render();
        } else {
          closeCertificatesModal();
        }
      }
    };
    window.addEventListener("keydown", keydownHandler2);
    render();
    document.body.appendChild(scrim);
    modalOverlay2 = scrim;
    gameState.snapshot.certificatesModalOpen = true;
  }

  // src/profileModal.ts
  var PRESET_NAMES_DE = ["Piratin Lina", "Kapit\xE4nin Mia", "Pirat Leo", "Seer\xE4uberin Leni"];
  var PRESET_NAMES_EN = ["Pirate Lina", "Captain Mia", "Pirate Leo", "Buccaneer Leni"];
  var modalOverlay3 = null;
  var toastTimeout2;
  var onChangedCallback;
  function injectStyles3() {
    if (document.getElementById("pirate-profile-styles")) return;
    const style = document.createElement("style");
    style.id = "pirate-profile-styles";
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
  function isProfileModalOpen() {
    return modalOverlay3 !== null;
  }
  function closeProfileModal() {
    ttsManager.stop();
    if (modalOverlay3) {
      modalOverlay3.remove();
      modalOverlay3 = null;
    }
    if (toastTimeout2 !== void 0) {
      window.clearTimeout(toastTimeout2);
      toastTimeout2 = void 0;
    }
  }
  function openProfileModal(options) {
    injectStyles3();
    closeProfileModal();
    ttsManager.stop();
    onChangedCallback = options?.onChanged;
    const scrim = document.createElement("div");
    scrim.className = "pp-scrim";
    scrim.id = "pirate-profile-modal";
    scrim.setAttribute("role", "dialog");
    scrim.setAttribute("aria-modal", "true");
    const panel = document.createElement("div");
    panel.className = "pp-panel";
    panel.addEventListener("pointerdown", (e) => e.stopPropagation());
    panel.addEventListener("click", (e) => e.stopPropagation());
    const header = document.createElement("div");
    header.className = "pp-header";
    const title = document.createElement("h2");
    title.className = "pp-title";
    const closeX = document.createElement("button");
    closeX.type = "button";
    closeX.className = "pp-close-x";
    closeX.textContent = "\u2715";
    closeX.addEventListener("click", () => closeProfileModal());
    header.append(title, closeX);
    const body = document.createElement("div");
    body.className = "pp-body";
    const toastEl = document.createElement("div");
    toastEl.className = "pp-toast";
    const showModalToast = (msg, isError = false) => {
      toastEl.textContent = msg;
      toastEl.className = `pp-toast show${isError ? " error" : ""}`;
      if (toastTimeout2 !== void 0) window.clearTimeout(toastTimeout2);
      toastTimeout2 = window.setTimeout(() => {
        toastEl.className = "pp-toast";
      }, 3e3);
    };
    const langSec = document.createElement("div");
    langSec.className = "pp-section";
    const langTitle = document.createElement("h3");
    langTitle.className = "pp-section-title";
    const langRow = document.createElement("div");
    langRow.className = "pp-lang-row";
    const deBtn = document.createElement("button");
    deBtn.type = "button";
    deBtn.className = "pp-lang-btn";
    deBtn.id = "pp-lang-de-btn";
    deBtn.textContent = "DE \xB7 Deutsch";
    const enBtn = document.createElement("button");
    enBtn.type = "button";
    enBtn.className = "pp-lang-btn";
    enBtn.id = "pp-lang-en-btn";
    enBtn.textContent = "EN \xB7 English";
    const handleSelectLanguage = (nextLang) => {
      if (getLanguage() === nextLang) return;
      gameState.setAppLanguage(nextLang);
      render();
      showModalToast(
        nextLang === "en" ? "Language switched to English!" : "Sprache auf Deutsch umgestellt!"
      );
      onChangedCallback?.();
    };
    deBtn.addEventListener("click", () => handleSelectLanguage("de"));
    enBtn.addEventListener("click", () => handleSelectLanguage("en"));
    langRow.append(deBtn, enBtn);
    langSec.append(langTitle, langRow);
    const info = document.createElement("div");
    info.className = "pp-info";
    const activeSec = document.createElement("div");
    activeSec.className = "pp-section";
    const activeTitle = document.createElement("h3");
    activeTitle.className = "pp-section-title";
    const activeRow = document.createElement("div");
    activeRow.className = "pp-active-row";
    const activeStats = document.createElement("div");
    activeStats.className = "pp-stats";
    const saveNowBtn = document.createElement("button");
    saveNowBtn.type = "button";
    saveNowBtn.className = "pp-btn green";
    saveNowBtn.addEventListener("click", () => {
      persistSaveData(gameState.save);
      gameState.syncSnapshotMeta();
      render();
      showModalToast(t("Gespeichert!", "Saved!"));
      onChangedCallback?.();
    });
    activeRow.append(activeStats, saveNowBtn);
    const pirateNameHint = document.createElement("div");
    pirateNameHint.className = "pp-subhint";
    const pirateNameRow = document.createElement("div");
    pirateNameRow.className = "pp-row";
    const pirateNameInput = document.createElement("input");
    pirateNameInput.type = "text";
    pirateNameInput.className = "pp-input";
    pirateNameInput.id = "pp-pirate-name-input";
    pirateNameInput.maxLength = 20;
    pirateNameInput.autocomplete = "off";
    const savePirateNameBtn = document.createElement("button");
    savePirateNameBtn.type = "button";
    savePirateNameBtn.className = "pp-btn green";
    savePirateNameBtn.id = "pp-save-pirate-name-btn";
    const handleSavePirateName = () => {
      const raw = pirateNameInput.value.trim();
      if (!raw) {
        showModalToast(
          t("Bitte gib einen Namen f\xFCr die Piratin ein!", "Please enter a pirate name!"),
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
          `Ahoi! Die Piratin hei\xDFt jetzt \u201E${updated.save.pirateName}\u201C!`,
          `Ahoy! Your pirate is now named \u201C${updated.save.pirateName}\u201D!`
        )
      );
      onChangedCallback?.();
    };
    savePirateNameBtn.addEventListener("click", handleSavePirateName);
    pirateNameInput.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") {
        handleSavePirateName();
      }
    });
    pirateNameRow.append(pirateNameInput, savePirateNameBtn);
    activeSec.append(activeTitle, activeRow, pirateNameHint, pirateNameRow);
    const profilesSec = document.createElement("div");
    profilesSec.className = "pp-section";
    const profilesTitle = document.createElement("h3");
    profilesTitle.className = "pp-section-title";
    const profileList = document.createElement("div");
    profileList.className = "pp-profile-list";
    const createRow = document.createElement("div");
    createRow.className = "pp-row";
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.className = "pp-input";
    nameInput.maxLength = 22;
    nameInput.autocomplete = "off";
    const createBtn = document.createElement("button");
    createBtn.type = "button";
    createBtn.className = "pp-btn blue";
    const handleCreateProfile = (customName) => {
      const raw = (customName ?? nameInput.value).trim();
      if (!raw) {
        showModalToast(
          t("Bitte gib einen lustigen Piraten-Namen ein!", "Please enter a fun pirate name!"),
          true
        );
        return;
      }
      const created = createProfile(raw);
      gameState.applyLoadedSave(created.save);
      nameInput.value = "";
      render();
      showModalToast(
        t(
          `Ahoi, ${created.save.pirateName}! Neues Profil aktiv.`,
          `Ahoy, ${created.save.pirateName}! New profile active.`
        )
      );
      onChangedCallback?.();
    };
    createBtn.addEventListener("click", () => handleCreateProfile());
    nameInput.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") {
        handleCreateProfile();
      }
    });
    createRow.append(nameInput, createBtn);
    const chipsWrap = document.createElement("div");
    chipsWrap.className = "pp-chips";
    profilesSec.append(profilesTitle, profileList, createRow, chipsWrap);
    const codeSec = document.createElement("div");
    codeSec.className = "pp-section";
    const codeTitle = document.createElement("h3");
    codeTitle.className = "pp-section-title";
    const exportHint = document.createElement("div");
    exportHint.className = "pp-subhint";
    const exportRow = document.createElement("div");
    exportRow.className = "pp-row";
    const exportArea = document.createElement("textarea");
    exportArea.className = "pp-textarea";
    exportArea.readOnly = true;
    exportArea.addEventListener("click", () => exportArea.select());
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "pp-btn";
    copyBtn.addEventListener("click", async () => {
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
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
      }
      showModalToast(
        copied ? t("Code kopiert!", "Code copied!") : t("Code markiert \u2013 jetzt kopieren!", "Code selected \u2014 copy it now!")
      );
    });
    exportRow.append(exportArea, copyBtn);
    const importHint = document.createElement("div");
    importHint.className = "pp-subhint";
    const importArea = document.createElement("textarea");
    importArea.className = "pp-textarea";
    importArea.addEventListener("keydown", (e) => e.stopPropagation());
    const importRow = document.createElement("div");
    importRow.className = "pp-row";
    const importBtn = document.createElement("button");
    importBtn.type = "button";
    importBtn.className = "pp-btn green";
    importBtn.addEventListener("click", () => {
      const res = importProfileCode(importArea.value);
      if (!res.ok) {
        showModalToast(res.error, true);
        return;
      }
      gameState.applyLoadedSave(res.save);
      importArea.value = "";
      render();
      showModalToast(t("Fortschritt geladen!", "Progress loaded!"));
      onChangedCallback?.();
    });
    const infoBtn = document.createElement("button");
    infoBtn.type = "button";
    infoBtn.className = "pp-btn blue";
    infoBtn.id = "pp-open-info-btn";
    infoBtn.addEventListener("click", () => {
      closeProfileModal();
      openInfoModal();
    });
    const closeFooterBtn = document.createElement("button");
    closeFooterBtn.type = "button";
    closeFooterBtn.className = "pp-btn";
    closeFooterBtn.addEventListener("click", () => closeProfileModal());
    importRow.append(importBtn, infoBtn, closeFooterBtn);
    codeSec.append(codeTitle, exportHint, exportRow, importHint, importArea, importRow);
    body.append(toastEl, langSec, info, activeSec, profilesSec, codeSec);
    panel.append(header, body);
    scrim.appendChild(panel);
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim) closeProfileModal();
    });
    const render = () => {
      persistSaveData(gameState.save);
      const active = getActiveProfile();
      const state = getProfilesState();
      const totalStars = Object.values(active.save.stars).reduce((a, b) => a + b, 0);
      const bonusCount = active.save.bonusCompletedLevels.length;
      const lang = getLanguage();
      title.textContent = t("Piraten-Profil & Speichern", "Pirate Profile & Save");
      closeX.setAttribute("aria-label", t("Schlie\xDFen", "Close"));
      langTitle.textContent = t("Sprache / Language", "Language / Sprache");
      deBtn.className = `pp-lang-btn${lang === "de" ? " active" : ""}`;
      enBtn.className = `pp-lang-btn${lang === "en" ? " active" : ""}`;
      deBtn.textContent = lang === "de" ? "DE \xB7 Deutsch \u2713" : "DE \xB7 Deutsch";
      enBtn.textContent = lang === "en" ? "EN \xB7 English \u2713" : "EN \xB7 English";
      info.textContent = t(
        "Kein Konto oder Passwort n\xF6tig! Dein Fortschritt wird automatisch gespeichert. Mit dem Speicher-Code kannst du deinen Spielstand auf jedes Ger\xE4t mitnehmen.",
        "No account or password needed! Your progress is saved automatically. With the save code, you can carry your adventure to any device."
      );
      saveNowBtn.textContent = t("Jetzt speichern", "Save Now");
      pirateNameHint.textContent = t(
        "Name der Piratin (f\xFCr alle Geschichten, Logbuch & Laden):",
        "Captain\u2019s name (used in all stories, logbook & shop):"
      );
      pirateNameInput.placeholder = t("z. B. Josefine, Lina, Mia \u2026", "e.g. Josefine, Lina, Mia \u2026");
      savePirateNameBtn.textContent = t("Name speichern", "Save Name");
      profilesTitle.textContent = t(
        "Piraten-Profile (Spitzname ohne E-Mail)",
        "Pirate Profiles (Nickname without Email)"
      );
      nameInput.placeholder = t(
        "Piraten-Spitzname (z. B. Piratin Lina)",
        "Pirate nickname (e.g. Pirate Lina)"
      );
      createBtn.textContent = t("Neues Profil", "New Profile");
      codeTitle.textContent = t(
        "Speicher-Code (f\xFCr ein anderes Ger\xE4t)",
        "Save Code (for Another Device)"
      );
      exportHint.textContent = t(
        "Dein pers\xF6nlicher Speicher-Code (Name, M\xFCnzen, Sterne, Inseln & Ausr\xFCstung):",
        "Your personal save code (name, coins, stars, islands & gear):"
      );
      copyBtn.textContent = t("Code kopieren", "Copy Code");
      importHint.textContent = t(
        "Speicher-Code hier einf\xFCgen, um einen Spielstand zu laden:",
        "Paste a save code here to load progress:"
      );
      importArea.placeholder = t("PIRAT1:... hier einf\xFCgen", "Paste PIRAT1:... here");
      importBtn.textContent = t("Code laden", "Load Code");
      infoBtn.textContent = t("\xDCber & Lizenzen", "About & Licenses");
      closeFooterBtn.textContent = t("Schlie\xDFen", "Close");
      chipsWrap.innerHTML = "";
      const presets = isEnglish() ? PRESET_NAMES_EN : PRESET_NAMES_DE;
      for (const preset of presets) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "pp-chip";
        chip.textContent = `+ ${preset}`;
        chip.addEventListener("click", () => {
          nameInput.value = preset;
          nameInput.focus();
        });
        chipsWrap.appendChild(chip);
      }
      activeTitle.textContent = t(`Aktives Profil: ${active.name}`, `Active Profile: ${active.name}`);
      activeStats.textContent = t(
        `Kapitel ${active.save.unlockedLevel}/11 \xB7 ${totalStars} Sterne \xB7 ${bonusCount}/11 Bonus \xB7 ${active.save.totalCoins} Gold`,
        `Chapter ${active.save.unlockedLevel}/11 \xB7 ${totalStars} Stars \xB7 ${bonusCount}/11 Bonus \xB7 ${active.save.totalCoins} Gold`
      );
      pirateNameInput.value = active.save.pirateName;
      exportArea.value = exportProfileCode(active);
      profileList.innerHTML = "";
      for (const p of state.profiles) {
        const isCurrent = p.id === state.activeProfileId;
        const item = document.createElement("div");
        item.className = `pp-profile-item${isCurrent ? " active" : ""}`;
        const meta = document.createElement("div");
        meta.className = "pp-profile-meta";
        const pName = document.createElement("div");
        pName.className = "pp-profile-name";
        pName.textContent = p.name;
        const pStars = Object.values(p.save.stars).reduce((a, b) => a + b, 0);
        const pBonus = p.save.bonusCompletedLevels.length;
        const pSub = document.createElement("div");
        pSub.className = "pp-profile-sub";
        pSub.textContent = t(
          `Kap. ${p.save.unlockedLevel}/11 \xB7 ${pStars} \u2605 \xB7 ${pBonus} Bonus \xB7 ${p.save.totalCoins} Gold`,
          `Ch. ${p.save.unlockedLevel}/11 \xB7 ${pStars} \u2605 \xB7 ${pBonus} Bonus \xB7 ${p.save.totalCoins} Gold`
        );
        meta.append(pName, pSub);
        const actions = document.createElement("div");
        actions.className = "pp-profile-actions";
        if (isCurrent) {
          const badge = document.createElement("span");
          badge.className = "pp-btn small green";
          badge.style.cursor = "default";
          badge.textContent = t("Aktiv \u2713", "Active \u2713");
          actions.appendChild(badge);
        } else {
          const swBtn = document.createElement("button");
          swBtn.type = "button";
          swBtn.className = "pp-btn small blue";
          swBtn.textContent = t("Wechseln", "Switch");
          swBtn.addEventListener("click", () => {
            const loaded = switchProfile(p.id);
            if (loaded) {
              gameState.applyLoadedSave(loaded);
              render();
              showModalToast(t(`Willkommen zur\xFCck, ${p.name}!`, `Welcome back, ${p.name}!`));
              onChangedCallback?.();
            }
          });
          actions.appendChild(swBtn);
        }
        if (state.profiles.length > 1) {
          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "pp-btn red";
          delBtn.textContent = "\u2715";
          delBtn.title = t("Profil entfernen", "Remove profile");
          delBtn.addEventListener("click", () => {
            if (deleteProfile(p.id)) {
              const nowActive = getActiveProfile();
              gameState.applyLoadedSave(nowActive.save);
              render();
              showModalToast(t("Profil entfernt.", "Profile removed."));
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
    modalOverlay3 = scrim;
  }

  // src/treasureVaultModal.ts
  var modalOverlay4 = null;
  var keydownHandler3 = null;
  var toastTimer;
  function injectStyles4() {
    if (document.getElementById("piko-vault-styles")) return;
    const style = document.createElement("style");
    style.id = "piko-vault-styles";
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
  var TREASURE_FRAME_CENTERS = [
    { cx: 0.5, cy: 0.746 },
    // 0: Goldenes Sonnen-Amulett
    { cx: 0.5, cy: 0.826 },
    // 1: Smaragd-Krone
    { cx: 0.5, cy: 0.74 },
    // 2: Kristall-Kompass
    { cx: 0.5, cy: 0.754 },
    // 3: Sternen-Kelch
    { cx: 0.5, cy: 0.738 },
    // 4: Saphir-Burgschlüssel
    { cx: 0.5, cy: 0.754 },
    // 5: Rubin-Feder
    { cx: 0.5, cy: 0.739 },
    // 6: Perlen-Himmelslaterne
    { cx: 0.5, cy: 0.834 }
    // 7: Archipel-Diadem
  ];
  var TREASURE_CELL_ZOOM = 1.75;
  function createTreasureSpriteEl(frame, silhouette) {
    const safeFrame = Math.max(0, Math.min(7, Math.floor(frame)));
    const col = safeFrame % 4;
    const row = Math.floor(safeFrame / 4);
    const center = TREASURE_FRAME_CENTERS[safeFrame] ?? { cx: 0.5, cy: 0.75 };
    const wrap = document.createElement("div");
    wrap.className = `pv-treasure-sprite ${silhouette ? "silhouette" : ""}`;
    const img = document.createElement("img");
    img.src = "assets/sprites/piko_treasures_4x2.png";
    img.alt = "";
    img.draggable = false;
    img.style.left = `${(50 - (col + center.cx) * TREASURE_CELL_ZOOM * 100).toFixed(2)}%`;
    img.style.top = `${(50 - (row + center.cy) * TREASURE_CELL_ZOOM * 100).toFixed(2)}%`;
    wrap.appendChild(img);
    return wrap;
  }
  function renderStars(count) {
    if (count <= 0) return "\u2606\u2606\u2606";
    return "\u2605".repeat(count) + "\u2606".repeat(Math.max(0, 3 - count));
  }
  function isTreasureVaultOpen() {
    return modalOverlay4 !== null && modalOverlay4.isConnected;
  }
  function closeTreasureVault() {
    if (toastTimer !== void 0) {
      window.clearTimeout(toastTimer);
      toastTimer = void 0;
    }
    if (keydownHandler3) {
      window.removeEventListener("keydown", keydownHandler3);
      keydownHandler3 = null;
    }
    if (modalOverlay4) {
      modalOverlay4.remove();
      modalOverlay4 = null;
    }
    gameState.snapshot.treasureVaultOpen = false;
    ttsManager.stop();
  }
  function openTreasureVault(options) {
    closeTreasureVault();
    injectStyles4();
    let activeTab = options.initialTab ?? "missions";
    const scrim = document.createElement("div");
    scrim.className = "pv-scrim";
    scrim.setAttribute("role", "dialog");
    scrim.setAttribute("aria-modal", "true");
    const panel = document.createElement("div");
    panel.className = "pv-panel";
    scrim.appendChild(panel);
    const header = document.createElement("div");
    header.className = "pv-header";
    const headerLeft = document.createElement("div");
    headerLeft.className = "pv-header-left";
    const birdImg = document.createElement("img");
    birdImg.className = "pv-bird-avatar";
    birdImg.src = "assets/sprites/piko_bird.png";
    birdImg.alt = "Piko";
    const titleEl = document.createElement("h2");
    titleEl.className = "pv-title";
    headerLeft.append(birdImg, titleEl);
    const headerRight = document.createElement("div");
    headerRight.className = "pv-header-right";
    const coinPill = document.createElement("div");
    coinPill.className = "pv-coin-pill";
    const coinImg = document.createElement("img");
    coinImg.src = "assets/sprites/gold_coin.png";
    coinImg.alt = "";
    const coinSpan = document.createElement("span");
    coinPill.append(coinImg, coinSpan);
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "pv-close-x";
    closeBtn.textContent = "\u2715";
    closeBtn.setAttribute("aria-label", t("Schlie\xDFen", "Close"));
    closeBtn.onclick = () => {
      options.onClickSfx?.();
      closeTreasureVault();
    };
    headerRight.append(coinPill, closeBtn);
    header.append(headerLeft, headerRight);
    const topbar = document.createElement("div");
    topbar.className = "pv-topbar";
    const tabsDiv = document.createElement("div");
    tabsDiv.className = "pv-tabs";
    const tabMissions = document.createElement("button");
    tabMissions.type = "button";
    tabMissions.className = "pv-tab";
    tabMissions.textContent = t("Piko-Fl\xFCge (Division)", "Piko Flights (Division)");
    const tabVault = document.createElement("button");
    tabVault.type = "button";
    tabVault.className = "pv-tab";
    tabVault.textContent = t("Schatzkammer", "Treasure Vault");
    tabsDiv.append(tabMissions, tabVault);
    const progressPill = document.createElement("div");
    progressPill.className = "pv-progress-pill";
    topbar.append(tabsDiv, progressPill);
    const body = document.createElement("div");
    body.className = "pv-body";
    const toastEl = document.createElement("div");
    toastEl.className = "pv-toast";
    body.appendChild(toastEl);
    const contentWrap = document.createElement("div");
    contentWrap.style.display = "flex";
    contentWrap.style.flexDirection = "column";
    contentWrap.style.gap = "12px";
    body.appendChild(contentWrap);
    panel.append(header, topbar, body);
    const showToast = (msg, warn = false) => {
      toastEl.textContent = msg;
      toastEl.className = warn ? "pv-toast warn show" : "pv-toast show";
      if (toastTimer !== void 0) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toastEl.classList.remove("show");
      }, 2600);
    };
    const render = () => {
      const missions = getDivisionMissions();
      const foundCount = gameState.getFoundTreasuresCount();
      const totalCount = missions.length;
      titleEl.textContent = activeTab === "missions" ? t("PIKOS INSEL-FL\xDCGE", "PIKO\u2019S ISLAND FLIGHTS") : t("SCHATZKAMMER", "TREASURE VAULT");
      coinSpan.textContent = String(gameState.save.totalCoins);
      progressPill.textContent = t(
        `${foundCount} / ${totalCount} Sch\xE4tze`,
        `${foundCount} / ${totalCount} Treasures`
      );
      tabMissions.classList.toggle("active", activeTab === "missions");
      tabVault.classList.toggle("active", activeTab === "vault");
      contentWrap.innerHTML = "";
      const banner = document.createElement("div");
      banner.className = "pv-banner";
      const bannerText = document.createElement("div");
      bannerText.className = "pv-banner-text";
      if (activeTab === "missions") {
        bannerText.textContent = t(
          "Schalte mit Goldm\xFCnzen Pikos Divisions-Fl\xFCge frei! Fliege \xFCber Dschungelruinen und Burgen, l\xF6se Geteilt-Aufgaben und sammle alle 8 Sch\xE4tze.",
          "Unlock Piko\u2019s division flights with gold coins! Soar over jungle ruins and stone castles, solve division riddles, and collect all 8 treasures."
        );
      } else {
        bannerText.textContent = foundCount === totalCount ? t(
          "Unglaublich! Piko hat alle 8 sagenhaften Archipel-Sch\xE4tze gefunden und in die Schatzkammer gebracht!",
          "Incredible! Piko found all 8 legendary archipelago treasures and brought them to the Treasure Vault!"
        ) : t(
          `Hier gl\xE4nzen alle Sch\xE4tze aus Pikos Divisions-Abenteuern (${foundCount} von ${totalCount} gefunden).`,
          `Here gleam all treasures from Piko\u2019s division adventures (${foundCount} of ${totalCount} found).`
        );
      }
      const barWrap = document.createElement("div");
      barWrap.className = "pv-progress-bar-wrap";
      const barFill = document.createElement("div");
      barFill.className = "pv-progress-bar-fill";
      barFill.style.width = `${Math.round(foundCount / Math.max(1, totalCount) * 100)}%`;
      barWrap.appendChild(barFill);
      banner.append(bannerText, barWrap);
      contentWrap.appendChild(banner);
      const grid = document.createElement("div");
      grid.className = "pv-grid";
      for (const mission of missions) {
        if (activeTab === "missions") {
          grid.appendChild(buildMissionCard(mission));
        } else {
          grid.appendChild(buildVaultCard(mission));
        }
      }
      contentWrap.appendChild(grid);
    };
    const handleUnlock = (mission) => {
      if (gameState.save.totalCoins < mission.unlockCost) {
        const missing = mission.unlockCost - gameState.save.totalCoins;
        options.onErrorSfx?.();
        showToast(
          t(
            `Dir fehlen noch ${missing} Goldm\xFCnzen f\xFCr \u201E${mission.title}\u201C!`,
            `You still need ${missing} gold coins for \u201C${mission.title}\u201D!`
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
            `Freigeschaltet! Piko ist bereit f\xFCr \u201E${mission.islandName}\u201C!`,
            `Unlocked! Piko is ready for \u201C${mission.islandName}\u201D!`
          )
        );
        render();
      }
    };
    const buildMissionCard = (mission) => {
      const unlocked = gameState.isDivisionMissionUnlocked(mission.id);
      const completed = gameState.isDivisionMissionCompleted(mission.id);
      const stars = gameState.getDivisionStars(mission.id);
      const canAfford = gameState.save.totalCoins >= mission.unlockCost;
      const card = document.createElement("div");
      card.className = `pv-card ${completed ? "found" : unlocked ? "" : "locked"}`;
      const top = document.createElement("div");
      top.className = "pv-card-top";
      const tBox = document.createElement("div");
      tBox.className = "pv-treasure-box";
      tBox.appendChild(createTreasureSpriteEl(mission.treasureFrame, !completed));
      const meta = document.createElement("div");
      meta.className = "pv-card-meta";
      const badges = document.createElement("div");
      badges.className = "pv-badges";
      const divBadge = document.createElement("span");
      divBadge.className = "pv-badge";
      divBadge.style.background = mission.accentColor;
      divBadge.textContent = mission.divisorLabel;
      badges.appendChild(divBadge);
      if (completed) {
        const doneBadge = document.createElement("span");
        doneBadge.className = "pv-badge found";
        doneBadge.textContent = t("Schatz gefunden!", "Treasure Found!");
        badges.appendChild(doneBadge);
      } else if (!unlocked) {
        const lockBadge = document.createElement("span");
        lockBadge.className = "pv-badge locked";
        lockBadge.textContent = t("Gesperrt", "Locked");
        badges.appendChild(lockBadge);
      }
      const title = document.createElement("h3");
      title.className = "pv-card-title";
      title.textContent = `${mission.id}. ${mission.title}`;
      const sub = document.createElement("div");
      sub.className = "pv-card-sub";
      sub.textContent = completed ? t(`Schatz: ${mission.treasureName}`, `Treasure: ${mission.treasureName}`) : t(`Ziel: ${mission.islandName}`, `Destination: ${mission.islandName}`);
      meta.append(badges, title, sub);
      top.append(tBox, meta);
      const desc = document.createElement("p");
      desc.className = "pv-card-desc";
      desc.textContent = mission.introStory;
      const footer = document.createElement("div");
      footer.className = "pv-card-footer";
      const starsEl = document.createElement("div");
      starsEl.className = `pv-stars ${stars > 0 ? "" : "empty"}`;
      starsEl.textContent = renderStars(stars);
      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      if (unlocked) {
        actionBtn.className = "pv-btn";
        actionBtn.textContent = completed ? t("Nochmal fliegen", "Fly Again") : t("Losfliegen!", "Fly Now!");
        actionBtn.onclick = () => {
          options.onClickSfx?.();
          closeTreasureVault();
          options.onStartMission(mission.id);
        };
      } else {
        actionBtn.className = `pv-btn unlock ${canAfford ? "" : "disabled"}`;
        actionBtn.textContent = t(
          `Freischalten (${mission.unlockCost} \u{1FA99})`,
          `Unlock (${mission.unlockCost} \u{1FA99})`
        );
        actionBtn.onclick = () => handleUnlock(mission);
      }
      footer.append(starsEl, actionBtn);
      card.append(top, desc, footer);
      return card;
    };
    const buildVaultCard = (mission) => {
      const found = gameState.isDivisionMissionCompleted(mission.id);
      const unlocked = gameState.isDivisionMissionUnlocked(mission.id);
      const stars = gameState.getDivisionStars(mission.id);
      const card = document.createElement("div");
      card.className = `pv-card ${found ? "found" : "locked"}`;
      const top = document.createElement("div");
      top.className = "pv-card-top";
      const iconWrap = document.createElement("div");
      iconWrap.className = "pv-vault-card-icon";
      iconWrap.appendChild(createTreasureSpriteEl(mission.treasureFrame, !found));
      const meta = document.createElement("div");
      meta.className = "pv-card-meta";
      const badges = document.createElement("div");
      badges.className = "pv-badges";
      const statusBadge = document.createElement("span");
      statusBadge.className = `pv-badge ${found ? "found" : "locked"}`;
      statusBadge.textContent = found ? t("Gefunden", "Found") : t("Noch verborgen", "Hidden");
      const divBadge = document.createElement("span");
      divBadge.className = "pv-badge";
      divBadge.style.background = mission.accentColor;
      divBadge.textContent = mission.divisorLabel;
      badges.append(statusBadge, divBadge);
      const title = document.createElement("h3");
      title.className = "pv-card-title";
      title.textContent = found ? mission.treasureName : "???";
      const sub = document.createElement("div");
      sub.className = "pv-card-sub";
      sub.textContent = found ? t(`Fundort: ${mission.islandName}`, `Found at: ${mission.islandName}`) : t(`Versteckt bei: ${mission.islandName}`, `Hidden at: ${mission.islandName}`);
      meta.append(badges, title, sub);
      top.append(iconWrap, meta);
      const desc = document.createElement("p");
      desc.className = "pv-card-desc";
      desc.textContent = found ? mission.treasureLore : t(
        `Schicke Piko auf Flug ${mission.id} (${mission.divisorLabel}), um diesen Schatz zu entdecken!`,
        `Send Piko on Flight ${mission.id} (${mission.divisorLabel}) to discover this treasure!`
      );
      const footer = document.createElement("div");
      footer.className = "pv-card-footer";
      const starsEl = document.createElement("div");
      starsEl.className = `pv-stars ${stars > 0 ? "" : "empty"}`;
      starsEl.textContent = found ? renderStars(stars) : t(`Flug ${mission.id}`, `Flight ${mission.id}`);
      footer.appendChild(starsEl);
      if (found && ttsManager.isSupported()) {
        const speakBtn = document.createElement("button");
        speakBtn.type = "button";
        speakBtn.className = "pv-btn speak";
        speakBtn.textContent = t("\u{1F50A} Vorlesen", "\u{1F50A} Read");
        speakBtn.onclick = () => {
          options.onClickSfx?.();
          ttsManager.speakOrStop(`${mission.treasureName}. ${mission.treasureLore}`);
        };
        footer.appendChild(speakBtn);
      } else if (!found) {
        const goBtn = document.createElement("button");
        goBtn.type = "button";
        goBtn.className = unlocked ? "pv-btn" : "pv-btn unlock";
        goBtn.textContent = unlocked ? t("Jetzt fliegen!", "Fly Now!") : t("Zu Pikos Fl\xFCgen", "Go to Flights");
        goBtn.onclick = () => {
          options.onClickSfx?.();
          if (unlocked) {
            closeTreasureVault();
            options.onStartMission(mission.id);
          } else {
            activeTab = "missions";
            render();
          }
        };
        footer.appendChild(goBtn);
      }
      card.append(top, desc, footer);
      return card;
    };
    tabMissions.onclick = () => {
      if (activeTab === "missions") return;
      options.onClickSfx?.();
      activeTab = "missions";
      render();
    };
    tabVault.onclick = () => {
      if (activeTab === "vault") return;
      options.onClickSfx?.();
      activeTab = "vault";
      render();
    };
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim) {
        options.onClickSfx?.();
        closeTreasureVault();
      }
    });
    keydownHandler3 = (e) => {
      if (e.key === "Escape") {
        closeTreasureVault();
      }
    };
    window.addEventListener("keydown", keydownHandler3);
    render();
    document.body.appendChild(scrim);
    modalOverlay4 = scrim;
    gameState.snapshot.treasureVaultOpen = true;
  }

  // src/shipRenderer.ts
  var import_phaser5 = __toESM(require_phaser(), 1);
  var ShipVisual = class {
    container;
    sprite;
    backGfx;
    frontGfx;
    cannonContainer;
    sceneRef;
    constructor(scene, x, y, opts) {
      this.sceneRef = scene;
      this.container = scene.add.container(x, y);
      if (opts?.depth !== void 0) {
        this.container.setDepth(opts.depth);
      }
      this.backGfx = scene.add.graphics();
      this.frontGfx = scene.add.graphics();
      if (opts?.animated === false) {
        this.sprite = scene.add.image(0, 0, "pirate_ship").setOrigin(0.5);
      } else {
        const sp = scene.add.sprite(0, 0, "ship_sail_sheet").setOrigin(0.5);
        sp.play("ship_sail");
        this.sprite = sp;
      }
      this.container.add([this.backGfx, this.sprite, this.frontGfx]);
      if (opts?.showCannon) {
        this.cannonContainer = scene.add.container(104, 134);
        const cannonGfx = scene.add.graphics();
        const outline = 1976635;
        cannonGfx.lineStyle(4, 4528643, 1);
        cannonGfx.fillStyle(9584654, 1);
        cannonGfx.fillRoundedRect(-24, 2, 42, 18, 5);
        cannonGfx.strokeRoundedRect(-24, 2, 42, 18, 5);
        cannonGfx.fillStyle(7877903, 1);
        cannonGfx.fillCircle(-12, 18, 12);
        cannonGfx.strokeCircle(-12, 18, 12);
        cannonGfx.fillCircle(10, 18, 12);
        cannonGfx.strokeCircle(10, 18, 12);
        cannonGfx.lineStyle(4, outline, 1);
        cannonGfx.fillStyle(3359061, 1);
        cannonGfx.beginPath();
        cannonGfx.moveTo(-26, -12);
        cannonGfx.lineTo(44, -20);
        cannonGfx.lineTo(46, 2);
        cannonGfx.lineTo(-26, 6);
        cannonGfx.closePath();
        cannonGfx.fillPath();
        cannonGfx.strokePath();
        cannonGfx.fillStyle(16498468, 1);
        cannonGfx.fillRect(-10, -13, 8, 18);
        cannonGfx.fillRect(14, -16, 8, 19);
        cannonGfx.fillRoundedRect(40, -23, 10, 28, 4);
        cannonGfx.strokeRoundedRect(40, -23, 10, 28, 4);
        cannonGfx.fillStyle(4674921, 1);
        cannonGfx.fillCircle(-30, -3, 7);
        cannonGfx.strokeCircle(-30, -3, 7);
        this.cannonContainer.add(cannonGfx);
        this.container.add(this.cannonContainer);
      }
      this.refreshUpgrades();
    }
    getCannonMuzzleWorldPos() {
      const s = this.container.scaleX || 1;
      if (!this.cannonContainer) {
        return { x: this.container.x + 120 * s, y: this.container.y + 120 * s };
      }
      const rot = this.cannonContainer.rotation;
      const muzzleLocalX = 50;
      const muzzleLocalY = -9;
      const rx = muzzleLocalX * Math.cos(rot) - muzzleLocalY * Math.sin(rot);
      const ry = muzzleLocalX * Math.sin(rot) + muzzleLocalY * Math.cos(rot);
      return {
        x: this.container.x + (this.cannonContainer.x + rx) * s,
        y: this.container.y + (this.cannonContainer.y + ry) * s
      };
    }
    aimCannonAt(worldX, worldY) {
      if (!this.cannonContainer) return;
      const s = this.container.scaleX || 1;
      const baseX = this.container.x + this.cannonContainer.x * s;
      const baseY = this.container.y + this.cannonContainer.y * s;
      const angle = Math.atan2(worldY - baseY, worldX - baseX);
      this.cannonContainer.rotation = import_phaser5.default.Math.Clamp(angle * 0.38, -0.35, 0.45);
    }
    triggerCannonRecoil() {
      if (!this.cannonContainer) return;
      this.sceneRef.tweens.killTweensOf(this.cannonContainer);
      this.cannonContainer.x = 104;
      this.sceneRef.tweens.add({
        targets: this.cannonContainer,
        x: 84,
        duration: 75,
        yoyo: true,
        ease: "Quad.easeOut"
      });
    }
    setPosition(x, y) {
      this.container.setPosition(x, y);
      return this;
    }
    setScale(s) {
      this.container.setScale(s);
      return this;
    }
    setDisplaySize(w, h) {
      const s = Math.min(w, h) / 512;
      this.container.setScale(s);
      return this;
    }
    setVisible(v) {
      this.container.setVisible(v);
      return this;
    }
    get x() {
      return this.container.x;
    }
    get y() {
      return this.container.y;
    }
    /**
     * Draws all purchased ship upgrades (ids 2..10) in 512x512 center-origin coordinates.
     */
    refreshUpgrades(overridePurchased) {
      const purchased = new Set(overridePurchased ?? gameState.save.purchasedCargo);
      this.backGfx.clear();
      this.frontGfx.clear();
      const outline = 4528643;
      if (purchased.has(4)) {
        this.backGfx.lineStyle(4, outline, 1);
        this.backGfx.fillStyle(165063, 1);
        this.backGfx.beginPath();
        this.backGfx.moveTo(-114, -52);
        this.backGfx.lineTo(-170, -64);
        this.backGfx.lineTo(-154, -48);
        this.backGfx.lineTo(-172, -32);
        this.backGfx.lineTo(-114, -36);
        this.backGfx.closePath();
        this.backGfx.fillPath();
        this.backGfx.strokePath();
        this.backGfx.fillStyle(16498468, 1);
        this.backGfx.fillRect(-156, -51, 38, 6);
        this.frontGfx.lineStyle(4.5, 14427686, 0.92);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(-36, -60);
        this.frontGfx.lineTo(28, -58);
        this.frontGfx.moveTo(64, -18);
        this.frontGfx.lineTo(132, 62);
        this.frontGfx.strokePath();
        this.frontGfx.lineStyle(3, 16498468, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(-36, -54);
        this.frontGfx.lineTo(28, -52);
        this.frontGfx.moveTo(68, -8);
        this.frontGfx.lineTo(126, 62);
        this.frontGfx.strokePath();
      }
      if (purchased.has(8)) {
        const cx = -14;
        const cy = -74;
        this.frontGfx.lineStyle(4, outline, 1);
        this.frontGfx.fillStyle(9584654, 1);
        this.frontGfx.fillRoundedRect(cx - 26, cy - 16, 52, 24, 6);
        this.frontGfx.strokeRoundedRect(cx - 26, cy - 16, 52, 24, 6);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillRoundedRect(cx - 29, cy - 20, 58, 8, 4);
        this.frontGfx.strokeRoundedRect(cx - 29, cy - 20, 58, 8, 4);
        this.frontGfx.fillStyle(16096779, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(cx + 10, cy - 18);
        this.frontGfx.lineTo(cx + 46, cy - 30);
        this.frontGfx.lineTo(cx + 49, cy - 20);
        this.frontGfx.lineTo(cx + 13, cy - 9);
        this.frontGfx.closePath();
        this.frontGfx.fillPath();
        this.frontGfx.strokePath();
        this.frontGfx.fillStyle(8246268, 1);
        this.frontGfx.fillCircle(cx + 48, cy - 25, 5);
      }
      if (purchased.has(6)) {
        this.frontGfx.lineStyle(4, outline, 1);
        this.frontGfx.fillStyle(7877903, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(-124, 152);
        this.frontGfx.lineTo(106, 152);
        this.frontGfx.lineTo(94, 174);
        this.frontGfx.lineTo(-118, 174);
        this.frontGfx.closePath();
        this.frontGfx.fillPath();
        this.frontGfx.strokePath();
        this.frontGfx.fillStyle(16498468, 1);
        for (let rx = -104; rx <= 88; rx += 32) {
          this.frontGfx.fillCircle(rx, 163, 4.5);
          this.frontGfx.strokeCircle(rx, 163, 4.5);
        }
      }
      if (purchased.has(3)) {
        this.frontGfx.lineStyle(3.5, outline, 1);
        const oarXs = [-72, -16, 40];
        for (const ox of oarXs) {
          this.frontGfx.fillStyle(14251782, 1);
          this.frontGfx.beginPath();
          this.frontGfx.moveTo(ox, 158);
          this.frontGfx.lineTo(ox - 24, 218);
          this.frontGfx.lineTo(ox - 14, 222);
          this.frontGfx.lineTo(ox + 9, 160);
          this.frontGfx.closePath();
          this.frontGfx.fillPath();
          this.frontGfx.strokePath();
          this.frontGfx.fillStyle(11817737, 1);
          this.frontGfx.fillEllipse(ox - 22, 222, 20, 10);
          this.frontGfx.strokeEllipse(ox - 22, 222, 20, 10);
          this.frontGfx.fillStyle(16498468, 1);
          this.frontGfx.fillCircle(ox + 4, 159, 5);
          this.frontGfx.strokeCircle(ox + 4, 159, 5);
        }
      }
      if (purchased.has(2)) {
        const px = 78;
        const py = 128;
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillCircle(px - 10, py - 14, 9);
        this.frontGfx.strokeCircle(px - 10, py - 14, 9);
        this.frontGfx.fillCircle(px + 2, py - 16, 9);
        this.frontGfx.strokeCircle(px + 2, py - 16, 9);
        this.frontGfx.fillStyle(16096779, 1);
        this.frontGfx.fillEllipse(px + 14, py - 18, 12, 22);
        this.frontGfx.strokeEllipse(px + 14, py - 18, 12, 22);
        this.frontGfx.fillStyle(11817737, 1);
        this.frontGfx.fillRoundedRect(px - 22, py - 12, 46, 30, 5);
        this.frontGfx.strokeRoundedRect(px - 22, py - 12, 46, 30, 5);
        this.frontGfx.lineStyle(2.5, outline, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(px - 22, py - 2);
        this.frontGfx.lineTo(px + 24, py - 2);
        this.frontGfx.moveTo(px - 22, py + 8);
        this.frontGfx.lineTo(px + 24, py + 8);
        this.frontGfx.strokePath();
      }
      if (purchased.has(5)) {
        const kx = -94;
        const ky = 118;
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(9584654, 1);
        this.frontGfx.fillRoundedRect(kx - 10, ky - 4, 20, 22, 4);
        this.frontGfx.strokeRoundedRect(kx - 10, ky - 4, 20, 22, 4);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillCircle(kx, ky - 14, 16);
        this.frontGfx.strokeCircle(kx, ky - 14, 16);
        this.frontGfx.fillStyle(3718648, 1);
        this.frontGfx.fillCircle(kx, ky - 14, 10);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillTriangle(kx, ky - 22, kx - 4, ky - 14, kx + 4, ky - 14);
      }
      if (purchased.has(7)) {
        const mx = -142;
        const my = 104;
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(16708551, 1);
        this.frontGfx.fillRoundedRect(mx - 20, my - 18, 40, 28, 5);
        this.frontGfx.strokeRoundedRect(mx - 20, my - 18, 40, 28, 5);
        this.frontGfx.fillStyle(16639626, 1);
        this.frontGfx.fillRoundedRect(mx - 24, my - 20, 8, 32, 4);
        this.frontGfx.strokeRoundedRect(mx - 24, my - 20, 8, 32, 4);
        this.frontGfx.fillRoundedRect(mx + 16, my - 20, 8, 32, 4);
        this.frontGfx.strokeRoundedRect(mx + 16, my - 20, 8, 32, 4);
        this.frontGfx.lineStyle(3, 15680580, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(mx - 6, my - 10);
        this.frontGfx.lineTo(mx + 6, my + 2);
        this.frontGfx.moveTo(mx + 6, my - 10);
        this.frontGfx.lineTo(mx - 6, my + 2);
        this.frontGfx.strokePath();
      }
      if (purchased.has(9)) {
        const lanterns = [
          { x: 194, y: 112 },
          // hanging from bowsprit tip
          { x: -168, y: 116 }
          // hanging from stern rail
        ];
        for (const l of lanterns) {
          this.frontGfx.fillStyle(16707722, 0.34);
          this.frontGfx.fillCircle(l.x, l.y + 8, 28);
          this.frontGfx.fillStyle(16498468, 0.22);
          this.frontGfx.fillCircle(l.x, l.y + 8, 40);
          this.frontGfx.lineStyle(3, outline, 1);
          this.frontGfx.beginPath();
          this.frontGfx.moveTo(l.x, l.y - 12);
          this.frontGfx.lineTo(l.x, l.y - 2);
          this.frontGfx.strokePath();
          this.frontGfx.fillStyle(14251782, 1);
          this.frontGfx.fillRoundedRect(l.x - 11, l.y - 2, 22, 24, 5);
          this.frontGfx.strokeRoundedRect(l.x - 11, l.y - 2, 22, 24, 5);
          this.frontGfx.fillStyle(16707722, 1);
          this.frontGfx.fillRoundedRect(l.x - 7, l.y + 2, 14, 15, 3);
        }
      }
      if (purchased.has(10)) {
        const ax = 136;
        const ay = 176;
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(16498468, 1);
        this.frontGfx.fillTriangle(148, 126, 174, 118, 160, 146);
        this.frontGfx.strokeTriangle(148, 126, 174, 118, 160, 146);
        this.frontGfx.fillStyle(15680580, 1);
        this.frontGfx.fillCircle(159, 129, 5);
        this.frontGfx.lineStyle(4, 3359061, 1);
        this.frontGfx.beginPath();
        this.frontGfx.moveTo(136, 148);
        this.frontGfx.lineTo(ax, ay - 12);
        this.frontGfx.strokePath();
        this.frontGfx.lineStyle(3.5, outline, 1);
        this.frontGfx.fillStyle(4674921, 1);
        this.frontGfx.fillRect(ax - 4, ay - 16, 8, 34);
        this.frontGfx.strokeRect(ax - 4, ay - 16, 8, 34);
        this.frontGfx.fillRect(ax - 14, ay - 10, 28, 6);
        this.frontGfx.strokeRect(ax - 14, ay - 10, 28, 6);
        this.frontGfx.lineStyle(6, 3359061, 1);
        this.frontGfx.beginPath();
        this.frontGfx.arc(ax, ay + 6, 18, 0.25, Math.PI - 0.25);
        this.frontGfx.strokePath();
        this.frontGfx.fillStyle(9741240, 1);
        this.frontGfx.fillCircle(ax, ay - 18, 6);
        this.frontGfx.strokeCircle(ax, ay - 18, 6);
      }
    }
  };

  // src/cannonStory.ts
  var CANNON_STORIES = [
    {
      levelId: 1,
      title: "Nacht-Kanonenfahrt 1: Lichter in der Zehner-Bucht",
      subtitle: "Sternennacht \xB7 10er-Reihe",
      weatherLabel: "Sternennacht",
      introText: "Unter dem glitzernden Sternenhimmel treiben seltsame Leuchtbojen in der Zehner-Bucht und versperren den Nachthafen! Josefine l\xE4dt die Schiffskanone mit harmlosen Leucht-Kanonenkugeln, w\xE4hrend Koko aus dem Ausguck ruft: \u201EZiele auf die richtige 10er-Boje!\u201C",
      outroText: "BUMM \u2013 PLATSCH \u2013 HURRA! Alle falschen Nebelbojen sind aus dem Weg ger\xE4umt und der Mond spiegelt sich klar in der Zehner-Bucht. Josefine und Koko sind echte Nacht-Kapit\xE4ne!"
    },
    {
      levelId: 2,
      title: "Sturm-Kanonenfahrt 2: Gewitter-Bojen am F\xFCnfer-Riff",
      subtitle: "Sturmregen \xB7 5er-Reihe",
      weatherLabel: "Sturmregen",
      introText: "Dicke Regentropfen prasseln aufs Deck am F\xFCnfer-Riff! Der Sturm hat treibende Ziel-F\xE4sser mitten in die Fahrrinne gesp\xFClt. Mit einem gezielten Kanonenschuss auf die richtige 5er-Zahl sprengt Josefine die sicheren Leuchtsignale frei!",
      outroText: "WUMMS! Selbst im str\xF6menden Regen trifft Josefine jede 5er-Boje zielsicher! Der Regen l\xE4sst nach und am Horizont blinken schon die ersten Sterne!"
    },
    {
      levelId: 3,
      title: "Nacht-Kanonenfahrt 3: Mondschein \xFCber der Zweier-Lagune",
      subtitle: "Sternennacht \xB7 2er-Reihe",
      weatherLabel: "Sternennacht",
      introText: "Der Vollmond taucht die Zweier-Lagune in silbernes Licht, doch leiser Nachtnebel schleicht \xFCber das Wasser. Zwischen den Wellen schaukeln leuchtende Zielbojen \u2013 hilf Josefine, mit der Kanone immer die richtige 2er-L\xF6sung zu treffen!",
      outroText: "Volltreffer im Mondschein! Wie Gl\xFChw\xFCrmchen tanzen goldene Funken \xFCber die Zweier-Lagune, und Koko kr\xE4chzt begeistert: \u201EDas war ein Meisterschuss!\u201C"
    },
    {
      levelId: 4,
      title: "Sturm-Kanonenfahrt 4: Sturmsalve am Leuchtturm",
      subtitle: "Sturmregen \xB7 3er-Reihe",
      weatherLabel: "Sturmregen",
      introText: "Ein n\xE4chtlicher Regenschauer peitscht gegen die Klippen der Dreier-Insel! Die Sturmbojen vor dem Leuchtturm blinken wild durcheinander. Feuere Josefines Kanone auf die richtige 3er-Boje, damit die Hafenschiffe den Weg finden!",
      outroText: "KLASSE! Jede getroffene Sturmboje z\xFCndet ein goldenes Signalfeuer im Regen \u2013 der Leuchtturm strahlt wieder hell durch die Nacht!"
    },
    {
      levelId: 5,
      title: "Nacht-Kanonenfahrt 5: Nebel-Duell am Vierer-Kap",
      subtitle: "Sternennacht & Sturm \xB7 4er-Reihe",
      weatherLabel: "Sternennacht",
      introText: "Bei Nacht und dichtem Seenebel hat K\xE4pt\u2019n Krabbelbart freche Lock-Bojen am Vierer-Kap ausgesetzt! Nur wer mit der Kanone die richtige 4er-Zahl trifft, bahnt dem Schiff den sicheren Kurs durch die Dunkelheit!",
      outroText: "PLATSCH! K\xE4pt\u2019n Krabbelbarts Trick hat nicht funktioniert \u2013 Josefines Kanonensch\xFCsse waren schneller als jeder Sturmwind am Vierer-Kap!"
    },
    {
      levelId: 6,
      title: "Sturm-Kanonenfahrt 6: Donnerwellen im Sechser-Atoll",
      subtitle: "Sturmregen \xB7 6er-Reihe",
      weatherLabel: "Sturmregen",
      introText: "Blitze leuchten kurz \xFCber dem Sechser-Atoll auf und der Regen tanzt auf den Wellen! Vor der Kristallh\xF6hle treiben funkelnde Zahlen-Bojen auf dem Meer. Ziele mit der Kanone genau auf das richtige 6er-Ergebnis!",
      outroText: "BOOM \u2013 GLITZER! Die getroffenen Bojen leuchten wie blaue Kristalle im Regen, und die Sturmwellen legen sich friedlich zur Ruhe!"
    },
    {
      levelId: 7,
      title: "Nacht-Kanonenfahrt 7: Sternenwache an der Siebener-K\xFCste",
      subtitle: "Sternennacht & Sturm \xB7 7er-Reihe",
      weatherLabel: "Sternennacht",
      introText: "Tiefe Nacht liegt \xFCber dem Dschungel der Siebener-K\xFCste, und in der Ferne grummelt ein Gewitter! Im warmen Schein der Schiffslaterne zielt Josefine auf die schwimmenden 7er-Zielbojen, um den geheimen Nachtkanal zu \xF6ffnen.",
      outroText: "Perfekt gezielt! Im Sternenlicht schwingt das steinerne K\xFCstentor auf, und Koko dreht eine stolze Ehrenrunde um den Mast!"
    },
    {
      levelId: 8,
      title: "Sturm-Kanonenfahrt 8: Nachtrettung vor dem Achter-Hafen",
      subtitle: "Sturmregen \xB7 8er-Reihe",
      weatherLabel: "Sturmregen",
      introText: "Ein kr\xE4ftiger Nachtsturm treibt alte Treibholz-Bojen vor die Einfahrt des Achter-Hafens! Die Hafen-Matrosen z\xE4hlen auf Josefines ruhige Hand an der Kanone: Triff die richtige 8er-Boje, um die Fahrrinne wieder frei zu machen!",
      outroText: "Jubel am Kai! Alle Matrosen schwenken ihre Laternen im Regen \u2013 dank Josefines treffsicherer 8er-Kanone ist der Achter-Hafen wieder sicher!"
    },
    {
      levelId: 9,
      title: "Nacht-Kanonenfahrt 9: Mitternachts-Runen am Neuner-Felsen",
      subtitle: "Sternennacht & Sturm \xB7 9er-Reihe",
      weatherLabel: "Sternennacht",
      introText: "Um Mitternacht blitzen geheimnisvolle Runenbojen zwischen den schwarzen Klippen des Neuner-Felsens! Ein Gewitter zieht auf \u2013 nur pr\xE4zise Kanonensch\xFCsse auf die richtigen 9er-L\xF6sungen entz\xFCnden den sicheren Weg!",
      outroText: "MAGISCH! Jede getroffene Runenboje schickt goldene Sternschnuppen in den Nachthimmel \u2013 der Neuner-Felsen verneigt sich vor Kapit\xE4nin Josefine!"
    },
    {
      levelId: 10,
      title: "Sturm-Kanonenfahrt 10: Gro\xDFe Sturmsalve zur Goldschatz-Insel",
      subtitle: "Sturmregen \xB7 Gemischtes Finale",
      weatherLabel: "Sturmregen",
      introText: "Das gro\xDFe Nacht- und Sturm-Finale! Regen, Blitze und hohe Wellen bewachen die geheimnisvolle Goldschatz-Insel. Lade die Kanone f\xFCr alle Einmaleins-Reihen \u2013 jeder Volltreffer bringt dich dem gro\xDFen Mitternachts-Schatz n\xE4her!",
      outroText: "DONNERWETTER \u2013 GESCHAFFT! Der Sturm bricht auf, goldene Sterne flimmern \xFCber der Goldschatz-Insel und ihr seid unangefochtene Kanonen-Champions der sieben Meere!"
    },
    {
      levelId: 11,
      title: "Sternen-Kanonenfahrt 11: Feuerwerk am Kronenschatz",
      subtitle: "Sternennacht & Feuerwerk \xB7 1er bis 10er",
      weatherLabel: "Sternennacht",
      introText: "Unter einem funkelnden Sternenzelt schweben zehn goldene Feuerwerks-Bojen vor der legend\xE4ren Kronenschatz-Insel! Jede Boje pr\xFCft eine andere Reihe von der 1er- bis zur 10er-Reihe. Feuere Josefines Kanone ab und entz\xFCnde das gro\xDFe Siegesfeuerwerk!",
      outroText: "BUMM \u2013 GLITZERREGEN \u2013 HURRA! Ein riesiges goldenes Feuerwerk erleuchtet den Nachthimmel \xFCber der Kronenschatz-Insel, und alle sieben Meere feiern Kapit\xE4nin Josefine und Papagei Koko!"
    }
  ];
  var CANNON_STORIES_EN = [
    {
      levelId: 1,
      title: "Night Cannon Voyage 1: Lights in Tenfold Bay",
      subtitle: "Starry Night \xB7 10\xD7 Table",
      weatherLabel: "Starry Night",
      introText: "Beneath the glittering stars, mysterious glowing buoys drift across Tenfold Bay and block the night harbor! Josefine loads the ship\u2019s cannon with harmless glowing cannonballs while Koko calls from the crow\u2019s nest: \u201CAim for the right 10\xD7 buoy!\u201D",
      outroText: "BOOM \u2013 SPLASH \u2013 HOORAY! All the decoy fog buoys are cleared away and the moon shimmers clearly over Tenfold Bay. Josefine and Koko are true night captains!"
    },
    {
      levelId: 2,
      title: "Storm Cannon Voyage 2: Thunder Buoys at Five-Star Reef",
      subtitle: "Stormy Rain \xB7 5\xD7 Table",
      weatherLabel: "Stormy Rain",
      introText: "Heavy raindrops patter onto the deck at Five-Star Reef! The storm has washed floating target barrels right into the channel. With an accurate cannon shot at the right 5\xD7 answer, Josefine lights up the safe beacons!",
      outroText: "KABOOM! Even in pouring rain, Josefine hits every 5\xD7 buoy right on target! The rain eases and the first stars begin to twinkle on the horizon!"
    },
    {
      levelId: 3,
      title: "Night Cannon Voyage 3: Moonlight over Twin Lagoon",
      subtitle: "Starry Night \xB7 2\xD7 Table",
      weatherLabel: "Starry Night",
      introText: "The full moon bathes Twin Lagoon in silver light while soft night mist creeps across the water. Glowing target buoys bob between the waves \u2014 help Josefine hit the right 2\xD7 answer with the cannon!",
      outroText: "Bullseye in the moonlight! Golden sparks dance like fireflies over Twin Lagoon, and Koko squawks with pride: \u201CWhat a master shot!\u201D"
    },
    {
      levelId: 4,
      title: "Storm Cannon Voyage 4: Storm Salvo at the Lighthouse",
      subtitle: "Stormy Rain \xB7 3\xD7 Table",
      weatherLabel: "Stormy Rain",
      introText: "A nighttime rainstorm lashes the cliffs of Triple Isle! The storm buoys outside the lighthouse are flashing wildly. Fire Josefine\u2019s cannon at the right 3\xD7 buoy so the harbor boats can find their way!",
      outroText: "AWESOME! Every storm buoy you hit lights a golden beacon in the rain \u2014 the lighthouse shines brightly through the night once more!"
    },
    {
      levelId: 5,
      title: "Night Cannon Voyage 5: Fog Duel at Four-Wind Cape",
      subtitle: "Starry Night & Storm \xB7 4\xD7 Table",
      weatherLabel: "Starry Night",
      introText: "Under cover of night and thick sea fog, Captain Scuttlebeard set out cheeky decoy buoys at Four-Wind Cape! Only by hitting the right 4\xD7 number with the cannon can you steer safely through the dark!",
      outroText: "SPLASH! Captain Scuttlebeard\u2019s trick didn\u2019t work \u2014 Josefine\u2019s cannon shots were faster than any storm wind at Four-Wind Cape!"
    },
    {
      levelId: 6,
      title: "Storm Cannon Voyage 6: Thunder Waves at Six-Gem Atoll",
      subtitle: "Stormy Rain \xB7 6\xD7 Table",
      weatherLabel: "Stormy Rain",
      introText: "Lightning flashes briefly above Six-Gem Atoll as rain dances on the waves! Sparkling number buoys bob outside the crystal cave. Aim the cannon right at the correct 6\xD7 answer!",
      outroText: "BOOM \u2013 SPARKLE! The buoys you hit glow like blue crystals in the rain, and the stormy waves calm down peacefully!"
    },
    {
      levelId: 7,
      title: "Night Cannon Voyage 7: Starry Watch at Seven-Palm Coast",
      subtitle: "Starry Night & Storm \xB7 7\xD7 Table",
      weatherLabel: "Starry Night",
      introText: "Deep night blankets the jungle of Seven-Palm Coast while distant thunder rumbles! In the warm glow of the ship\u2019s lantern, Josefine aims at the floating 7\xD7 target buoys to unlock the secret night channel.",
      outroText: "Perfect aim! The stone coastal gate swings open in the starlight, and Koko flies a proud victory lap around the mast!"
    },
    {
      levelId: 8,
      title: "Storm Cannon Voyage 8: Night Rescue at Eight-Bell Harbor",
      subtitle: "Stormy Rain \xB7 8\xD7 Table",
      weatherLabel: "Stormy Rain",
      introText: "A fierce night squall pushes old driftwood buoys across the entrance to Eight-Bell Harbor! The harbor sailors are counting on Josefine\u2019s steady aim at the cannon: hit the right 8\xD7 buoy to clear the channel!",
      outroText: "Cheers on the pier! All the sailors wave their lanterns in the rain \u2014 thanks to Josefine\u2019s sharp 8\xD7 cannon aim, Eight-Bell Harbor is safe again!"
    },
    {
      levelId: 9,
      title: "Night Cannon Voyage 9: Midnight Runes at Nine-Crag Rocks",
      subtitle: "Starry Night & Storm \xB7 9\xD7 Table",
      weatherLabel: "Starry Night",
      introText: "At midnight, mysterious rune buoys flash between the dark cliffs of Nine-Crag Rocks! A storm is rolling in \u2014 only accurate cannon shots at the right 9\xD7 answers will light the safe passage!",
      outroText: "MAGICAL! Every rune buoy you hit sends golden shooting stars into the night sky \u2014 Nine-Crag Rocks bows to Captain Josefine!"
    },
    {
      levelId: 10,
      title: "Storm Cannon Voyage 10: Grand Storm Salvo to Gold Treasure Isle",
      subtitle: "Stormy Rain \xB7 Mixed Finale",
      weatherLabel: "Stormy Rain",
      introText: "The great night-and-storm finale! Rain, lightning, and tall waves guard the mysterious Gold Treasure Isle. Load the cannon for every times table \u2014 every bullseye brings you closer to the midnight treasure!",
      outroText: "THUNDER AND LIGHTNING \u2013 YOU DID IT! The storm parts, golden stars shimmer over Gold Treasure Isle, and you are the undisputed cannon champions of the seven seas!"
    },
    {
      levelId: 11,
      title: "Starry Cannon Voyage 11: Fireworks at Crown Treasure Isle",
      subtitle: "Starry Night & Fireworks \xB7 1\xD7 to 10\xD7",
      weatherLabel: "Starry Night",
      introText: "Beneath a sparkling canopy of stars, ten golden firework buoys float before the legendary Crown Treasure Isle! Each buoy tests a different table from 1\xD7 to 10\xD7. Fire Josefine\u2019s cannon and launch the grand victory fireworks!",
      outroText: "BOOM \u2013 GLITTER RAIN \u2013 HOORAY! A giant golden firework display lights up the night sky over Crown Treasure Isle, and all seven seas cheer for Captain Josefine and Parrot Koko!"
    }
  ];
  function getCannonStoryForLevel(levelId) {
    const list = isEnglish() ? CANNON_STORIES_EN : CANNON_STORIES;
    const base = list.find((c) => c.levelId === levelId) ?? list[0];
    return {
      ...base,
      title: formatPirateText(base.title),
      subtitle: formatPirateText(base.subtitle),
      introText: formatPirateText(base.introText),
      outroText: formatPirateText(base.outroText)
    };
  }
  var CANNON_BEATS = [
    {
      singular: (b) => `Im Laternenlicht schwimmt 1 Sturmboje mit ${b} Leuchtzeichen \u2013 feuere die Kanone ab!`,
      plural: (a, b) => `Auf den Nachtwellen treiben ${a} Bojen mit je ${b} Laternen \u2013 triff das richtige Ziel!`
    },
    {
      singular: (b) => `Koko sp\xE4ht durch den Regen: 1 treibendes Fass tr\xE4gt ${b} Goldringe \u2013 Feuer frei!`,
      plural: (a, b) => `Durch die Gischt sieht Koko ${a} Zielkisten mit je ${b} Ringen \u2013 ziele genau!`
    },
    {
      singular: (b) => `Ein Blitz erhellt das Meer: 1 Nachtboje blinkt ${b} Mal \u2013 schie\xDF auf die L\xF6sung!`,
      plural: (a, b) => `Am Horizont blinken ${a} Signalbojen je ${b} Mal \u2013 lade die Kanone!`
    },
    {
      singular: (b) => `Im Nebel schaukelt 1 Holzflo\xDF mit ${b} Leuchtkugeln \u2013 triff die richtige Zahl!`,
      plural: (a, b) => `Aus dem Seenebel tauchen ${a} Fl\xF6\xDFe mit je ${b} Leuchtkugeln auf \u2013 Kanone bereit!`
    },
    {
      singular: (b) => `Hohe Wellen! 1 Sturmfass hat ${b} gl\xE4nzende Messingnieten \u2013 ziele sauber!`,
      plural: (a, b) => `Im Wellental schaukeln ${a} Sturmf\xE4sser mit je ${b} Nieten \u2013 welcher Schuss stimmt?`
    },
    {
      singular: (b) => `Der Mond scheint auf 1 Zielboje mit ${b} silbernen Sternen \u2013 Feuer frei!`,
      plural: (a, b) => `Unterm Sternenhimmel glitzern ${a} Zielbojen mit je ${b} Sternen \u2013 triff richtig!`
    },
    {
      singular: (b) => `Gischt spritzt \xFCber den Bug! 1 Leuchttonne zeigt ${b} Funken \u2013 abdr\xFCcken!`,
      plural: (a, b) => `${a} Leuchttonnen tanzen mit je ${b} Funken auf den Wellen \u2013 w\xE4hle das Ziel!`
    },
    {
      singular: (b) => `Fast durch den Sturm! 1 Signalring tr\xE4gt ${b} goldene Perlen \u2013 triff ins Schwarze!`,
      plural: (a, b) => `Noch ${a} Bojenreihen mit je ${b} Perlen vor dem Hafen \u2013 Kanonenschuss!`
    },
    {
      singular: (b) => `Koko ruft \u201EAchtung!\u201C: 1 letzte Nebelboje hat ${b} Lichter \u2013 ziele genau!`,
      plural: (a, b) => `Im Nachtwind wippen ${a} Nebelbojen mit je ${b} Lichtern \u2013 feuere los!`
    },
    {
      singular: (b) => `Finalschuss! 1 goldene Schatzboje strahlt mit ${b} Sternen \u2013 Volltreffer!`,
      plural: (a, b) => `Letzte Salve! ${a} goldene Schatzbojen leuchten mit je ${b} Sternen!`
    }
  ];
  var CANNON_BEATS_EN = [
    {
      singular: (b) => `In the lantern glow, 1 storm buoy carries ${b} glowing marks \u2014 fire the cannon!`,
      plural: (a, b) => `On the night waves drift ${a} buoys with ${b} lanterns each \u2014 hit the right target!`
    },
    {
      singular: (b) => `Koko peers through the rain: 1 floating barrel holds ${b} gold rings \u2014 fire away!`,
      plural: (a, b) => `Through the spray, Koko spots ${a} target crates with ${b} rings each \u2014 aim carefully!`
    },
    {
      singular: (b) => `Lightning lights the sea: 1 night buoy blinks ${b} times \u2014 shoot the answer!`,
      plural: (a, b) => `On the horizon, ${a} signal buoys blink ${b} times each \u2014 load the cannon!`
    },
    {
      singular: (b) => `In the fog bobs 1 wooden raft with ${b} glow orbs \u2014 hit the right number!`,
      plural: (a, b) => `Out of the sea mist appear ${a} rafts with ${b} glow orbs each \u2014 cannon ready!`
    },
    {
      singular: (b) => `Tall waves! 1 storm barrel has ${b} shiny brass rivets \u2014 take aim!`,
      plural: (a, b) => `In the trough bob ${a} storm barrels with ${b} rivets each \u2014 which shot is right?`
    },
    {
      singular: (b) => `The moon shines on 1 target buoy with ${b} silver stars \u2014 fire away!`,
      plural: (a, b) => `Under the starry sky glitter ${a} target buoys with ${b} stars each \u2014 hit the right one!`
    },
    {
      singular: (b) => `Spray splashes over the bow! 1 glowing drum shows ${b} sparks \u2014 fire!`,
      plural: (a, b) => `${a} glowing drums dance with ${b} sparks each on the waves \u2014 pick the target!`
    },
    {
      singular: (b) => `Almost through the storm! 1 signal ring holds ${b} golden pearls \u2014 bullseye!`,
      plural: (a, b) => `${a} more buoy rows with ${b} pearls each before the harbor \u2014 fire the cannon!`
    },
    {
      singular: (b) => `Koko calls \u201CHeads up!\u201D: 1 last fog buoy has ${b} lights \u2014 aim steady!`,
      plural: (a, b) => `In the night wind bob ${a} fog buoys with ${b} lights each \u2014 fire away!`
    },
    {
      singular: (b) => `Final shot! 1 golden treasure buoy shines with ${b} stars \u2014 direct hit!`,
      plural: (a, b) => `Final salvo! ${a} golden treasure buoys shine with ${b} stars each!`
    }
  ];
  function generateCannonStoryPrompt(levelId, a, b, questionIdx) {
    const list = isEnglish() ? CANNON_BEATS_EN : CANNON_BEATS;
    const tpl = list[(questionIdx + levelId - 1) % list.length];
    return formatPirateText(a === 1 ? tpl.singular(b) : tpl.plural(a, b));
  }

  // src/storyGearEn.ts
  var GEAR_STORIES_EN = {
    // --- Josefine's Cosmetics ---
    j_feather_hat: {
      intro: "The red plume on Josefine\u2019s hat bobs proudly in the sea breeze \u2014 everyone spots the brave captain right away!",
      outro: "Josefine waves her Plumed Captain Hat in farewell, and everyone cheers for the proud captain!",
      promptPrefix: "With her feathered hat bobbing in the breeze, Josefine counts:",
      praise: "Your hat plume bobs with joy!",
      titleLine: "Ahoy! With my Plumed Captain Hat, Koko and I are ready for treasure!"
    },
    j_gold_hat: {
      intro: "Josefine\u2019s Golden Captain Hat flashes its ruby anchor in the light and impresses even the cheekiest sea creatures.",
      outro: "The ruby on Josefine\u2019s Golden Captain Hat sparkles in victory like a true royal treasure!",
      promptPrefix: "Her Golden Captain Hat gleams in the sun:",
      praise: "Your Golden Captain Hat sparkles!",
      titleLine: "Ahoy! With the Golden Captain Hat, Koko and I find every treasure!"
    },
    j_legend_crown: {
      intro: "The legendary Crown of the Seas sparkles atop Josefine\u2019s hat \u2014 all seven seas know her times-table legend!",
      outro: "Wearing the radiant Crown of the Seas, Josefine celebrates an unforgettable triumph!",
      promptPrefix: "The legendary Crown of the Seas shines bright:",
      praise: "Your Crown of the Seas shines!",
      titleLine: "Ahoy! With the Crown of the Seas, Koko and I are true legends!"
    },
    j_star_bandana: {
      intro: "Thanks to her Star Bandana, not a single strand blows in Josefine\u2019s eyes while the golden stars gleam bravely.",
      outro: "The little golden stars on Josefine\u2019s Star Bandana seem to glow even brighter with pride!",
      promptPrefix: "Her Star Bandana holds tight in the wind:",
      praise: "Your Star Bandana glitters!",
      titleLine: "Ahoy! With the Star Bandana, Koko and I sail into every adventure!"
    },
    j_red_cape: {
      intro: "Josefine\u2019s Red Pirate Cape billows heroically in the breeze and shields her from the salty spray.",
      outro: "With her red cape flying high, Josefine stands triumphantly at the bow like a true pirate hero!",
      promptPrefix: "Her red cape flutters bravely in the wind:",
      praise: "Your red cape flies with pride!",
      titleLine: "Ahoy! In my Red Pirate Cape, Koko and I are off on a treasure hunt!"
    },
    j_star_cape: {
      intro: "The glowing golden stars on Josefine\u2019s Starlight Cape shimmer mysteriously and give the whole crew courage.",
      outro: "In the evening glow, Josefine\u2019s Starlight Cape sparkles as brightly as the sky!",
      promptPrefix: "Her Starlight Cape shimmers in the light:",
      praise: "Your Starlight Cape glows!",
      titleLine: "Ahoy! In my Starlight Cape, Koko and I sail on magical adventures!"
    },
    j_rainbow_cape: {
      intro: "Everyone marvels at Josefine\u2019s fabled Rainbow Cape \u2014 nothing can go wrong today!",
      outro: "Josefine\u2019s Rainbow Cape shines in every color and crowns this wonderful victory!",
      promptPrefix: "Her Rainbow Cape gleams with luck:",
      praise: "Champion power in the Rainbow Cape!",
      titleLine: "Ahoy! In the legendary Rainbow Cape, Koko and I rule the waves!"
    },
    j_spyglass: {
      intro: "From far away, Josefine raises her Golden Spyglass and spots every reef and clue first!",
      outro: "Through her Golden Spyglass, Josefine already spots the next exciting adventure on the horizon!",
      promptPrefix: "Through her Golden Spyglass, Josefine spots it right away:",
      praise: "Eagle eyes with the Golden Spyglass!",
      titleLine: "Ahoy! With my Golden Spyglass, I already have the treasure in sight!"
    },
    j_glow_spyglass: {
      intro: "The sun crystal in Josefine\u2019s Glowing Spyglass pierces right through fog and shadow to reveal the treasure!",
      outro: "With one last golden flash, the Glowing Spyglass already points toward the next island!",
      promptPrefix: "Her Glowing Spyglass shines bright ahead:",
      praise: "Crystal clear with the Glowing Spyglass!",
      titleLine: "Ahoy! My Glowing Spyglass finds treasure even in thick fog!"
    },
    j_compass: {
      intro: "Josefine\u2019s Magic Compass hums softly in her hand and guides the crew safely through currents and mist.",
      outro: "The needle of the Magic Compass trembles happily \u2014 pointing straight toward the next hoard of gold!",
      promptPrefix: "The Magic Compass holds a steady course:",
      praise: "The Magic Compass points spot on!",
      titleLine: "Ahoy! Our Magic Compass leads Koko and me straight to the gold!"
    },
    j_compass_amulet: {
      intro: "Around Josefine\u2019s neck, the Compass Amulet glows warmly and points the right way even in dark passages.",
      outro: "The Compass Amulet shimmers in gold on Josefine\u2019s chest \u2014 a true lucky charm!",
      promptPrefix: "Her Compass Amulet glows warmly:",
      praise: "Your Compass Amulet guides you true!",
      titleLine: "Ahoy! With the Compass Amulet, Koko and I never lose our course!"
    },
    j_captain_scarf: {
      intro: "Snugly wrapped in her turquoise-and-gold Captain Scarf, Josefine braves the wind and cool sea spray.",
      outro: "Her Captain Scarf flutters cheerfully in the breeze as Josefine celebrates the victory!",
      promptPrefix: "Cozy and brave in her Captain Scarf:",
      praise: "Stylish and brave in the Captain Scarf!",
      titleLine: "Ahoy! With my Captain Scarf, Koko and I brave any wind!"
    },
    j_gold_boots: {
      intro: "In her stylish Captain Boots, Josefine keeps a steady footing even on rocking planks and slick stones!",
      outro: "Striding proudly in her Captain Boots, Josefine marches right up to the treasure chest!",
      promptPrefix: "Steady footing in her Captain Boots:",
      praise: "Sure steps in the Captain Boots!",
      titleLine: "Ahoy! In my Captain Boots, I\u2019m ready for any island!"
    },
    // --- Koko the Parrot's Cosmetics ---
    p_mini_hat: {
      intro: "Koko adjusts his cheeky Mini Pirate Hat and squawks happily: \u201CAll hands to the numbers!\u201D",
      outro: "Koko salutes proudly beneath his Mini Pirate Hat and flies a little victory loop!",
      promptPrefix: "Koko salutes under his Mini Pirate Hat:",
      praise: "Koko tips his Mini Pirate Hat!",
      titleLine: "Ahoy! Koko\u2019s wearing his Mini Pirate Hat \u2014 let\u2019s hunt for treasure!"
    },
    p_crown: {
      intro: "Wearing his sparkling Golden Crown, Koko struts along the rail like a tiny king cheering everyone on!",
      outro: "Koko bows majestically in his Golden Crown \u2014 a true Parrot King!",
      promptPrefix: "Koko gleams in his Golden Crown:",
      praise: "King Koko cheers with his crown!",
      titleLine: "Ahoy! King Koko in his Golden Crown and I are hunting for treasure!"
    },
    p_shell_crown: {
      intro: "Koko\u2019s shimmering Seashell Crown glitters in the sunlight and wins admiring looks from every sea creature.",
      outro: "The pearl in Koko\u2019s Seashell Crown sparkles as if it were part of the ocean treasure itself!",
      promptPrefix: "Koko\u2019s Seashell Crown shimmers brightly:",
      praise: "Koko\u2019s Seashell Crown sparkles with pride!",
      titleLine: "Ahoy! With Koko\u2019s Seashell Crown, we\u2019re true friends of the sea!"
    },
    p_scarf: {
      intro: "Koko\u2019s Polka-Dot Scarf flutters merrily in the breeze while the little parrot eagerly scouts ahead.",
      outro: "With his colorful scarf streaming behind him, Koko spins a joyful loop-the-loop above the mast!",
      promptPrefix: "Koko\u2019s colorful scarf flutters in the wind:",
      praise: "Koko flaps happily in his scarf!",
      titleLine: "Ahoy! Koko\u2019s got his Polka-Dot Scarf on \u2014 let\u2019s find the treasure!"
    },
    p_flower_lei: {
      intro: "Koko\u2019s fragrant Flower Garland spreads instant cheer and attracts curious island friends!",
      outro: "A few bright petals whirl off Koko\u2019s Flower Garland like real confetti through the air!",
      promptPrefix: "Koko\u2019s Flower Garland smells of the tropics:",
      praise: "Koko dances with his Flower Garland!",
      titleLine: "Ahoy! Koko brings tropical luck aboard with his Flower Garland!"
    },
    p_eyepatch: {
      intro: "Koko winks daringly from under his Mini Eyepatch \u2014 a real little sea dog!",
      outro: "Wearing his cool Mini Eyepatch, Koko squawks triumphantly: \u201CSquawk! Treasure secured!\u201D",
      promptPrefix: "Koko winks with his eyepatch:",
      praise: "Pirate Koko nods in approval!",
      titleLine: "Ahoy! Sea dog Koko with his eyepatch and I are ready to sail!"
    },
    p_coral_glasses: {
      intro: "Even in the brightest ocean spray, Koko keeps a crystal-clear view thanks to his golden sunglasses!",
      outro: "Koko adjusts his cool sunglasses and grins like a true adventure pro!",
      promptPrefix: "Koko keeps watch in his cool sunglasses:",
      praise: "Cool solve! Koko nods in his shades!",
      titleLine: "Ahoy! With Koko\u2019s cool sunglasses, we never miss a coin!"
    },
    p_gold_wings: {
      intro: "Koko\u2019s gold-and-turquoise Shimmer Wings sparkle high above the ship, showing Josefine the best route!",
      outro: "High in the sky, Koko\u2019s Shimmer Wings trace a glittering arc over the island!",
      promptPrefix: "Koko\u2019s Shimmer Wings glitter high above:",
      praise: "Koko\u2019s Shimmer Wings spray sparkles!",
      titleLine: "Ahoy! Koko\u2019s Shimmer Wings light our way to the treasure!"
    },
    p_rainbow_feathers: {
      intro: "With his magnificent Rainbow Feathers, Koko paints a bright trail across the sky and delights everyone!",
      outro: "All the animals applaud as Koko proudly spreads his colorful Rainbow Feathers!",
      promptPrefix: "Koko\u2019s Rainbow Feathers shine brightly:",
      praise: "Koko proudly fans his Rainbow Feathers!",
      titleLine: "Ahoy! With Koko\u2019s Rainbow Feathers, every voyage is a party!"
    },
    p_star_tail: {
      intro: "Like a tiny golden comet, Koko\u2019s Starry Tail streams ahead of the bow and lights the way!",
      outro: "Koko\u2019s Starry Tail leaves a sparkling glitter trail across the entire harbor!",
      promptPrefix: "Koko\u2019s Starry Tail sparkles ahead:",
      praise: "Koko\u2019s Starry Tail sparks with joy!",
      titleLine: "Ahoy! Koko\u2019s Starry Tail lights us through every adventure!"
    },
    // --- Ship Upgrades ---
    ship_2: {
      intro: "Powered up with crisp apples from the full Supply Crate on deck, the crew dives into the adventure!",
      outro: "To celebrate the win, Josefine and Koko share a crisp apple from the Supply Crate!",
      promptPrefix: "Fueled up from the Supply Crate:",
      praise: "Supply-crate power on deck!",
      titleLine: "Ahoy! Our ship is stocked and ready \u2014 will you help Koko and me?"
    },
    ship_3: {
      intro: "With the sturdy Wooden Oars, the ship glides effortlessly even through narrow channels and calm bays!",
      outro: "With strong strokes of the Wooden Oars, the ship lands smoothly right on the beach!",
      promptPrefix: "The strong Wooden Oars pull smoothly:",
      praise: "Full power on the Wooden Oars!",
      titleLine: "Ahoy! With our Wooden Oars, we can reach every secret cove!"
    },
    ship_4: {
      intro: "The colorful Turbo Sailcloth billows full in the wind and sends the ship flying across the waves!",
      outro: "With its Turbo Sailcloth snapping proudly, Josefine\u2019s ship zooms across the finish like lightning!",
      promptPrefix: "The Turbo Sailcloth picks up great speed:",
      praise: "The Turbo Sailcloth zooms ahead!",
      titleLine: "Ahoy! With our Turbo Sailcloth, we fly across the waves!"
    },
    ship_5: {
      intro: "On the quarterdeck glows the ship\u2019s Gold Compass, keeping the vessel locked on the fastest course.",
      outro: "The ship\u2019s Gold Compass didn\u2019t hesitate once \u2014 a pinpoint landing right on target!",
      promptPrefix: "The ship\u2019s Gold Compass holds true:",
      praise: "Exact course with the Gold Compass!",
      titleLine: "Ahoy! Our Gold Compass knows the way to every treasure!"
    },
    ship_6: {
      intro: "The reinforced mahogany planks along the hull shrug off every wild wave and sharp reef!",
      outro: "Not a single scratch! The sturdy ship planks carried the crew safely through it all.",
      promptPrefix: "The sturdy ship planks brave the waves:",
      praise: "Strong as our ship planks!",
      titleLine: "Ahoy! With our sturdy planks, no wave can stop us!"
    },
    ship_7: {
      intro: "The Old Sea Chart lies unrolled at the stern, revealing every secret shortcut to Josefine!",
      outro: "Josefine proudly marks another golden X on the Old Sea Chart at the stern!",
      promptPrefix: "A peek at the Old Sea Chart helps:",
      praise: "Just like on the Old Sea Chart!",
      titleLine: "Ahoy! With our Old Sea Chart, we discover hidden islands!"
    },
    ship_8: {
      intro: "High up in the new crow\u2019s nest with the Brass Spyglass, the crew keeps every rock and ship in sight!",
      outro: "From the tall crow\u2019s nest, Koko calls down happily: \u201CLand and treasure ahead, Captain!\u201D",
      promptPrefix: "Spotted from the high crow\u2019s nest:",
      praise: "Great view from the crow\u2019s nest!",
      titleLine: "Ahoy! From our new crow\u2019s nest, we can already see Treasure Isle!"
    },
    ship_9: {
      intro: "The warm glowing Storm Lanterns at bow and stern bathe even dark clouds and cliffs in golden light!",
      outro: "In the cozy glow of the Storm Lanterns, the captured gold shines twice as bright!",
      promptPrefix: "In the warm glow of the Storm Lanterns:",
      praise: "Bright as our Storm Lanterns!",
      titleLine: "Ahoy! With our Storm Lanterns, the ship shines across the sea!"
    },
    ship_10: {
      intro: "With golden bow trim and the heavy Iron Anchor, the proud flagship glides majestically through the current!",
      outro: "With a mighty splash, the heavy Iron Anchor drops \u2014 a fitting triumph for the proudest ship on the seas!",
      promptPrefix: "Golden bow trim slicing through the waves:",
      praise: "Rock-solid as your Iron Anchor!",
      titleLine: "Ahoy! Our proud flagship is complete \u2014 let\u2019s set sail for adventure!"
    }
  };

  // src/storyGear.ts
  var GEAR_STORIES = {
    // --- Josefine's Cosmetics ---
    j_feather_hat: {
      key: "j_feather_hat",
      category: "josefine",
      tags: ["wind", "race", "captain", "harbor"],
      intro: "Die rote Prunkfeder an Josefines Hut wippt stolz im Seewind \u2013 jeder erkennt sofort die mutige Kapit\xE4nin!",
      outro: "Zum Abschied schwenkt Josefine ihren Prunk-Federhut, und alle jubeln der stolzen Kapit\xE4nin zu!",
      promptPrefix: "Mit wehender Prunkfeder am Hut z\xE4hlt Josefine mit:",
      praise: "Deine Prunkfeder wippt vor Freude!",
      titleLine: "Ahoi! Mit meinem Prunk-Federhut sind Koko und ich bereit zur Schatzsuche!"
    },
    j_gold_hat: {
      key: "j_gold_hat",
      category: "josefine",
      tags: ["treasure", "captain", "cave", "finale"],
      intro: "Josefines Gold-Kapit\xE4nshut blitzt mit seinem Rubin-Anker im Licht und beeindruckt selbst die frechsten Meeresbewohner.",
      outro: "Der Rubin an Josefines Gold-Kapit\xE4nshut funkelt im Siegeslicht wie ein echter K\xF6nigsschatz!",
      promptPrefix: "Ihr Gold-Kapit\xE4nshut gl\xE4nzt in der Sonne:",
      praise: "Dein Gold-Kapit\xE4nshut funkelt!",
      titleLine: "Ahoi! Mit dem Gold-Kapit\xE4nshut finden Koko und ich jeden Schatz!"
    },
    j_legend_crown: {
      key: "j_legend_crown",
      category: "josefine",
      tags: ["treasure", "captain", "finale", "night"],
      intro: "Die legend\xE4re Kronenschatz-Krone funkelt auf Josefines Hut \u2013 alle sieben Meere kennen ihre Einmaleins-Legende!",
      outro: "Mit strahlender Kronenschatz-Krone feiert Josefine einen unvergesslichen Triumph!",
      promptPrefix: "Die legend\xE4re Kronenschatz-Krone leuchtet hell:",
      praise: "Deine Kronenschatz-Krone strahlt!",
      titleLine: "Ahoi! Mit der Kronenschatz-Krone sind Koko und ich wahre Legenden!"
    },
    j_star_bandana: {
      key: "j_star_bandana",
      category: "josefine",
      tags: ["wind", "storm", "night", "race"],
      intro: "Dank ihres Sternen-Bandanas flattert Josefine keine Str\xE4hne ins Gesicht, w\xE4hrend die Goldsterne mutig funkeln.",
      outro: "Die kleinen Goldsterne auf Josefines Sternen-Bandana scheinen vor Stolz noch heller zu leuchten!",
      promptPrefix: "Das Sternen-Bandana sitzt fest im Wind:",
      praise: "Dein Sternen-Bandana glitzert!",
      titleLine: "Ahoi! Mit dem Sternen-Bandana segeln Koko und ich jedem Abenteuer entgegen!"
    },
    j_red_cape: {
      key: "j_red_cape",
      category: "josefine",
      tags: ["storm", "wind", "race", "captain"],
      intro: "Josefines roter Umhang weht heldenhaft im Fahrtwind und h\xE4lt die salzige Gischt von ihr fern.",
      outro: "Mit fliegendem rotem Umhang steht Josefine triumphierend am Bug \u2013 wie eine echte Piratenheldin!",
      promptPrefix: "Ihr roter Umhang flattert mutig im Wind:",
      praise: "Dein roter Umhang weht stolz!",
      titleLine: "Ahoi! Im roten Piratenumhang gehen Koko und ich auf Schatzsuche!"
    },
    j_star_cape: {
      key: "j_star_cape",
      category: "josefine",
      tags: ["night", "cave", "lighthouse", "finale"],
      intro: "Die leuchtenden Goldsterne auf Josefines Sternen-Umhang schimmern geheimnisvoll und machen der ganzen Crew Mut.",
      outro: "Im Abendglanz funkelt Josefines Sternen-Umhang mit dem Himmel um die Wette!",
      promptPrefix: "Ihr Sternen-Umhang schimmert im Licht:",
      praise: "Dein Sternen-Umhang leuchtet!",
      titleLine: "Ahoi! Im Sternen-Umhang erleben Koko und ich magische Abenteuer!"
    },
    j_rainbow_cape: {
      key: "j_rainbow_cape",
      category: "josefine",
      tags: ["treasure", "finale", "jungle", "captain"],
      intro: "Alle staunen \xFCber Josefines sagenhaften Regenbogen-Umhang \u2013 damit kann heute gar nichts schiefgehen!",
      outro: "Josefines Regenbogen-Umhang leuchtet in allen Farben und kr\xF6nt diesen wunderbaren Sieg!",
      promptPrefix: "Der Regenbogen-Umhang gl\xE4nzt vor Gl\xFCck:",
      praise: "Champions-Power im Regenbogen-Umhang!",
      titleLine: "Ahoi! Im legend\xE4ren Regenbogen-Umhang erobern Koko und ich die Meere!"
    },
    j_spyglass: {
      key: "j_spyglass",
      category: "josefine",
      tags: ["lookout", "reef", "harbor", "fog"],
      intro: "Schon aus weiter Ferne hebt Josefine ihr Gold-Fernrohr ans Auge und ersp\xE4ht jedes Riff und jeden Hinweis zuerst!",
      outro: "Durch ihr Gold-Fernrohr entdeckt Josefine bereits am Horizont das n\xE4chste spannende Abenteuer!",
      promptPrefix: "Durch ihr Gold-Fernrohr sieht Josefine es sofort:",
      praise: "Adlerblick mit dem Gold-Fernrohr!",
      titleLine: "Ahoi! Mit dem Gold-Fernrohr habe ich den Schatz schon im Blick!"
    },
    j_glow_spyglass: {
      key: "j_glow_spyglass",
      category: "josefine",
      tags: ["lookout", "fog", "night", "cave", "lighthouse"],
      intro: "Der Sonnenkristall in Josefines Leucht-Fernrohr durchdringt selbst Nebel und Schatten und zeigt den Schatz glasklar!",
      outro: "Mit einem letzten goldenen Aufblitzen weist das Leucht-Fernrohr schon Richtung n\xE4chster Insel!",
      promptPrefix: "Das Leucht-Fernrohr strahlt hell voraus:",
      praise: "Glasklar mit dem Leucht-Fernrohr!",
      titleLine: "Ahoi! Mein Leucht-Fernrohr findet Sch\xE4tze selbst im Nebel!"
    },
    j_compass: {
      key: "j_compass",
      category: "josefine",
      tags: ["fog", "race", "treasure", "reef", "jungle"],
      intro: "Josefines Zauber-Kompass surrt leise in ihrer Hand und lenkt die Crew sicher durch Str\xF6mung und Nebel.",
      outro: "Die Nadel des Zauber-Kompasses zittert fr\xF6hlich \u2013 genau dorthin, wo das n\xE4chste Gold wartet!",
      promptPrefix: "Der Zauber-Kompass weist sicher den Kurs:",
      praise: "Der Zauber-Kompass zeigt genau richtig!",
      titleLine: "Ahoi! Unser Zauber-Kompass f\xFChrt Koko und mich direkt zum Gold!"
    },
    j_compass_amulet: {
      key: "j_compass_amulet",
      category: "josefine",
      tags: ["fog", "cave", "night", "treasure"],
      intro: "An Josefines Hals gl\xFCht der Kompass-Anh\xE4nger warm auf und zeigt selbst in dunklen Passagen die richtige Richtung.",
      outro: "Der Kompass-Anh\xE4nger schimmert golden auf Josefines Brust \u2013 ein echtes Gl\xFCckszeichen!",
      promptPrefix: "Der Kompass-Anh\xE4nger leuchtet warm auf:",
      praise: "Dein Kompass-Anh\xE4nger f\xFChrt dich sicher!",
      titleLine: "Ahoi! Mit dem Kompass-Anh\xE4nger verlieren Koko und ich nie den Kurs!"
    },
    j_captain_scarf: {
      key: "j_captain_scarf",
      category: "josefine",
      tags: ["storm", "wind", "harbor", "race"],
      intro: "Gut eingewickelt in ihren t\xFCrkis-goldenen Kapit\xE4ns-Schal trotzt Josefine Wind und k\xFChler Gischt.",
      outro: "Ihr Kapit\xE4ns-Schal flattert fr\xF6hlich in der Brise, w\xE4hrend Josefine den Sieg feiert!",
      promptPrefix: "Gut gesch\xFCtzt im Kapit\xE4ns-Schal:",
      praise: "Schick und mutig im Kapit\xE4ns-Schal!",
      titleLine: "Ahoi! Mit meinem Kapit\xE4ns-Schal trotzen Koko und ich jedem Wind!"
    },
    j_gold_boots: {
      key: "j_gold_boots",
      category: "josefine",
      tags: ["storm", "jungle", "reef", "cave"],
      intro: "In ihren schicken Kapit\xE4ns-Stiefeln hat Josefine selbst auf schwankenden Planken und glatten Steinen sicheren Halt!",
      outro: "Mit stolzem Schritt in ihren Kapit\xE4ns-Stiefeln spaziert Josefine direkt zur Schatztruhe!",
      promptPrefix: "Fester Stand in den Kapit\xE4ns-Stiefeln:",
      praise: "Sichere Schritte in den Kapit\xE4ns-Stiefeln!",
      titleLine: "Ahoi! In meinen Kapit\xE4ns-Stiefeln bin ich f\xFCr jede Insel ger\xFCstet!"
    },
    // --- Koko the Parrot's Cosmetics ---
    p_mini_hat: {
      key: "p_mini_hat",
      category: "parrot",
      tags: ["captain", "harbor", "race"],
      intro: "Koko r\xFCckt seinen frechen Mini-Piratenhut zurecht und kr\xE4chzt vergn\xFCgt: \u201EAlle Mann an die Zahlen!\u201C",
      outro: "Koko salutiert stolz unter seinem Mini-Piratenhut und vollf\xFChrt eine kleine Siegesrunde!",
      promptPrefix: "Koko salutiert unter seinem Mini-Piratenhut:",
      praise: "Koko l\xFCftet stolz seinen Mini-Piratenhut!",
      titleLine: "Ahoi! Koko tr\xE4gt seinen Mini-Piratenhut \u2013 auf zur Schatzsuche!"
    },
    p_crown: {
      key: "p_crown",
      category: "parrot",
      tags: ["treasure", "jungle", "finale", "captain"],
      intro: "Mit seiner funkelnden goldenen Krone stolziert Koko wie ein kleiner K\xF6nig \xFCber die Reling und feuert alle an!",
      outro: "Koko verbeugt sich majest\xE4tisch mit seiner goldenen Krone \u2013 ein wahrer Papageien-K\xF6nig!",
      promptPrefix: "Koko blitzt mit seiner goldenen Krone:",
      praise: "K\xF6nig Koko jubelt mit seiner Krone!",
      titleLine: "Ahoi! K\xF6nig Koko mit seiner Goldkrone und ich suchen den Schatz!"
    },
    p_shell_crown: {
      key: "p_shell_crown",
      category: "parrot",
      tags: ["reef", "harbor", "treasure"],
      intro: "Kokos schimmernde Muschel-Krone glitzert im Sonnenlicht und sorgt bei allen Meerestieren f\xFCr bewundernde Blicke.",
      outro: "Die Perle in Kokos Muschel-Krone funkelt, als w\xE4re sie selbst ein Teil des Meeresschatzes!",
      promptPrefix: "Kokos Muschel-Krone schimmert hell:",
      praise: "Kokos Muschel-Krone funkelt vor Stolz!",
      titleLine: "Ahoi! Mit Kokos Muschel-Krone sind wir echte Freunde der Meere!"
    },
    p_scarf: {
      key: "p_scarf",
      category: "parrot",
      tags: ["wind", "storm", "race"],
      intro: "Kokos buntes Halstuch flattert munter im Fahrtwind, w\xE4hrend der kleine Papagei eifrig voraussp\xE4ht.",
      outro: "Mit wehendem buntem Halstuch dreht Koko einen fr\xF6hlichen Looping \xFCber dem Mast!",
      promptPrefix: "Kokos buntes Halstuch flattert im Wind:",
      praise: "Koko flattert fr\xF6hlich mit seinem Halstuch!",
      titleLine: "Ahoi! Koko hat sein buntes Halstuch um \u2013 auf zur Schatzsuche!"
    },
    p_flower_lei: {
      key: "p_flower_lei",
      category: "parrot",
      tags: ["jungle", "reef", "harbor"],
      intro: "Kokos duftende Bl\xFCten-Kette verbreitet sofort gute Laune und lockt neugierige Inselbewohner herbei!",
      outro: "Ein paar bunte Bl\xFCtenbl\xE4tter wirbeln von Kokos Bl\xFCten-Kette wie echtes Konfetti durch die Luft!",
      promptPrefix: "Kokos Bl\xFCten-Kette duftet nach Tropen:",
      praise: "Koko tanzt mit seiner Bl\xFCten-Kette!",
      titleLine: "Ahoi! Koko bringt mit seiner Bl\xFCten-Kette Tropen-Gl\xFCck an Bord!"
    },
    p_eyepatch: {
      key: "p_eyepatch",
      category: "parrot",
      tags: ["captain", "race", "harbor"],
      intro: "Koko zwinkert verwegen unter seiner Mini-Augenklappe hervor \u2013 ein echter kleiner Seeb\xE4r!",
      outro: "Mit seiner coolen Mini-Augenklappe kr\xE4chzt Koko siegessicher: \u201EKarr! Schatz gesichert!\u201C",
      promptPrefix: "Koko zwinkert mit seiner Augenklappe:",
      praise: "Pirat Koko nickt anerkennend!",
      titleLine: "Ahoi! Seeb\xE4r Koko mit Augenklappe und ich sind bereit!"
    },
    p_coral_glasses: {
      key: "p_coral_glasses",
      category: "parrot",
      tags: ["lookout", "reef", "race", "harbor"],
      intro: "Selbst in der hellen Meeresgischt beh\xE4lt Koko dank seiner goldenen Sonnenbrille den vollen Durchblick!",
      outro: "Koko schiebt seine coole Sonnenbrille zurecht und grinst wie ein echter Abenteuer-Profi!",
      promptPrefix: "Koko beh\xE4lt mit seiner Sonnenbrille den \xDCberblick:",
      praise: "Cool gel\xF6st! Koko nickt mit Sonnenbrille!",
      titleLine: "Ahoi! Mit Kokos cooler Sonnenbrille \xFCbersehen wir kein Gold!"
    },
    p_gold_wings: {
      key: "p_gold_wings",
      category: "parrot",
      tags: ["lookout", "treasure", "night", "cave"],
      intro: "Kokos gold-t\xFCrkise Schiller-Fl\xFCgel glitzern hoch \xFCber dem Schiff und zeigen Josefine den besten Weg!",
      outro: "Hoch am Himmel ziehen Kokos Schiller-Fl\xFCgel einen funkelnden Bogen \xFCber der Insel!",
      promptPrefix: "Kokos Schiller-Fl\xFCgel glitzern hoch oben:",
      praise: "Kokos Schiller-Fl\xFCgel spr\xFChen Glitzer!",
      titleLine: "Ahoi! Kokos Schiller-Fl\xFCgel leuchten uns den Weg zum Schatz!"
    },
    p_rainbow_feathers: {
      key: "p_rainbow_feathers",
      category: "parrot",
      tags: ["jungle", "wind", "finale", "treasure"],
      intro: "Mit seinen pr\xE4chtigen Regenbogen-Federn zieht Koko eine bunte Spur \xFCber den Himmel und begeistert alle!",
      outro: "Alle Tiere applaudieren, als Koko stolz seine bunten Regenbogen-Federn ausbreitet!",
      promptPrefix: "Kokos Regenbogen-Federn leuchten bunt:",
      praise: "Koko schl\xE4gt stolz die Regenbogen-Federn!",
      titleLine: "Ahoi! Mit Kokos Regenbogen-Federn wird jede Fahrt ein Fest!"
    },
    p_star_tail: {
      key: "p_star_tail",
      category: "parrot",
      tags: ["night", "fog", "cave", "lighthouse"],
      intro: "Wie ein kleiner goldener Komet zieht Kokos Sternen-Schweif vor dem Bug her und erhellt den Weg!",
      outro: "Kokos Sternen-Schweif hinterl\xE4sst eine funkelnde Glitzerspur \xFCber dem gesamten Hafen!",
      promptPrefix: "Kokos Sternen-Schweif glitzert voraus:",
      praise: "Kokos Sternen-Schweif funkt vor Freude!",
      titleLine: "Ahoi! Kokos Sternen-Schweif leuchtet uns durch jedes Abenteuer!"
    },
    // --- Ship Upgrades (purchasedCargo ids 2..10, keyed as ship_2 .. ship_10) ---
    ship_2: {
      key: "ship_2",
      category: "ship",
      tags: ["storm", "jungle", "harbor"],
      intro: "Gut gest\xE4rkt mit knackigen \xC4pfeln aus der vollen Proviantkiste an Deck packt die Crew das Abenteuer an!",
      outro: "Zur Feier des Sieges teilen Josefine und Koko sich einen knackigen Apfel aus der Proviantkiste!",
      promptPrefix: "Gut gest\xE4rkt aus der Proviantkiste:",
      praise: "Proviant-Power an Bord!",
      titleLine: "Ahoi! Unser Schiff ist voll beladen \u2013 hilfst du Koko und mir?"
    },
    ship_3: {
      key: "ship_3",
      category: "ship",
      tags: ["reef", "jungle", "race"],
      intro: "Mit den kr\xE4ftigen Holz-Rudern gleitet das Schiff selbst durch enge Kan\xE4le und ruhige Buchten ganz m\xFChelos!",
      outro: "Mit kr\xE4ftigen Schl\xE4gen der Holz-Ruder legt das Schiff perfekt am Strand an!",
      promptPrefix: "Die starken Holz-Ruder ziehen kraftvoll an:",
      praise: "Volle Kraft an den Holz-Rudern!",
      titleLine: "Ahoi! Mit unseren Holz-Rudern erreichen wir jede geheime Bucht!"
    },
    ship_4: {
      key: "ship_4",
      category: "ship",
      tags: ["wind", "race", "harbor", "finale"],
      intro: "Das bunte Turbo-Segeltuch bl\xE4ht sich prall im Wind und l\xE4sst das Schiff pfeilschnell \xFCber die Wellen fliegen!",
      outro: "Mit flatterndem Turbo-Segeltuch rauscht Josefines Schiff wie ein Blitz ins Ziel!",
      promptPrefix: "Das Turbo-Segeltuch gibt ordentlich Fahrt:",
      praise: "Das Turbo-Segeltuch saust voran!",
      titleLine: "Ahoi! Mit dem Turbo-Segeltuch fliegen wir \xFCber die Wellen!"
    },
    ship_5: {
      key: "ship_5",
      category: "ship",
      tags: ["fog", "race", "night", "lighthouse"],
      intro: "Auf dem Achterdeck leuchtet der Bord-Goldkompass und h\xE4lt das Schiff zielsicher auf dem schnellsten Kurs.",
      outro: "Der Bord-Goldkompass hat nicht einmal gez\xF6gert \u2013 Punktlandung genau am Ziel!",
      promptPrefix: "Der Bord-Goldkompass h\xE4lt sicher Kurs:",
      praise: "Exakter Kurs dank Bord-Goldkompass!",
      titleLine: "Ahoi! Unser Bord-Goldkompass kennt den Weg zu jedem Schatz!"
    },
    ship_6: {
      key: "ship_6",
      category: "ship",
      tags: ["storm", "reef", "cave"],
      intro: "Die verst\xE4rkten Mahagoni-Planken am Rumpf halten jeder wilden Welle und spitzen Klippe spielend stand!",
      outro: "Nicht ein einziger Kratzer! Die starken Schiffsplanken haben das Schiff sicher durch alles getragen.",
      promptPrefix: "Die starken Schiffsplanken trotzen den Wellen:",
      praise: "Stark wie unsere Schiffsplanken!",
      titleLine: "Ahoi! Mit unseren starken Planken h\xE4lt uns keine Welle auf!"
    },
    ship_7: {
      key: "ship_7",
      category: "ship",
      tags: ["jungle", "treasure", "cave", "lookout"],
      intro: "Die alte Seekarte am Heck liegt ausgerollt bereit und verr\xE4t Josefine jede geheime Abk\xFCrzung!",
      outro: "Josefine zeichnet stolz ein weiteres goldenes Kreuz auf die alte Seekarte am Heck!",
      promptPrefix: "Ein Blick auf die alte Seekarte hilft:",
      praise: "Genau wie auf der alten Seekarte!",
      titleLine: "Ahoi! Mit unserer alten Seekarte entdecken wir geheime Inseln!"
    },
    ship_8: {
      key: "ship_8",
      category: "ship",
      tags: ["lookout", "harbor", "reef", "fog"],
      intro: "Hoch oben im neuen Ausguck mit Messing-Fernrohr beh\xE4lt die Crew jeden Felsen und jedes Schiff im Blick!",
      outro: "Vom hohen Ausguck ruft Koko vergn\xFCgt herunter: \u201ELand und Schatz voraus, Kapit\xE4nin!\u201C",
      promptPrefix: "Vom hohen Schiffs-Ausguck entdeckt:",
      praise: "Perfekter \xDCberblick vom Ausguck!",
      titleLine: "Ahoi! Vom neuen Ausguck sehen wir schon die Schatzinseln!"
    },
    ship_9: {
      key: "ship_9",
      category: "ship",
      tags: ["night", "storm", "cave", "lighthouse", "fog"],
      intro: "Die warm gl\xFChenden Sturmlaternen an Bug und Heck tauchen selbst dunkle Wolken und Felsen in goldenes Licht!",
      outro: "Im gem\xFCtlichen Schein der Sturmlaternen glitzert das eroberte Gold doppelt so sch\xF6n!",
      promptPrefix: "Im warmen Schein der Sturmlaternen:",
      praise: "Hell wie unsere Sturmlaternen!",
      titleLine: "Ahoi! Mit unseren Sturmlaternen strahlt das Schiff \xFCber das Meer!"
    },
    ship_10: {
      key: "ship_10",
      category: "ship",
      tags: ["finale", "treasure", "storm", "harbor"],
      intro: "Mit goldener Bug-Zier und dem schweren Eisenanker gleitet das pr\xE4chtige Schiff majest\xE4tisch durch die Str\xF6mung!",
      outro: "Rasselnd f\xE4llt der schwere Eisenanker ins Wasser \u2013 ein w\xFCrdiger Triumph f\xFCr das stolzeste Schiff der Meere!",
      promptPrefix: "Goldene Bug-Zier voraus durch die Wellen:",
      praise: "Felsenfest wie euer Eisenanker!",
      titleLine: "Ahoi! Unser stolzes Flaggschiff ist komplett \u2013 auf ins Abenteuer!"
    }
  };
  var LEVEL_TAGS = {
    1: ["lookout", "reef", "captain"],
    2: ["storm", "wind", "reef"],
    3: ["jungle", "reef", "captain"],
    4: ["lighthouse", "night", "lookout"],
    5: ["race", "fog", "wind"],
    6: ["cave", "night", "treasure"],
    7: ["jungle", "treasure", "captain"],
    8: ["harbor", "lookout", "storm"],
    9: ["storm", "night", "cave"],
    10: ["finale", "treasure", "captain"],
    11: ["finale", "treasure", "night", "captain"]
  };
  var BONUS_LEVEL_TAGS = {
    1: ["reef", "lookout", "wind"],
    2: ["reef", "treasure", "captain"],
    3: ["race", "wind", "harbor"],
    4: ["lighthouse", "night", "lookout"],
    5: ["wind", "race", "captain"],
    6: ["reef", "cave", "treasure"],
    7: ["jungle", "captain", "treasure"],
    8: ["fog", "night", "lookout"],
    9: ["cave", "night", "treasure"],
    10: ["finale", "treasure", "wind"],
    11: ["finale", "treasure", "night", "captain"]
  };
  function localizeGearEntry(entry) {
    if (!isEnglish()) return entry;
    const tr = GEAR_STORIES_EN[entry.key];
    if (!tr) return entry;
    return {
      ...entry,
      intro: tr.intro,
      outro: tr.outro,
      promptPrefix: tr.promptPrefix,
      praise: tr.praise,
      titleLine: tr.titleLine
    };
  }
  function getActiveGearEntries(equippedCosmetics, purchasedCargo) {
    const entries = [];
    if (equippedCosmetics) {
      for (const id of Object.values(equippedCosmetics)) {
        if (id && GEAR_STORIES[id]) {
          entries.push(localizeGearEntry(GEAR_STORIES[id]));
        }
      }
    }
    if (purchasedCargo && purchasedCargo.length > 0) {
      const sortedCargo = [...purchasedCargo].sort((a, b) => b - a);
      for (const cargoId of sortedCargo) {
        const key = `ship_${cargoId}`;
        if (GEAR_STORIES[key]) {
          entries.push(localizeGearEntry(GEAR_STORIES[key]));
        }
      }
    }
    return entries;
  }
  function pickBestGearEntry(entries, levelId, mode, avoidKey, preferCategory) {
    if (entries.length === 0) return null;
    const tags = mode === "bonus" ? BONUS_LEVEL_TAGS[levelId] ?? [] : mode === "cannon" ? ["night", "storm", "fog", "lookout", "captain"] : LEVEL_TAGS[levelId] ?? [];
    let best = null;
    let bestScore = -999;
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      let score = 0;
      if (avoidKey && e.key === avoidKey) {
        score -= 50;
      }
      if (preferCategory && e.category === preferCategory) {
        score += 8;
      }
      for (let tIdx = 0; tIdx < tags.length; tIdx++) {
        if (e.tags.includes(tags[tIdx])) {
          score += 10 - tIdx * 2;
        }
      }
      if ((i + levelId) % entries.length === 0) {
        score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        best = e;
      }
    }
    return best;
  }
  function buildGearEnrichedIntro(baseIntro, levelId, mode, equippedCosmetics, purchasedCargo) {
    const formattedBase = formatPirateText(baseIntro);
    const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
    if (entries.length === 0) {
      return { text: formattedBase };
    }
    const hasCharacterCosmetic = entries.some((e) => e.category !== "ship");
    const preferCat = hasCharacterCosmetic ? levelId % 2 === 0 && entries.some((e) => e.category === "parrot") ? "parrot" : "josefine" : "ship";
    const picked = pickBestGearEntry(entries, levelId, mode, void 0, preferCat);
    if (!picked) {
      return { text: formattedBase };
    }
    return {
      text: `${formattedBase}
${formatPirateText(picked.intro)}`,
      usedKey: picked.key
    };
  }
  function buildGearEnrichedOutro(baseOutro, levelId, mode, equippedCosmetics, purchasedCargo, avoidKey) {
    const formattedBase = formatPirateText(baseOutro);
    const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
    if (entries.length === 0) {
      return formattedBase;
    }
    const avoidEntry = avoidKey ? GEAR_STORIES[avoidKey] : void 0;
    let preferCat;
    if (avoidEntry?.category === "josefine") {
      preferCat = entries.some((e) => e.category === "parrot") ? "parrot" : entries.some((e) => e.category === "ship") ? "ship" : void 0;
    } else if (avoidEntry?.category === "parrot") {
      preferCat = entries.some((e) => e.category === "ship") ? "ship" : entries.some((e) => e.category === "josefine") ? "josefine" : void 0;
    } else if (avoidEntry?.category === "ship") {
      preferCat = entries.some((e) => e.category === "josefine") ? "josefine" : entries.some((e) => e.category === "parrot") ? "parrot" : void 0;
    }
    const picked = pickBestGearEntry(entries, levelId, mode, avoidKey, preferCat);
    if (!picked) {
      return formattedBase;
    }
    return `${formattedBase}
${formatPirateText(picked.outro)}`;
  }
  function decorateStoryPromptWithGear(basePrompt, levelId, mode, questionIdx, equippedCosmetics, purchasedCargo) {
    const formattedBase = formatPirateText(basePrompt);
    if (questionIdx % 3 !== 0) {
      return formattedBase;
    }
    const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
    if (entries.length === 0) {
      return formattedBase;
    }
    const beatSlot = Math.floor(questionIdx / 3);
    const desiredOrder = ["josefine", "parrot", "ship"];
    const preferredCat = desiredOrder[beatSlot % desiredOrder.length];
    const catMatches = entries.filter((e) => e.category === preferredCat);
    const pool = catMatches.length > 0 ? catMatches : entries;
    const picked = pickBestGearEntry(pool, levelId + beatSlot, mode) ?? pool[(levelId + beatSlot) % pool.length];
    if (!picked) {
      return formattedBase;
    }
    let cleanPrompt = formattedBase;
    if (mode === "lock") {
      cleanPrompt = formattedBase.replace(
        /^(Zahlenschloss-Code:|Riegel knacken!|Geheimzahl gefragt:|Lock code:|Crack the bolt!|Secret number:)\s*/u,
        ""
      );
    }
    return `${formatPirateText(picked.promptPrefix)} ${cleanPrompt}`;
  }
  function getGearPraiseRemark(questionIdx, equippedCosmetics, purchasedCargo) {
    if (questionIdx % 2 === 0) {
      return null;
    }
    const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
    if (entries.length === 0) {
      return null;
    }
    const picked = entries[Math.floor(questionIdx / 2) % entries.length];
    return picked?.praise ? formatPirateText(picked.praise) : null;
  }
  function getGearTitleGreeting(equippedCosmetics, purchasedCargo) {
    const entries = getActiveGearEntries(equippedCosmetics, purchasedCargo);
    if (entries.length === 0) {
      return formatPirateText(
        t(
          "Ahoi! Ich bin Kapit\xE4nin Josefine!\nHilfst du Koko und mir bei der Schatzsuche?",
          "Ahoy! I\u2019m Captain Josefine!\nWill you help Koko and me hunt for treasure?"
        )
      );
    }
    const best = entries.find((e) => e.category !== "ship") ?? entries[0];
    return formatPirateText(best.titleLine);
  }

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser6.default.Scene {
    bg;
    pathGfx;
    titlePill;
    titleText;
    subtitleText;
    backBtn;
    logbookBtn;
    shopSceneBtn;
    certificatesBtn;
    profileBtn;
    pikoFlightsBtn;
    treasureVaultBtn;
    pendingVaultTab = null;
    coinBadge;
    audioControls;
    nodes = [];
    // Harbor Cargo / Story Bottom Bar
    harborContainer;
    harborBg;
    harborIcon;
    harborJosefine;
    harborTitleText;
    harborDescText;
    harborActionBtn;
    harborActionMode = "none";
    harborTargetLevel = 1;
    // Cargo Purchase Modal
    shopContainer;
    shopScrim;
    shopPanel;
    shopTitle;
    shopIcon;
    shopShipPreview;
    shopItemName;
    shopItemDesc;
    shopStatusText;
    shopConfirmBtn;
    shopCloseBtn;
    shopTargetLevelId = 2;
    shopOpen = false;
    // Story Logbook Modal
    logContainer;
    logScrim;
    logPanel;
    logHeader;
    logJosefine;
    logModeBtn;
    logSpeakBtn;
    logChapterTitle;
    logBodyText;
    logPageText;
    logPrevBtn;
    logNextBtn;
    logCloseBtn;
    logOpen = false;
    logPageIdx = 0;
    logTab = "main";
    // Mode Choice Modal (Fässer vs. Zahlenschloss + Kanonen-Fahrt + Bonus-Insel strip)
    modeContainer;
    modeScrim;
    modePanel;
    modeHeaderText;
    modeSubtitleText;
    modeChoiceCardBg;
    modeChoiceIcon;
    modeChoiceTitle;
    modeChoiceDesc;
    modeChoiceStars;
    modeChoiceBtn;
    modeChoiceZone;
    modeLockCardBg;
    modeLockIcon;
    modeLockBadgeBg;
    modeLockBadgeText;
    modeLockTitle;
    modeLockDesc;
    modeLockStars;
    modeLockBtn;
    modeLockZone;
    modeCannonBarBg;
    modeCannonIcon;
    modeCannonTitle;
    modeCannonDesc;
    modeCannonBtn;
    modeCannonZone;
    modeBonusBarBg;
    modeBonusIcon;
    modeBonusTitle;
    modeBonusDesc;
    modeBonusBtn;
    modeBonusZone;
    modeCloseBtn;
    modeOpen = false;
    modeTargetLevelId = 1;
    // Bonus-Insel Difficulty & Coin Wager Modal
    bonusSetupContainer;
    bonusSetupScrim;
    bonusSetupPanel;
    bonusSetupHeader;
    bonusSetupSubtitle;
    bonusSetupGoldBg;
    bonusSetupGoldCoin;
    bonusSetupGoldText;
    bonusTierCards = [];
    bonusSetupSummaryBg;
    bonusSetupSummaryText;
    bonusSetupStartBtn;
    bonusSetupBackBtn;
    bonusSetupOpen = false;
    bonusSetupLevelId = 1;
    selectedBonusDifficulty = "easy";
    pendingBonusModalLevelId = null;
    // Mysterious Message-in-a-Bottle ("Geheime Flaschenpost") on open ocean
    bottleContainer;
    bottleRippleGfx;
    bottleGlowGfx;
    bottleBobGroup;
    bottleSprite;
    bottleSparkles = [];
    bottleTagBg;
    bottleTagText;
    bottleHitZone;
    bottleVisible = false;
    bottleSpotIndex = 0;
    bottleSpawnTimer;
    bottleCandidates = [];
    // Flaschenpost Modal
    bottleModalContainer;
    bottleScrim;
    bottlePanel;
    bottleHeaderText;
    bottleSubtitleText;
    bottleJosefine;
    bottleArtSprite;
    bottleSpeakBtn;
    bottleBodyText;
    bottleEqBg;
    bottleEqText;
    bottleAnswerBtns = [];
    bottleAnswerValues = [0, 0, 0, 0];
    bottleRewardBg;
    bottleRewardCoin;
    bottleRewardText;
    bottleActionBtn;
    bottleOpen = false;
    bottleAnswered = false;
    bottleEncounter = null;
    toastContainer;
    toastBg;
    toastText;
    toastTimer;
    transitionStarted = false;
    constructor() {
      super({ key: "MapScene" });
    }
    init(data) {
      this.transitionStarted = false;
      this.shopOpen = false;
      this.logOpen = false;
      this.modeOpen = false;
      this.bonusSetupOpen = false;
      this.selectedBonusDifficulty = "easy";
      this.bonusTierCards = [];
      this.pendingBonusModalLevelId = data?.openBonusForLevel ?? null;
      this.pendingVaultTab = data?.openVaultTab ?? null;
      this.bottleOpen = false;
      this.bottleAnswered = false;
      this.bottleVisible = false;
      this.bottleEncounter = null;
      this.bottleSparkles = [];
      this.bottleAnswerBtns = [];
      this.bottleCandidates = [];
      this.logTab = "main";
      this.nodes = [];
      gameState.recomputeUnlockedLevel();
      gameState.snapshot.screen = "map";
      gameState.snapshot.bottleAvailable = false;
      gameState.snapshot.bottleModalOpen = false;
      gameState.syncSnapshotMeta();
    }
    create() {
      this.bg = this.add.image(0, 0, "treasure_map").setOrigin(0.5).setDepth(0);
      this.pathGfx = this.add.graphics().setDepth(2);
      this.titlePill = this.add.graphics().setDepth(15);
      this.titleText = this.add.text(0, 0, t("SCHATZKARTE", "TREASURE MAP"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 6
      }).setOrigin(0.5).setDepth(16);
      this.subtitleText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: "#fef3c7",
        fontStyle: "bold"
      }).setOrigin(0.5).setDepth(16);
      this.backBtn = createPirateButton(
        this,
        0,
        0,
        78,
        44,
        t("Start", "Home"),
        () => {
          if (this.isAnyModalOpen()) return;
          this.transitionStarted = true;
          this.scene.start("TitleScene");
        },
        {
          fillColor: 14251782,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 25
        }
      );
      this.logbookBtn = createPirateButton(
        this,
        0,
        0,
        94,
        44,
        t("Logbuch", "Logbook"),
        () => {
          if (this.isAnyModalOpen()) {
            return;
          }
          this.openLogbook();
        },
        {
          fillColor: 165063,
          highlightColor: 8246268,
          borderColor: 805486,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 25
        }
      );
      this.shopSceneBtn = createPirateButton(
        this,
        0,
        0,
        82,
        44,
        t("Laden", "Shop"),
        () => {
          if (this.isAnyModalOpen()) return;
          this.transitionStarted = true;
          this.scene.start("ShopScene", { returnTo: "MapScene" });
        },
        {
          fillColor: 14753096,
          highlightColor: 16622767,
          borderColor: 8917815,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 25
        }
      );
      this.certificatesBtn = createPirateButton(
        this,
        0,
        0,
        104,
        44,
        t("Urkunden", "Awards"),
        () => {
          if (this.isAnyModalOpen()) return;
          openCertificatesModal({
            onClickSfx: () => audioManager.playSfx(this, "sfx_click", 0.6),
            onSaveSfx: () => audioManager.playSfx(this, "sfx_fanfare", 0.65)
          });
        },
        {
          fillColor: 8141549,
          highlightColor: 12891645,
          borderColor: 4988309,
          textColor: "#fef08a",
          fontSize: 18,
          depth: 25
        }
      );
      this.profileBtn = createProfileButton(this, 0, 0, 25, () => {
        if (this.isAnyModalOpen()) return;
        openProfileModal({
          onChanged: () => this.refreshFromProfile()
        });
      });
      this.pikoFlightsBtn = createPirateButton(
        this,
        0,
        0,
        138,
        44,
        t("Piko-Fl\xFCge", "Piko Flights"),
        () => {
          if (this.isAnyModalOpen()) return;
          this.openPikoVaultModal("missions");
        },
        {
          fillColor: 1096065,
          highlightColor: 7268279,
          borderColor: 413243,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 25
        }
      );
      this.treasureVaultBtn = createPirateButton(
        this,
        0,
        0,
        146,
        44,
        this.getVaultButtonLabel(),
        () => {
          if (this.isAnyModalOpen()) return;
          this.openPikoVaultModal("vault");
        },
        {
          fillColor: 16096779,
          highlightColor: 16707722,
          borderColor: 7877903,
          textColor: "#451a03",
          fontSize: 17,
          depth: 25
        }
      );
      this.coinBadge = createCoinBadge(this, 0, 0, 25);
      this.audioControls = createAudioControls(this, 0, 0, 25, {
        onTtsToggle: (enabled) => {
          if (enabled && this.logOpen) {
            ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
          } else if (enabled && this.bottleOpen && this.bottleEncounter?.kind === "riddle" && !this.bottleAnswered) {
            ttsManager.speak(
              formatEquationForSpeech(
                this.bottleEncounter.a,
                this.bottleEncounter.b,
                void 0,
                this.bottleEncounter.operation
              )
            );
          }
        }
      });
      this.createNodes();
      this.createMessageBottle();
      this.createHarborBar();
      this.createShopModal();
      this.createLogbookModal();
      this.createModeModal();
      this.createBonusSetupModal();
      this.createBottleModal();
      this.toastContainer = this.add.container(0, 0).setDepth(60).setAlpha(0);
      this.toastBg = this.add.graphics();
      this.toastText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "16px",
        color: "#ffffff",
        fontStyle: "bold",
        align: "center",
        wordWrap: { width: 340 }
      }).setOrigin(0.5);
      this.toastContainer.add([this.toastBg, this.toastText]);
      this.refreshMapState();
      const onResize = (size) => {
        this.applyLayout(size.width, size.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        this.bottleSpawnTimer?.remove();
        this.bottleSpawnTimer = void 0;
        gameState.snapshot.bottleAvailable = false;
        gameState.snapshot.bottleModalOpen = false;
        closeProfileModal();
        closeCertificatesModal();
        closeTreasureVault();
        closeInfoModal();
        ttsManager.stop();
      });
      this.applyLayout(this.scale.width, this.scale.height);
      this.scheduleNextBottle();
      audioManager.setContext(this, "map");
      if (this.pendingBonusModalLevelId !== null) {
        const targetId = this.pendingBonusModalLevelId;
        this.pendingBonusModalLevelId = null;
        this.openBonusSetupModal(targetId);
      } else if (this.pendingVaultTab !== null) {
        const tab = this.pendingVaultTab;
        this.pendingVaultTab = null;
        this.openPikoVaultModal(tab);
      }
    }
    getVaultButtonLabel() {
      const found = gameState.getFoundTreasuresCount();
      return t(`Sch\xE4tze (${found}/8)`, `Vault (${found}/8)`);
    }
    openPikoVaultModal(tab) {
      openTreasureVault({
        initialTab: tab,
        onStartMission: (missionId) => {
          this.transitionStarted = true;
          this.scene.start("DivisionPlayScene", { missionId });
        },
        onCoinsChanged: () => {
          this.coinBadge.setCoins(gameState.save.totalCoins);
          this.treasureVaultBtn.setLabel(this.getVaultButtonLabel());
          this.refreshMapState();
        },
        onClickSfx: () => audioManager.playSfx(this, "sfx_click", 0.6),
        onPurchaseSfx: () => audioManager.playSfx(this, "sfx_purchase", 0.8),
        onErrorSfx: () => audioManager.playSfx(this, "sfx_wrong", 0.5)
      });
    }
    isAnyModalOpen() {
      return this.transitionStarted || this.shopOpen || this.logOpen || this.modeOpen || this.bonusSetupOpen || this.bottleOpen || isProfileModalOpen() || isCertificatesModalOpen() || isTreasureVaultOpen();
    }
    refreshFromProfile() {
      this.titleText.setText(t("SCHATZKARTE", "TREASURE MAP"));
      this.backBtn.setLabel(t("Start", "Home"));
      this.logbookBtn.setLabel(t("Logbuch", "Logbook"));
      this.shopSceneBtn.setLabel(t("Laden", "Shop"));
      this.certificatesBtn.setLabel(t("Urkunden", "Awards"));
      this.profileBtn.setLabel(t("Profil", "Profile"));
      this.pikoFlightsBtn.setLabel(t("Piko-Fl\xFCge", "Piko Flights"));
      this.treasureVaultBtn.setLabel(this.getVaultButtonLabel());
      this.bottleTagText.setText(t("Flaschenpost!", "Bottle Mail!"));
      this.bottleHeaderText.setText(t("GEHEIME FLASCHENPOST", "SECRET BOTTLE MAIL"));
      this.shopTitle.setText(t("SCHIFFSLADUNG KAUFEN", "BUY SHIP CARGO"));
      this.shopCloseBtn.setLabel(t("Zur\xFCck", "Back"));
      this.logCloseBtn.setLabel(t("Schlie\xDFen", "Close"));
      this.modeChoiceTitle.setText(t("Schatzf\xE4sser", "Treasure Barrels"));
      this.modeChoiceDesc.setText(
        t("W\xE4hle das richtige Fass aus 4 Zahlen.", "Pick the right barrel from 4 numbers.")
      );
      this.modeChoiceBtn.setLabel(t("Auswahl spielen", "Play Choice"));
      this.modeLockBadgeText.setText(t("NEU \xB7 EINGABE", "NEW \xB7 TYPE IN"));
      this.modeLockTitle.setText(t("Zahlenschloss", "Number Lock"));
      this.modeLockDesc.setText(
        t("Tippe die L\xF6sung selbst \xFCber die Tasten ein!", "Type the answer yourself on the keypad!")
      );
      this.modeLockBtn.setLabel(t("Schloss knacken", "Crack Lock"));
      this.modeCannonBtn.setLabel(t("Kanone laden!", "Load Cannon!"));
      this.modeBonusBtn.setLabel(t("Bonus-Insel!", "Bonus Island!"));
      this.modeCloseBtn.setLabel(t("Zur\xFCck", "Back"));
      this.bonusSetupSubtitle.setText(
        t("W\xE4hle Schwierigkeit & M\xFCnz-Einsatz:", "Choose difficulty & coin wager:")
      );
      this.bonusSetupBackBtn.setLabel(t("Zur\xFCck", "Back"));
      this.logSpeakBtn.refresh();
      this.bottleSpeakBtn.refresh();
      this.refreshMapState();
      this.audioControls.refresh();
      this.applyLayout(this.scale.width, this.scale.height);
    }
    createNodes() {
      for (const level of getLevels()) {
        const container = this.add.container(0, 0).setDepth(10);
        const halo = this.add.graphics();
        const textureKey = level.id >= 10 ? "treasure_island" : "map_island";
        const islandSprite = this.add.image(0, -4, textureKey).setOrigin(0.5);
        const numContainer = this.add.container(0, 0);
        const numBadge = this.add.graphics();
        const numText = this.add.text(0, 0, String(level.id), {
          fontFamily: FONT_DISPLAY,
          fontSize: "18px",
          color: "#ffffff",
          stroke: "#451a03",
          strokeThickness: 3
        }).setOrigin(0.5);
        numContainer.add([numBadge, numText]);
        const lockSprite = this.add.image(0, -4, "lock_icon").setDisplaySize(44, 44);
        const cargoBadgeGroup = this.add.container(0, -4);
        const cargoBadgeBg = this.add.graphics();
        const cargoIcon = this.add.sprite(0, -6, "cargo_items", 0).setDisplaySize(34, 34);
        const cargoPriceText = this.add.text(0, 16, "", {
          fontFamily: FONT_DISPLAY,
          fontSize: "14px",
          color: "#fef08a",
          stroke: "#451a03",
          strokeThickness: 3
        }).setOrigin(0.5);
        cargoBadgeGroup.add([cargoBadgeBg, cargoIcon, cargoPriceText]);
        cargoBadgeGroup.setVisible(false);
        const labelBg = this.add.graphics();
        const labelText = this.add.text(0, 44, level.title, {
          fontFamily: FONT_DISPLAY,
          fontSize: "18px",
          color: "#fef3c7",
          align: "center"
        }).setOrigin(0.5);
        const starsGroup = this.add.container(0, 68);
        const starIcons = [];
        for (let s = 0; s < 3; s++) {
          const star = this.add.image((s - 1) * 20, 0, "star_badge").setDisplaySize(18, 18);
          starsGroup.add(star);
          starIcons.push(star);
        }
        const hitZone = this.add.zone(0, 8, 128, 128).setInteractive({ useHandCursor: true });
        container.add([
          halo,
          islandSprite,
          lockSprite,
          cargoBadgeGroup,
          numContainer,
          labelBg,
          labelText,
          starsGroup,
          hitZone
        ]);
        hitZone.on("pointerover", () => {
          if (this.isAnyModalOpen()) return;
          const unlocked = level.id <= gameState.save.unlockedLevel;
          const req = gameState.getNextCargoRequirement();
          if (unlocked || req?.nextLevelId === level.id) {
            this.tweens.add({ targets: container, scaleX: 1.08, scaleY: 1.08, duration: 90 });
          }
        });
        hitZone.on("pointerout", () => {
          this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 90 });
        });
        hitZone.on("pointerup", () => {
          if (this.isAnyModalOpen()) return;
          audioManager.unlockAndStartMusic(this);
          this.onNodeClicked(getLevelById(level.id));
        });
        const bonusContainer = this.add.container(0, 0).setDepth(13);
        const bonusGlow = this.add.graphics();
        const bonusIslandSprite = this.add.image(0, 0, "map_island").setOrigin(0.5);
        const bonusBadgeBg = this.add.graphics();
        const bonusBadgeText = this.add.text(0, 0, "\u2605", {
          fontFamily: FONT_DISPLAY,
          fontSize: "14px",
          color: "#fef08a",
          stroke: "#451a03",
          strokeThickness: 3
        }).setOrigin(0.5);
        bonusContainer.add([
          bonusGlow,
          bonusIslandSprite,
          bonusBadgeBg,
          bonusBadgeText
        ]);
        this.nodes.push({
          level,
          container,
          islandSprite,
          lockSprite,
          cargoBadgeGroup,
          cargoBadgeBg,
          cargoIcon,
          cargoPriceText,
          halo,
          starsGroup,
          starIcons,
          labelBg,
          labelText,
          numContainer,
          numBadge,
          numText,
          hitZone,
          bonusContainer,
          bonusGlow,
          bonusIslandSprite,
          bonusBadgeBg,
          bonusBadgeText
        });
      }
    }
    onNodeClicked(level) {
      const unlockedMax = gameState.save.unlockedLevel;
      if (level.id <= unlockedMax) {
        audioManager.playSfx(this, "sfx_click", 0.7);
        this.openModeModal(level.id);
        return;
      }
      const req = gameState.getNextCargoRequirement();
      if (req && req.nextLevelId === level.id) {
        audioManager.playSfx(this, "sfx_click", 0.7);
        this.openShopModal(level.id);
        return;
      }
      audioManager.playSfx(this, "sfx_wrong", 0.5);
      const node = this.nodes.find((n) => n.level.id === level.id);
      if (node) {
        this.tweens.add({
          targets: node.container,
          x: node.container.x + 6,
          duration: 50,
          yoyo: true,
          repeat: 3
        });
      }
      this.showToast(
        t(
          `Schaffe zuerst Level ${level.id - 1} und kaufe die Schiffsladung!`,
          `Complete Level ${level.id - 1} first and buy the ship cargo!`
        )
      );
    }
    createHarborBar() {
      this.harborContainer = this.add.container(0, 0).setDepth(24);
      this.harborBg = this.add.graphics();
      this.harborIcon = this.add.sprite(0, 0, "cargo_items", 0).setDisplaySize(44, 44);
      this.harborJosefine = new JosefineVisual(this, 0, 0, {
        mode: "static",
        anchorBottom: false
      });
      this.harborTitleText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "18px",
        color: "#fef08a"
      }).setOrigin(0, 0.5);
      this.harborDescText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "14px",
        color: "#fef3c7",
        fontStyle: "bold"
      }).setOrigin(0, 0.5);
      this.harborActionBtn = createPirateButton(
        this,
        0,
        0,
        154,
        42,
        t("Kaufen", "Buy"),
        () => this.onHarborAction(),
        {
          fillColor: 2278750,
          highlightColor: 8843180,
          borderColor: 1332013,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 26
        }
      );
      this.harborContainer.add([
        this.harborBg,
        this.harborIcon,
        this.harborJosefine.container,
        this.harborTitleText,
        this.harborDescText,
        this.harborActionBtn.container
      ]);
    }
    onHarborAction() {
      if (this.isAnyModalOpen()) return;
      if (this.harborActionMode === "buy") {
        this.buyCargoAndRefresh(this.harborTargetLevel);
      } else if (this.harborActionMode === "earn" || this.harborActionMode === "sail") {
        this.openModeModal(this.harborTargetLevel);
      }
    }
    buyCargoAndRefresh(nextLevelId) {
      const cargo = getCargoForLevel(nextLevelId);
      if (!cargo) return;
      if (gameState.save.totalCoins < cargo.price) {
        const missing = cargo.price - gameState.save.totalCoins;
        this.showToast(
          t(
            `Es fehlen noch ${missing} Goldm\xFCnzen f\xFCr ${cargo.name}!`,
            `You still need ${missing} gold coins for ${cargo.name}!`
          )
        );
        return;
      }
      if (gameState.purchaseCargo(nextLevelId)) {
        audioManager.playSfx(this, "sfx_purchase", 0.82);
        this.coinBadge.setCoins(gameState.save.totalCoins);
        this.refreshMapState();
        this.applyLayout(this.scale.width, this.scale.height);
        const badgeScale = this.coinBadge.container.scaleX || 1;
        this.tweens.killTweensOf(this.coinBadge.container);
        this.tweens.add({
          targets: this.coinBadge.container,
          scaleX: badgeScale * 1.16,
          scaleY: badgeScale * 1.16,
          duration: 150,
          yoyo: true,
          ease: "Back.easeOut"
        });
        const unlockedNode = this.nodes.find((n) => n.level.id === nextLevelId);
        if (unlockedNode) {
          spawnSparkleBurst(this, unlockedNode.container.x, unlockedNode.container.y, {
            depth: 40,
            count: 16,
            radius: 72
          });
        }
        spawnSparkleBurst(this, this.harborContainer.x, this.harborContainer.y, {
          depth: 40,
          count: 12,
          radius: 64
        });
        const nextLvl = getLevelById(nextLevelId);
        this.showToast(
          t(
            `${cargo.name} gekauft! Jetzt am Schiff sichtbar \u2013 Level ${nextLevelId} (${nextLvl.islandName}) ist frei!`,
            `${cargo.name} bought! Mounted on your ship \u2014 Level ${nextLevelId} (${nextLvl.islandName}) is unlocked!`
          )
        );
      }
    }
    createModeModal() {
      this.modeContainer = this.add.container(0, 0).setDepth(54).setVisible(false);
      this.modeScrim = this.add.graphics();
      this.modePanel = this.add.graphics();
      this.modeHeaderText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "24px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 5,
        align: "center"
      }).setOrigin(0.5);
      this.modeSubtitleText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center"
      }).setOrigin(0.5);
      this.modeChoiceCardBg = this.add.graphics();
      this.modeChoiceIcon = this.add.image(0, 0, "wooden_barrel").setOrigin(0.5);
      this.modeChoiceTitle = this.add.text(0, 0, t("Schatzf\xE4sser", "Treasure Barrels"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "21px",
        color: "#451a03",
        align: "center"
      }).setOrigin(0.5);
      this.modeChoiceDesc = this.add.text(0, 0, t("W\xE4hle das richtige Fass aus 4 Zahlen.", "Pick the right barrel from 4 numbers."), {
        fontFamily: FONT_BODY,
        fontSize: "13.5px",
        color: "#78350f",
        fontStyle: "bold",
        align: "center"
      }).setOrigin(0.5);
      this.modeChoiceStars = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "15px",
        color: "#b45309",
        align: "center"
      }).setOrigin(0.5);
      this.modeChoiceBtn = createPirateButton(
        this,
        0,
        0,
        166,
        44,
        t("Auswahl spielen", "Play Choice"),
        () => this.launchMode("choice"),
        {
          fillColor: 2278750,
          highlightColor: 8843180,
          borderColor: 1332013,
          textColor: "#ffffff",
          fontSize: 17,
          depth: 56
        }
      );
      this.modeChoiceZone = this.add.zone(0, 0, 200, 200).setInteractive({ useHandCursor: true });
      this.modeChoiceZone.on("pointerup", () => this.launchMode("choice"));
      this.modeLockCardBg = this.add.graphics();
      this.modeLockIcon = this.add.image(0, 0, "lock_icon").setOrigin(0.5);
      this.modeLockBadgeBg = this.add.graphics();
      this.modeLockBadgeText = this.add.text(0, 0, t("NEU \xB7 EINGABE", "NEW \xB7 TYPE IN"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "12px",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.modeLockTitle = this.add.text(0, 0, t("Zahlenschloss", "Number Lock"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "21px",
        color: "#451a03",
        align: "center"
      }).setOrigin(0.5);
      this.modeLockDesc = this.add.text(0, 0, t("Tippe die L\xF6sung selbst \xFCber die Tasten ein!", "Type the answer yourself on the keypad!"), {
        fontFamily: FONT_BODY,
        fontSize: "13.5px",
        color: "#78350f",
        fontStyle: "bold",
        align: "center"
      }).setOrigin(0.5);
      this.modeLockStars = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "15px",
        color: "#0369a1",
        align: "center"
      }).setOrigin(0.5);
      this.modeLockBtn = createPirateButton(
        this,
        0,
        0,
        166,
        44,
        t("Schloss knacken", "Crack Lock"),
        () => this.launchMode("lock"),
        {
          fillColor: 165063,
          highlightColor: 8246268,
          borderColor: 805486,
          textColor: "#ffffff",
          fontSize: 17,
          depth: 56
        }
      );
      this.modeLockZone = this.add.zone(0, 0, 200, 200).setInteractive({ useHandCursor: true });
      this.modeLockZone.on("pointerup", () => this.launchMode("lock"));
      this.modeCannonBarBg = this.add.graphics();
      this.modeCannonIcon = this.add.graphics();
      this.modeCannonTitle = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#fef08a"
      }).setOrigin(0, 0.5);
      this.modeCannonDesc = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "12.5px",
        color: "#e0f2fe",
        fontStyle: "bold"
      }).setOrigin(0, 0.5);
      this.modeCannonBtn = createPirateButton(
        this,
        0,
        0,
        142,
        40,
        t("Kanone laden!", "Load Cannon!"),
        () => this.launchMode("cannon"),
        {
          fillColor: 16096779,
          highlightColor: 16707722,
          borderColor: 4528643,
          textColor: "#451a03",
          fontSize: 15,
          depth: 56
        }
      );
      this.modeCannonZone = this.add.zone(0, 0, 200, 64).setInteractive({ useHandCursor: true });
      this.modeCannonZone.on("pointerup", () => this.launchMode("cannon"));
      this.modeBonusBarBg = this.add.graphics();
      this.modeBonusIcon = this.add.graphics();
      this.modeBonusTitle = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#451a03"
      }).setOrigin(0, 0.5);
      this.modeBonusDesc = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "12.5px",
        color: "#78350f",
        fontStyle: "bold"
      }).setOrigin(0, 0.5);
      this.modeBonusBtn = createPirateButton(
        this,
        0,
        0,
        142,
        40,
        t("Bonus-Insel!", "Bonus Island!"),
        () => this.launchMode("bonus"),
        {
          fillColor: 9647082,
          highlightColor: 14202110,
          borderColor: 4988309,
          textColor: "#ffffff",
          fontSize: 16,
          depth: 56
        }
      );
      this.modeBonusZone = this.add.zone(0, 0, 200, 64).setInteractive({ useHandCursor: true });
      this.modeBonusZone.on("pointerup", () => this.launchMode("bonus"));
      this.modeCloseBtn = createPirateButton(
        this,
        0,
        0,
        146,
        44,
        t("Zur\xFCck", "Back"),
        () => this.closeModeModal(),
        {
          fillColor: 16096779,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#451a03",
          fontSize: 18,
          depth: 56
        }
      );
      this.modeContainer.add([
        this.modeScrim,
        this.modePanel,
        this.modeHeaderText,
        this.modeSubtitleText,
        this.modeChoiceCardBg,
        this.modeChoiceZone,
        this.modeChoiceIcon,
        this.modeChoiceTitle,
        this.modeChoiceDesc,
        this.modeChoiceStars,
        this.modeChoiceBtn.container,
        this.modeLockCardBg,
        this.modeLockZone,
        this.modeLockIcon,
        this.modeLockBadgeBg,
        this.modeLockBadgeText,
        this.modeLockTitle,
        this.modeLockDesc,
        this.modeLockStars,
        this.modeLockBtn.container,
        this.modeCannonBarBg,
        this.modeCannonZone,
        this.modeCannonIcon,
        this.modeCannonTitle,
        this.modeCannonDesc,
        this.modeCannonBtn.container,
        this.modeBonusBarBg,
        this.modeBonusZone,
        this.modeBonusIcon,
        this.modeBonusTitle,
        this.modeBonusDesc,
        this.modeBonusBtn.container,
        this.modeCloseBtn.container
      ]);
    }
    drawCannonEmblem(g) {
      g.clear();
      g.fillStyle(988970, 1);
      g.fillCircle(0, 0, 20);
      g.lineStyle(2.5, 16498468, 1);
      g.strokeCircle(0, 0, 20);
      g.fillStyle(16707722, 0.95);
      g.fillCircle(-8, -9, 4);
      g.fillStyle(988970, 1);
      g.fillCircle(-6.2, -10, 3.2);
      g.fillStyle(16710083, 1);
      g.fillCircle(8, -10, 1.5);
      g.fillStyle(6583435, 1);
      g.beginPath();
      g.moveTo(-10, 4);
      g.lineTo(10, -4);
      g.lineTo(12, 3);
      g.lineTo(-8, 9);
      g.closePath();
      g.fillPath();
      g.fillStyle(16498468, 1);
      g.fillCircle(12, -1, 3);
      g.fillStyle(11817737, 1);
      g.fillCircle(-4, 9, 5.5);
      g.lineStyle(1.5, 16639626, 1);
      g.strokeCircle(-4, 9, 5.5);
    }
    openModeModal(levelId) {
      const level = getLevelById(levelId);
      this.modeTargetLevelId = level.id;
      this.modeOpen = true;
      this.modeHeaderText.setText(
        t(`Insel ${level.id} \xB7 ${level.islandName}`, `Island ${level.id} \xB7 ${level.islandName}`)
      );
      this.modeSubtitleText.setText(
        t(
          `${level.title} (${level.subtitle}) \u2013 W\xE4hle deinen Spielmodus:`,
          `${level.title} (${level.subtitle}) \u2013 Choose your game mode:`
        )
      );
      const starsTotal = gameState.save.stars[level.id] ?? 0;
      this.modeChoiceStars.setText(
        starsTotal > 0 ? t(
          `Geschafft: ${"\u2605".repeat(starsTotal)}${"\u2606".repeat(3 - starsTotal)}`,
          `Cleared: ${"\u2605".repeat(starsTotal)}${"\u2606".repeat(3 - starsTotal)}`
        ) : t("Noch ungespielt", "Not played yet")
      );
      const lockStars = gameState.save.lockStars[level.id] ?? 0;
      this.modeLockStars.setText(
        lockStars > 0 ? t(
          `Geknackt: ${"\u2605".repeat(lockStars)}${"\u2606".repeat(3 - lockStars)}`,
          `Cracked: ${"\u2605".repeat(lockStars)}${"\u2606".repeat(3 - lockStars)}`
        ) : t("Neues Schloss-R\xE4tsel!", "New lock puzzle!")
      );
      const cannonStory = getCannonStoryForLevel(level.id);
      const cannonStars = gameState.save.cannonStars[level.id] ?? 0;
      const cannonStarStr = cannonStars > 0 ? ` ${"\u2605".repeat(cannonStars)}${"\u2606".repeat(3 - cannonStars)}` : t(" \xB7 NEU!", " \xB7 NEW!");
      this.modeCannonTitle.setText(
        t(
          `Kanonen-Fahrt (${cannonStory.weatherLabel})${cannonStarStr}`,
          `Cannon Voyage (${cannonStory.weatherLabel})${cannonStarStr}`
        )
      );
      this.modeCannonDesc.setText(
        t(
          "Nacht- & Sturm-Geschichte: Schie\xDFe mit der Schiffskanone auf die richtige Boje!",
          "Night & storm story: Fire the ship\u2019s cannon at the right glowing buoy!"
        )
      );
      this.drawCannonEmblem(this.modeCannonIcon);
      const bonusStory = getBonusStoryForLevel(level.id);
      const reward = getExclusiveCosmeticForBonusLevel(level.id);
      const bonusDone = gameState.isBonusCompleted(level.id);
      const bestTime = gameState.getBonusBestTime(level.id);
      this.modeBonusTitle.setText(
        t(
          `\u2605 Bonus-Insel: ${bonusStory.bonusIslandName}${bonusDone ? " \u2713" : ""}`,
          `\u2605 Bonus Island: ${bonusStory.bonusIslandName}${bonusDone ? " \u2713" : ""}`
        )
      );
      this.modeBonusDesc.setText(
        bonusDone && bestTime !== void 0 ? t(
          `Bestzeit: ${bestTime}s \xB7 4 Stufen & M\xFCnz-Einsatz (bis 4\xD7 Gewinn!)`,
          `Best time: ${bestTime}s \xB7 4 tiers & coin wager (up to 4\xD7 win!)`
        ) : t(
          `Zeit-Jagd mit M\xFCnz-Einsatz (bis 4\xD7) \xB7 Schatz: ${reward?.name ?? "Sonderpreis"}!`,
          `Timed chase with coin wager (up to 4\xD7) \xB7 Prize: ${reward?.name ?? "Special Prize"}!`
        )
      );
      if (reward) {
        drawCosmeticIcon(this.modeBonusIcon, reward.id, 38);
      } else {
        this.modeBonusIcon.clear();
      }
      this.modeContainer.setVisible(true);
      this.layoutModeModal(this.scale.width, this.scale.height);
    }
    closeModeModal() {
      this.modeOpen = false;
      this.modeContainer.setVisible(false);
    }
    launchMode(mode) {
      if (!this.modeOpen || this.transitionStarted) return;
      if (mode === "bonus") {
        const targetLevel = this.modeTargetLevelId;
        this.closeModeModal();
        this.openBonusSetupModal(targetLevel);
        return;
      }
      this.closeModeModal();
      this.startLevel(this.modeTargetLevelId, mode);
    }
    createBonusSetupModal() {
      this.bonusSetupContainer = this.add.container(0, 0).setDepth(55).setVisible(false);
      this.bonusSetupScrim = this.add.graphics();
      this.bonusSetupPanel = this.add.graphics();
      this.bonusSetupHeader = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "23px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 5,
        align: "center"
      }).setOrigin(0.5);
      this.bonusSetupSubtitle = this.add.text(0, 0, t("W\xE4hle Schwierigkeit & M\xFCnz-Einsatz:", "Choose difficulty & coin wager:"), {
        fontFamily: FONT_BODY,
        fontSize: "14.5px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center"
      }).setOrigin(0.5);
      this.bonusSetupGoldBg = this.add.graphics();
      this.bonusSetupGoldCoin = this.add.image(0, 0, "gold_coin").setOrigin(0.5);
      this.bonusSetupGoldText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "16px",
        color: "#fef08a"
      }).setOrigin(0, 0.5);
      this.bonusTierCards = [];
      for (const cfg of getBonusDifficulties()) {
        const bg = this.add.graphics();
        const badgeBg = this.add.graphics();
        const badgeText = this.add.text(0, 0, cfg.badgeText, {
          fontFamily: FONT_DISPLAY,
          fontSize: "12px",
          color: "#ffffff"
        }).setOrigin(0.5);
        const titleText = this.add.text(0, 0, cfg.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: "19px",
          color: "#451a03",
          align: "left"
        }).setOrigin(0, 0.5);
        const wagerText = this.add.text(0, 0, "", {
          fontFamily: FONT_DISPLAY,
          fontSize: "14.5px",
          color: "#78350f",
          align: "left"
        }).setOrigin(0, 0.5);
        const detailText = this.add.text(0, 0, "", {
          fontFamily: FONT_BODY,
          fontSize: "12px",
          color: "#475569",
          fontStyle: "bold",
          align: "left"
        }).setOrigin(0, 0.5);
        const zone = this.add.zone(0, 0, 200, 100).setInteractive({ useHandCursor: true });
        zone.on("pointerup", () => this.selectBonusDifficulty(cfg.id));
        this.bonusTierCards.push({
          config: cfg,
          bg,
          badgeBg,
          badgeText,
          titleText,
          wagerText,
          detailText,
          zone
        });
      }
      this.bonusSetupSummaryBg = this.add.graphics();
      this.bonusSetupSummaryText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "13.5px",
        color: "#4c1d95",
        fontStyle: "bold",
        align: "center"
      }).setOrigin(0.5);
      this.bonusSetupStartBtn = createPirateButton(
        this,
        0,
        0,
        224,
        46,
        t("Bonus-Jagd starten!", "Start Bonus Chase!"),
        () => this.confirmBonusSetupStart(),
        {
          fillColor: 9647082,
          highlightColor: 14202110,
          borderColor: 4988309,
          textColor: "#ffffff",
          fontSize: 17,
          depth: 57
        }
      );
      this.bonusSetupBackBtn = createPirateButton(
        this,
        0,
        0,
        138,
        46,
        t("Zur\xFCck", "Back"),
        () => {
          const lvlId = this.bonusSetupLevelId;
          this.closeBonusSetupModal();
          this.openModeModal(lvlId);
        },
        {
          fillColor: 16096779,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#451a03",
          fontSize: 17,
          depth: 57
        }
      );
      const tierObjects = [];
      for (const c of this.bonusTierCards) {
        tierObjects.push(c.bg, c.zone, c.badgeBg, c.badgeText, c.titleText, c.wagerText, c.detailText);
      }
      this.bonusSetupContainer.add([
        this.bonusSetupScrim,
        this.bonusSetupPanel,
        this.bonusSetupHeader,
        this.bonusSetupSubtitle,
        this.bonusSetupGoldBg,
        this.bonusSetupGoldCoin,
        this.bonusSetupGoldText,
        ...tierObjects,
        this.bonusSetupSummaryBg,
        this.bonusSetupSummaryText,
        this.bonusSetupStartBtn.container,
        this.bonusSetupBackBtn.container
      ]);
    }
    openBonusSetupModal(levelId) {
      const level = getLevelById(levelId);
      const bonusStory = getBonusStoryForLevel(level.id);
      this.bonusSetupLevelId = level.id;
      this.bonusSetupOpen = true;
      this.selectedBonusDifficulty = "easy";
      this.bonusSetupHeader.setText(
        t(`\u2605 Bonus-Insel: ${bonusStory.bonusIslandName}`, `\u2605 Bonus Island: ${bonusStory.bonusIslandName}`)
      );
      this.bonusSetupSubtitle.setText(
        t("W\xE4hle Schwierigkeit & M\xFCnz-Einsatz:", "Choose difficulty & coin wager:")
      );
      this.bonusSetupBackBtn.setLabel(t("Zur\xFCck", "Back"));
      this.bonusSetupGoldText.setText(t(`Dein Gold: ${gameState.save.totalCoins}`, `Your Gold: ${gameState.save.totalCoins}`));
      this.refreshBonusSetupState();
      this.bonusSetupContainer.setVisible(true);
      this.layoutBonusSetupModal(this.scale.width, this.scale.height);
    }
    closeBonusSetupModal() {
      this.bonusSetupOpen = false;
      this.bonusSetupContainer.setVisible(false);
    }
    selectBonusDifficulty(id) {
      if (!this.bonusSetupOpen) return;
      const cfg = getBonusDifficulty(id);
      if (gameState.save.totalCoins < cfg.wager) {
        const missing = cfg.wager - gameState.save.totalCoins;
        audioManager.playSfx(this, "sfx_wrong", 0.48);
        this.showToast(
          t(
            `F\xFCr \u201E${cfg.label}\u201C fehlen noch ${missing} Goldm\xFCnzen!`,
            `You need ${missing} more gold coins for \u201C${cfg.label}\u201D!`
          )
        );
        return;
      }
      audioManager.playSfx(this, "sfx_click", 0.65);
      this.selectedBonusDifficulty = id;
      this.refreshBonusSetupState();
      this.layoutBonusSetupModal(this.scale.width, this.scale.height);
    }
    refreshBonusSetupState() {
      const coins = gameState.save.totalCoins;
      this.bonusSetupGoldText.setText(t(`Dein Gold: ${coins}`, `Your Gold: ${coins}`));
      const selected = getBonusDifficulty(this.selectedBonusDifficulty);
      if (coins < selected.wager) {
        this.selectedBonusDifficulty = "easy";
      }
      const active = getBonusDifficulty(this.selectedBonusDifficulty);
      for (const card of this.bonusTierCards) {
        const cfg = getBonusDifficulty(card.config.id);
        card.config = cfg;
        const canAfford = coins >= cfg.wager;
        const isSelected = cfg.id === active.id;
        card.titleText.setText(isSelected ? `\u2713 ${cfg.label}` : cfg.label);
        card.titleText.setColor(canAfford ? "#451a03" : "#64748b");
        if (cfg.wager === 0) {
          card.wagerText.setText(t("0 M\xFCnzen Einsatz \xB7 Sicher", "0 Coin Wager \xB7 Safe"));
          card.wagerText.setColor("#15803d");
          card.detailText.setText(
            t(`\u23F3 ${cfg.timeLimitSec}s \xB7 +${cfg.bonusTimePerCorrect}s Zeitbonus`, `\u23F3 ${cfg.timeLimitSec}s \xB7 +${cfg.bonusTimePerCorrect}s time bonus`)
          );
          card.detailText.setColor("#166534");
        } else if (canAfford) {
          card.wagerText.setText(
            t(`Einsatz: ${cfg.wager} \u2192 +${cfg.payout} Gold`, `Wager: ${cfg.wager} \u2192 +${cfg.payout} Gold`)
          );
          card.wagerText.setColor("#78350f");
          const bonusNote = cfg.bonusTimePerCorrect > 0 ? t(`+${cfg.bonusTimePerCorrect}s Zeitbonus`, `+${cfg.bonusTimePerCorrect}s time bonus`) : t("Kein Zeitbonus!", "No time bonus!");
          card.detailText.setText(`\u23F3 ${cfg.timeLimitSec}s \xB7 ${bonusNote}`);
          card.detailText.setColor("#451a03");
        } else {
          const missing = cfg.wager - coins;
          card.wagerText.setText(
            t(`Einsatz: ${cfg.wager} \u2192 +${cfg.payout} Gold`, `Wager: ${cfg.wager} \u2192 +${cfg.payout} Gold`)
          );
          card.wagerText.setColor("#64748b");
          card.detailText.setText(
            t(`\u23F3 ${cfg.timeLimitSec}s \xB7 Noch ${missing} Gold n\xF6tig`, `\u23F3 ${cfg.timeLimitSec}s \xB7 Need ${missing} more Gold`)
          );
          card.detailText.setColor("#94a3b8");
        }
        card.badgeText.setText(cfg.badgeText);
      }
      if (active.wager === 0) {
        this.bonusSetupSummaryText.setText(
          t(
            "Kein Risiko: 0 M\xFCnzen Einsatz \xB7 Normaler Gewinn + Exklusiv-Schatz!",
            "No risk: 0 coin wager \xB7 Normal reward + Exclusive Treasure!"
          )
        );
        this.bonusSetupSummaryText.setColor("#15803d");
        this.bonusSetupStartBtn.setLabel(t("Kostenlos starten!", "Start for Free!"));
      } else {
        this.bonusSetupSummaryText.setText(
          t(
            `Einsatz: ${active.wager} M\xFCnzen \xB7 Sieg: +${active.payout} Gold (${active.multiplier}\xD7)! Zeit vorbei = Einsatz weg.`,
            `Wager: ${active.wager} coins \xB7 Win: +${active.payout} Gold (${active.multiplier}\xD7)! Time up = wager lost.`
          )
        );
        this.bonusSetupSummaryText.setColor("#6b21a8");
        this.bonusSetupStartBtn.setLabel(
          t(`Mit ${active.wager} Gold starten!`, `Start with ${active.wager} Gold!`)
        );
      }
    }
    confirmBonusSetupStart() {
      if (!this.bonusSetupOpen || this.transitionStarted) return;
      const cfg = getBonusDifficulty(this.selectedBonusDifficulty);
      if (cfg.wager > 0) {
        if (!gameState.deductCoins(cfg.wager)) {
          audioManager.playSfx(this, "sfx_wrong", 0.55);
          this.showToast(
            t(
              `Du hast nicht genug Gold f\xFCr ${cfg.wager} M\xFCnzen Einsatz!`,
              `You don\u2019t have enough gold for a ${cfg.wager}-coin wager!`
            )
          );
          this.refreshBonusSetupState();
          this.layoutBonusSetupModal(this.scale.width, this.scale.height);
          return;
        }
        audioManager.playSfx(this, "sfx_coin", 0.72);
        this.coinBadge.setCoins(gameState.save.totalCoins);
      }
      const targetLevel = this.bonusSetupLevelId;
      this.closeBonusSetupModal();
      this.startLevel(targetLevel, "bonus", cfg.id, cfg.wager);
    }
    createShopModal() {
      this.shopContainer = this.add.container(0, 0).setDepth(50).setVisible(false);
      this.shopScrim = this.add.graphics();
      this.shopPanel = this.add.graphics();
      this.shopTitle = this.add.text(0, 0, t("SCHIFFSLADUNG KAUFEN", "BUY SHIP CARGO"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.shopIcon = this.add.sprite(0, 0, "cargo_items", 0).setOrigin(0.5);
      this.shopShipPreview = new ShipVisual(this, 0, 0, { animated: true });
      this.shopItemName = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "24px",
        color: "#451a03",
        align: "center"
      }).setOrigin(0.5);
      this.shopItemDesc = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "16px",
        color: "#78350f",
        fontStyle: "bold",
        align: "center",
        wordWrap: { width: 380 }
      }).setOrigin(0.5);
      this.shopStatusText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "19px",
        color: "#b45309",
        align: "center",
        wordWrap: { width: 380 }
      }).setOrigin(0.5);
      this.shopConfirmBtn = createPirateButton(
        this,
        0,
        0,
        194,
        50,
        t("Kaufen", "Buy"),
        () => {
          const cargo = getCargoForLevel(this.shopTargetLevelId);
          if (!cargo) return;
          if (gameState.save.totalCoins >= cargo.price) {
            this.closeShopModal();
            this.buyCargoAndRefresh(this.shopTargetLevelId);
          } else {
            this.closeShopModal();
            this.openModeModal(gameState.save.unlockedLevel);
          }
        },
        {
          fillColor: 2278750,
          highlightColor: 8843180,
          borderColor: 1332013,
          textColor: "#ffffff",
          fontSize: 20,
          depth: 52
        }
      );
      this.shopCloseBtn = createPirateButton(
        this,
        0,
        0,
        150,
        50,
        t("Zur\xFCck", "Back"),
        () => this.closeShopModal(),
        {
          fillColor: 16096779,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#451a03",
          fontSize: 20,
          depth: 52
        }
      );
      this.shopContainer.add([
        this.shopScrim,
        this.shopPanel,
        this.shopTitle,
        this.shopIcon,
        this.shopShipPreview.container,
        this.shopItemName,
        this.shopItemDesc,
        this.shopStatusText,
        this.shopConfirmBtn.container,
        this.shopCloseBtn.container
      ]);
    }
    openShopModal(nextLevelId) {
      const cargo = getCargoForLevel(nextLevelId);
      if (!cargo) return;
      this.shopTargetLevelId = nextLevelId;
      this.shopOpen = true;
      this.shopTitle.setText(t("SCHIFFSLADUNG KAUFEN", "BUY SHIP CARGO"));
      this.shopCloseBtn.setLabel(t("Zur\xFCck", "Back"));
      this.shopShipPreview.refreshUpgrades();
      const nextLvl = getLevelById(nextLevelId);
      this.shopIcon.setFrame(cargo.iconFrame);
      this.shopItemName.setText(t(`${cargo.name} (${cargo.price} M\xFCnzen)`, `${cargo.name} (${cargo.price} Coins)`));
      this.shopItemDesc.setText(
        t(
          `F\xFCr die Weiterfahrt zu Level ${nextLevelId} (${nextLvl.islandName}):
${cargo.description}
(Wird sichtbar am Schiff angebracht!)`,
          `For sailing on to Level ${nextLevelId} (${nextLvl.islandName}):
${cargo.description}
(Will be mounted right on your ship!)`
        )
      );
      if (gameState.save.totalCoins >= cargo.price) {
        this.shopStatusText.setText(
          t(
            `Dein Gold: ${gameState.save.totalCoins} M\xFCnzen \xB7 Bereit zum Kauf!`,
            `Your Gold: ${gameState.save.totalCoins} coins \xB7 Ready to buy!`
          )
        );
        this.shopStatusText.setColor("#15803d");
        this.shopConfirmBtn.setLabel(t(`Kaufen (${cargo.price})`, `Buy (${cargo.price})`));
      } else {
        const missing = cargo.price - gameState.save.totalCoins;
        this.shopStatusText.setText(
          t(
            `Dein Gold: ${gameState.save.totalCoins} \xB7 Es fehlen noch ${missing} M\xFCnzen!`,
            `Your Gold: ${gameState.save.totalCoins} \xB7 You need ${missing} more coins!`
          )
        );
        this.shopStatusText.setColor("#c2410c");
        this.shopConfirmBtn.setLabel(t("Gold sammeln", "Earn Gold"));
      }
      this.shopContainer.setVisible(true);
      this.layoutShopModal(this.scale.width, this.scale.height);
    }
    closeShopModal() {
      this.shopOpen = false;
      this.shopContainer.setVisible(false);
    }
    createLogbookModal() {
      this.logContainer = this.add.container(0, 0).setDepth(55).setVisible(false);
      this.logScrim = this.add.graphics();
      this.logPanel = this.add.graphics();
      this.logHeader = this.add.text(0, 0, `${getPiratePossessive().toUpperCase()} ${t("LOGBUCH", "LOGBOOK")}`, {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.logJosefine = new JosefineVisual(this, 0, 0, {
        mode: "static",
        anchorBottom: false
      });
      this.logModeBtn = createPirateButton(
        this,
        0,
        0,
        154,
        32,
        t("Kanonen-Geschichte", "Cannon Story"),
        () => {
          ttsManager.stop();
          this.logTab = this.logTab === "main" ? "cannon" : this.logTab === "cannon" ? "bonus" : "main";
          this.renderLogbookPage();
          this.layoutLogbookModal(this.scale.width, this.scale.height);
          if (ttsManager.isEnabled()) {
            ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
          }
        },
        {
          fillColor: 9647082,
          highlightColor: 14202110,
          borderColor: 4988309,
          textColor: "#ffffff",
          fontSize: 13,
          depth: 57
        }
      );
      this.logSpeakBtn = createSpeakButton(this, 0, 0, 57, () => {
        ttsManager.speakOrStop(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
      });
      this.logChapterTitle = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "21px",
        color: "#451a03",
        align: "center",
        wordWrap: { width: 420 }
      }).setOrigin(0.5);
      this.logBodyText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 4,
        wordWrap: { width: 440 }
      }).setOrigin(0.5);
      this.logPageText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "16px",
        color: "#78350f"
      }).setOrigin(0.5);
      this.logPrevBtn = createPirateButton(
        this,
        0,
        0,
        64,
        44,
        "<",
        () => {
          if (this.logPageIdx > 0) {
            ttsManager.stop();
            this.logPageIdx--;
            this.renderLogbookPage();
            this.layoutLogbookModal(this.scale.width, this.scale.height);
            if (ttsManager.isEnabled()) {
              ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
            }
          }
        },
        {
          fillColor: 14251782,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#ffffff",
          fontSize: 22,
          depth: 57
        }
      );
      this.logNextBtn = createPirateButton(
        this,
        0,
        0,
        64,
        44,
        ">",
        () => {
          const maxIdx = Math.max(0, gameState.save.unlockedLevel - 1);
          if (this.logPageIdx < maxIdx) {
            ttsManager.stop();
            this.logPageIdx++;
            this.renderLogbookPage();
            this.layoutLogbookModal(this.scale.width, this.scale.height);
            if (ttsManager.isEnabled()) {
              ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
            }
          }
        },
        {
          fillColor: 14251782,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#ffffff",
          fontSize: 22,
          depth: 57
        }
      );
      this.logCloseBtn = createPirateButton(
        this,
        0,
        0,
        164,
        46,
        t("Schlie\xDFen", "Close"),
        () => {
          ttsManager.stop();
          this.logOpen = false;
          this.logContainer.setVisible(false);
        },
        {
          fillColor: 2278750,
          highlightColor: 8843180,
          borderColor: 1332013,
          textColor: "#ffffff",
          fontSize: 20,
          depth: 57
        }
      );
      this.logContainer.add([
        this.logScrim,
        this.logPanel,
        this.logHeader,
        this.logJosefine.container,
        this.logModeBtn.container,
        this.logSpeakBtn.container,
        this.logChapterTitle,
        this.logBodyText,
        this.logPageText,
        this.logPrevBtn.container,
        this.logNextBtn.container,
        this.logCloseBtn.container
      ]);
    }
    openLogbook() {
      this.logOpen = true;
      this.logTab = "main";
      this.logPageIdx = Math.max(0, gameState.save.unlockedLevel - 1);
      this.logHeader.setText(`${getPiratePossessive().toUpperCase()} ${t("LOGBUCH", "LOGBOOK")}`);
      this.logCloseBtn.setLabel(t("Schlie\xDFen", "Close"));
      this.logJosefine.refreshEquipment();
      this.renderLogbookPage();
      this.logContainer.setVisible(true);
      this.layoutLogbookModal(this.scale.width, this.scale.height);
      if (ttsManager.isEnabled()) {
        ttsManager.speak(`${this.logChapterTitle.text}. ${this.logBodyText.text}`);
      }
    }
    renderLogbookPage() {
      const maxLevel = gameState.save.unlockedLevel;
      const levelId = Math.min(maxLevel, this.logPageIdx + 1);
      const story = getStoryForLevel(levelId);
      const cannonStory = getCannonStoryForLevel(levelId);
      const bonusStory = getBonusStoryForLevel(levelId);
      const completed = gameState.isLevelCompleted(levelId);
      const cannonDone = gameState.isCannonCompleted(levelId);
      const bonusDone = gameState.isBonusCompleted(levelId);
      this.logModeBtn.setLabel(
        this.logTab === "main" ? t("Kanonen-Geschichte", "Cannon Story") : this.logTab === "cannon" ? t("Bonus-Geschichte", "Bonus Story") : t("Haupt-Kapitel", "Main Chapter")
      );
      if (this.logTab === "cannon") {
        this.logChapterTitle.setText(cannonStory.title);
        const introEnriched = buildGearEnrichedIntro(
          cannonStory.introText,
          levelId,
          "cannon",
          gameState.save.equippedCosmetics,
          gameState.save.purchasedCargo
        ).text;
        const body = cannonDone ? `${introEnriched}

${cannonStory.outroText}` : introEnriched;
        this.logBodyText.setText(body);
        this.logPageText.setText(t(`Kanonen-Fahrt ${levelId} / ${maxLevel}`, `Cannon Voyage ${levelId} / ${maxLevel}`));
      } else if (this.logTab === "bonus") {
        this.logChapterTitle.setText(bonusStory.title);
        const introEnriched = buildGearEnrichedIntro(
          bonusStory.introText,
          levelId,
          "bonus",
          gameState.save.equippedCosmetics,
          gameState.save.purchasedCargo
        ).text;
        const body = bonusDone ? `${introEnriched}

${bonusStory.outroText}` : introEnriched;
        this.logBodyText.setText(body);
        this.logPageText.setText(t(`Bonus-Insel ${levelId} / ${maxLevel}`, `Bonus Island ${levelId} / ${maxLevel}`));
      } else {
        this.logChapterTitle.setText(story.chapterTitle);
        const introEnriched = buildGearEnrichedIntro(
          story.introText,
          levelId,
          "choice",
          gameState.save.equippedCosmetics,
          gameState.save.purchasedCargo
        ).text;
        const body = completed ? `${introEnriched}

${story.outroText}` : introEnriched;
        this.logBodyText.setText(body);
        this.logPageText.setText(t(`Kapitel ${levelId} / ${maxLevel}`, `Chapter ${levelId} / ${maxLevel}`));
      }
      this.logPrevBtn.container.setAlpha(this.logPageIdx > 0 ? 1 : 0.4);
      this.logNextBtn.container.setAlpha(this.logPageIdx < maxLevel - 1 ? 1 : 0.4);
    }
    refreshMapState() {
      const unlockedMax = gameState.recomputeUnlockedLevel();
      const req = gameState.getNextCargoRequirement();
      const activeProfile = getActiveProfile();
      const isVeryNarrow = this.scale.width < 560;
      this.subtitleText.setText(
        isVeryNarrow ? t(`Kapit\xE4n: ${activeProfile.name}`, `Captain: ${activeProfile.name}`) : t(
          `Kapit\xE4n: ${activeProfile.name} \xB7 Tippe auf eine Insel!`,
          `Captain: ${activeProfile.name} \xB7 Tap an island!`
        )
      );
      this.coinBadge.setCoins(gameState.save.totalCoins);
      this.harborJosefine.refreshEquipment();
      this.bottleTagText?.setText(t("Flaschenpost!", "Bottle Mail!"));
      for (const node of this.nodes) {
        const level = getLevelById(node.level.id);
        node.level = level;
        node.labelText.setText(level.title);
        const unlocked = level.id <= unlockedMax;
        const isAwaitingCargo = req?.nextLevelId === level.id;
        const isCurrent = unlocked ? level.id === unlockedMax && !req : isAwaitingCargo;
        const earnedStars = gameState.save.stars[level.id] ?? 0;
        this.tweens.killTweensOf(node.halo);
        node.halo.clear();
        node.halo.setScale(1).setAlpha(1);
        if (isCurrent) {
          node.halo.lineStyle(5, isAwaitingCargo ? 16096779 : 16707722, 0.95);
          node.halo.strokeCircle(0, -4, 42);
          node.halo.fillStyle(isAwaitingCargo ? 16096779 : 16498468, 0.24);
          node.halo.fillCircle(0, -4, 42);
          this.tweens.add({
            targets: node.halo,
            scaleX: 1.12,
            scaleY: 1.12,
            alpha: 0.45,
            duration: 850,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
          });
        }
        if (unlocked) {
          node.islandSprite.clearTint();
          node.islandSprite.setAlpha(1);
        } else if (isAwaitingCargo) {
          node.islandSprite.setTint(16708551);
          node.islandSprite.setAlpha(0.88);
        } else {
          node.islandSprite.setTint(9741240);
          node.islandSprite.setAlpha(0.75);
        }
        node.lockSprite.setVisible(!unlocked && !isAwaitingCargo);
        if (isAwaitingCargo && req) {
          node.cargoBadgeGroup.setVisible(true);
          node.cargoIcon.setFrame(req.cargo.iconFrame);
          node.cargoPriceText.setText(`${req.cargo.price} G`);
          node.cargoBadgeBg.clear();
          node.cargoBadgeBg.fillStyle(req.canAfford ? 1409085 : 7877903, 0.92);
          node.cargoBadgeBg.fillRoundedRect(-28, -28, 56, 56, 14);
          node.cargoBadgeBg.lineStyle(2.5, 16707722, 1);
          node.cargoBadgeBg.strokeRoundedRect(-28, -28, 56, 56, 14);
        } else {
          node.cargoBadgeGroup.setVisible(false);
        }
        node.labelText.setColor(unlocked ? "#fef3c7" : isAwaitingCargo ? "#fde68a" : "#cbd5e1");
        node.starsGroup.setVisible(unlocked);
        node.starIcons.forEach((star, s) => {
          if (s < earnedStars) {
            star.clearTint();
            star.setAlpha(1);
          } else {
            star.setTint(3359061);
            star.setAlpha(0.5);
          }
        });
        const bonusUnlocked = gameState.isBonusUnlocked(level.id);
        const bonusDone = gameState.isBonusCompleted(level.id);
        this.tweens.killTweensOf(node.bonusGlow);
        node.bonusGlow.clear();
        node.bonusGlow.setScale(1).setAlpha(1);
        if (bonusUnlocked) {
          node.bonusIslandSprite.setTint(16707722);
          node.bonusIslandSprite.setAlpha(1);
          if (!bonusDone) {
            node.bonusGlow.lineStyle(3, 15235577, 0.9);
            node.bonusGlow.strokeCircle(0, 0, 20);
            node.bonusGlow.fillStyle(16707722, 0.25);
            node.bonusGlow.fillCircle(0, 0, 20);
            this.tweens.add({
              targets: node.bonusGlow,
              scaleX: 1.15,
              scaleY: 1.15,
              alpha: 0.45,
              duration: 900,
              yoyo: true,
              repeat: -1,
              ease: "Sine.easeInOut"
            });
          } else {
            node.bonusGlow.lineStyle(2.5, 2278750, 0.9);
            node.bonusGlow.strokeCircle(0, 0, 19);
          }
          node.bonusBadgeText.setText(bonusDone ? "\u2713" : "\u2605");
          node.bonusBadgeText.setColor(bonusDone ? "#86efac" : "#fef08a");
        } else {
          node.bonusIslandSprite.setTint(9741240);
          node.bonusIslandSprite.setAlpha(0.65);
          node.bonusBadgeText.setText("\u23F3");
          node.bonusBadgeText.setColor("#e2e8f0");
        }
      }
      if (req) {
        this.harborIcon.setVisible(true);
        this.harborJosefine.setVisible(false);
        this.harborIcon.setFrame(req.cargo.iconFrame);
        this.harborTargetLevel = req.nextLevelId;
        const nextLvl = getLevelById(req.nextLevelId);
        this.harborTitleText.setText(
          t(
            `N\xE4chste Ladung: ${req.cargo.name} (${req.cargo.price} M\xFCnzen)`,
            `Next Cargo: ${req.cargo.name} (${req.cargo.price} Coins)`
          )
        );
        if (req.canAfford) {
          this.harborActionMode = "buy";
          this.harborDescText.setText(
            t(
              `Genug Gold! Schalte ${nextLvl.islandName} frei.`,
              `Enough gold! Unlock ${nextLvl.islandName}.`
            )
          );
          this.harborDescText.setColor("#bbf7d0");
          this.harborActionBtn.setLabel(t("Kaufen!", "Buy!"));
          this.harborActionBtn.container.setVisible(true);
        } else {
          this.harborActionMode = "earn";
          this.harborTargetLevel = gameState.save.unlockedLevel;
          this.harborDescText.setText(
            t(
              `Noch ${req.missingCoins} M\xFCnzen n\xF6tig! Spiele ein Level noch mal.`,
              `Need ${req.missingCoins} more coins! Replay a level to earn gold.`
            )
          );
          this.harborDescText.setColor("#fde68a");
          this.harborActionBtn.setLabel(t("Gold holen", "Earn Gold"));
          this.harborActionBtn.container.setVisible(true);
        }
      } else if (unlockedMax === 11 && gameState.isLevelCompleted(11)) {
        this.harborIcon.setVisible(false);
        this.harborJosefine.setVisible(true);
        this.harborActionMode = "sail";
        this.harborTargetLevel = 11;
        this.harborTitleText.setText(
          t(
            "Kronenschatz gefunden \u2013 alle 11 Kapitel geschafft!",
            "Crown Treasure found \u2014 all 11 chapters completed!"
          )
        );
        this.harborDescText.setText(
          t(
            "Spiele Level noch mal f\xFCr Gold und schau im Laden vorbei!",
            "Replay levels for more gold and visit the Shop!"
          )
        );
        this.harborDescText.setColor("#fef3c7");
        this.harborActionBtn.setLabel(t("Finale", "Finale"));
        this.harborActionBtn.container.setVisible(true);
      } else {
        const story = getStoryForLevel(unlockedMax);
        const lvl = getLevelById(unlockedMax);
        this.harborIcon.setVisible(false);
        this.harborJosefine.setVisible(true);
        this.harborActionMode = "sail";
        this.harborTargetLevel = unlockedMax;
        this.harborTitleText.setText(story.chapterTitle);
        this.harborDescText.setText(
          t(
            `Tippe auf Insel ${unlockedMax} (${lvl.title}) f\xFCr F\xE4sser, Schloss & Kanone!`,
            `Tap Island ${unlockedMax} (${lvl.title}) for Barrels, Lock & Cannon!`
          )
        );
        this.harborDescText.setColor("#fef3c7");
        this.harborActionBtn.setLabel(
          unlockedMax === 11 ? t("Zum Finale!", "To Finale!") : t("Segeln!", "Set Sail!")
        );
        this.harborActionBtn.container.setVisible(true);
      }
    }
    startLevel(levelId, mode, bonusDifficulty, wagerPaid) {
      if (this.transitionStarted) return;
      this.transitionStarted = true;
      gameState.activeLevelId = levelId;
      gameState.playMode = mode;
      this.scene.start("PlayScene", { levelId, mode, bonusDifficulty, wagerPaid });
    }
    showToast(msg) {
      const maxW = Math.max(200, this.scale.width - 56);
      this.toastText.setWordWrapWidth(maxW);
      this.toastText.setFontSize(this.scale.width < 460 ? "14.5px" : "17px");
      this.toastText.setText(msg);
      const tw = Math.min(this.scale.width - 24, Math.max(220, this.toastText.width + 36));
      const th = Math.max(44, this.toastText.height + 16);
      this.toastBg.clear();
      this.toastBg.fillStyle(4528643, 0.94);
      this.toastBg.fillRoundedRect(-tw / 2, -th / 2, tw, th, 16);
      this.toastBg.lineStyle(3, 16498468, 1);
      this.toastBg.strokeRoundedRect(-tw / 2, -th / 2, tw, th, 16);
      this.toastContainer.setAlpha(1);
      this.toastTimer?.remove();
      this.toastTimer = this.time.delayedCall(2600, () => {
        this.tweens.add({ targets: this.toastContainer, alpha: 0, duration: 250 });
      });
    }
    applyLayout(w, h) {
      const pad = Math.max(10, Math.round(Math.min(w, h) * 0.024));
      const safe = getSafeAreaInsets();
      const padLeft = pad + safe.left;
      const padRight = pad + safe.right;
      const padTop = pad + safe.top;
      const padBottom = pad + safe.bottom;
      const safeW = Math.max(240, w - padLeft - padRight);
      const centerX = padLeft + safeW / 2;
      const isNarrow = w < 780;
      const isShort = h < 480;
      const isPortrait = w < h * 0.98;
      const activeProfile = getActiveProfile();
      this.subtitleText.setText(
        w < 560 ? t(`Kapit\xE4n: ${activeProfile.name}`, `Captain: ${activeProfile.name}`) : t(
          `Kapit\xE4n: ${activeProfile.name} \xB7 Tippe auf eine Insel!`,
          `Captain: ${activeProfile.name} \xB7 Tap an island!`
        )
      );
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(w / 2, h / 2).setScale(bgScale);
      let headerY;
      let pillW;
      let pillH;
      let pillCenterX;
      const audioW = this.audioControls.width;
      const hudY = padTop + 22;
      if (isNarrow) {
        const neededRow1W = 280 + 130 + audioW + 24;
        const hudScale = Math.min(0.92, Math.max(0.56, safeW / neededRow1W));
        this.backBtn.setScale(hudScale).setPosition(padLeft + 39 * hudScale, hudY);
        this.logbookBtn.setScale(hudScale).setPosition(padLeft + (39 + 92) * hudScale, hudY);
        this.shopSceneBtn.setScale(hudScale).setPosition(padLeft + (39 + 92 + 94) * hudScale, hudY);
        this.audioControls.container.setScale(hudScale).setPosition(w - padRight - audioW / 2 * hudScale, hudY);
        this.coinBadge.container.setScale(hudScale).setPosition(w - padRight - (audioW + 71) * hudScale, hudY);
        headerY = padTop + 72;
        const pScale = Math.min(0.88, Math.max(0.64, safeW / 470));
        this.profileBtn.setScale(pScale).setPosition(padLeft + 48 * pScale, headerY);
        this.certificatesBtn.setScale(pScale).setPosition(w - padRight - 52 * pScale, headerY);
        const pillLeft = padLeft + 96 * pScale + 8;
        const pillRight = w - padRight - 104 * pScale - 8;
        pillW = Math.min(390, Math.max(150, pillRight - pillLeft));
        pillH = isShort ? 46 : 52;
        pillCenterX = pillLeft + (pillRight - pillLeft) / 2;
      } else {
        const neededWideW = 486 + 220 + 130 + audioW + 32;
        const hudScale = Math.min(isShort ? 0.84 : 1, Math.max(0.6, safeW / neededWideW));
        this.backBtn.setScale(hudScale).setPosition(padLeft + 39 * hudScale, hudY);
        this.logbookBtn.setScale(hudScale).setPosition(padLeft + (39 + 92) * hudScale, hudY);
        this.shopSceneBtn.setScale(hudScale).setPosition(padLeft + (39 + 92 + 94) * hudScale, hudY);
        this.certificatesBtn.setScale(hudScale).setPosition(padLeft + (39 + 92 + 94 + 99) * hudScale, hudY);
        this.profileBtn.setScale(hudScale).setPosition(padLeft + (39 + 92 + 94 + 99 + 106) * hudScale, hudY);
        this.audioControls.container.setScale(hudScale).setPosition(w - padRight - audioW / 2 * hudScale, hudY);
        this.coinBadge.container.setScale(hudScale).setPosition(w - padRight - (audioW + 71) * hudScale, hudY);
        headerY = padTop + (isShort ? 26 : 30);
        const leftUsed = padLeft + 486 * hudScale;
        const rightUsed = padRight + (audioW + 136) * hudScale;
        const freeSpace = Math.max(180, w - leftUsed - rightUsed - 16);
        pillW = Math.min(freeSpace, isShort ? 280 : 320);
        pillH = isShort ? 48 : 54;
        pillCenterX = import_phaser6.default.Math.Clamp(
          centerX,
          leftUsed + pillW / 2 + 8,
          w - rightUsed - pillW / 2 - 8
        );
      }
      this.titlePill.clear();
      this.titlePill.fillStyle(4528643, 0.88);
      this.titlePill.fillRoundedRect(pillCenterX - pillW / 2, headerY - pillH / 2, pillW, pillH, 18);
      this.titlePill.lineStyle(3, 16498468, 1);
      this.titlePill.strokeRoundedRect(pillCenterX - pillW / 2, headerY - pillH / 2, pillW, pillH, 18);
      this.titleText.setPosition(pillCenterX, headerY - (isShort ? 8 : 9));
      this.titleText.setFontSize(isShort ? "19px" : isNarrow ? "21px" : "25px");
      this.subtitleText.setPosition(pillCenterX, headerY + (isShort ? 11 : 14));
      this.subtitleText.setFontSize(isShort ? "10.5px" : isNarrow ? "11.5px" : "12.5px");
      this.subtitleText.setWordWrapWidth(pillW - 18);
      const harborH = isShort ? 58 : isPortrait ? 76 : 68;
      const harborY = h - padBottom - harborH / 2;
      const stackPikoAboveHarbor = isPortrait || safeW < 700;
      let harborW;
      let harborCenterX = centerX;
      let bottomObstructionTop = harborY - harborH / 2;
      if (stackPikoAboveHarbor) {
        harborW = Math.min(safeW, 460);
        const pikoScale = Math.min(0.96, (safeW - 12) / 294);
        const pikoRowY = harborY - harborH / 2 - 22 * pikoScale - 8;
        this.pikoFlightsBtn.setScale(pikoScale).setPosition(centerX - 75 * pikoScale, pikoRowY);
        this.treasureVaultBtn.setScale(pikoScale).setPosition(centerX + 75 * pikoScale, pikoRowY);
        bottomObstructionTop = pikoRowY - 22 * pikoScale;
      } else {
        const pikoScale = isShort ? 0.8 : Math.min(1, safeW / 980);
        const pikoW = 138 * pikoScale;
        const vaultW = 146 * pikoScale;
        const buttonsGap = 8;
        const sideGap = 10;
        const buttonsBlockW = pikoW + buttonsGap + vaultW;
        harborW = Math.min(Math.max(360, safeW - buttonsBlockW - sideGap), 580);
        const totalRowW = harborW + sideGap + buttonsBlockW;
        const rowLeft = centerX - totalRowW / 2;
        harborCenterX = rowLeft + harborW / 2;
        const pikoBtnX = rowLeft + harborW + sideGap + pikoW / 2;
        const vaultBtnX = pikoBtnX + pikoW / 2 + buttonsGap + vaultW / 2;
        this.pikoFlightsBtn.setScale(pikoScale).setPosition(pikoBtnX, harborY);
        this.treasureVaultBtn.setScale(pikoScale).setPosition(vaultBtnX, harborY);
      }
      this.treasureVaultBtn.setLabel(this.getVaultButtonLabel());
      this.harborContainer.setPosition(harborCenterX, harborY);
      this.harborBg.clear();
      this.harborBg.fillStyle(4528643, 0.92);
      this.harborBg.fillRoundedRect(-harborW / 2, -harborH / 2, harborW, harborH, 18);
      this.harborBg.lineStyle(3, 16498468, 1);
      this.harborBg.strokeRoundedRect(-harborW / 2, -harborH / 2, harborW, harborH, 18);
      const iconSize = isShort ? 36 : isPortrait ? 40 : 46;
      const iconX = -harborW / 2 + iconSize * 0.6 + 8;
      this.harborIcon.setPosition(iconX, 0).setDisplaySize(iconSize, iconSize);
      this.harborJosefine.setPosition(iconX, 0).setDisplaySize(iconSize, iconSize);
      const btnScale = isShort ? 0.78 : isPortrait ? 0.78 : Math.min(0.92, harborW / 540);
      this.harborActionBtn.setScale(btnScale);
      this.harborActionBtn.setPosition(harborW / 2 - 80 * btnScale - 8, 0);
      const textLeft = iconX + iconSize * 0.55 + 8;
      const textRight = harborW / 2 - 160 * btnScale - 14;
      const availTextW = Math.max(120, textRight - textLeft);
      this.harborTitleText.setFontSize(isPortrait || isShort ? "13px" : "15.5px");
      this.harborTitleText.setWordWrapWidth(availTextW);
      this.harborDescText.setFontSize(isPortrait || isShort ? "11.5px" : "13.5px");
      this.harborDescText.setWordWrapWidth(availTextW);
      const gapY = 3;
      const totalTextH = this.harborTitleText.height + gapY + this.harborDescText.height;
      const topTextY = -totalTextH / 2;
      this.harborTitleText.setPosition(textLeft, topTextY + this.harborTitleText.height / 2);
      this.harborDescText.setPosition(
        textLeft,
        topTextY + this.harborTitleText.height + gapY + this.harborDescText.height / 2
      );
      this.toastContainer.setPosition(centerX, bottomObstructionTop - 28);
      const topBound = headerY + pillH / 2 + (isPortrait ? 34 : isShort ? 30 : 46);
      const bottomBound = bottomObstructionTop - (isPortrait ? 44 : isShort ? 44 : 58);
      const leftBound = padLeft + (isPortrait ? 52 : 66);
      const rightBound = w - padRight - (isPortrait ? 52 : 66);
      const positions = [];
      if (isPortrait) {
        const colX = [
          leftBound + (rightBound - leftBound) * 0.2,
          leftBound + (rightBound - leftBound) * 0.8
        ];
        const rowStep = (bottomBound - topBound) / 5;
        for (let i = 0; i < 10; i++) {
          const row = Math.floor(i / 2);
          const colInRow = i % 2;
          const col = row % 2 === 0 ? colInRow : 1 - colInRow;
          positions.push({ x: colX[col], y: topBound + row * rowStep });
        }
        positions.push({ x: centerX, y: topBound + 5 * rowStep });
      } else {
        const colStepTop = (rightBound - leftBound) / 5;
        const colStepBot = (rightBound - leftBound) / 4;
        const row1Y = topBound + (bottomBound - topBound) * (isShort ? 0.16 : 0.22);
        const row2Y = topBound + (bottomBound - topBound) * (isShort ? 0.8 : 0.76);
        for (let i = 0; i < 11; i++) {
          if (i < 6) {
            const waveOffset = isShort ? 0 : i % 2 === 1 ? -11 : 9;
            positions.push({ x: leftBound + i * colStepTop, y: row1Y + waveOffset });
          } else {
            const revCol = 10 - i;
            const waveOffset = isShort ? 0 : revCol % 2 === 1 ? 11 : -9;
            positions.push({ x: leftBound + revCol * colStepBot, y: row2Y + waveOffset });
          }
        }
      }
      this.pathGfx.clear();
      for (let i = 0; i < positions.length - 1; i++) {
        const a = positions[i];
        const b = positions[i + 1];
        const unlockedSegment = i + 2 <= gameState.save.unlockedLevel;
        const color = unlockedSegment ? 16707722 : 7877903;
        const alpha = unlockedSegment ? 0.95 : 0.5;
        const dist = import_phaser6.default.Math.Distance.Between(a.x, a.y, b.x, b.y);
        const steps = Math.max(4, Math.floor(dist / 22));
        for (let s = 1; s < steps; s++) {
          const t2 = s / steps;
          const px = import_phaser6.default.Math.Linear(a.x, b.x, t2);
          const py = import_phaser6.default.Math.Linear(a.y, b.y, t2);
          this.pathGfx.fillStyle(4528643, alpha * 0.65);
          this.pathGfx.fillCircle(px, py + 2, 5.5);
          this.pathGfx.fillStyle(color, alpha);
          this.pathGfx.fillCircle(px, py, 4.5);
        }
      }
      const islandDisp = isPortrait ? Math.max(44, Math.min(64, Math.round(Math.min(w, h) * 0.115))) : isShort ? Math.max(40, Math.min(52, Math.round(h * 0.12))) : Math.max(58, Math.min(82, Math.round(Math.min(w / 12.2, h / 6.9))));
      this.nodes.forEach((node, idx) => {
        const pos = positions[idx];
        node.container.setPosition(pos.x, pos.y);
        const imgSize = node.level.id === 11 ? islandDisp * 1.18 : node.level.id === 10 ? islandDisp * 1.06 : islandDisp;
        node.islandSprite.setDisplaySize(imgSize, imgSize);
        node.lockSprite.setDisplaySize(imgSize * 0.48, imgSize * 0.48);
        const badgeR = Math.max(12, Math.round(imgSize * 0.21));
        const unlocked = node.level.id <= gameState.save.unlockedLevel;
        node.numBadge.clear();
        node.numBadge.fillStyle(
          node.level.id === 11 && unlocked ? 15381256 : unlocked ? 16096779 : 6583435,
          1
        );
        node.numBadge.fillCircle(0, 0, badgeR);
        node.numBadge.lineStyle(2.5, node.level.id === 11 ? 16707722 : 4528643, 1);
        node.numBadge.strokeCircle(0, 0, badgeR);
        node.numText.setFontSize(`${Math.max(14, Math.round(badgeR * 1.1))}px`);
        node.numContainer.setPosition(-imgSize * 0.36, -imgSize * 0.36);
        const bonusOffX = imgSize * 0.56;
        const bonusOffY = -imgSize * 0.34;
        const bonusX = pos.x + bonusOffX;
        const bonusY = pos.y + bonusOffY;
        const bonusUnlocked = gameState.isBonusUnlocked(node.level.id);
        const bonusDone = gameState.isBonusCompleted(node.level.id);
        for (let t2 = 0.35; t2 <= 0.75; t2 += 0.2) {
          const tx = import_phaser6.default.Math.Linear(pos.x, bonusX, t2);
          const ty = import_phaser6.default.Math.Linear(pos.y - 4, bonusY, t2);
          this.pathGfx.fillStyle(bonusUnlocked ? 16707722 : 9741240, bonusUnlocked ? 0.9 : 0.45);
          this.pathGfx.fillCircle(tx, ty, 2.5);
        }
        node.bonusContainer.setPosition(bonusX, bonusY);
        const bonusSize = Math.max(24, Math.round(imgSize * 0.42));
        node.bonusIslandSprite.setDisplaySize(bonusSize, bonusSize);
        const bBadgeR = Math.max(9, Math.round(bonusSize * 0.34));
        node.bonusBadgeBg.clear();
        node.bonusBadgeBg.fillStyle(
          bonusDone ? 1483594 : bonusUnlocked ? 9647082 : 4674921,
          0.96
        );
        node.bonusBadgeBg.fillCircle(bonusSize * 0.28, -bonusSize * 0.28, bBadgeR);
        node.bonusBadgeBg.lineStyle(2, 16707722, 1);
        node.bonusBadgeBg.strokeCircle(bonusSize * 0.28, -bonusSize * 0.28, bBadgeR);
        node.bonusBadgeText.setPosition(bonusSize * 0.28, -bonusSize * 0.28).setFontSize(`${Math.max(11, Math.round(bBadgeR * 1.1))}px`);
        const labelFontSize = isShort ? 12 : isPortrait ? 14 : Math.max(14, Math.min(17, Math.round(w / 65)));
        node.labelText.setFontSize(`${labelFontSize}px`);
        node.labelText.setPosition(0, imgSize * 0.46 + (isShort ? 8 : 11));
        const pillWidth = Math.max(isShort ? 82 : 98, node.labelText.width + 16);
        const pillHeight = isShort ? 21 : 25;
        const pillCenterY = node.labelText.y;
        node.labelBg.clear();
        node.labelBg.fillStyle(unlocked ? 4528643 : 3359061, 0.9);
        node.labelBg.fillRoundedRect(-pillWidth / 2, pillCenterY - pillHeight / 2, pillWidth, pillHeight, 10);
        node.labelBg.lineStyle(2, unlocked ? 16498468 : 9741240, 1);
        node.labelBg.strokeRoundedRect(-pillWidth / 2, pillCenterY - pillHeight / 2, pillWidth, pillHeight, 10);
        node.starsGroup.setPosition(0, pillCenterY + (isShort ? 17 : 22));
        node.starsGroup.setScale(isShort ? 0.74 : 0.94);
        const hitW = Math.max(96, pillWidth, Math.round(imgSize * 1.65));
        const hitH = imgSize + 52;
        node.hitZone.setSize(hitW, hitH);
        const hitRect = node.hitZone.input?.hitArea;
        hitRect?.setSize(hitW, hitH);
      });
      this.updateBottleCandidates(
        positions,
        islandDisp,
        topBound,
        bottomBound,
        leftBound,
        rightBound,
        centerX,
        isPortrait,
        isShort
      );
      this.layoutMessageBottle(w, h, isPortrait, isShort);
      if (this.shopOpen) this.layoutShopModal(w, h);
      if (this.logOpen) this.layoutLogbookModal(w, h);
      if (this.modeOpen) this.layoutModeModal(w, h);
      if (this.bonusSetupOpen) this.layoutBonusSetupModal(w, h);
      if (this.bottleOpen) this.layoutBottleModal(w, h);
    }
    layoutBonusSetupModal(w, h) {
      const safe = getSafeAreaInsets();
      this.bonusSetupScrim.clear();
      this.bonusSetupScrim.fillStyle(988970, 0.68);
      this.bonusSetupScrim.fillRect(0, 0, w, h);
      const isPortrait = w < h * 0.95;
      const availW = Math.max(264, w - safe.left - safe.right - 22);
      const availH = Math.max(300, h - safe.top - safe.bottom - 16);
      const pw = Math.min(availW, isPortrait ? 430 : 640);
      const ph = Math.min(availH, isPortrait ? 650 : 548);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      const topY = py - ph / 2;
      const bottomY = py + ph / 2;
      this.bonusSetupPanel.clear();
      this.bonusSetupPanel.fillStyle(16776171, 0.98);
      this.bonusSetupPanel.fillRoundedRect(px - pw / 2, topY, pw, ph, 26);
      this.bonusSetupPanel.lineStyle(6, 7020968, 1);
      this.bonusSetupPanel.strokeRoundedRect(px - pw / 2, topY, pw, ph, 26);
      this.bonusSetupPanel.fillStyle(9647082, 1);
      this.bonusSetupPanel.fillRoundedRect(px - pw / 2 + 12, topY + 12, pw - 24, 46, 16);
      this.bonusSetupHeader.setPosition(px, topY + 35).setFontSize(pw < 360 ? "17px" : "21px").setWordWrapWidth(pw - 36);
      const subRowY = topY + 78;
      const goldFontSize = pw < 380 ? 13.5 : 15;
      this.bonusSetupGoldText.setFontSize(`${goldFontSize}px`);
      const goldCoinSize = pw < 380 ? 20 : 22;
      const goldPillW = Math.max(118, goldCoinSize + 10 + this.bonusSetupGoldText.width + 20);
      const goldPillH = 30;
      if (isPortrait || pw < 480) {
        this.bonusSetupSubtitle.setPosition(px, topY + 70).setFontSize(pw < 360 ? "12.5px" : "13.5px").setWordWrapWidth(pw - 32);
        const pillY = topY + 96;
        this.bonusSetupGoldBg.clear();
        this.bonusSetupGoldBg.fillStyle(4528643, 0.92);
        this.bonusSetupGoldBg.fillRoundedRect(px - goldPillW / 2, pillY - goldPillH / 2, goldPillW, goldPillH, 15);
        this.bonusSetupGoldBg.lineStyle(2.5, 16498468, 1);
        this.bonusSetupGoldBg.strokeRoundedRect(px - goldPillW / 2, pillY - goldPillH / 2, goldPillW, goldPillH, 15);
        const startX = px - (goldCoinSize + 8 + this.bonusSetupGoldText.width) / 2;
        this.bonusSetupGoldCoin.setPosition(startX + goldCoinSize / 2, pillY).setDisplaySize(goldCoinSize, goldCoinSize);
        this.bonusSetupGoldText.setPosition(startX + goldCoinSize + 8, pillY);
      } else {
        const goldPillX = px + pw / 2 - 18 - goldPillW / 2;
        this.bonusSetupGoldBg.clear();
        this.bonusSetupGoldBg.fillStyle(4528643, 0.92);
        this.bonusSetupGoldBg.fillRoundedRect(goldPillX - goldPillW / 2, subRowY - goldPillH / 2, goldPillW, goldPillH, 15);
        this.bonusSetupGoldBg.lineStyle(2.5, 16498468, 1);
        this.bonusSetupGoldBg.strokeRoundedRect(goldPillX - goldPillW / 2, subRowY - goldPillH / 2, goldPillW, goldPillH, 15);
        const startX = goldPillX - (goldCoinSize + 8 + this.bonusSetupGoldText.width) / 2;
        this.bonusSetupGoldCoin.setPosition(startX + goldCoinSize / 2, subRowY).setDisplaySize(goldCoinSize, goldCoinSize);
        this.bonusSetupGoldText.setPosition(startX + goldCoinSize + 8, subRowY);
        const subMaxW = goldPillX - goldPillW / 2 - (px - pw / 2 + 20) - 10;
        const subCenterX = px - pw / 2 + 18 + subMaxW / 2;
        this.bonusSetupSubtitle.setPosition(subCenterX, subRowY).setFontSize("14.5px").setWordWrapWidth(Math.max(140, subMaxW));
      }
      const btnY = bottomY - 34;
      const btnScale = Math.min(0.96, (pw - 36) / 382);
      this.bonusSetupStartBtn.setScale(btnScale).setPosition(px - 74 * btnScale, btnY);
      this.bonusSetupBackBtn.setScale(btnScale).setPosition(px + 114 * btnScale, btnY);
      const summaryW = pw - 32;
      const summaryH = isPortrait ? 44 : 38;
      const summaryY = btnY - 26 * btnScale - summaryH / 2 - 8;
      const activeCfg = getBonusDifficulty(this.selectedBonusDifficulty);
      this.bonusSetupSummaryBg.clear();
      this.bonusSetupSummaryBg.fillStyle(activeCfg.wager === 0 ? 14482663 : 15984895, 1);
      this.bonusSetupSummaryBg.fillRoundedRect(px - summaryW / 2, summaryY - summaryH / 2, summaryW, summaryH, 12);
      this.bonusSetupSummaryBg.lineStyle(2.5, activeCfg.wager === 0 ? 1483594 : 9647082, 1);
      this.bonusSetupSummaryBg.strokeRoundedRect(px - summaryW / 2, summaryY - summaryH / 2, summaryW, summaryH, 12);
      let sumFont = pw < 380 ? 11.5 : 13;
      this.bonusSetupSummaryText.setFontSize(`${sumFont}px`).setWordWrapWidth(summaryW - 20);
      while (this.bonusSetupSummaryText.height > summaryH - 6 && sumFont > 9.5) {
        sumFont -= 0.5;
        this.bonusSetupSummaryText.setFontSize(`${sumFont}px`);
      }
      this.bonusSetupSummaryText.setPosition(px, summaryY);
      const cardsTop = isPortrait || pw < 480 ? topY + 118 : topY + 100;
      const cardsBottom = summaryY - summaryH / 2 - 10;
      const cardsAvailH = Math.max(160, cardsBottom - cardsTop);
      const coins = gameState.save.totalCoins;
      const useSingleCol = isPortrait || pw < 460;
      const cols = useSingleCol ? 1 : 2;
      const rows = useSingleCol ? 4 : 2;
      const gapX = 12;
      const gapY = useSingleCol ? 8 : 12;
      const cardW = Math.floor((pw - 32 - gapX * (cols - 1)) / cols);
      const cardH = Math.floor((cardsAvailH - gapY * (rows - 1)) / rows);
      this.bonusTierCards.forEach((card, idx) => {
        const cfg = card.config;
        const canAfford = coins >= cfg.wager;
        const isSelected = cfg.id === this.selectedBonusDifficulty;
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cx = px - (cols - 1) * (cardW + gapX) / 2 + col * (cardW + gapX);
        const cy = cardsTop + cardH / 2 + row * (cardH + gapY);
        card.bg.clear();
        const fill = canAfford ? cfg.fillColor : 14870768;
        const border = isSelected ? 9647082 : canAfford ? cfg.borderColor : 9741240;
        card.bg.fillStyle(fill, canAfford ? 1 : 0.78);
        card.bg.fillRoundedRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 16);
        if (isSelected) {
          card.bg.lineStyle(5, 16096779, 1);
          card.bg.strokeRoundedRect(cx - cardW / 2 - 2, cy - cardH / 2 - 2, cardW + 4, cardH + 4, 18);
        }
        card.bg.lineStyle(isSelected ? 3.5 : 2.5, border, 1);
        card.bg.strokeRoundedRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 16);
        card.zone.setPosition(cx, cy).setSize(cardW, cardH);
        const hitRect = card.zone.input?.hitArea;
        hitRect?.setSize(cardW, cardH);
        const badgeFont = pw < 380 ? 10.5 : 11.5;
        card.badgeText.setFontSize(`${badgeFont}px`);
        const badgeW = Math.max(72, card.badgeText.width + 16);
        const badgeH = 22;
        const badgeX = cx + cardW / 2 - badgeW / 2 - 10;
        const badgeY = cy - cardH / 2 + badgeH / 2 + 8;
        card.badgeBg.clear();
        card.badgeBg.fillStyle(canAfford ? cfg.badgeColor : 6583435, 1);
        card.badgeBg.fillRoundedRect(badgeX - badgeW / 2, badgeY - badgeH / 2, badgeW, badgeH, 10);
        card.badgeText.setPosition(badgeX, badgeY);
        const textLeft = cx - cardW / 2 + 12;
        const titleMaxW = Math.max(90, badgeX - badgeW / 2 - textLeft - 6);
        const fullTextW = cardW - 24;
        let tSize = useSingleCol ? cardH < 72 ? 15 : 16.5 : 18.5;
        let wSize = useSingleCol ? cardH < 72 ? 12.5 : 13.5 : 14.5;
        let dSize = useSingleCol ? cardH < 72 ? 10.5 : 11.5 : 12;
        card.titleText.setFontSize(`${tSize}px`).setWordWrapWidth(titleMaxW);
        card.wagerText.setFontSize(`${wSize}px`).setWordWrapWidth(fullTextW);
        card.detailText.setFontSize(`${dSize}px`).setWordWrapWidth(fullTextW);
        while (card.titleText.height + card.wagerText.height + card.detailText.height + 10 > cardH - 12 && dSize > 9.5) {
          tSize = Math.max(13, tSize - 0.5);
          wSize = Math.max(11, wSize - 0.5);
          dSize = Math.max(9.5, dSize - 0.5);
          card.titleText.setFontSize(`${tSize}px`);
          card.wagerText.setFontSize(`${wSize}px`);
          card.detailText.setFontSize(`${dSize}px`);
        }
        const rowGap = useSingleCol ? 2 : 5;
        const blockH = card.titleText.height + rowGap + card.wagerText.height + rowGap + card.detailText.height;
        const blockTop = cy - blockH / 2;
        card.titleText.setPosition(textLeft, blockTop + card.titleText.height / 2);
        card.wagerText.setPosition(
          textLeft,
          blockTop + card.titleText.height + rowGap + card.wagerText.height / 2
        );
        card.detailText.setPosition(
          textLeft,
          blockTop + card.titleText.height + rowGap + card.wagerText.height + rowGap + card.detailText.height / 2
        );
        const alpha = canAfford ? 1 : 0.72;
        card.badgeText.setAlpha(alpha);
        card.titleText.setAlpha(alpha);
        card.wagerText.setAlpha(alpha);
        card.detailText.setAlpha(alpha);
      });
    }
    layoutModeModal(w, h) {
      const safe = getSafeAreaInsets();
      this.modeScrim.clear();
      this.modeScrim.fillStyle(988970, 0.66);
      this.modeScrim.fillRect(0, 0, w, h);
      const isPortrait = w < h * 0.95;
      const availW = Math.max(260, w - safe.left - safe.right - 24);
      const availH = Math.max(280, h - safe.top - safe.bottom - 16);
      const pw = Math.min(availW, isPortrait ? 430 : 620);
      const ph = Math.min(availH, isPortrait ? 650 : 548);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      this.modePanel.clear();
      this.modePanel.fillStyle(16776171, 0.98);
      this.modePanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
      this.modePanel.lineStyle(6, 7877903, 1);
      this.modePanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
      this.modePanel.fillStyle(16096779, 1);
      this.modePanel.fillRoundedRect(px - pw / 2 + 12, py - ph / 2 + 12, pw - 24, 46, 16);
      this.modeHeaderText.setPosition(px, py - ph / 2 + 35).setFontSize(pw < 360 ? "18px" : "22px").setWordWrapWidth(pw - 42);
      this.modeSubtitleText.setPosition(px, py - ph / 2 + 73).setFontSize(pw < 360 ? "12.5px" : "14.5px").setWordWrapWidth(pw - 36);
      const closeBtnY = py + ph / 2 - 30;
      this.modeCloseBtn.setScale(Math.min(0.94, pw / 360)).setPosition(px, closeBtnY);
      const stripW = pw - 32;
      const stripH = Math.min(72, Math.max(58, Math.floor(ph * 0.135)));
      const bonusY = closeBtnY - 26 - stripH / 2 - 4;
      const cannonY = bonusY - stripH - 8;
      const layoutStrip = (bg, zone, icon, title, desc, btn, sy, fill, border) => {
        bg.clear();
        bg.fillStyle(fill, 1);
        bg.fillRoundedRect(px - stripW / 2, sy - stripH / 2, stripW, stripH, 16);
        bg.lineStyle(3.5, border, 1);
        bg.strokeRoundedRect(px - stripW / 2, sy - stripH / 2, stripW, stripH, 16);
        zone.setPosition(px, sy).setSize(stripW, stripH);
        const iconX = px - stripW / 2 + 28;
        icon.setPosition(iconX, sy);
        const btnScale = Math.min(0.88, Math.max(0.68, stripW / 445));
        const btnX = px + stripW / 2 - 74 * btnScale - 10;
        btn.setScale(btnScale).setPosition(btnX, sy);
        const textLeft = iconX + 26;
        const textW = Math.max(115, btnX - 72 * btnScale - textLeft - 8);
        let tSize = pw < 390 ? 12.5 : 15;
        let dSize = pw < 390 ? 10 : 11.5;
        title.setFontSize(`${tSize}px`).setWordWrapWidth(textW);
        desc.setFontSize(`${dSize}px`).setWordWrapWidth(textW);
        while (title.height + 2 + desc.height > stripH - 10 && tSize > 10.5) {
          tSize -= 0.5;
          dSize = Math.max(9.2, dSize - 0.5);
          title.setFontSize(`${tSize}px`);
          desc.setFontSize(`${dSize}px`);
        }
        const totalH = title.height + 2 + desc.height;
        const topY = sy - totalH / 2;
        title.setPosition(textLeft, topY + title.height / 2);
        desc.setPosition(textLeft, topY + title.height + 2 + desc.height / 2);
      };
      layoutStrip(
        this.modeCannonBarBg,
        this.modeCannonZone,
        this.modeCannonIcon,
        this.modeCannonTitle,
        this.modeCannonDesc,
        this.modeCannonBtn,
        cannonY,
        1976635,
        16096779
      );
      layoutStrip(
        this.modeBonusBarBg,
        this.modeBonusZone,
        this.modeBonusIcon,
        this.modeBonusTitle,
        this.modeBonusDesc,
        this.modeBonusBtn,
        bonusY,
        15984895,
        9647082
      );
      const cardsTop = py - ph / 2 + 92;
      const cardsBottom = cannonY - stripH / 2 - 8;
      const cardsAvailH = Math.max(128, cardsBottom - cardsTop);
      const drawCard = (bg, zone, icon, title, desc, stars, btn, cx, cy, cw, ch, fill, border, isHorizontalCard) => {
        bg.clear();
        bg.fillStyle(fill, 1);
        bg.fillRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 18);
        bg.lineStyle(3.5, border, 1);
        bg.strokeRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 18);
        zone.setPosition(cx, cy).setSize(cw, ch);
        if (isHorizontalCard) {
          const iconSize = Math.min(52, ch - 22);
          const ix = cx - cw / 2 + iconSize * 0.6 + 10;
          icon.setPosition(ix, cy).setDisplaySize(iconSize, iconSize);
          const btnScale = Math.min(0.78, cw * 0.36 / 166);
          const bx = cx + cw / 2 - 86 * btnScale - 10;
          btn.setScale(btnScale).setPosition(bx, cy + 12);
          const tx = ix + iconSize * 0.55 + 8;
          const maxTW = Math.max(105, bx - 84 * btnScale - tx - 8);
          let tSize = cw < 360 ? 15.5 : 17;
          let dSize = cw < 360 ? 10.5 : 11.5;
          title.setOrigin(0, 0.5).setFontSize(`${tSize}px`).setWordWrapWidth(maxTW);
          desc.setOrigin(0, 0.5).setFontSize(`${dSize}px`).setWordWrapWidth(maxTW);
          stars.setOrigin(0, 0.5).setFontSize(cw < 360 ? "11.5px" : "12.5px").setWordWrapWidth(maxTW);
          while (title.height + 2 + desc.height + 2 + stars.height > ch - 12 && dSize > 9.5) {
            dSize -= 0.5;
            tSize = Math.max(13.5, tSize - 0.5);
            title.setFontSize(`${tSize}px`);
            desc.setFontSize(`${dSize}px`);
          }
          const totalH = title.height + 2 + desc.height + 2 + stars.height;
          const topY = cy - totalH / 2;
          title.setPosition(tx, topY + title.height / 2);
          desc.setPosition(tx, topY + title.height + 2 + desc.height / 2);
          stars.setPosition(tx, topY + title.height + 2 + desc.height + 2 + stars.height / 2);
        } else {
          const iconSize = Math.min(58, ch * 0.27);
          icon.setPosition(cx, cy - ch / 2 + iconSize * 0.62 + 8).setDisplaySize(iconSize, iconSize);
          title.setOrigin(0.5).setPosition(cx, cy - ch * 0.08).setFontSize(cw < 220 ? "18px" : "21px");
          desc.setOrigin(0.5).setPosition(cx, cy + ch * 0.09).setFontSize(cw < 220 ? "12px" : "13px").setWordWrapWidth(cw - 24);
          stars.setOrigin(0.5).setPosition(cx, cy + ch * 0.24).setFontSize("13.5px");
          const btnScale = Math.min(0.92, (cw - 24) / 172);
          btn.setScale(btnScale).setPosition(cx, cy + ch / 2 - 28);
        }
      };
      if (isPortrait || pw < 440) {
        const cw = pw - 32;
        const ch = Math.floor((cardsAvailH - 10) / 2);
        const c1y = cardsTop + ch / 2;
        const c2y = c1y + ch + 10;
        drawCard(
          this.modeChoiceCardBg,
          this.modeChoiceZone,
          this.modeChoiceIcon,
          this.modeChoiceTitle,
          this.modeChoiceDesc,
          this.modeChoiceStars,
          this.modeChoiceBtn,
          px,
          c1y,
          cw,
          ch,
          16708551,
          14251782,
          true
        );
        drawCard(
          this.modeLockCardBg,
          this.modeLockZone,
          this.modeLockIcon,
          this.modeLockTitle,
          this.modeLockDesc,
          this.modeLockStars,
          this.modeLockBtn,
          px,
          c2y,
          cw,
          ch,
          14742270,
          165063,
          true
        );
        this.modeLockBadgeBg.clear();
        this.modeLockBadgeBg.fillStyle(165063, 1);
        this.modeLockBadgeBg.fillRoundedRect(px + cw / 2 - 114, c2y - ch / 2 + 8, 102, 22, 10);
        this.modeLockBadgeText.setPosition(px + cw / 2 - 63, c2y - ch / 2 + 19);
      } else {
        const cw = Math.floor((pw - 48) / 2);
        const ch = cardsAvailH;
        const cy = cardsTop + ch / 2;
        const c1x = px - cw / 2 - 8;
        const c2x = px + cw / 2 + 8;
        drawCard(
          this.modeChoiceCardBg,
          this.modeChoiceZone,
          this.modeChoiceIcon,
          this.modeChoiceTitle,
          this.modeChoiceDesc,
          this.modeChoiceStars,
          this.modeChoiceBtn,
          c1x,
          cy,
          cw,
          ch,
          16708551,
          14251782,
          false
        );
        drawCard(
          this.modeLockCardBg,
          this.modeLockZone,
          this.modeLockIcon,
          this.modeLockTitle,
          this.modeLockDesc,
          this.modeLockStars,
          this.modeLockBtn,
          c2x,
          cy,
          cw,
          ch,
          14742270,
          165063,
          false
        );
        this.modeLockBadgeBg.clear();
        this.modeLockBadgeBg.fillStyle(165063, 1);
        this.modeLockBadgeBg.fillRoundedRect(c2x + cw / 2 - 110, cy - ch / 2 + 8, 100, 22, 10);
        this.modeLockBadgeText.setPosition(c2x + cw / 2 - 60, cy - ch / 2 + 19);
      }
    }
    layoutShopModal(w, h) {
      const safe = getSafeAreaInsets();
      this.shopScrim.clear();
      this.shopScrim.fillStyle(988970, 0.62);
      this.shopScrim.fillRect(0, 0, w, h);
      const pw = Math.min(w - safe.left - safe.right - 28, 490);
      const ph = Math.min(h - safe.top - safe.bottom - 28, 440);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      this.shopPanel.clear();
      this.shopPanel.fillStyle(16776171, 0.98);
      this.shopPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
      this.shopPanel.lineStyle(5, 7877903, 1);
      this.shopPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
      this.shopPanel.fillStyle(16096779, 1);
      this.shopPanel.fillRoundedRect(px - pw / 2 + 10, py - ph / 2 + 10, pw - 20, 52, 16);
      this.shopTitle.setPosition(px, py - ph / 2 + 36).setFontSize(pw < 350 ? "19px" : "24px");
      const previewY = py - ph * 0.16;
      const iconSize = Math.min(82, ph * 0.2);
      const shipSize = Math.min(112, ph * 0.27);
      this.shopIcon.setPosition(px - pw * 0.2, previewY).setDisplaySize(iconSize, iconSize);
      this.shopShipPreview.setPosition(px + pw * 0.16, previewY).setDisplaySize(shipSize, shipSize);
      this.shopItemName.setPosition(px, py + ph * 0.02).setFontSize(pw < 350 ? "19px" : "22px");
      this.shopItemDesc.setPosition(px, py + ph * 0.15).setFontSize(pw < 350 ? "13px" : "15px").setWordWrapWidth(pw - 44);
      this.shopStatusText.setPosition(px, py + ph * 0.28).setFontSize(pw < 350 ? "15px" : "17px").setWordWrapWidth(pw - 44);
      const btnY = py + ph / 2 - 40;
      const btnScale = Math.min(1, (pw - 36) / 370);
      this.shopConfirmBtn.setScale(btnScale).setPosition(px - 92 * btnScale, btnY);
      this.shopCloseBtn.setScale(btnScale).setPosition(px + 92 * btnScale, btnY);
    }
    layoutLogbookModal(w, h) {
      const safe = getSafeAreaInsets();
      this.logScrim.clear();
      this.logScrim.fillStyle(988970, 0.62);
      this.logScrim.fillRect(0, 0, w, h);
      const pw = Math.min(w - safe.left - safe.right - 24, 580);
      const ph = Math.min(h - safe.top - safe.bottom - 24, 520);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      this.logPanel.clear();
      this.logPanel.fillStyle(16776171, 0.98);
      this.logPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
      this.logPanel.lineStyle(5, 7877903, 1);
      this.logPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 24);
      this.logPanel.fillStyle(
        this.logTab === "bonus" ? 9647082 : this.logTab === "cannon" ? 1976635 : 165063,
        1
      );
      this.logPanel.fillRoundedRect(px - pw / 2 + 10, py - ph / 2 + 10, pw - 20, 50, 16);
      const headerTop = py - ph / 2 + 35;
      this.logHeader.setPosition(px, headerTop).setFontSize(pw < 360 ? "20px" : "24px");
      const jSize = Math.min(82, ph * 0.16);
      const josefineY = py - ph / 2 + 68 + jSize * 0.5;
      const ctrlScale = Math.min(1, (pw - 40) / 340);
      this.logJosefine.setPosition(px - pw * 0.2, josefineY).setDisplaySize(jSize, jSize);
      if (ttsManager.isSupported()) {
        this.logModeBtn.setScale(ctrlScale).setPosition(px + pw * 0.16, josefineY - 19 * ctrlScale);
        this.logSpeakBtn.setScale(ctrlScale).setPosition(px + pw * 0.16, josefineY + 19 * ctrlScale);
      } else {
        this.logModeBtn.setScale(ctrlScale).setPosition(px + pw * 0.16, josefineY);
      }
      const btnY = py + ph / 2 - 38;
      const navScale = Math.min(1, (pw - 36) / 360);
      this.logPrevBtn.setScale(navScale).setPosition(px - 134 * navScale, btnY);
      this.logCloseBtn.setScale(navScale).setPosition(px, btnY);
      this.logNextBtn.setScale(navScale).setPosition(px + 134 * navScale, btnY);
      this.logPageText.setPosition(px, btnY - 36);
      const textAreaTop = josefineY + jSize * 0.5 + 8;
      const textAreaBottom = btnY - 54;
      this.logChapterTitle.setFontSize(pw < 360 ? "16px" : "19px").setWordWrapWidth(pw - 44);
      this.logChapterTitle.setPosition(px, textAreaTop + this.logChapterTitle.height / 2);
      const bodyTop = this.logChapterTitle.y + this.logChapterTitle.height / 2 + 8;
      const availBodyH = Math.max(80, textAreaBottom - bodyTop);
      let bodyFontSize = pw < 380 ? 13 : 14.5;
      this.logBodyText.setFontSize(`${bodyFontSize}px`).setWordWrapWidth(pw - 44);
      while (this.logBodyText.height > availBodyH && bodyFontSize > 10.5) {
        bodyFontSize -= 0.5;
        this.logBodyText.setFontSize(`${bodyFontSize}px`);
      }
      this.logBodyText.setPosition(px, bodyTop + availBodyH / 2);
    }
    // =========================================================================
    // Geheime Flaschenpost (Collectible Floating Message-in-a-Bottle)
    // =========================================================================
    createMessageBottle() {
      this.bottleContainer = this.add.container(0, 0).setDepth(14).setVisible(false);
      this.bottleRippleGfx = this.add.graphics();
      this.bottleRippleGfx.lineStyle(2.5, 14742270, 0.72);
      this.bottleRippleGfx.strokeEllipse(0, 16, 62, 20);
      this.bottleRippleGfx.lineStyle(1.8, 16707722, 0.45);
      this.bottleRippleGfx.strokeEllipse(0, 16, 42, 13);
      this.bottleGlowGfx = this.add.graphics();
      this.bottleGlowGfx.fillStyle(16707722, 0.24);
      this.bottleGlowGfx.fillCircle(0, 0, 42);
      this.bottleGlowGfx.fillStyle(3718648, 0.2);
      this.bottleGlowGfx.fillCircle(0, 0, 30);
      this.bottleGlowGfx.fillStyle(16777215, 0.22);
      this.bottleGlowGfx.fillCircle(0, -2, 18);
      this.bottleBobGroup = this.add.container(0, 0);
      this.bottleSprite = this.add.image(0, 0, "message_bottle").setOrigin(0.5);
      this.bottleBobGroup.add(this.bottleSprite);
      const sparkleOffsets = [
        { x: -24, y: -22, size: 7, delay: 0 },
        { x: 26, y: -14, size: 6, delay: 480 },
        { x: 18, y: 18, size: 5.5, delay: 960 }
      ];
      for (const sp of sparkleOffsets) {
        const star = this.add.graphics().setPosition(sp.x, sp.y);
        star.fillStyle(16707722, 1);
        const s = sp.size;
        star.fillTriangle(0, -s, s * 0.34, 0, -s * 0.34, 0);
        star.fillTriangle(0, s, s * 0.34, 0, -s * 0.34, 0);
        star.fillTriangle(-s, 0, 0, -s * 0.34, 0, s * 0.34);
        star.fillTriangle(s, 0, 0, -s * 0.34, 0, s * 0.34);
        this.bottleBobGroup.add(star);
        this.bottleSparkles.push(star);
        this.tweens.add({
          targets: star,
          scaleX: 0.35,
          scaleY: 0.35,
          alpha: 0.2,
          duration: 750,
          delay: sp.delay,
          yoyo: true,
          repeat: -1,
          ease: "Sine.easeInOut"
        });
      }
      this.bottleTagBg = this.add.graphics();
      this.bottleTagText = this.add.text(0, 38, t("Flaschenpost!", "Bottle Mail!"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "12px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 3
      }).setOrigin(0.5);
      this.bottleHitZone = this.add.zone(0, 4, 108, 108).setInteractive({ useHandCursor: true });
      this.bottleContainer.add([
        this.bottleRippleGfx,
        this.bottleGlowGfx,
        this.bottleBobGroup,
        this.bottleTagBg,
        this.bottleTagText,
        this.bottleHitZone
      ]);
      this.tweens.add({
        targets: this.bottleBobGroup,
        y: -6,
        angle: 7,
        duration: 1400,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.tweens.add({
        targets: this.bottleGlowGfx,
        scaleX: 1.14,
        scaleY: 1.14,
        alpha: 0.55,
        duration: 1200,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.tweens.add({
        targets: this.bottleRippleGfx,
        scaleX: 1.24,
        scaleY: 1.18,
        alpha: 0.25,
        duration: 1650,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.bottleHitZone.on("pointerover", () => {
        if (this.isAnyModalOpen() || !this.bottleVisible) return;
        this.tweens.add({
          targets: this.bottleContainer,
          scaleX: 1.12,
          scaleY: 1.12,
          duration: 100,
          ease: "Back.easeOut"
        });
      });
      this.bottleHitZone.on("pointerout", () => {
        if (!this.bottleVisible) return;
        this.tweens.add({
          targets: this.bottleContainer,
          scaleX: 1,
          scaleY: 1,
          duration: 110
        });
      });
      this.bottleHitZone.on("pointerup", () => {
        if (this.isAnyModalOpen() || !this.bottleVisible) return;
        audioManager.unlockAndStartMusic(this);
        this.onBottleClicked();
      });
    }
    updateBottleCandidates(islandPositions, islandDisp, topBound, bottomBound, leftBound, rightBound, centerX, isPortrait, isShort) {
      const rawCandidates = [];
      if (isPortrait) {
        const rowStep = (bottomBound - topBound) / 5;
        for (let r = 0; r < 4; r++) {
          rawCandidates.push({
            x: centerX,
            y: topBound + (r + 0.52) * rowStep
          });
        }
      } else {
        const row1Y = topBound + (bottomBound - topBound) * (isShort ? 0.16 : 0.22);
        const row2Y = topBound + (bottomBound - topBound) * (isShort ? 0.8 : 0.76);
        const midY = (row1Y + row2Y) * 0.5 + (isShort ? 6 : 12);
        const fractions = [0.16, 0.34, 0.52, 0.7, 0.86];
        for (const f of fractions) {
          rawCandidates.push({
            x: leftBound + (rightBound - leftBound) * f,
            y: midY
          });
        }
      }
      const minClearance = islandDisp * 0.78 + 26;
      const scored = rawCandidates.map((pt) => {
        let minDist = Infinity;
        for (let i = 0; i < islandPositions.length; i++) {
          const p = islandPositions[i];
          const dMain = import_phaser6.default.Math.Distance.Between(pt.x, pt.y, p.x, p.y + 10);
          const dBonus = import_phaser6.default.Math.Distance.Between(
            pt.x,
            pt.y,
            p.x + islandDisp * 0.56,
            p.y - islandDisp * 0.34
          );
          minDist = Math.min(minDist, dMain, dBonus);
        }
        return { pt, minDist };
      });
      const safeSpots = scored.filter((s) => s.minDist >= minClearance).map((s) => s.pt);
      if (safeSpots.length > 0) {
        this.bottleCandidates = safeSpots;
      } else {
        scored.sort((a, b) => b.minDist - a.minDist);
        this.bottleCandidates = scored.slice(0, 2).map((s) => s.pt);
      }
    }
    layoutMessageBottle(w, h, isPortrait, isShort) {
      if (!this.bottleContainer || this.bottleCandidates.length === 0) return;
      const idx = this.bottleSpotIndex % this.bottleCandidates.length;
      const pos = this.bottleCandidates[idx];
      this.bottleContainer.setPosition(pos.x, pos.y);
      const bottleSize = isShort ? 46 : isPortrait ? Math.max(48, Math.min(60, Math.round(Math.min(w, h) * 0.13))) : Math.max(54, Math.min(68, Math.round(Math.min(w / 18, h / 10.5))));
      this.bottleSprite.setDisplaySize(bottleSize, bottleSize);
      const tagY = bottleSize * 0.5 + 11;
      this.bottleTagText.setPosition(0, tagY);
      this.bottleTagText.setFontSize(isShort ? "10.5px" : "12px");
      const tagW = Math.max(78, this.bottleTagText.width + 14);
      const tagH = isShort ? 18 : 21;
      this.bottleTagBg.clear();
      this.bottleTagBg.fillStyle(947344, 0.92);
      this.bottleTagBg.fillRoundedRect(-tagW / 2, tagY - tagH / 2, tagW, tagH, 10);
      this.bottleTagBg.lineStyle(2, 16707722, 1);
      this.bottleTagBg.strokeRoundedRect(-tagW / 2, tagY - tagH / 2, tagW, tagH, 10);
      const hitDim = Math.max(92, Math.round(bottleSize * 1.65));
      this.bottleHitZone.setSize(hitDim, hitDim);
      const hitRect = this.bottleHitZone.input?.hitArea;
      hitRect?.setSize(hitDim, hitDim);
      if (this.bottleVisible) {
        gameState.snapshot.bottlePos = { x: Math.round(pos.x), y: Math.round(pos.y) };
      }
    }
    scheduleNextBottle() {
      this.bottleSpawnTimer?.remove();
      const delay = Math.max(400, getBottleRemainingCooldownMs());
      this.bottleSpawnTimer = this.time.delayedCall(delay, () => {
        this.trySpawnMessageBottle();
      });
    }
    trySpawnMessageBottle() {
      if (this.bottleVisible || this.transitionStarted) return;
      if (this.isAnyModalOpen()) {
        this.bottleSpawnTimer = this.time.delayedCall(1500, () => {
          this.trySpawnMessageBottle();
        });
        return;
      }
      if (this.bottleCandidates.length > 0) {
        this.bottleSpotIndex = Math.floor(Math.random() * this.bottleCandidates.length);
      }
      const w = this.scale.width;
      const h = this.scale.height;
      this.bottleVisible = true;
      this.layoutMessageBottle(w, h, w < h * 0.98, h < 480);
      gameState.snapshot.bottleAvailable = true;
      gameState.snapshot.bottlePos = {
        x: Math.round(this.bottleContainer.x),
        y: Math.round(this.bottleContainer.y)
      };
      this.bottleContainer.setVisible(true).setScale(0.2).setAlpha(0);
      audioManager.playSfx(this, "sfx_splash", 0.35);
      this.tweens.add({
        targets: this.bottleContainer,
        scaleX: 1,
        scaleY: 1,
        alpha: 1,
        duration: 420,
        ease: "Back.easeOut"
      });
      spawnSparkleBurst(this, this.bottleContainer.x, this.bottleContainer.y, {
        depth: 18,
        count: 10,
        radius: 46,
        colors: [16707722, 3718648, 16777215]
      });
    }
    onBottleClicked() {
      const bx = this.bottleContainer.x;
      const by = this.bottleContainer.y;
      audioManager.playBottleOpenSfx(this, "open", 0.85);
      spawnBottleOpenCelebration(this, bx, by, {
        depth: 62,
        variant: "open",
        radius: 90
      });
      this.bottleVisible = false;
      this.bottleContainer.setVisible(false);
      gameState.snapshot.bottleAvailable = false;
      gameState.snapshot.bottlePos = null;
      markBottleCollected();
      gameState.recordBottleCollected();
      this.scheduleNextBottle();
      const encounter = createBottleEncounter(gameState.save.unlockedLevel);
      this.openBottleModal(encounter);
      this.time.delayedCall(120, () => {
        if (!this.sys || !this.sys.isActive() || !this.bottleOpen) return;
        spawnBottleOpenCelebration(this, this.bottleArtSprite.x, this.bottleArtSprite.y, {
          depth: 62,
          variant: "open",
          radius: 76
        });
      });
    }
    createBottleModal() {
      this.bottleModalContainer = this.add.container(0, 0).setDepth(55).setVisible(false);
      this.bottleScrim = this.add.graphics();
      this.bottlePanel = this.add.graphics();
      this.bottleHeaderText = this.add.text(0, 0, t("GEHEIME FLASCHENPOST", "SECRET BOTTLE MAIL"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "23px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 5,
        align: "center"
      }).setOrigin(0.5);
      this.bottleSubtitleText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "19px",
        color: "#0e7490",
        align: "center"
      }).setOrigin(0.5);
      this.bottleJosefine = new JosefineVisual(this, 0, 0, {
        mode: "animated",
        anchorBottom: false
      });
      this.bottleArtSprite = this.add.image(0, 0, "message_bottle").setOrigin(0.5);
      this.bottleSpeakBtn = createSpeakButton(this, 0, 0, 57, () => {
        if (!this.bottleEncounter) return;
        if (this.bottleEncounter.kind === "riddle" && !this.bottleAnswered) {
          ttsManager.speakOrStop(
            `${this.bottleBodyText.text} ${formatEquationForSpeech(
              this.bottleEncounter.a,
              this.bottleEncounter.b,
              void 0,
              this.bottleEncounter.operation
            )}`
          );
        } else {
          ttsManager.speakOrStop(`${this.bottleSubtitleText.text}. ${this.bottleBodyText.text}`);
        }
      });
      this.bottleBodyText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 4,
        wordWrap: { width: 420 }
      }).setOrigin(0.5);
      this.bottleEqBg = this.add.graphics();
      this.bottleEqText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "34px",
        color: "#451a03",
        align: "center"
      }).setOrigin(0.5);
      for (let i = 0; i < 4; i++) {
        const idx = i;
        const btn = createPirateButton(
          this,
          0,
          0,
          148,
          50,
          "0",
          () => this.handleBottleAnswer(idx),
          {
            fillColor: 16096779,
            highlightColor: 16707722,
            borderColor: 4528643,
            textColor: "#451a03",
            fontSize: 24,
            depth: 57
          }
        );
        this.bottleAnswerBtns.push(btn);
      }
      this.bottleRewardBg = this.add.graphics();
      this.bottleRewardCoin = this.add.image(0, 0, "gold_coin").setOrigin(0.5);
      this.bottleRewardText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#15803d",
        align: "center"
      }).setOrigin(0.5);
      this.bottleActionBtn = createPirateButton(
        this,
        0,
        0,
        230,
        50,
        t("Schatz einsammeln!", "Collect Treasure!"),
        () => this.handleBottleAction(),
        {
          fillColor: 2278750,
          highlightColor: 8843180,
          borderColor: 1332013,
          textColor: "#ffffff",
          fontSize: 20,
          depth: 57
        }
      );
      this.bottleModalContainer.add([
        this.bottleScrim,
        this.bottlePanel,
        this.bottleHeaderText,
        this.bottleSubtitleText,
        this.bottleJosefine.container,
        this.bottleArtSprite,
        this.bottleSpeakBtn.container,
        this.bottleBodyText,
        this.bottleEqBg,
        this.bottleEqText,
        ...this.bottleAnswerBtns.map((b) => b.container),
        this.bottleRewardBg,
        this.bottleRewardCoin,
        this.bottleRewardText,
        this.bottleActionBtn.container
      ]);
    }
    openBottleModal(encounter) {
      this.bottleEncounter = encounter;
      this.bottleOpen = true;
      this.bottleAnswered = false;
      gameState.snapshot.bottleModalOpen = true;
      this.bottleHeaderText.setText(t("GEHEIME FLASCHENPOST", "SECRET BOTTLE MAIL"));
      this.bottleJosefine.refreshEquipment();
      this.bottleSubtitleText.setText(encounter.title);
      this.bottleArtSprite.setTexture("message_bottle");
      if (encounter.kind === "riddle") {
        const opSymbol = getOperationSymbol(encounter.operation);
        this.bottleBodyText.setText(encounter.introText);
        this.bottleEqBg.setVisible(true);
        this.bottleEqText.setVisible(true).setText(`${encounter.a} ${opSymbol} ${encounter.b} = ?`).setColor("#451a03");
        this.bottleAnswerValues = [...encounter.choices];
        this.bottleAnswerBtns.forEach((btn, i) => {
          btn.setLabel(String(encounter.choices[i]));
          btn.container.setVisible(true);
        });
        this.bottleRewardBg.setVisible(false);
        this.bottleRewardCoin.setVisible(false);
        this.bottleRewardText.setVisible(false);
        this.bottleActionBtn.container.setVisible(false);
        if (ttsManager.isEnabled()) {
          ttsManager.speak(
            formatEquationForSpeech(encounter.a, encounter.b, void 0, encounter.operation)
          );
        }
      } else {
        this.bottleBodyText.setText(encounter.storyText);
        this.bottleEqBg.setVisible(false);
        this.bottleEqText.setVisible(false);
        this.bottleAnswerBtns.forEach((btn) => btn.container.setVisible(false));
        this.bottleRewardBg.setVisible(true);
        this.bottleRewardCoin.setVisible(true);
        this.bottleRewardText.setVisible(true).setText(t(`+${encounter.rewardCoins} Goldm\xFCnzen!`, `+${encounter.rewardCoins} Gold Coins!`)).setColor("#15803d");
        this.bottleActionBtn.setLabel(t("Schatz einsammeln!", "Collect Treasure!"));
        this.bottleActionBtn.container.setVisible(true);
      }
      this.bottleModalContainer.setVisible(true);
      this.layoutBottleModal(this.scale.width, this.scale.height);
    }
    handleBottleAnswer(choiceIndex) {
      if (!this.bottleOpen || this.bottleAnswered || !this.bottleEncounter) return;
      if (this.bottleEncounter.kind !== "riddle") return;
      this.bottleAnswered = true;
      ttsManager.stop();
      const chosen = this.bottleAnswerValues[choiceIndex];
      const { a, b, operation, answer, rewardCoins, consolationCoins } = this.bottleEncounter;
      const opSymbol = getOperationSymbol(operation);
      const isCorrect = chosen === answer;
      this.bottleAnswerBtns.forEach((btn) => btn.container.setVisible(false));
      this.bottleRewardBg.setVisible(true);
      this.bottleRewardCoin.setVisible(true);
      this.bottleRewardText.setVisible(true);
      this.bottleActionBtn.setLabel(t("Weiter segeln!", "Sail On!"));
      this.bottleActionBtn.container.setVisible(true);
      const awarded = isCorrect ? rewardCoins : consolationCoins;
      gameState.addBonusCoins(awarded);
      this.coinBadge.setCoins(gameState.save.totalCoins);
      this.animateCoinBadgeBounce();
      this.refreshMapState();
      if (isCorrect) {
        audioManager.playSfx(this, "sfx_correct", 0.8);
        this.time.delayedCall(120, () => {
          if (this.sys && this.sys.isActive()) audioManager.playBottleOpenSfx(this, "reward", 0.82);
        });
        this.time.delayedCall(260, () => {
          if (this.sys && this.sys.isActive()) audioManager.playSfx(this, "sfx_fanfare", 0.65);
        });
        this.tweens.add({
          targets: this.bottleJosefine.container,
          y: this.bottleJosefine.container.y - 10,
          duration: 180,
          yoyo: true,
          repeat: 2,
          ease: "Sine.easeOut"
        });
        this.bottleArtSprite.setTexture("gold_coin");
        this.bottleEqText.setText(`${a} ${opSymbol} ${b} = ${answer} \u2713`).setColor("#15803d");
        this.bottleBodyText.setText(
          formatPirateText(
            t(
              "Juhu, Josefine! Goldrichtig gerechnet! Koko flattert begeistert vor Freude!",
              "Hooray, Josefine! Spot-on math! Koko flutters excitedly with joy!"
            )
          )
        );
        this.bottleRewardText.setText(t(`+${awarded} Goldm\xFCnzen erhalten!`, `+${awarded} Gold Coins earned!`)).setColor("#15803d");
        spawnBottleOpenCelebration(this, this.bottleArtSprite.x, this.bottleArtSprite.y, {
          depth: 62,
          variant: "reward",
          radius: 102
        });
      } else {
        audioManager.playSfx(this, "sfx_wrong", 0.45);
        this.time.delayedCall(220, () => {
          if (this.sys && this.sys.isActive()) audioManager.playSfx(this, "sfx_coin", 0.52);
        });
        this.bottleEqText.setText(`${a} ${opSymbol} ${b} = ${answer}`).setColor("#b45309");
        this.bottleBodyText.setText(
          formatPirateText(
            t(
              `Fast geschafft, Josefine! ${a} ${opSymbol} ${b} ist ${answer}. Koko findet trotzdem ${awarded} Goldm\xFCnzen im Flaschenhals f\xFCr deinen Mut!`,
              `Almost there, Josefine! ${a} ${opSymbol} ${b} is ${answer}. Koko still finds ${awarded} gold coins tucked inside the bottle for your courage!`
            )
          )
        );
        this.bottleRewardText.setText(t(`+${awarded} Trost-Goldm\xFCnzen!`, `+${awarded} Bonus Gold Coins!`)).setColor("#b45309");
      }
      this.layoutBottleModal(this.scale.width, this.scale.height);
    }
    handleBottleAction() {
      if (!this.bottleOpen || !this.bottleEncounter) return;
      if (this.bottleEncounter.kind === "treasure" && !this.bottleAnswered) {
        this.bottleAnswered = true;
        const awarded = this.bottleEncounter.rewardCoins;
        gameState.addBonusCoins(awarded);
        this.coinBadge.setCoins(gameState.save.totalCoins);
        this.animateCoinBadgeBounce();
        audioManager.playChestOpenSfx(this, "reward", 0.85);
        this.time.delayedCall(160, () => {
          if (this.sys && this.sys.isActive()) audioManager.playSfx(this, "sfx_fanfare", 0.62);
        });
        spawnTreasureChestCelebration(this, this.scale.width / 2, this.scale.height / 2, {
          depth: 62,
          intensity: "high",
          radius: 104
        });
        this.closeBottleModal();
        this.refreshMapState();
        this.applyLayout(this.scale.width, this.scale.height);
        this.showToast(
          t(
            `+${awarded} Goldm\xFCnzen aus der Flaschenpost!`,
            `+${awarded} Gold Coins from the Bottle Mail!`
          )
        );
        return;
      }
      this.closeBottleModal();
      this.applyLayout(this.scale.width, this.scale.height);
    }
    closeBottleModal() {
      ttsManager.stop();
      this.bottleOpen = false;
      this.bottleEncounter = null;
      gameState.snapshot.bottleModalOpen = false;
      this.bottleModalContainer.setVisible(false);
    }
    animateCoinBadgeBounce() {
      const badgeScale = this.coinBadge.container.scaleX || 1;
      this.tweens.killTweensOf(this.coinBadge.container);
      this.tweens.add({
        targets: this.coinBadge.container,
        scaleX: badgeScale * 1.16,
        scaleY: badgeScale * 1.16,
        duration: 150,
        yoyo: true,
        ease: "Back.easeOut"
      });
    }
    layoutBottleModal(w, h) {
      const safe = getSafeAreaInsets();
      this.bottleScrim.clear();
      this.bottleScrim.fillStyle(988970, 0.66);
      this.bottleScrim.fillRect(0, 0, w, h);
      const availW = Math.max(268, w - safe.left - safe.right - 24);
      const availH = Math.max(300, h - safe.top - safe.bottom - 20);
      const pw = Math.min(availW, 520);
      const ph = Math.min(availH, 500);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      const topY = py - ph / 2;
      const bottomY = py + ph / 2;
      this.bottlePanel.clear();
      this.bottlePanel.fillStyle(16776171, 0.98);
      this.bottlePanel.fillRoundedRect(px - pw / 2, topY, pw, ph, 26);
      this.bottlePanel.lineStyle(5, 7877903, 1);
      this.bottlePanel.strokeRoundedRect(px - pw / 2, topY, pw, ph, 26);
      this.bottlePanel.fillStyle(947344, 1);
      this.bottlePanel.fillRoundedRect(px - pw / 2 + 10, topY + 10, pw - 20, 48, 16);
      this.bottleHeaderText.setPosition(px, topY + 34).setFontSize(pw < 350 ? "18px" : "22px").setWordWrapWidth(pw - 36);
      const subY = topY + 72;
      this.bottleSubtitleText.setPosition(px, subY).setFontSize(pw < 350 ? "16px" : "19px").setWordWrapWidth(pw - 36);
      const artSize = Math.min(80, Math.max(58, ph * 0.16));
      const josefineSize = artSize * 1.34;
      const artY = subY + 18 + artSize * 0.5;
      const hasSpeak = ttsManager.isSupported();
      if (hasSpeak) {
        this.bottleJosefine.setPosition(px - pw * 0.25, artY).setDisplaySize(josefineSize, josefineSize);
        this.bottleArtSprite.setPosition(px - pw * 0.02, artY).setDisplaySize(artSize * 0.88, artSize * 0.88);
        this.bottleSpeakBtn.setScale(Math.min(0.92, pw / 390)).setPosition(px + pw * 0.26, artY);
        this.bottleSpeakBtn.container.setVisible(true);
      } else {
        this.bottleJosefine.setPosition(px - pw * 0.15, artY).setDisplaySize(josefineSize, josefineSize);
        this.bottleArtSprite.setPosition(px + pw * 0.15, artY).setDisplaySize(artSize * 0.88, artSize * 0.88);
        this.bottleSpeakBtn.container.setVisible(false);
      }
      const bodyTop = artY + artSize * 0.5 + 10;
      const isRiddle = this.bottleEncounter?.kind === "riddle";
      const showChoices = isRiddle && !this.bottleAnswered;
      const lowerBlockH = showChoices ? 194 : isRiddle ? 182 : 128;
      const availBodyH = Math.max(48, bottomY - lowerBlockH - bodyTop);
      let bodyFontSize = pw < 360 ? 13 : 14.5;
      this.bottleBodyText.setFontSize(`${bodyFontSize}px`).setWordWrapWidth(pw - 44);
      while (this.bottleBodyText.height > availBodyH && bodyFontSize > 10.5) {
        bodyFontSize -= 0.5;
        this.bottleBodyText.setFontSize(`${bodyFontSize}px`);
      }
      this.bottleBodyText.setPosition(px, bodyTop + availBodyH / 2);
      if (isRiddle) {
        const eqW = Math.min(pw - 56, 260);
        const eqH = 52;
        const eqY = showChoices ? bottomY - 160 : bottomY - 154;
        this.bottleEqBg.clear();
        this.bottleEqBg.fillStyle(16708551, 1);
        this.bottleEqBg.fillRoundedRect(px - eqW / 2, eqY - eqH / 2, eqW, eqH, 16);
        this.bottleEqBg.lineStyle(3.5, 14251782, 1);
        this.bottleEqBg.strokeRoundedRect(px - eqW / 2, eqY - eqH / 2, eqW, eqH, 16);
        this.bottleEqText.setPosition(px, eqY).setFontSize(pw < 350 ? "26px" : "32px");
        if (showChoices) {
          const btnScale = Math.min(0.95, (pw - 52) / 316);
          const colGap = 82 * btnScale;
          const row1Y = bottomY - 94;
          const row2Y = bottomY - 36;
          const coords = [
            { x: px - colGap, y: row1Y },
            { x: px + colGap, y: row1Y },
            { x: px - colGap, y: row2Y },
            { x: px + colGap, y: row2Y }
          ];
          this.bottleAnswerBtns.forEach((btn, i) => {
            btn.setScale(btnScale).setPosition(coords[i].x, coords[i].y);
          });
        }
      }
      if (!showChoices) {
        const rewardW = Math.min(pw - 48, 340);
        const rewardH = 44;
        const rewardY = bottomY - 90;
        this.bottleRewardBg.clear();
        this.bottleRewardBg.fillStyle(16708551, 1);
        this.bottleRewardBg.fillRoundedRect(px - rewardW / 2, rewardY - rewardH / 2, rewardW, rewardH, 16);
        this.bottleRewardBg.lineStyle(3, 16096779, 1);
        this.bottleRewardBg.strokeRoundedRect(px - rewardW / 2, rewardY - rewardH / 2, rewardW, rewardH, 16);
        this.bottleRewardText.setFontSize(pw < 360 ? "16px" : "19px");
        const coinSize = 28;
        const totalRewardContentW = coinSize + 8 + this.bottleRewardText.width;
        const startX = px - totalRewardContentW / 2;
        this.bottleRewardCoin.setPosition(startX + coinSize / 2, rewardY).setDisplaySize(coinSize, coinSize);
        this.bottleRewardText.setOrigin(0, 0.5).setPosition(startX + coinSize + 8, rewardY);
        const actionScale = Math.min(0.96, (pw - 40) / 240);
        this.bottleActionBtn.setScale(actionScale).setPosition(px, bottomY - 34);
      }
    }
  };

  // src/scenes/PlayScene.ts
  var import_phaser8 = __toESM(require_phaser(), 1);

  // src/weather.ts
  var import_phaser7 = __toESM(require_phaser(), 1);
  var WEATHER_PROFILES = {
    sunny: {
      bgTint: [255, 255, 255],
      waveTint: [255, 255, 255],
      skyWashColor: 0,
      skyWashAlpha: 0,
      sunsetAlpha: 0,
      nightAlpha: 0,
      mistAlpha: 0,
      rainAlpha: 0,
      lanternAlpha: 0,
      waveSpeedMult: 1
    },
    sunset: {
      bgTint: [255, 200, 155],
      waveTint: [255, 190, 145],
      skyWashColor: 16347926,
      skyWashAlpha: 0.24,
      sunsetAlpha: 1,
      nightAlpha: 0,
      mistAlpha: 0.14,
      rainAlpha: 0,
      lanternAlpha: 0.25,
      waveSpeedMult: 0.95
    },
    mist: {
      bgTint: [216, 232, 242],
      waveTint: [198, 222, 236],
      skyWashColor: 13358561,
      skyWashAlpha: 0.22,
      sunsetAlpha: 0,
      nightAlpha: 0,
      mistAlpha: 1,
      rainAlpha: 0,
      lanternAlpha: 0.35,
      waveSpeedMult: 0.82
    },
    storm: {
      bgTint: [108, 134, 170],
      waveTint: [100, 130, 166],
      skyWashColor: 988970,
      skyWashAlpha: 0.46,
      sunsetAlpha: 0,
      nightAlpha: 0,
      mistAlpha: 0.45,
      rainAlpha: 1,
      lanternAlpha: 0.92,
      waveSpeedMult: 1.85
    },
    night: {
      bgTint: [82, 102, 158],
      waveTint: [92, 118, 168],
      skyWashColor: 725288,
      skyWashAlpha: 0.52,
      sunsetAlpha: 0,
      nightAlpha: 1,
      mistAlpha: 0.32,
      rainAlpha: 0,
      lanternAlpha: 1,
      waveSpeedMult: 1.1
    }
  };
  function getWeatherLabel(weather) {
    switch (weather) {
      case "sunny":
        return t("Sonnenschein", "Sunny");
      case "sunset":
        return t("Sonnenuntergang", "Sunset");
      case "mist":
        return t("Leichter Nebel", "Light Mist");
      case "storm":
        return t("Sturmregen", "Stormy Rain");
      case "night":
        return t("Sternennacht", "Starry Night");
    }
  }
  function getWeatherBadgeColors(weather) {
    switch (weather) {
      case "sunny":
        return { bg: 165063, border: 16707722, text: "#fef9c3", icon: "\u2600" };
      case "sunset":
        return { bg: 10105874, border: 16628340, text: "#ffedd5", icon: "\u2600" };
      case "mist":
        return { bg: 3359061, border: 13358561, text: "#f1f5f9", icon: "\u2601" };
      case "storm":
        return { bg: 1976635, border: 3718648, text: "#e0f2fe", icon: "\u26A1" };
      case "night":
        return { bg: 1973067, border: 16639626, text: "#fef3c7", icon: "\u263E" };
    }
  }
  function getWeatherForQuestion(levelId, mode, questionIndex) {
    if (mode === "cannon") {
      if (levelId % 2 === 1) {
        if (questionIndex >= 4 && questionIndex <= 6) {
          return levelId >= 5 ? "storm" : "mist";
        }
        return "night";
      } else {
        if (questionIndex >= 7 && levelId < 10) {
          return "night";
        }
        return "storm";
      }
    }
    if (mode === "bonus") {
      if (levelId === 4) return "sunset";
      if (levelId === 8) return questionIndex >= 1 && questionIndex <= 6 ? "mist" : "sunny";
      if (levelId === 9) return "night";
      return "sunny";
    }
    switch (levelId) {
      case 1:
      case 3:
      case 6:
      case 8:
        return "sunny";
      case 2:
        if (questionIndex >= 2 && questionIndex <= 6) return "storm";
        if (questionIndex === 1) return "mist";
        return "sunny";
      case 4:
        return questionIndex >= 1 ? "sunset" : "sunny";
      case 5:
        if (questionIndex >= 2 && questionIndex <= 7) return "mist";
        return "sunny";
      case 7:
        return questionIndex >= 6 ? "sunset" : "sunny";
      case 9:
        if (questionIndex >= 2 && questionIndex <= 7) return "storm";
        if (questionIndex >= 8) return "sunset";
        return "mist";
      case 10:
        return questionIndex >= 7 ? "sunset" : "sunny";
      case 11:
        return questionIndex >= 6 ? "night" : "sunset";
      default:
        return "sunny";
    }
  }
  function rgbToHex(r, g, b) {
    const cr = Math.max(0, Math.min(255, Math.round(r)));
    const cg = Math.max(0, Math.min(255, Math.round(g)));
    const cb = Math.max(0, Math.min(255, Math.round(b)));
    return cr << 16 | cg << 8 | cb;
  }
  var WeatherSystem = class {
    scene;
    skyGfx;
    seaMistGfx;
    lanternGfx;
    rainGfx;
    lightningGfx;
    targetWeather = "sunny";
    width = 1280;
    height = 720;
    horizonY = 380;
    // Smoothly interpolated live parameters
    curBgRgb = [255, 255, 255];
    curWaveRgb = [255, 255, 255];
    curSunset = 0;
    curNight = 0;
    curMist = 0;
    curRain = 0;
    curLantern = 0;
    curWaveSpeed = 1;
    // Lightning state (gentle, kid-friendly)
    lightningCooldown = 4.2;
    lightningAlpha = 0;
    // Particle pools
    stars = [];
    mistBands = [];
    rainDrops = [];
    constructor(scene, initialWeather = "sunny") {
      this.scene = scene;
      this.skyGfx = scene.add.graphics().setDepth(1);
      this.seaMistGfx = scene.add.graphics().setDepth(3);
      this.lanternGfx = scene.add.graphics().setDepth(6);
      this.rainGfx = scene.add.graphics().setDepth(21);
      this.lightningGfx = scene.add.graphics().setDepth(22);
      this.initPools();
      this.setWeather(initialWeather, true);
    }
    initPools() {
      for (let i = 0; i < 46; i++) {
        this.stars.push({
          rx: (i * 0.173 + 0.04 + i * 37 % 19 * 4e-3) % 0.96 + 0.02,
          ry: (i * 0.137 + 0.05) % 0.42 + 0.03,
          radius: i % 5 === 0 ? 2.4 : i % 3 === 0 ? 1.8 : 1.3,
          phase: i * 0.9,
          speed: 1.6 + i % 4 * 0.65
        });
      }
      for (let i = 0; i < 12; i++) {
        const isFg = i >= 8;
        this.mistBands.push({
          x: i / 12 * 1400,
          yRatio: isFg ? 0.55 + (i - 8) * 0.1 : -0.05 + i % 4 * 0.14,
          width: isFg ? 260 + i % 3 * 70 : 220 + i % 4 * 85,
          height: isFg ? 34 + i % 2 * 14 : 26 + i % 3 * 12,
          speed: (isFg ? 24 : 14) + i % 4 * 5,
          alpha: isFg ? 0.11 : 0.16,
          isForeground: isFg
        });
      }
      for (let i = 0; i < 72; i++) {
        this.rainDrops.push({
          x: Math.random() * 1400,
          y: Math.random() * 800,
          len: 14 + i % 5 * 4,
          speed: 440 + i % 6 * 55,
          alpha: 0.25 + i % 4 * 0.11
        });
      }
    }
    getWeather() {
      return this.targetWeather;
    }
    getWaveSpeedMultiplier() {
      return this.curWaveSpeed;
    }
    setWeather(weather, immediate = false) {
      this.targetWeather = weather;
      if (immediate) {
        const p = WEATHER_PROFILES[weather];
        this.curBgRgb = [...p.bgTint];
        this.curWaveRgb = [...p.waveTint];
        this.curSunset = p.sunsetAlpha;
        this.curNight = p.nightAlpha;
        this.curMist = p.mistAlpha;
        this.curRain = p.rainAlpha;
        this.curLantern = p.lanternAlpha;
        this.curWaveSpeed = p.waveSpeedMult;
      }
    }
    resize(width, height, horizonY) {
      this.width = Math.max(1, width);
      this.height = Math.max(1, height);
      this.horizonY = horizonY;
    }
    update(time, delta, bg, waves, shipX, shipY, shipSize, hasStormLantern) {
      const dt = Math.min(0.1, delta / 1e3);
      const lerpRate = Math.min(1, dt * 2.2);
      const target = WEATHER_PROFILES[this.targetWeather];
      for (let i = 0; i < 3; i++) {
        this.curBgRgb[i] += (target.bgTint[i] - this.curBgRgb[i]) * lerpRate;
        this.curWaveRgb[i] += (target.waveTint[i] - this.curWaveRgb[i]) * lerpRate;
      }
      this.curSunset += (target.sunsetAlpha - this.curSunset) * lerpRate;
      this.curNight += (target.nightAlpha - this.curNight) * lerpRate;
      this.curMist += (target.mistAlpha - this.curMist) * lerpRate;
      this.curRain += (target.rainAlpha - this.curRain) * lerpRate;
      this.curLantern += (target.lanternAlpha - this.curLantern) * lerpRate;
      this.curWaveSpeed += (target.waveSpeedMult - this.curWaveSpeed) * lerpRate;
      const isNearWhiteBg = this.curBgRgb[0] > 253 && this.curBgRgb[1] > 253 && this.curBgRgb[2] > 253;
      if (isNearWhiteBg) {
        bg.clearTint();
      } else {
        bg.setTint(rgbToHex(this.curBgRgb[0], this.curBgRgb[1], this.curBgRgb[2]));
      }
      const isNearWhiteWave = this.curWaveRgb[0] > 253 && this.curWaveRgb[1] > 253 && this.curWaveRgb[2] > 253;
      if (isNearWhiteWave) {
        waves.clearTint();
      } else {
        waves.setTint(rgbToHex(this.curWaveRgb[0], this.curWaveRgb[1], this.curWaveRgb[2]));
      }
      if (this.curRain > 0.55) {
        this.lightningCooldown -= dt;
        if (this.lightningCooldown <= 0) {
          this.lightningAlpha = 0.22;
          this.lightningCooldown = import_phaser7.default.Math.FloatBetween(4.5, 8.5);
        }
      }
      if (this.lightningAlpha > 0) {
        this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 1.15);
      }
      this.drawSkyLayer(time);
      this.drawSeaMistLayer(dt, time);
      this.drawShipLantern(time, shipX, shipY, shipSize, hasStormLantern);
      this.drawRainAndForegroundMist(dt);
      this.drawLightning();
    }
    drawSkyLayer(time) {
      this.skyGfx.clear();
      const w = this.width;
      const h = this.height;
      const hy = Math.min(h * 0.72, Math.max(h * 0.28, this.horizonY));
      if (this.curSunset > 0.02) {
        const a = this.curSunset;
        this.skyGfx.fillGradientStyle(10105874, 10105874, 16486972, 16096779, 0.24 * a, 0.24 * a, 0.34 * a, 0.34 * a);
        this.skyGfx.fillRect(0, 0, w, hy + 40);
        const sunX = w * 0.76;
        const sunY = hy - Math.min(48, h * 0.08);
        const sunR = Math.min(54, Math.min(w, h) * 0.085);
        this.skyGfx.fillStyle(16707722, 0.16 * a);
        this.skyGfx.fillCircle(sunX, sunY, sunR * 2.4);
        this.skyGfx.fillStyle(16628340, 0.28 * a);
        this.skyGfx.fillCircle(sunX, sunY, sunR * 1.55);
        this.skyGfx.fillStyle(16708551, 0.88 * a);
        this.skyGfx.fillCircle(sunX, sunY, sunR);
      }
      const darkSkyAlpha = Math.max(this.curNight * 0.56, this.curRain * 0.44);
      if (darkSkyAlpha > 0.02) {
        const topCol = this.curNight > this.curRain ? 593188 : 988970;
        const botCol = this.curNight > this.curRain ? 1976665 : 1981023;
        this.skyGfx.fillGradientStyle(
          topCol,
          topCol,
          botCol,
          botCol,
          darkSkyAlpha,
          darkSkyAlpha,
          darkSkyAlpha * 0.72,
          darkSkyAlpha * 0.72
        );
        this.skyGfx.fillRect(0, 0, w, h);
      }
      if (this.curNight > 0.12) {
        const na = this.curNight;
        const tSec = time * 1e-3;
        for (const s of this.stars) {
          const twinkle = 0.45 + 0.55 * Math.sin(tSec * s.speed + s.phase);
          this.skyGfx.fillStyle(16710083, na * twinkle * 0.9);
          this.skyGfx.fillCircle(s.rx * w, s.ry * h, s.radius);
        }
        const moonX = w * 0.82;
        const moonY = Math.max(96, h * 0.17);
        const moonR = Math.min(34, Math.min(w, h) * 0.052);
        this.skyGfx.fillStyle(16707722, 0.11 * na);
        this.skyGfx.fillCircle(moonX, moonY, moonR * 2.5);
        this.skyGfx.fillStyle(16708551, 0.2 * na);
        this.skyGfx.fillCircle(moonX, moonY, moonR * 1.55);
        this.skyGfx.fillStyle(16710083, 0.94 * na);
        this.skyGfx.fillCircle(moonX, moonY, moonR);
        this.skyGfx.fillStyle(1252157, 0.86 * na);
        this.skyGfx.fillCircle(moonX + moonR * 0.36, moonY - moonR * 0.16, moonR * 0.82);
      }
      if (this.curRain > 0.08) {
        const ra = this.curRain;
        const drift = time * 0.012 % (w + 260);
        this.skyGfx.fillStyle(1976635, 0.46 * ra);
        for (let i = 0; i < 6; i++) {
          const cx = (i * (w / 4.5) + drift) % (w + 260) - 130;
          const cy = 48 + i % 3 * 28;
          this.skyGfx.fillEllipse(cx, cy, 240, 74);
          this.skyGfx.fillEllipse(cx + 75, cy + 12, 180, 56);
        }
      }
    }
    drawSeaMistLayer(dt, time) {
      this.seaMistGfx.clear();
      const w = this.width;
      const h = this.height;
      const hy = Math.min(h * 0.72, Math.max(h * 0.28, this.horizonY));
      if (this.curSunset > 0.04) {
        const a = this.curSunset;
        const sunX = w * 0.76;
        const tSec = time * 22e-4;
        for (let i = 0; i < 7; i++) {
          const py = hy + 18 + i * 24;
          if (py > h) break;
          const shimmerW = Math.max(24, 130 - i * 12 + Math.sin(tSec + i * 1.3) * 16);
          this.seaMistGfx.fillStyle(16639626, (0.28 - i * 0.03) * a);
          this.seaMistGfx.fillRoundedRect(sunX - shimmerW / 2, py, shimmerW, 7, 4);
        }
      }
      if (this.curNight > 0.25) {
        const a = this.curNight;
        const moonX = w * 0.82;
        const tSec = time * 18e-4;
        for (let i = 0; i < 6; i++) {
          const py = hy + 22 + i * 26;
          if (py > h) break;
          const shimmerW = Math.max(18, 88 - i * 9 + Math.sin(tSec + i * 1.4) * 12);
          this.seaMistGfx.fillStyle(14742270, (0.18 - i * 0.022) * a);
          this.seaMistGfx.fillRoundedRect(moonX - shimmerW / 2, py, shimmerW, 5, 3);
        }
      }
      if (this.curMist > 0.02) {
        const ma = this.curMist;
        const mistColor = this.curNight > 0.5 ? 9741240 : 15857145;
        for (const band of this.mistBands) {
          if (band.isForeground) continue;
          band.x += band.speed * dt;
          if (band.x - band.width * 0.6 > w) {
            band.x = -band.width * 0.6;
          }
          const by = hy + band.yRatio * (h - hy);
          this.seaMistGfx.fillStyle(mistColor, band.alpha * ma);
          this.seaMistGfx.fillEllipse(band.x, by, band.width, band.height);
          this.seaMistGfx.fillEllipse(
            band.x + band.width * 0.26,
            by - band.height * 0.2,
            band.width * 0.68,
            band.height * 0.85
          );
        }
      }
    }
    drawShipLantern(time, shipX, shipY, shipSize, hasStormLantern) {
      this.lanternGfx.clear();
      if (this.curLantern < 0.04) return;
      const pulse = 0.92 + 0.08 * Math.sin(time * 6e-3);
      const strength = this.curLantern * (hasStormLantern ? 1.2 : 0.95) * pulse;
      const lx = shipX + shipSize * 0.26;
      const ly = shipY + shipSize * 0.06;
      const baseR = Math.max(38, shipSize * 0.56);
      this.lanternGfx.fillStyle(16096779, Math.min(0.24, 0.16 * strength));
      this.lanternGfx.fillCircle(lx, ly, baseR * 1.45);
      this.lanternGfx.fillStyle(16707722, Math.min(0.36, 0.24 * strength));
      this.lanternGfx.fillCircle(lx, ly, baseR * 0.82);
      this.lanternGfx.fillStyle(16710083, Math.min(0.85, 0.65 * strength));
      this.lanternGfx.fillCircle(lx, ly, Math.max(5, shipSize * 0.06));
    }
    drawRainAndForegroundMist(dt) {
      this.rainGfx.clear();
      const w = this.width;
      const h = this.height;
      if (this.curMist > 0.25) {
        const ma = (this.curMist - 0.25) / 0.75;
        const mistColor = this.curNight > 0.5 ? 13358561 : 16317180;
        for (const band of this.mistBands) {
          if (!band.isForeground) continue;
          band.x += band.speed * dt;
          if (band.x - band.width * 0.6 > w) {
            band.x = -band.width * 0.6;
          }
          const by = h * band.yRatio;
          this.rainGfx.fillStyle(mistColor, band.alpha * ma * 0.75);
          this.rainGfx.fillEllipse(band.x, by, band.width, band.height);
        }
      }
      if (this.curRain > 0.03) {
        const ra = this.curRain;
        for (const drop of this.rainDrops) {
          drop.x -= drop.speed * 0.26 * dt;
          drop.y += drop.speed * dt;
          if (drop.y > h + 24 || drop.x < -30) {
            drop.x = Math.random() * (w + 180);
            drop.y = -Math.random() * 140 - 12;
          }
          this.rainGfx.lineStyle(1.8, 14742270, drop.alpha * ra);
          this.rainGfx.beginPath();
          this.rainGfx.moveTo(drop.x, drop.y);
          this.rainGfx.lineTo(drop.x - drop.len * 0.26, drop.y + drop.len);
          this.rainGfx.strokePath();
        }
      }
    }
    drawLightning() {
      this.lightningGfx.clear();
      if (this.lightningAlpha <= 5e-3) return;
      this.lightningGfx.fillStyle(14742270, this.lightningAlpha);
      this.lightningGfx.fillRect(0, 0, this.width, this.height);
    }
  };

  // src/scenes/PlayScene.ts
  var PlayScene = class extends import_phaser8.default.Scene {
    level;
    playMode = "choice";
    questions = [];
    questionIndex = 0;
    firstTryCorrect = 0;
    mistakesOnCurrent = 0;
    levelCoinsEarned = 0;
    lastBonusCoins = 0;
    inputLocked = false;
    storyIntroOpen = true;
    victoryShown = false;
    introGearKey;
    // Dynamic Weather & Cannon Mode state
    weatherSystem;
    currentWeather = "sunny";
    weatherPillBg;
    weatherPillText;
    aimArcGfx;
    hoveredBarrel = null;
    shipDisplaySize = 110;
    // Bonus-Insel gentle timer & wager state
    bonusDifficulty = getBonusDifficulty("easy");
    bonusWager = 0;
    bonusTimeLeft = 90;
    bonusMaxTime = 90;
    bonusElapsedSec = 0;
    bonusTimerPaused = false;
    timeUpShown = false;
    newlyUnlockedRewardId;
    // Zahlenschloss state
    typedAnswer = "";
    clearOnNextDigit = false;
    // Scene display objects
    bg;
    waves;
    trackGfx;
    island;
    ship;
    josefine;
    // HUD
    backBtn;
    levelPillBg;
    levelPillText;
    progressBg;
    progressFill;
    progressText;
    timerContainer;
    timerBg;
    timerFill;
    timerText;
    timerPlusText;
    coinBadge;
    audioControls;
    // Story Question Context & Equation Plank & Feedback
    storyCardBg;
    storyCardText;
    storySpeakBtn;
    plankImg;
    equationText;
    lockSlotBg;
    lockSlotText;
    lockPadlockGfx;
    feedbackContainer;
    feedbackBg;
    feedbackText;
    // Choice / Bonus barrels & Cannon floating target buoys
    barrels = [];
    // Lock mode in-game number pad
    keypadContainer;
    keypadPanelBg;
    keypadButtons = [];
    // Story Intro Modal
    introContainer;
    introScrim;
    introPanel;
    introHeaderText;
    introJosefine;
    introShip;
    introBodyText;
    introBonusRewardBg;
    introBonusRewardIcon;
    introBonusRewardText;
    introSpeakBtn;
    introStartBtn;
    // Victory Overlay + Cargo Purchase / Bonus Reward
    victoryContainer;
    victoryScrim;
    victoryPanel;
    victoryTitle;
    victoryChest;
    victoryStars = [];
    victoryOutroText;
    victoryStatsText;
    victoryCargoBg;
    victoryCargoIcon;
    victoryRewardIcon;
    victoryCargoText;
    victorySpeakBtn;
    primaryVictoryBtn;
    mapBtn;
    shopVictoryBtn;
    victoryPrimaryAction = "next";
    // Time-Up Gentle Overlay (Bonus-Insel)
    timeUpContainer;
    timeUpScrim;
    timeUpPanel;
    timeUpTitle;
    timeUpJosefine;
    timeUpBodyText;
    timeUpRetryBtn;
    timeUpMapBtn;
    // Ship voyage geometry
    shipStartX = 150;
    shipEndX = 900;
    shipBaseY = 200;
    currentProgress = 0;
    currentFeedbackBg = 16776171;
    currentFeedbackColor = "#451a03";
    lockDisplayState = "normal";
    constructor() {
      super({ key: "PlayScene" });
    }
    init(data) {
      const id = data?.levelId ?? gameState.activeLevelId ?? 1;
      this.level = getLevelById(id);
      this.playMode = data?.mode ?? gameState.playMode ?? "choice";
      gameState.activeLevelId = this.level.id;
      gameState.playMode = this.playMode;
      if (this.playMode === "bonus") {
        const bonusStory = getBonusStoryForLevel(this.level.id);
        this.bonusDifficulty = getBonusDifficulty(data?.bonusDifficulty ?? "easy");
        this.bonusWager = Math.max(0, Math.floor(data?.wagerPaid ?? 0));
        this.questions = generateQuestionsForBonusLevel(this.level, bonusStory.questionCount);
        this.bonusMaxTime = getBonusTimeLimit(this.level, this.bonusDifficulty.id);
        this.bonusTimeLeft = this.bonusMaxTime;
        this.bonusElapsedSec = 0;
        this.bonusTimerPaused = false;
      } else {
        this.bonusDifficulty = getBonusDifficulty("easy");
        this.bonusWager = 0;
        this.questions = generateQuestionsForLevel(this.level);
        this.bonusMaxTime = 0;
        this.bonusTimeLeft = 0;
        this.bonusElapsedSec = 0;
        this.bonusTimerPaused = false;
      }
      this.questionIndex = 0;
      this.firstTryCorrect = 0;
      this.mistakesOnCurrent = 0;
      this.levelCoinsEarned = 0;
      this.lastBonusCoins = 0;
      this.storyIntroOpen = true;
      this.inputLocked = true;
      this.victoryShown = false;
      this.timeUpShown = false;
      this.introGearKey = void 0;
      this.newlyUnlockedRewardId = void 0;
      this.currentProgress = 0;
      this.typedAnswer = "";
      this.clearOnNextDigit = false;
      this.lockDisplayState = "normal";
      this.barrels = [];
      this.keypadButtons = [];
      this.victoryStars = [];
      this.hoveredBarrel = null;
      this.currentWeather = getWeatherForQuestion(this.level.id, this.playMode, 0);
      gameState.snapshot.screen = "playing";
      gameState.snapshot.currentLevel = this.level.id;
      gameState.snapshot.questionIndex = 0;
      gameState.snapshot.totalQuestions = this.questions.length;
      gameState.snapshot.playMode = this.playMode;
      gameState.snapshot.weather = this.currentWeather;
      gameState.snapshot.typedAnswer = "";
      gameState.snapshot.bonusTimeRemaining = this.playMode === "bonus" ? Math.ceil(this.bonusTimeLeft) : void 0;
      gameState.snapshot.bonusDifficulty = this.playMode === "bonus" ? this.bonusDifficulty.id : void 0;
      gameState.snapshot.bonusWager = this.playMode === "bonus" ? this.bonusWager : void 0;
      gameState.syncSnapshotMeta();
      gameState.snapshot.lives = 3;
      gameState.snapshot.storyIntroOpen = true;
    }
    create() {
      this.bg = this.add.image(0, 0, "ocean_sky").setOrigin(0.5).setDepth(0);
      this.waves = this.add.tileSprite(0, 0, 1280, 140, "ocean_waves").setOrigin(0.5, 1).setDepth(2);
      this.weatherSystem = new WeatherSystem(this, this.currentWeather);
      this.trackGfx = this.add.graphics().setDepth(4);
      this.island = this.add.image(0, 0, "treasure_island").setDepth(5);
      if (this.playMode === "bonus") {
        this.island.setTint(16707722);
      } else if (this.playMode === "cannon") {
        this.island.setTint(9741240);
      }
      this.ship = new ShipVisual(this, 0, 0, {
        animated: true,
        depth: 7,
        showCannon: this.playMode === "cannon"
      });
      this.josefine = new JosefineVisual(this, 0, 0, {
        mode: "animated",
        anchorBottom: true,
        depth: 8
      });
      this.aimArcGfx = this.add.graphics().setDepth(18);
      this.backBtn = createPirateButton(
        this,
        0,
        0,
        102,
        44,
        t("Karte", "Map"),
        () => this.scene.start("MapScene"),
        {
          fillColor: 14251782,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#ffffff",
          fontSize: 20,
          depth: 30
        }
      );
      this.levelPillBg = this.add.graphics().setDepth(28);
      this.levelPillText = this.add.text(0, 0, `Level ${this.level.id} \xB7 ${this.level.title}`, {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#fef08a"
      }).setOrigin(0.5).setDepth(29);
      this.weatherPillBg = this.add.graphics().setDepth(28);
      this.weatherPillText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "12.5px",
        fontStyle: "bold",
        color: "#fef9c3"
      }).setOrigin(0.5).setDepth(29);
      this.progressBg = this.add.graphics().setDepth(28);
      this.progressFill = this.add.graphics().setDepth(29);
      this.progressText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "18px",
        color: "#ffffff",
        stroke: "#451a03",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(30);
      this.timerContainer = this.add.container(0, 0).setDepth(30).setVisible(this.playMode === "bonus");
      this.timerBg = this.add.graphics();
      this.timerFill = this.add.graphics();
      this.timerText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "16px",
        color: "#ffffff",
        stroke: "#451a03",
        strokeThickness: 4
      }).setOrigin(0.5);
      this.timerPlusText = this.add.text(0, 0, "+3s!", {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#fef08a",
        stroke: "#14532d",
        strokeThickness: 4
      }).setOrigin(0.5).setAlpha(0);
      this.timerContainer.add([this.timerBg, this.timerFill, this.timerText, this.timerPlusText]);
      this.coinBadge = createCoinBadge(this, 0, 0, 30);
      this.audioControls = createAudioControls(this, 0, 0, 30, {
        onTtsToggle: (enabled) => {
          if (enabled) {
            this.speakActiveContext();
          }
        }
      });
      this.storyCardBg = this.add.graphics().setDepth(10);
      this.storyCardText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "16px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center"
      }).setOrigin(0.5).setDepth(11);
      this.storySpeakBtn = createSpeakButton(
        this,
        0,
        0,
        12,
        () => {
          const q = this.questions[this.questionIndex];
          const eqSpeech = q ? formatEquationForSpeech(q.a, q.b) : "";
          ttsManager.speakOrStop(`${this.storyCardText.text}. ${eqSpeech}`);
        },
        { compact: true }
      );
      this.plankImg = this.add.image(0, 0, "wood_plank_banner").setDepth(10);
      this.lockPadlockGfx = this.add.graphics().setDepth(11).setVisible(this.playMode === "lock");
      this.equationText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "52px",
        color: "#451a03",
        stroke: "#fef3c7",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(11);
      this.lockSlotBg = this.add.graphics().setDepth(11).setVisible(this.playMode === "lock");
      this.lockSlotText = this.add.text(0, 0, "?", {
        fontFamily: FONT_DISPLAY,
        fontSize: "36px",
        color: "#451a03"
      }).setOrigin(0.5).setDepth(12).setVisible(this.playMode === "lock");
      this.feedbackContainer = this.add.container(0, 0).setDepth(14);
      this.feedbackBg = this.add.graphics();
      this.feedbackText = this.add.text(
        0,
        0,
        t(
          `Auf geht\u2019s! Kurs: ${this.level.islandName}!`,
          `Let\u2019s go! Course: ${this.level.islandName}!`
        ),
        {
          fontFamily: FONT_BODY,
          fontSize: "18px",
          color: "#451a03",
          fontStyle: "bold",
          align: "center"
        }
      ).setOrigin(0.5);
      this.feedbackContainer.add([this.feedbackBg, this.feedbackText]);
      for (let i = 0; i < 4; i++) {
        const container = this.add.container(0, 0).setDepth(16).setVisible(this.playMode !== "lock");
        const barrelImg = this.add.image(0, 0, "wooden_barrel").setOrigin(0.5).setVisible(this.playMode !== "cannon");
        const buoyGfx = this.add.graphics().setVisible(this.playMode === "cannon");
        const badgeBg = this.add.graphics();
        const valueText = this.add.text(0, 0, "", {
          fontFamily: FONT_DISPLAY,
          fontSize: "40px",
          color: "#451a03"
        }).setOrigin(0.5);
        const hitZone = this.add.zone(0, 0, 128, 128).setInteractive({ useHandCursor: true });
        container.add([barrelImg, buoyGfx, badgeBg, valueText, hitZone]);
        const barrel = {
          container,
          barrelImg,
          buoyGfx,
          badgeBg,
          valueText,
          hitZone,
          value: 0,
          disabled: false,
          baseX: 0,
          baseY: 0,
          bobPhase: i * 1.45
        };
        hitZone.on("pointerover", () => {
          if (!this.inputLocked && !barrel.disabled && !this.victoryShown && !this.timeUpShown && !this.storyIntroOpen) {
            this.tweens.add({ targets: container, scaleX: 1.08, scaleY: 1.08, duration: 90 });
            if (this.playMode === "cannon") {
              this.hoveredBarrel = barrel;
              this.ship.aimCannonAt(barrel.container.x, barrel.container.y);
              this.drawCannonAimArc(barrel.container.x, barrel.container.y);
            }
          }
        });
        hitZone.on("pointerout", () => {
          this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 90 });
          if (this.hoveredBarrel === barrel) {
            this.hoveredBarrel = null;
            this.aimArcGfx.clear();
          }
        });
        hitZone.on("pointerup", () => {
          if (this.playMode === "cannon") {
            this.fireCannonAtTarget(barrel);
          } else {
            this.handleChoice(barrel);
          }
        });
        this.barrels.push(barrel);
      }
      this.createKeypad();
      this.input.keyboard?.on("keydown", (ev) => {
        if (isProfileModalOpen()) return;
        if (this.storyIntroOpen) {
          if (ev.key === "Enter" || ev.key === " ") {
            this.dismissStoryIntro();
          }
          return;
        }
        if (this.timeUpShown) {
          if (ev.key === "Enter" || ev.key === " ") {
            this.scene.start("MapScene", { openBonusForLevel: this.level.id });
          }
          return;
        }
        if (this.victoryShown) {
          if (ev.key === "Enter" || ev.key === " ") {
            this.handlePrimaryVictoryAction();
          }
          return;
        }
        if (this.playMode === "lock") {
          if (/^[0-9]$/.test(ev.key)) {
            this.handleKeypadPress(ev.key);
          } else if (ev.key === "Backspace" || ev.key === "Delete") {
            this.handleKeypadPress("DEL");
          } else if (ev.key === "Enter" || ev.key === " ") {
            this.handleKeypadPress("OK");
          }
          return;
        }
        const idx = ["1", "2", "3", "4"].indexOf(ev.key);
        if (idx >= 0 && this.barrels[idx]) {
          if (this.playMode === "cannon") {
            this.fireCannonAtTarget(this.barrels[idx]);
          } else {
            this.handleChoice(this.barrels[idx]);
          }
        }
      });
      this.createStoryIntroOverlay();
      this.createVictoryOverlay();
      this.createTimeUpOverlay();
      const onResize = (size) => {
        this.applyLayout(size.width, size.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        ttsManager.stop();
      });
      this.loadCurrentQuestion();
      this.applyLayout(this.scale.width, this.scale.height);
      const musicCtx = this.playMode === "bonus" ? "bonus" : this.playMode === "lock" ? "lock" : this.playMode === "cannon" ? "cannon" : "voyage";
      audioManager.setContext(this, musicCtx);
    }
    speakActiveContext() {
      if (this.storyIntroOpen) {
        ttsManager.speak(`${this.introHeaderText.text}. ${this.introBodyText.text}`);
        return;
      }
      if (this.victoryShown) {
        ttsManager.speak(`${this.victoryTitle.text}. ${this.victoryOutroText.text}`);
        return;
      }
      if (this.timeUpShown) {
        ttsManager.speak(`${this.timeUpTitle.text}. ${this.timeUpBodyText.text}`);
        return;
      }
      const q = this.questions[this.questionIndex];
      if (q) {
        ttsManager.speak(formatEquationForSpeech(q.a, q.b));
      }
    }
    update(time, delta) {
      const waveMult = this.weatherSystem ? this.weatherSystem.getWaveSpeedMultiplier() : 1;
      this.waves.tilePositionX += delta * 0.04 * waveMult;
      if (this.weatherSystem) {
        const hasLantern = gameState.isCargoPurchased(9);
        this.weatherSystem.update(
          time,
          delta,
          this.bg,
          this.waves,
          this.ship.x,
          this.ship.y,
          this.shipDisplaySize,
          hasLantern
        );
      }
      if (this.playMode === "cannon") {
        const tSec = time * 24e-4;
        const amp = this.currentWeather === "storm" ? 6.5 : 4.2;
        for (const b of this.barrels) {
          if (b.baseY > 0 && !b.disabled) {
            b.container.y = b.baseY + Math.sin(tSec + b.bobPhase) * amp;
            b.container.angle = Math.sin(tSec * 0.85 + b.bobPhase) * 2.8;
          }
        }
        if (this.hoveredBarrel && !this.hoveredBarrel.disabled && !this.inputLocked) {
          this.drawCannonAimArc(this.hoveredBarrel.container.x, this.hoveredBarrel.container.y);
        }
      }
      gameState.snapshot.player.x = Math.round(this.ship.x);
      gameState.snapshot.player.y = Math.round(this.ship.y);
      gameState.snapshot.player.progress = Number(this.currentProgress.toFixed(2));
      if (this.playMode === "bonus" && !this.storyIntroOpen && !this.victoryShown && !this.timeUpShown && !this.bonusTimerPaused) {
        const dt = Math.min(0.25, delta / 1e3);
        this.bonusTimeLeft = Math.max(0, this.bonusTimeLeft - dt);
        this.bonusElapsedSec += dt;
        gameState.snapshot.bonusTimeRemaining = Math.ceil(this.bonusTimeLeft);
        this.updateTimerBar();
        if (this.bonusTimeLeft <= 0) {
          this.showTimeUp();
        }
      }
    }
    createKeypad() {
      this.keypadContainer = this.add.container(0, 0).setDepth(18).setVisible(this.playMode === "lock");
      this.keypadPanelBg = this.add.graphics();
      this.keypadContainer.add(this.keypadPanelBg);
      const defs = [
        { key: "1", label: "1" },
        { key: "2", label: "2" },
        { key: "3", label: "3" },
        { key: "4", label: "4" },
        { key: "5", label: "5" },
        { key: "6", label: "6" },
        { key: "7", label: "7" },
        { key: "8", label: "8" },
        { key: "9", label: "9" },
        { key: "0", label: "0" },
        { key: "DEL", label: "\u232B" },
        { key: "OK", label: "OK \u2713" }
      ];
      for (const def of defs) {
        const container = this.add.container(0, 0);
        const shadow = this.add.graphics();
        const bg = this.add.graphics();
        const txt = this.add.text(0, 0, def.label, {
          fontFamily: FONT_DISPLAY,
          fontSize: "26px",
          color: def.key === "OK" ? "#ffffff" : "#451a03",
          align: "center"
        }).setOrigin(0.5);
        const hitZone = this.add.zone(0, 0, 64, 52).setInteractive({ useHandCursor: true });
        container.add([shadow, bg, txt, hitZone]);
        this.keypadContainer.add(container);
        const btn = {
          key: def.key,
          label: def.label,
          container,
          shadow,
          bg,
          txt,
          hitZone
        };
        hitZone.on("pointerover", () => {
          if (!this.inputLocked && !this.victoryShown && !this.storyIntroOpen) {
            container.setScale(1.05);
          }
        });
        hitZone.on("pointerout", () => {
          container.setScale(1);
        });
        hitZone.on("pointerdown", () => {
          if (!this.inputLocked && !this.victoryShown && !this.storyIntroOpen) {
            container.setScale(0.92);
          }
        });
        hitZone.on("pointerup", () => {
          container.setScale(1);
          this.handleKeypadPress(def.key);
        });
        this.keypadButtons.push(btn);
      }
    }
    handleKeypadPress(action) {
      if (this.playMode !== "lock" || this.inputLocked || this.victoryShown || this.storyIntroOpen) {
        return;
      }
      audioManager.unlockAndStartMusic(this);
      if (action === "DEL") {
        audioManager.playSfx(this, "sfx_click", 0.55);
        if (this.clearOnNextDigit) {
          this.typedAnswer = "";
          this.clearOnNextDigit = false;
        } else if (this.typedAnswer.length > 0) {
          this.typedAnswer = this.typedAnswer.slice(0, -1);
        }
        this.lockDisplayState = "normal";
        this.refreshLockDisplay();
        return;
      }
      if (action === "OK") {
        this.submitLockAnswer();
        return;
      }
      audioManager.playSfx(this, "sfx_click", 0.65);
      if (this.clearOnNextDigit) {
        this.typedAnswer = "";
        this.clearOnNextDigit = false;
      }
      if (this.typedAnswer.length >= 3) {
        return;
      }
      if (this.typedAnswer === "0") {
        this.typedAnswer = action;
      } else {
        this.typedAnswer += action;
      }
      this.lockDisplayState = "normal";
      this.refreshLockDisplay();
    }
    submitLockAnswer() {
      if (this.typedAnswer.length === 0) {
        audioManager.playSfx(this, "sfx_wrong", 0.45);
        this.setFeedback(
          t("Tippe zuerst eine Zahl \xFCber die Tasten ein!", "Tap a number on the keypad first!"),
          16772565,
          "#9a3412"
        );
        this.tweens.add({
          targets: this.lockSlotText,
          x: this.lockSlotText.x + 6,
          duration: 50,
          yoyo: true,
          repeat: 2
        });
        return;
      }
      const q = this.questions[this.questionIndex];
      const entered = Number(this.typedAnswer);
      if (entered === q.answer) {
        this.inputLocked = true;
        this.lockDisplayState = "correct";
        this.refreshLockDisplay();
        const earned = this.mistakesOnCurrent === 0 ? 10 : this.mistakesOnCurrent === 1 ? 5 : 0;
        if (this.mistakesOnCurrent === 0) {
          this.firstTryCorrect++;
        }
        this.levelCoinsEarned += earned;
        if (earned > 0) {
          gameState.save.totalCoins += earned;
          gameState.syncSnapshotMeta();
          this.coinBadge.setCoins(gameState.save.totalCoins);
          persistSaveData(gameState.save);
        }
        audioManager.playSfx(this, "sfx_correct", 0.72);
        audioManager.playChestOpenSfx(this, "lock", 0.78);
        this.equationText.setColor("#15803d");
        spawnTreasureChestCelebration(this, this.lockSlotText.x, this.lockSlotText.y, {
          depth: 42,
          intensity: "medium",
          radius: 82
        });
        if (earned > 0) {
          const praiseList = getPraiseMessages();
          const praise = praiseList[Math.floor(Math.random() * praiseList.length)];
          const gearRemark = getGearPraiseRemark(
            this.questionIndex,
            gameState.save.equippedCosmetics,
            gameState.save.purchasedCargo
          );
          const lead = gearRemark ? `${praise} ${gearRemark}` : t(`${praise} Schloss geknackt!`, `${praise} Lock cracked!`);
          this.setFeedback(
            t(`${lead} +${earned} Goldm\xFCnzen!`, `${lead} +${earned} Gold Coins!`),
            14482663,
            "#14532d"
          );
          this.spawnCoinAndConfettiBurst(this.lockSlotText.x, this.lockSlotText.y, earned);
        } else {
          this.setFeedback(
            t("Richtig! Schloss offen (leider +0 M\xFCnzen).", "Correct! Lock open (+0 coins this time)."),
            16708551,
            "#92400e"
          );
          this.spawnConfettiOnly();
        }
        this.cheerJosefine();
        this.advanceShip(this.questionIndex + 1);
        this.time.delayedCall(920, () => {
          this.questionIndex++;
          if (this.questionIndex >= this.questions.length) {
            this.showVictory();
          } else {
            this.loadCurrentQuestion();
          }
        });
      } else {
        this.mistakesOnCurrent++;
        this.lockDisplayState = "wrong";
        this.clearOnNextDigit = true;
        this.refreshLockDisplay();
        audioManager.playSfx(this, "sfx_wrong", 0.65);
        this.tweens.add({
          targets: this.lockSlotText,
          x: this.lockSlotText.x + 8,
          duration: 55,
          yoyo: true,
          repeat: 3
        });
        if (this.mistakesOnCurrent === 1) {
          const encourageList = getEncourageMessages();
          const encourage = encourageList[Math.floor(Math.random() * encourageList.length)];
          this.setFeedback(encourage, 16772565, "#9a3412");
        } else {
          this.setFeedback(
            t(
              "Knapp daneben! Tippe einfach eine neue Zahl ein!",
              "So close! Just enter a new number!"
            ),
            16704226,
            "#991b1b"
          );
        }
      }
    }
    refreshLockDisplay() {
      gameState.snapshot.typedAnswer = this.typedAnswer;
      if (this.playMode !== "lock") return;
      if (this.typedAnswer.length === 0) {
        this.lockSlotText.setText("?");
        this.lockSlotText.setColor("#92400e");
      } else {
        this.lockSlotText.setText(this.typedAnswer);
        this.lockSlotText.setColor(
          this.lockDisplayState === "correct" ? "#15803d" : this.lockDisplayState === "wrong" ? "#dc2626" : "#451a03"
        );
      }
      this.drawLockSlotBox();
    }
    drawLockSlotBox() {
      const slotW = this.lockSlotText.getData("slotW");
      const slotH = this.lockSlotText.getData("slotH");
      if (!slotW || !slotH) return;
      const sx = this.lockSlotText.x;
      const sy = this.lockSlotText.y;
      const fill = this.lockDisplayState === "correct" ? 14482663 : this.lockDisplayState === "wrong" ? 16704226 : 16776171;
      const border = this.lockDisplayState === "correct" ? 1483594 : this.lockDisplayState === "wrong" ? 14427686 : 4528643;
      this.lockSlotBg.clear();
      this.lockSlotBg.fillStyle(fill, 0.98);
      this.lockSlotBg.fillRoundedRect(sx - slotW / 2, sy - slotH / 2, slotW, slotH, 12);
      this.lockSlotBg.lineStyle(3.5, border, 1);
      this.lockSlotBg.strokeRoundedRect(sx - slotW / 2, sy - slotH / 2, slotW, slotH, 12);
    }
    createStoryIntroOverlay() {
      const story = getStoryForLevel(this.level.id);
      const lockStory = getLockStoryForLevel(this.level.id);
      const bonusStory = getBonusStoryForLevel(this.level.id);
      const cannonStory = getCannonStoryForLevel(this.level.id);
      const bonusReward = this.playMode === "bonus" ? getExclusiveCosmeticForBonusLevel(this.level.id) : void 0;
      this.introContainer = this.add.container(0, 0).setDepth(45);
      this.introScrim = this.add.graphics();
      this.introPanel = this.add.graphics();
      const headerTitle = this.playMode === "bonus" ? bonusStory.title : this.playMode === "lock" ? lockStory.title : this.playMode === "cannon" ? cannonStory.title : story.chapterTitle;
      const baseBodyText = this.playMode === "bonus" ? bonusStory.introText : this.playMode === "lock" ? lockStory.text : this.playMode === "cannon" ? cannonStory.introText : story.introText;
      const enrichedIntro = buildGearEnrichedIntro(
        baseBodyText,
        this.level.id,
        this.playMode,
        gameState.save.equippedCosmetics,
        gameState.save.purchasedCargo
      );
      this.introGearKey = enrichedIntro.usedKey;
      const bodyText = enrichedIntro.text;
      const btnLabel = this.playMode === "bonus" ? t("Bonus-Jagd starten!", "Start Bonus Chase!") : this.playMode === "lock" ? t("Schloss knacken!", "Crack the Lock!") : this.playMode === "cannon" ? t("Kanone laden!", "Load the Cannon!") : t("Segel setzen!", "Set Sail!");
      this.introHeaderText = this.add.text(0, 0, headerTitle, {
        fontFamily: FONT_DISPLAY,
        fontSize: "25px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 5,
        align: "center"
      }).setOrigin(0.5);
      this.introJosefine = new JosefineVisual(this, 0, 0, {
        mode: "static",
        anchorBottom: false
      });
      this.introShip = new ShipVisual(this, 0, 0, {
        animated: true,
        showCannon: this.playMode === "cannon"
      });
      this.introBodyText = this.add.text(0, 0, bodyText, {
        fontFamily: FONT_BODY,
        fontSize: "17px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 5
      }).setOrigin(0.5);
      this.introBonusRewardBg = this.add.graphics().setVisible(this.playMode === "bonus");
      this.introBonusRewardIcon = this.add.graphics().setVisible(this.playMode === "bonus");
      this.introBonusRewardText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "13.5px",
        color: "#4c1d95",
        fontStyle: "bold",
        align: "left"
      }).setOrigin(0, 0.5).setVisible(this.playMode === "bonus");
      if (this.playMode === "bonus" && bonusReward) {
        drawCosmeticIcon(this.introBonusRewardIcon, bonusReward.id, 40);
        const owned = gameState.isCosmeticOwned(bonusReward.id);
        const timeBonusHint = this.bonusDifficulty.bonusTimePerCorrect > 0 ? t(
          ` (+${this.bonusDifficulty.bonusTimePerCorrect}s pro 1. Versuch)`,
          ` (+${this.bonusDifficulty.bonusTimePerCorrect}s per 1st try)`
        ) : t(" (kein Zeitbonus!)", " (no time bonus!)");
        const topLine = this.bonusWager > 0 ? t(
          `${this.bonusDifficulty.label} \xB7 \u23F3 ${this.bonusMaxTime}s \xB7 Einsatz: ${this.bonusWager} \u2192 +${this.bonusWager * this.bonusDifficulty.multiplier} Gold (${this.bonusDifficulty.multiplier}\xD7)`,
          `${this.bonusDifficulty.label} \xB7 \u23F3 ${this.bonusMaxTime}s \xB7 Wager: ${this.bonusWager} \u2192 +${this.bonusWager * this.bonusDifficulty.multiplier} Gold (${this.bonusDifficulty.multiplier}\xD7)`
        ) : `${this.bonusDifficulty.label} \xB7 \u23F3 ${this.bonusMaxTime}s${timeBonusHint}`;
        this.introBonusRewardText.setText(
          t(
            `${topLine}
\u2605 Schatz: ${bonusReward.name}${owned ? " (schon freigeschaltet \u2713)" : " (nur hier!)"}`,
            `${topLine}
\u2605 Prize: ${bonusReward.name}${owned ? " (already unlocked \u2713)" : " (exclusive!)"}`
          )
        );
      }
      this.introSpeakBtn = createSpeakButton(this, 0, 0, 47, () => {
        ttsManager.speakOrStop(`${this.introHeaderText.text}. ${this.introBodyText.text}`);
      });
      this.introStartBtn = createPirateButton(
        this,
        0,
        0,
        244,
        56,
        btnLabel,
        () => this.dismissStoryIntro(),
        {
          fillColor: this.playMode === "bonus" ? 9647082 : this.playMode === "lock" ? 165063 : this.playMode === "cannon" ? 16096779 : 2278750,
          highlightColor: this.playMode === "bonus" ? 14202110 : this.playMode === "lock" ? 8246268 : this.playMode === "cannon" ? 16707722 : 8843180,
          borderColor: this.playMode === "bonus" ? 4988309 : this.playMode === "lock" ? 805486 : this.playMode === "cannon" ? 4528643 : 1332013,
          textColor: this.playMode === "cannon" ? "#451a03" : "#ffffff",
          fontSize: 22,
          depth: 47
        }
      );
      this.introContainer.add([
        this.introScrim,
        this.introPanel,
        this.introHeaderText,
        this.introJosefine.container,
        this.introShip.container,
        this.introBodyText,
        this.introBonusRewardBg,
        this.introBonusRewardIcon,
        this.introBonusRewardText,
        this.introSpeakBtn.container,
        this.introStartBtn.container
      ]);
    }
    dismissStoryIntro() {
      if (!this.storyIntroOpen) return;
      ttsManager.stop();
      this.storyIntroOpen = false;
      this.inputLocked = false;
      this.bonusTimerPaused = false;
      gameState.snapshot.storyIntroOpen = false;
      audioManager.unlockAndStartMusic(this);
      this.introContainer.setVisible(false);
      if (ttsManager.isEnabled()) {
        this.speakActiveContext();
      }
    }
    loadCurrentQuestion() {
      const q = this.questions[this.questionIndex];
      this.mistakesOnCurrent = 0;
      this.inputLocked = this.storyIntroOpen;
      this.bonusTimerPaused = this.storyIntroOpen;
      this.typedAnswer = "";
      this.clearOnNextDigit = false;
      this.lockDisplayState = "normal";
      this.hoveredBarrel = null;
      this.aimArcGfx.clear();
      const nextWeather = getWeatherForQuestion(this.level.id, this.playMode, this.questionIndex);
      this.currentWeather = nextWeather;
      this.weatherSystem?.setWeather(nextWeather, this.questionIndex === 0);
      gameState.snapshot.weather = nextWeather;
      const eq = this.playMode === "lock" ? `${q.a} \xD7 ${q.b} =` : `${q.a} \xD7 ${q.b} = ?`;
      const baseStoryLine = this.playMode === "bonus" ? generateBonusStoryPrompt(this.level.id, q.a, q.b, this.questionIndex) : this.playMode === "lock" ? generateLockStoryPrompt(this.level.id, q.a, q.b, this.questionIndex) : this.playMode === "cannon" ? generateCannonStoryPrompt(this.level.id, q.a, q.b, this.questionIndex) : generateStoryPrompt(this.level.id, q.a, q.b, this.questionIndex);
      const storyLine = decorateStoryPromptWithGear(
        baseStoryLine,
        this.level.id,
        this.playMode,
        this.questionIndex,
        gameState.save.equippedCosmetics,
        gameState.save.purchasedCargo
      );
      this.equationText.setText(eq);
      this.equationText.setColor("#451a03");
      this.storyCardText.setText(storyLine);
      gameState.snapshot.questionIndex = this.questionIndex;
      gameState.snapshot.currentEquation = `${q.a} \xD7 ${q.b} = ?`;
      gameState.snapshot.typedAnswer = "";
      gameState.snapshot.storyPrompt = storyLine;
      gameState.snapshot.choices = [...q.choices];
      if (this.playMode !== "lock") {
        this.barrels.forEach((b, i) => {
          b.value = q.choices[i];
          b.disabled = false;
          b.valueText.setText(String(b.value));
          b.barrelImg.clearTint();
          b.container.setAlpha(1);
          b.container.setScale(1);
          b.container.setAngle(0);
        });
      } else {
        this.refreshLockDisplay();
      }
      this.updateProgressUI();
      if (this.playMode === "bonus") {
        this.updateTimerBar();
      }
      const bonusStory = getBonusStoryForLevel(this.level.id);
      this.setFeedback(
        this.playMode === "bonus" ? this.questionIndex === 0 ? t(
          `Bonus-Insel: ${bonusStory.bonusIslandName}! Tippe auf das richtige Fass!`,
          `Bonus Island: ${bonusStory.bonusIslandName}! Tap the right barrel!`
        ) : t("Schnell und ruhig \u2013 welches Fass stimmt?", "Fast and steady \u2014 which barrel is right?") : this.playMode === "lock" ? this.questionIndex === 0 ? t(
          `Knacke das ${this.level.title}-Zahlenschloss!`,
          `Crack the ${this.level.title} Number Lock!`
        ) : t("Tippe die L\xF6sung auf den Zahlentasten ein!", "Enter the answer on the number pad!") : this.playMode === "cannon" ? this.questionIndex === 0 ? t("Tippe auf die richtige Leuchtboje \u2013 Feuer frei!", "Tap the right glowing buoy \u2014 fire away!") : t("Ziele mit der Kanone auf die richtige Zahl!", "Aim the cannon at the right number!") : this.questionIndex === 0 ? this.level.id === 11 ? t(
          `Hilf ${getPirateName()} beim Gro\xDFen Finale!`,
          `Help ${getPirateName()} in the Grand Finale!`
        ) : this.level.id === 10 ? t(
          `Hilf ${getPirateName()} beim Schatz-Finale!`,
          `Help ${getPirateName()} in the Treasure Finale!`
        ) : t(
          `Hilf ${getPirateName()} bei der ${this.level.title}!`,
          `Help ${getPirateName()} with the ${this.level.title}!`
        ) : t("Welches Fass hat die richtige Zahl?", "Which barrel has the right number?"),
        16776171,
        "#451a03"
      );
      this.applyLayout(this.scale.width, this.scale.height);
      if (!this.storyIntroOpen && ttsManager.isEnabled()) {
        this.speakActiveContext();
      }
    }
    drawCannonAimArc(targetX, targetY) {
      this.aimArcGfx.clear();
      if (this.playMode !== "cannon" || this.storyIntroOpen || this.victoryShown) return;
      const muzzle = this.ship.getCannonMuzzleWorldPos();
      const midX = (muzzle.x + targetX) * 0.5;
      const arcLift = Math.max(55, Math.min(130, Math.abs(targetX - muzzle.x) * 0.24 + 48));
      const ctrlY = Math.min(muzzle.y, targetY) - arcLift;
      const dots = 12;
      for (let i = 1; i < dots; i++) {
        const t2 = i / dots;
        const omt = 1 - t2;
        const px = omt * omt * muzzle.x + 2 * omt * t2 * midX + t2 * t2 * targetX;
        const py = omt * omt * muzzle.y + 2 * omt * t2 * ctrlY + t2 * t2 * targetY;
        this.aimArcGfx.fillStyle(16707722, 0.72 * (1 - t2 * 0.35));
        this.aimArcGfx.fillCircle(px, py, 3.2);
      }
      this.aimArcGfx.lineStyle(2.5, 16707722, 0.85);
      this.aimArcGfx.strokeCircle(targetX, targetY, 36);
    }
    fireCannonAtTarget(barrel) {
      if (this.playMode !== "cannon" || this.inputLocked || barrel.disabled || this.victoryShown || this.timeUpShown || this.storyIntroOpen) {
        return;
      }
      audioManager.unlockAndStartMusic(this);
      this.inputLocked = true;
      this.hoveredBarrel = null;
      this.aimArcGfx.clear();
      const targetX = barrel.container.x;
      const targetY = barrel.container.y;
      this.ship.aimCannonAt(targetX, targetY);
      this.ship.triggerCannonRecoil();
      audioManager.playSfx(this, "sfx_cannon", 0.8);
      const muzzle = this.ship.getCannonMuzzleWorldPos();
      this.spawnCannonMuzzleFlash(muzzle.x, muzzle.y);
      const ball = this.add.container(muzzle.x, muzzle.y).setDepth(19);
      const ballGfx = this.add.graphics();
      ballGfx.fillStyle(16347926, 0.35);
      ballGfx.fillCircle(0, 0, 16);
      ballGfx.fillStyle(988970, 1);
      ballGfx.fillCircle(0, 0, 11);
      ballGfx.lineStyle(2.5, 16498468, 0.9);
      ballGfx.strokeCircle(0, 0, 11);
      ballGfx.fillStyle(14870768, 0.85);
      ballGfx.fillCircle(-3.5, -3.5, 3.5);
      ball.add(ballGfx);
      const midX = (muzzle.x + targetX) * 0.5;
      const arcLift = Math.max(60, Math.min(135, Math.abs(targetX - muzzle.x) * 0.24 + 52));
      const ctrlY = Math.min(muzzle.y, targetY) - arcLift;
      const flightObj = { t: 0 };
      let trailStep = 0;
      this.tweens.add({
        targets: flightObj,
        t: 1,
        duration: 340,
        ease: "Sine.easeInOut",
        onUpdate: () => {
          const t2 = flightObj.t;
          const omt = 1 - t2;
          const px = omt * omt * muzzle.x + 2 * omt * t2 * midX + t2 * t2 * targetX;
          const py = omt * omt * muzzle.y + 2 * omt * t2 * ctrlY + t2 * t2 * targetY;
          ball.setPosition(px, py);
          const s = 0.85 + Math.sin(t2 * Math.PI) * 0.34;
          ball.setScale(s);
          trailStep++;
          if (trailStep % 2 === 0) {
            const spark = this.add.circle(px, py, import_phaser8.default.Math.FloatBetween(3.5, 6), trailStep % 4 === 0 ? 16707722 : 16347926, 0.9).setDepth(18);
            this.tweens.add({
              targets: spark,
              alpha: 0,
              scaleX: 0.2,
              scaleY: 0.2,
              duration: 280,
              onComplete: () => spark.destroy()
            });
          }
        },
        onComplete: () => {
          ball.destroy();
          this.resolveCannonImpact(barrel);
        }
      });
    }
    spawnCannonMuzzleFlash(x, y) {
      const flash = this.add.circle(x, y, 22, 16707722, 0.95).setDepth(20);
      const outer = this.add.circle(x, y, 32, 16347926, 0.65).setDepth(19);
      this.tweens.add({
        targets: [flash, outer],
        scaleX: 1.5,
        scaleY: 1.5,
        alpha: 0,
        duration: 170,
        ease: "Quad.easeOut",
        onComplete: () => {
          flash.destroy();
          outer.destroy();
        }
      });
      for (let i = 0; i < 5; i++) {
        const puff = this.add.circle(x + import_phaser8.default.Math.Between(-6, 8), y + import_phaser8.default.Math.Between(-6, 6), import_phaser8.default.Math.Between(8, 14), 14870768, 0.68).setDepth(19);
        this.tweens.add({
          targets: puff,
          x: puff.x + import_phaser8.default.Math.Between(14, 38),
          y: puff.y - import_phaser8.default.Math.Between(10, 28),
          scaleX: 1.9,
          scaleY: 1.9,
          alpha: 0,
          duration: 420 + i * 45,
          ease: "Quad.easeOut",
          onComplete: () => puff.destroy()
        });
      }
    }
    spawnWaterSplash(x, y, isHit) {
      const ring = this.add.graphics().setDepth(19);
      ring.lineStyle(4, isHit ? 16707722 : 14742270, 0.9);
      ring.strokeEllipse(x, y + 18, 42, 16);
      this.tweens.add({
        targets: ring,
        alpha: 0,
        duration: 380,
        onComplete: () => ring.destroy()
      });
      const count = isHit ? 14 : 9;
      for (let i = 0; i < count; i++) {
        const col = isHit ? i % 2 === 0 ? 16707722 : i % 3 === 0 ? 16347926 : 3718648 : i % 2 === 0 ? 14742270 : 8246268;
        const drop = this.add.circle(x, y, import_phaser8.default.Math.FloatBetween(3.5, isHit ? 7 : 5.5), col, 0.95).setDepth(20);
        const ang = import_phaser8.default.Math.FloatBetween(-Math.PI * 0.92, -Math.PI * 0.08);
        const dist = import_phaser8.default.Math.Between(isHit ? 48 : 30, isHit ? 105 : 64);
        this.tweens.add({
          targets: drop,
          x: x + Math.cos(ang) * dist,
          y: y + Math.sin(ang) * dist + 14,
          alpha: 0,
          scaleX: 0.3,
          scaleY: 0.3,
          duration: isHit ? 520 : 380,
          ease: "Quad.easeOut",
          onComplete: () => drop.destroy()
        });
      }
    }
    resolveCannonImpact(barrel) {
      const q = this.questions[this.questionIndex];
      const tx = barrel.container.x;
      const ty = barrel.container.y;
      if (barrel.value === q.answer) {
        this.spawnWaterSplash(tx, ty, true);
        audioManager.playSfx(this, "sfx_splash", 0.42);
        const earned = getQuestionCoins(this.playMode, this.mistakesOnCurrent);
        if (this.mistakesOnCurrent === 0) {
          this.firstTryCorrect++;
        }
        this.levelCoinsEarned += earned;
        if (earned > 0) {
          gameState.save.totalCoins += earned;
          gameState.syncSnapshotMeta();
          this.coinBadge.setCoins(gameState.save.totalCoins);
          persistSaveData(gameState.save);
          this.time.delayedCall(220, () => audioManager.playSfx(this, "sfx_coin", 0.56));
        }
        audioManager.playSfx(this, "sfx_correct", 0.74);
        this.equationText.setText(`${q.a} \xD7 ${q.b} = ${q.answer}!`);
        this.equationText.setColor("#15803d");
        this.tweens.add({
          targets: barrel.container,
          scaleX: 1.24,
          scaleY: 1.24,
          alpha: 0.15,
          duration: 280,
          ease: "Back.easeOut"
        });
        if (earned > 0) {
          const praiseList = getPraiseMessages();
          const praise = praiseList[Math.floor(Math.random() * praiseList.length)];
          const gearRemark = getGearPraiseRemark(
            this.questionIndex,
            gameState.save.equippedCosmetics,
            gameState.save.purchasedCargo
          );
          const lead = gearRemark ? t(`Volltreffer! ${gearRemark}`, `Direct hit! ${gearRemark}`) : t(`${praise} Direkter Treffer!`, `${praise} Direct hit!`);
          this.setFeedback(
            t(`${lead} +${earned} Goldm\xFCnzen!`, `${lead} +${earned} Gold Coins!`),
            14482663,
            "#14532d"
          );
          this.spawnCoinAndConfettiBurst(tx, ty, earned);
        } else {
          this.setFeedback(
            t(
              "Treffer! Leider +0 M\xFCnzen (zu viele Fehlsch\xFCsse).",
              "Hit! +0 coins this time (too many misses)."
            ),
            16708551,
            "#92400e"
          );
          this.spawnConfettiOnly();
        }
        this.cheerJosefine();
        this.advanceShip(this.questionIndex + 1);
        this.time.delayedCall(920, () => {
          this.questionIndex++;
          if (this.questionIndex >= this.questions.length) {
            this.showVictory();
          } else {
            this.loadCurrentQuestion();
          }
        });
      } else {
        this.mistakesOnCurrent++;
        barrel.disabled = true;
        this.spawnWaterSplash(tx, ty, false);
        audioManager.playSfx(this, "sfx_splash", 0.62);
        audioManager.playSfx(this, "sfx_wrong", 0.65);
        this.tweens.add({
          targets: barrel.container,
          x: barrel.container.x + 8,
          duration: 55,
          yoyo: true,
          repeat: 3
        });
        this.tweens.add({
          targets: barrel.container,
          alpha: 0.38,
          duration: 220
        });
        if (this.mistakesOnCurrent === 1) {
          this.setFeedback(
            t(
              "Platsch! Knapp daneben \u2013 noch +2 M\xFCnzen m\xF6glich!",
              "Splash! Close shot \u2014 +2 coins still possible!"
            ),
            16772565,
            "#9a3412"
          );
        } else {
          this.setFeedback(
            t(
              "Platsch! Probier einfach die n\xE4chste Leuchtboje!",
              "Splash! Try the next glowing buoy!"
            ),
            16704226,
            "#991b1b"
          );
        }
        this.inputLocked = false;
      }
    }
    handleChoice(barrel) {
      if (this.playMode === "lock" || this.inputLocked || barrel.disabled || this.victoryShown || this.timeUpShown || this.storyIntroOpen) {
        return;
      }
      audioManager.unlockAndStartMusic(this);
      const q = this.questions[this.questionIndex];
      if (barrel.value === q.answer) {
        this.inputLocked = true;
        this.bonusTimerPaused = true;
        const earned = getQuestionCoins(this.playMode, this.mistakesOnCurrent);
        const timeBonusSec = this.playMode === "bonus" && this.mistakesOnCurrent === 0 ? this.bonusDifficulty.bonusTimePerCorrect : 0;
        if (this.mistakesOnCurrent === 0) {
          this.firstTryCorrect++;
          if (timeBonusSec > 0) {
            this.bonusTimeLeft = Math.min(this.bonusMaxTime + 15, this.bonusTimeLeft + timeBonusSec);
            gameState.snapshot.bonusTimeRemaining = Math.ceil(this.bonusTimeLeft);
            this.timerPlusText.setText(`+${timeBonusSec}s!`);
            this.updateTimerBar();
            this.flashTimerBonus();
          }
        }
        this.levelCoinsEarned += earned;
        const holdUntilVictory = this.playMode === "bonus" && this.bonusWager > 0;
        if (earned > 0 && !holdUntilVictory) {
          gameState.save.totalCoins += earned;
          gameState.syncSnapshotMeta();
          this.coinBadge.setCoins(gameState.save.totalCoins);
          persistSaveData(gameState.save);
          this.time.delayedCall(220, () => audioManager.playSfx(this, "sfx_coin", 0.56));
        } else if (earned > 0) {
          this.time.delayedCall(220, () => audioManager.playSfx(this, "sfx_coin", 0.56));
        }
        audioManager.playSfx(this, "sfx_correct", 0.72);
        this.equationText.setText(`${q.a} \xD7 ${q.b} = ${q.answer}!`);
        this.equationText.setColor("#15803d");
        this.tweens.add({
          targets: barrel.container,
          scaleX: 1.16,
          scaleY: 1.16,
          duration: 140,
          yoyo: true
        });
        if (earned > 0) {
          const praiseList = getPraiseMessages();
          const praise = praiseList[Math.floor(Math.random() * praiseList.length)];
          const gearRemark = getGearPraiseRemark(
            this.questionIndex,
            gameState.save.equippedCosmetics,
            gameState.save.purchasedCargo
          );
          const timeSuffix = timeBonusSec > 0 ? t(` \xB7 +${timeBonusSec}s Zeit!`, ` \xB7 +${timeBonusSec}s time!`) : "";
          const lead = gearRemark ? `${praise} ${gearRemark}` : praise;
          const coinSuffix = holdUntilVictory ? t(`+${earned} im Schatz!`, `+${earned} in treasure!`) : t(`+${earned} Goldm\xFCnzen!`, `+${earned} Gold Coins!`);
          this.setFeedback(`${lead} ${coinSuffix}${timeSuffix}`, 14482663, "#14532d");
          this.spawnCoinAndConfettiBurst(barrel.container.x, barrel.container.y, earned);
        } else {
          this.setFeedback(
            t(
              "Richtig! Leider +0 M\xFCnzen (zu viele Fehler).",
              "Correct! +0 coins this time (too many tries)."
            ),
            16708551,
            "#92400e"
          );
          this.spawnConfettiOnly();
        }
        this.cheerJosefine();
        this.advanceShip(this.questionIndex + 1);
        this.time.delayedCall(920, () => {
          this.questionIndex++;
          if (this.questionIndex >= this.questions.length) {
            this.showVictory();
          } else {
            this.loadCurrentQuestion();
          }
        });
      } else {
        this.mistakesOnCurrent++;
        barrel.disabled = true;
        audioManager.playSfx(this, "sfx_wrong", 0.65);
        barrel.barrelImg.setTint(16557477);
        this.tweens.add({
          targets: barrel.container,
          x: barrel.container.x + 8,
          duration: 55,
          yoyo: true,
          repeat: 3
        });
        this.tweens.add({
          targets: barrel.container,
          alpha: 0.45,
          duration: 200
        });
        if (this.mistakesOnCurrent === 1) {
          const encourageList = getEncourageMessages();
          const encourage = encourageList[Math.floor(Math.random() * encourageList.length)];
          this.setFeedback(encourage, 16772565, "#9a3412");
        } else {
          this.setFeedback(
            t(
              "Oh nein! Diesmal leider +0 M\xFCnzen \u2013 probier weiter!",
              "Oh no! +0 coins this time \u2014 keep trying!"
            ),
            16704226,
            "#991b1b"
          );
        }
      }
    }
    cheerJosefine() {
      if (!this.josefine?.container?.visible) return;
      this.tweens.killTweensOf(this.josefine.container);
      const baseY = this.josefine.container.y;
      this.tweens.add({
        targets: this.josefine.container,
        y: baseY - 12,
        duration: 160,
        yoyo: true,
        repeat: 1,
        ease: "Sine.easeOut"
      });
    }
    advanceShip(step) {
      this.currentProgress = step / this.questions.length;
      const targetX = import_phaser8.default.Math.Linear(this.shipStartX, this.shipEndX, this.currentProgress);
      this.tweens.add({
        targets: this.ship.container,
        x: targetX,
        duration: 620,
        ease: "Sine.easeInOut"
      });
      this.updateProgressUI(step);
    }
    spawnConfettiOnly() {
      const colors = [16498468, 3718648, 4906624, 16020150, 16486972];
      for (let i = 0; i < 12; i++) {
        const p = this.add.circle(this.ship.x + 25, this.ship.y - 25, import_phaser8.default.Math.Between(4, 7), colors[i % colors.length]).setDepth(20);
        const angle = import_phaser8.default.Math.FloatBetween(-Math.PI * 0.9, -Math.PI * 0.1);
        const dist = import_phaser8.default.Math.Between(45, 110);
        this.tweens.add({
          targets: p,
          x: p.x + Math.cos(angle) * dist,
          y: p.y + Math.sin(angle) * dist,
          alpha: 0,
          duration: 600,
          ease: "Quad.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
    spawnCoinAndConfettiBurst(fromX, fromY, earned) {
      const targetX = this.coinBadge.container.x;
      const targetY = this.coinBadge.container.y;
      const coinCount = earned >= 4 ? 3 : 1;
      for (let i = 0; i < coinCount; i++) {
        const coin = this.add.sprite(fromX + (i - 1.5) * 16, fromY - 20, "coin_spin_sheet").setDisplaySize(38, 38).setDepth(35);
        coin.play("coin_spin");
        this.tweens.add({
          targets: coin,
          x: targetX,
          y: targetY,
          scaleX: 0.25,
          scaleY: 0.25,
          duration: 580 + i * 70,
          ease: "Cubic.easeIn",
          onComplete: () => coin.destroy()
        });
      }
      this.spawnConfettiOnly();
    }
    setFeedback(msg, bgColor, textColor) {
      this.currentFeedbackBg = bgColor;
      this.currentFeedbackColor = textColor;
      this.feedbackText.setWordWrapWidth(Math.max(220, this.scale.width - 56));
      this.feedbackText.setText(msg);
      this.feedbackText.setColor(textColor);
      const bw = Math.min(this.scale.width - 24, Math.max(260, this.feedbackText.width + 36));
      const bh = Math.max(38, this.feedbackText.height + 14);
      this.feedbackBg.clear();
      this.feedbackBg.fillStyle(bgColor, 0.96);
      this.feedbackBg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 16);
      this.feedbackBg.lineStyle(3, 4528643, 1);
      this.feedbackBg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 16);
    }
    updateProgressUI(completedOverride) {
      const shownQ = Math.min(
        this.questions.length,
        (completedOverride ?? this.questionIndex) + (completedOverride !== void 0 ? 0 : 1)
      );
      const ratio = (completedOverride ?? this.questionIndex) / this.questions.length;
      this.progressText.setText(
        completedOverride !== void 0 && completedOverride >= this.questions.length ? t("Insel erreicht!", "Island reached!") : t(`Aufgabe ${shownQ} / ${this.questions.length}`, `Task ${shownQ} / ${this.questions.length}`)
      );
      const w = this.scale.width;
      const h = this.scale.height;
      const safe = getSafeAreaInsets();
      const pad = Math.max(12, Math.round(Math.min(w, h) * 0.022));
      const padTop = pad + safe.top;
      const safeW = Math.max(240, w - pad * 2 - safe.left - safe.right);
      const centerX = pad + safe.left + safeW / 2;
      const isNarrow = w < 720;
      const barW = isNarrow ? Math.min(250, safeW - 16) : Math.min(230, safeW * 0.23);
      const barH = 24;
      const bx = centerX - barW / 2;
      const by = padTop + (isNarrow ? 54 : 10);
      this.progressBg.clear();
      this.progressBg.fillStyle(4528643, 0.85);
      this.progressBg.fillRoundedRect(bx, by, barW, barH, 12);
      this.progressBg.lineStyle(3, 16498468, 1);
      this.progressBg.strokeRoundedRect(bx, by, barW, barH, 12);
      this.progressFill.clear();
      if (ratio > 0) {
        this.progressFill.fillStyle(2278750, 1);
        this.progressFill.fillRoundedRect(bx + 4, by + 4, Math.max(14, (barW - 8) * ratio), barH - 8, 8);
      }
      this.progressText.setPosition(centerX, by + barH / 2);
    }
    updateTimerBar() {
      if (this.playMode !== "bonus") return;
      const w = this.scale.width;
      const h = this.scale.height;
      const safe = getSafeAreaInsets();
      const pad = Math.max(12, Math.round(Math.min(w, h) * 0.022));
      const padTop = pad + safe.top;
      const safeW = Math.max(240, w - pad * 2 - safe.left - safe.right);
      const centerX = pad + safe.left + safeW / 2;
      const isNarrow = w < 720;
      const barW = isNarrow ? Math.min(264, safeW - 16) : Math.min(300, safeW * 0.28);
      const barH = isNarrow ? 22 : 24;
      const bx = centerX;
      const by = padTop + (isNarrow ? 94 : 48);
      this.timerContainer.setPosition(bx, by);
      const ratio = import_phaser8.default.Math.Clamp(this.bonusTimeLeft / Math.max(1, this.bonusMaxTime), 0, 1);
      const secs = Math.max(0, Math.ceil(this.bonusTimeLeft));
      const mins = Math.floor(secs / 60);
      const rem = secs % 60;
      const timeStr = mins > 0 ? `${mins}:${rem.toString().padStart(2, "0")}` : `${secs}s`;
      const wagerTag = this.bonusWager > 0 ? t(
        ` \xB7 Einsatz ${this.bonusWager} (${this.bonusDifficulty.multiplier}\xD7)`,
        ` \xB7 Wager ${this.bonusWager} (${this.bonusDifficulty.multiplier}\xD7)`
      ) : "";
      this.timerText.setText(`\u23F3 ${timeStr}${wagerTag}`);
      this.timerText.setFontSize(isNarrow ? "12.5px" : "14px");
      const fillCol = ratio > 0.45 ? 2278750 : ratio > 0.2 ? 16096779 : 15680580;
      this.timerBg.clear();
      this.timerBg.fillStyle(4988309, 0.88);
      this.timerBg.fillRoundedRect(-barW / 2, -barH / 2, barW, barH, 12);
      this.timerBg.lineStyle(2.5, 16707722, 1);
      this.timerBg.strokeRoundedRect(-barW / 2, -barH / 2, barW, barH, 12);
      this.timerFill.clear();
      if (ratio > 0) {
        this.timerFill.fillStyle(fillCol, 1);
        this.timerFill.fillRoundedRect(
          -barW / 2 + 4,
          -barH / 2 + 4,
          Math.max(12, (barW - 8) * ratio),
          barH - 8,
          8
        );
      }
      this.timerPlusText.setPosition(barW / 2 + 28, 0);
    }
    flashTimerBonus() {
      this.tweens.killTweensOf(this.timerPlusText);
      this.timerPlusText.setAlpha(1).setY(0).setScale(1.15);
      this.tweens.add({
        targets: this.timerPlusText,
        y: -16,
        alpha: 0,
        scaleX: 1,
        scaleY: 1,
        duration: 750,
        ease: "Cubic.easeOut"
      });
    }
    createTimeUpOverlay() {
      this.timeUpContainer = this.add.container(0, 0).setDepth(50).setVisible(false);
      this.timeUpScrim = this.add.graphics();
      this.timeUpPanel = this.add.graphics();
      this.timeUpTitle = this.add.text(0, 0, t("Sanduhr abgelaufen!", "Hourglass Empty!"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 5,
        align: "center"
      }).setOrigin(0.5);
      this.timeUpJosefine = new JosefineVisual(this, 0, 0, {
        mode: "static",
        anchorBottom: false
      });
      this.timeUpBodyText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "16px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 5
      }).setOrigin(0.5);
      this.timeUpRetryBtn = createPirateButton(
        this,
        0,
        0,
        200,
        50,
        t("Noch mal versuchen", "Try Again"),
        () => this.scene.start("MapScene", { openBonusForLevel: this.level.id }),
        {
          fillColor: 9647082,
          highlightColor: 14202110,
          borderColor: 4988309,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 52
        }
      );
      this.timeUpMapBtn = createPirateButton(
        this,
        0,
        0,
        146,
        50,
        t("Zur Karte", "To Map"),
        () => this.scene.start("MapScene"),
        {
          fillColor: 16096779,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#451a03",
          fontSize: 18,
          depth: 52
        }
      );
      this.timeUpContainer.add([
        this.timeUpScrim,
        this.timeUpPanel,
        this.timeUpTitle,
        this.timeUpJosefine.container,
        this.timeUpBodyText,
        this.timeUpRetryBtn.container,
        this.timeUpMapBtn.container
      ]);
    }
    showTimeUp() {
      if (this.timeUpShown || this.victoryShown) return;
      this.timeUpShown = true;
      this.inputLocked = true;
      this.bonusTimerPaused = true;
      gameState.snapshot.screen = "gameover";
      gameState.snapshot.bonusTimeRemaining = 0;
      audioManager.playSfx(this, "sfx_wrong", 0.55);
      const bonusStory = getBonusStoryForLevel(this.level.id);
      if (this.bonusWager > 0) {
        this.timeUpTitle.setText(t("Zeit abgelaufen!", "Time\u2019s Up!"));
        this.timeUpBodyText.setText(
          t(
            `Schade auf \u201E${bonusStory.bonusIslandName}\u201C (${this.bonusDifficulty.label})!
Du hast ${this.questionIndex} von ${this.questions.length} Aufgaben gel\xF6st.
Dein Einsatz von ${this.bonusWager} Goldm\xFCnzen ist leider verloren.
Gold \xFCbrig: ${gameState.save.totalCoins} \xB7 W\xE4hle einfach einen neuen Einsatz!`,
            `Tough luck on \u201C${bonusStory.bonusIslandName}\u201D (${this.bonusDifficulty.label})!
You solved ${this.questionIndex} of ${this.questions.length} tasks.
Your wager of ${this.bonusWager} gold coins was lost.
Gold left: ${gameState.save.totalCoins} \xB7 Just pick a new wager!`
          )
        );
      } else {
        this.timeUpTitle.setText(t("Sanduhr abgelaufen!", "Hourglass Empty!"));
        this.timeUpBodyText.setText(
          t(
            `Fast geschafft auf \u201E${bonusStory.bonusIslandName}\u201C!
Du hast schon ${this.questionIndex} von ${this.questions.length} Aufgaben gel\xF6st und ${this.levelCoinsEarned} M\xFCnzen behalten.
Probiere die Bonus-Insel gleich noch einmal!`,
            `Almost made it on \u201C${bonusStory.bonusIslandName}\u201D!
You already solved ${this.questionIndex} of ${this.questions.length} tasks and kept ${this.levelCoinsEarned} coins.
Try the Bonus Island again right away!`
          )
        );
      }
      this.timeUpContainer.setVisible(true);
      this.layoutTimeUpOverlay(this.scale.width, this.scale.height);
    }
    createVictoryOverlay() {
      this.victoryContainer = this.add.container(0, 0).setDepth(50).setVisible(false);
      this.victoryScrim = this.add.graphics();
      this.victoryPanel = this.add.graphics();
      this.victoryTitle = this.add.text(0, 0, t("Insel erreicht!", "Island Reached!"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "30px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 6
      }).setOrigin(0.5);
      this.victoryChest = this.add.sprite(0, 0, "treasure_chest", 0).setOrigin(0.5);
      for (let i = 0; i < 3; i++) {
        const star = this.add.image(0, 0, "star_badge").setOrigin(0.5);
        this.victoryStars.push(star);
      }
      this.victoryOutroText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: "#451a03",
        fontStyle: "bold",
        align: "center",
        lineSpacing: 4
      }).setOrigin(0.5);
      this.victoryStatsText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#78350f",
        align: "center"
      }).setOrigin(0.5);
      this.victoryCargoBg = this.add.graphics();
      this.victoryCargoIcon = this.add.sprite(0, 0, "cargo_items", 0).setOrigin(0.5);
      this.victoryRewardIcon = this.add.graphics().setVisible(false);
      this.victoryCargoText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "14px",
        color: "#451a03",
        fontStyle: "bold",
        align: "left"
      }).setOrigin(0, 0.5);
      this.primaryVictoryBtn = createPirateButton(
        this,
        0,
        0,
        194,
        48,
        t("Weiter", "Next"),
        () => this.handlePrimaryVictoryAction(),
        {
          fillColor: 2278750,
          highlightColor: 8843180,
          borderColor: 1332013,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 52
        }
      );
      this.mapBtn = createPirateButton(
        this,
        0,
        0,
        138,
        48,
        t("Karte", "Map"),
        () => this.scene.start("MapScene"),
        {
          fillColor: 16096779,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#451a03",
          fontSize: 18,
          depth: 52
        }
      );
      this.shopVictoryBtn = createPirateButton(
        this,
        0,
        0,
        128,
        48,
        t("Laden", "Shop"),
        () => {
          const reward = this.playMode === "bonus" ? getExclusiveCosmeticForBonusLevel(this.level.id) : void 0;
          this.scene.start("ShopScene", {
            returnTo: "MapScene",
            tab: reward?.target === "parrot" ? "parrot" : "josefine"
          });
        },
        {
          fillColor: 14753096,
          highlightColor: 16622767,
          borderColor: 8917815,
          textColor: "#ffffff",
          fontSize: 18,
          depth: 52
        }
      );
      this.victorySpeakBtn = createSpeakButton(
        this,
        0,
        0,
        52,
        () => {
          ttsManager.speakOrStop(`${this.victoryTitle.text}. ${this.victoryOutroText.text}`);
        },
        { compact: true }
      );
      this.victoryContainer.add([
        this.victoryScrim,
        this.victoryPanel,
        this.victoryTitle,
        this.victorySpeakBtn.container,
        this.victoryChest,
        ...this.victoryStars,
        this.victoryOutroText,
        this.victoryStatsText,
        this.victoryCargoBg,
        this.victoryCargoIcon,
        this.victoryRewardIcon,
        this.victoryCargoText,
        this.primaryVictoryBtn.container,
        this.mapBtn.container,
        this.shopVictoryBtn.container
      ]);
    }
    showVictory() {
      this.victoryShown = true;
      this.inputLocked = true;
      this.bonusTimerPaused = true;
      gameState.snapshot.screen = "victory";
      gameState.snapshot.questionIndex = this.questions.length;
      const starsEarned = calculateStars(this.firstTryCorrect, this.questions.length);
      this.lastBonusCoins = getCompletionBonusCoins(this.playMode, starsEarned, this.level.id);
      const wagerPayout = this.playMode === "bonus" && this.bonusWager > 0 ? this.bonusWager * this.bonusDifficulty.multiplier : 0;
      const heldQuestionCoins = this.playMode === "bonus" && this.bonusWager > 0 ? this.levelCoinsEarned : 0;
      this.levelCoinsEarned += this.lastBonusCoins;
      gameState.save.totalCoins += this.lastBonusCoins + heldQuestionCoins + wagerPayout;
      this.coinBadge.setCoins(gameState.save.totalCoins);
      if (this.playMode === "bonus") {
        const reward = getExclusiveCosmeticForBonusLevel(this.level.id);
        const res = gameState.markBonusCompleted(
          this.level.id,
          Math.max(1, Math.round(this.bonusElapsedSec)),
          reward?.id
        );
        if (res.newlyUnlockedReward && reward) {
          this.newlyUnlockedRewardId = reward.id;
        }
        this.josefine.refreshEquipment();
      } else {
        gameState.markLevelCompleted(this.level.id, starsEarned, this.playMode);
      }
      audioManager.playSfx(this, "sfx_fanfare", 0.78);
      audioManager.setContext(this, "victory");
      if (wagerPayout > 0) {
        this.time.delayedCall(260, () => {
          if (this.scene.isActive()) audioManager.playSfx(this, "sfx_coin", 0.75);
        });
      }
      if (this.level.id === 11) {
        this.triggerGrandFinaleCelebration();
      }
      if (this.playMode === "bonus") {
        const bonusStory = getBonusStoryForLevel(this.level.id);
        const elapsed = Math.max(1, Math.round(this.bonusElapsedSec));
        this.victoryTitle.setText(
          this.level.id === 11 ? t("\u2605 Kronen-Lagune gemeistert! \u2605", "\u2605 Crown Lagoon Mastered! \u2605") : wagerPayout > 0 ? t("\u2605 Wette gewonnen! \u2605", "\u2605 Wager Won! \u2605") : t("Bonus-Insel geschafft!", "Bonus Island Cleared!")
        );
        this.victoryOutroText.setText(
          buildGearEnrichedOutro(
            bonusStory.outroText,
            this.level.id,
            "bonus",
            gameState.save.equippedCosmetics,
            gameState.save.purchasedCargo,
            this.introGearKey
          )
        );
        if (wagerPayout > 0) {
          this.victoryStatsText.setText(
            t(
              `${this.bonusDifficulty.label} (${elapsed}s) \xB7 Einsatz-Gewinn: +${wagerPayout} Gold (${this.bonusDifficulty.multiplier}\xD7) + ${this.levelCoinsEarned} Bonus \xB7 Gold: ${gameState.save.totalCoins}`,
              `${this.bonusDifficulty.label} (${elapsed}s) \xB7 Wager Win: +${wagerPayout} Gold (${this.bonusDifficulty.multiplier}\xD7) + ${this.levelCoinsEarned} Bonus \xB7 Gold: ${gameState.save.totalCoins}`
            )
          );
        } else {
          this.victoryStatsText.setText(
            t(
              `${this.firstTryCorrect}/${this.questions.length} beim 1. Versuch \xB7 Zeit: ${elapsed}s \xB7 +${this.levelCoinsEarned} M\xFCnzen`,
              `${this.firstTryCorrect}/${this.questions.length} on 1st try \xB7 Time: ${elapsed}s \xB7 +${this.levelCoinsEarned} Coins`
            )
          );
        }
      } else {
        const story = getStoryForLevel(this.level.id);
        const cannonStory = getCannonStoryForLevel(this.level.id);
        this.victoryTitle.setText(
          this.level.id === 11 ? this.playMode === "cannon" ? t("\u2605 Kronenschatz-Feuerwerk! \u2605", "\u2605 Crown Treasure Fireworks! \u2605") : t("\u2605 Kronenschatz erobert! \u2605", "\u2605 Crown Treasure Won! \u2605") : this.playMode === "cannon" ? this.level.id === 10 ? t("Mitternachts-Schatz erobert!", "Midnight Treasure Won!") : t("Sturmfahrt gemeistert!", "Storm Voyage Mastered!") : this.level.id === 10 ? t("Goldschatz erobert!", "Gold Treasure Won!") : this.playMode === "lock" ? t("Zahlenschloss geknackt!", "Number Lock Cracked!") : t("Insel erreicht!", "Island Reached!")
        );
        this.victoryOutroText.setText(
          buildGearEnrichedOutro(
            this.playMode === "cannon" ? cannonStory.outroText : story.outroText,
            this.level.id,
            this.playMode,
            gameState.save.equippedCosmetics,
            gameState.save.purchasedCargo,
            this.introGearKey
          )
        );
        this.victoryStatsText.setText(
          t(
            `${this.firstTryCorrect}/${this.questions.length} beim 1. Versuch \xB7 +${this.levelCoinsEarned} M\xFCnzen (+${this.lastBonusCoins} Bonus) \xB7 Gold: ${gameState.save.totalCoins}`,
            `${this.firstTryCorrect}/${this.questions.length} on 1st try \xB7 +${this.levelCoinsEarned} Coins (+${this.lastBonusCoins} Bonus) \xB7 Gold: ${gameState.save.totalCoins}`
          )
        );
      }
      this.refreshVictoryCargoBox();
      this.layoutVictoryOverlay(this.scale.width, this.scale.height);
      this.victoryContainer.setVisible(true);
      this.victoryChest.setFrame(0);
      this.tweens.add({
        targets: this.victoryChest,
        angle: 6,
        duration: 70,
        yoyo: true,
        repeat: 4,
        onComplete: () => {
          if (!this.sys || !this.sys.isActive()) return;
          this.victoryChest.setAngle(0);
          this.victoryChest.setFrame(1);
          audioManager.playChestOpenSfx(this, "chest", 0.86);
          spawnTreasureChestCelebration(
            this,
            this.victoryChest.x,
            this.victoryChest.y - 6,
            {
              depth: 56,
              intensity: "high",
              radius: Math.min(126, Math.min(this.scale.width, this.scale.height) * 0.21)
            }
          );
          this.tweens.add({
            targets: this.victoryChest,
            scaleX: this.victoryChest.scaleX * 1.12,
            scaleY: this.victoryChest.scaleY * 1.12,
            duration: 140,
            yoyo: true
          });
        }
      });
      this.victoryStars.forEach((star, i) => {
        const lit = i < starsEarned;
        if (lit) {
          star.clearTint();
          star.setAlpha(1);
          const baseScale = star.scaleX;
          star.setScale(0.01);
          this.tweens.add({
            targets: star,
            scaleX: baseScale,
            scaleY: baseScale,
            duration: 320,
            delay: 320 + i * 180,
            ease: "Back.easeOut"
          });
        } else {
          star.setTint(4674921);
          star.setAlpha(0.42);
        }
      });
    }
    triggerGrandFinaleCelebration() {
      const w = this.scale.width;
      const h = this.scale.height;
      const fireworkSpots = [
        { x: w * 0.2, y: h * 0.24, delay: 180 },
        { x: w * 0.8, y: h * 0.22, delay: 420 },
        { x: w * 0.5, y: h * 0.16, delay: 720 },
        { x: w * 0.25, y: h * 0.42, delay: 1050 },
        { x: w * 0.75, y: h * 0.4, delay: 1320 }
      ];
      const palette = [16707722, 16498468, 16007006, 3718648, 4906624, 15235577];
      for (const spot of fireworkSpots) {
        this.time.delayedCall(spot.delay, () => {
          if (!this.scene.isActive()) return;
          spawnSparkleBurst(this, spot.x, spot.y, {
            depth: 58,
            count: 18,
            radius: Math.min(115, Math.min(w, h) * 0.18),
            colors: palette
          });
        });
      }
      this.time.delayedCall(650, () => {
        if (!this.scene.isActive()) return;
        audioManager.playSfx(this, "sfx_coin", 0.65);
      });
      this.time.delayedCall(1050, () => {
        if (!this.scene.isActive()) return;
        audioManager.playSfx(this, "sfx_fanfare", 0.72);
      });
      for (let i = 0; i < 36; i++) {
        this.time.delayedCall(i * 45, () => {
          if (!this.scene.isActive()) return;
          const cx = import_phaser8.default.Math.Between(Math.round(w * 0.08), Math.round(w * 0.92));
          const col = palette[i % palette.length];
          const piece = this.add.rectangle(cx, -12, import_phaser8.default.Math.Between(7, 12), import_phaser8.default.Math.Between(4, 8), col, 0.96).setDepth(57).setAngle(import_phaser8.default.Math.Between(0, 180));
          this.tweens.add({
            targets: piece,
            x: cx + import_phaser8.default.Math.Between(-60, 60),
            y: h + 24,
            angle: piece.angle + import_phaser8.default.Math.Between(180, 420),
            duration: import_phaser8.default.Math.Between(1400, 2200),
            ease: "Sine.easeIn",
            onComplete: () => piece.destroy()
          });
        });
      }
    }
    refreshVictoryCargoBox() {
      if (this.playMode === "bonus") {
        this.victoryCargoIcon.setVisible(false);
        const reward = getExclusiveCosmeticForBonusLevel(this.level.id);
        if (reward) {
          this.victoryRewardIcon.setVisible(true);
          drawCosmeticIcon(this.victoryRewardIcon, reward.id, 46);
          const who = reward.target === "josefine" ? getPirateName() : t("Papagei Koko", "Parrot Koko");
          if (this.newlyUnlockedRewardId === reward.id) {
            this.victoryCargoText.setText(
              t(
                `NEUER EXKLUSIV-SCHATZ: ${reward.name}!
Sofort f\xFCr ${who} angelegt \u2013 schau im Laden vorbei!`,
                `NEW EXCLUSIVE PRIZE: ${reward.name}!
Equipped right away for ${who} \u2014 visit the Shop!`
              )
            );
            this.victoryCargoText.setColor("#6b21a8");
          } else {
            this.victoryCargoText.setText(
              t(
                `Exklusiv-Schatz: ${reward.name} (f\xFCr ${who}) \u2713
Schon in deinem Kleiderschrank \u2013 schau im Laden vorbei!`,
                `Exclusive Prize: ${reward.name} (for ${who}) \u2713
Already in your wardrobe \u2014 visit the Shop!`
              )
            );
            this.victoryCargoText.setColor("#15803d");
          }
        } else {
          this.victoryRewardIcon.setVisible(false);
        }
        this.victoryPrimaryAction = "replay";
        this.primaryVictoryBtn.setLabel(t("Noch mal spielen", "Play Again"));
        return;
      }
      this.victoryRewardIcon.setVisible(false);
      const nextId = this.level.id + 1;
      const nextCargo = this.level.id < 10 ? getCargoForLevel(nextId) : void 0;
      const alreadyBought = this.level.id >= 10 || gameState.isCargoPurchased(nextId);
      if (this.level.id === 11) {
        this.victoryCargoIcon.setVisible(false);
        this.victoryCargoText.setText(
          t(
            `\u2605 ALLE 11 KAPITEL & 1er\u201310er GEMEISTERT! \u2605
${getPirateName()} und Koko sind die Einmaleins-Legenden der sieben Meere!`,
            `\u2605 ALL 11 CHAPTERS & 1\xD7\u201310\xD7 MASTERED! \u2605
${getPirateName()} and Koko are the times-tables legends of the seven seas!`
          )
        );
        this.victoryCargoText.setColor("#92400e");
        this.victoryPrimaryAction = "replay";
        this.primaryVictoryBtn.setLabel(t("Noch mal spielen", "Play Again"));
        return;
      }
      if (this.level.id === 10) {
        this.victoryCargoIcon.setVisible(false);
        this.victoryCargoText.setText(
          t(
            "\u2605 DAS GROSSE FINALE IST FREI! \u2605\nSegle zur Kronenschatz-Insel und meistere alle Reihen von 1er bis 10er!",
            "\u2605 THE GRAND FINALE IS UNLOCKED! \u2605\nSail to Crown Treasure Island and master every table from 1\xD7 to 10\xD7!"
          )
        );
        this.victoryCargoText.setColor("#15803d");
        this.victoryPrimaryAction = "next";
        this.primaryVictoryBtn.setLabel(t("Zum Gro\xDFen Finale!", "To Grand Finale!"));
        return;
      }
      if (alreadyBought) {
        const nextLvl = getLevelById(nextId);
        this.victoryCargoIcon.setVisible(true);
        if (nextCargo) this.victoryCargoIcon.setFrame(nextCargo.iconFrame);
        this.victoryCargoText.setText(
          t(
            `Ladung bereit! Kurs auf Level ${nextId} (${nextLvl.islandName}) \u2013 oder sammle Gold f\xFCr den Laden!`,
            `Cargo ready! Set course for Level ${nextId} (${nextLvl.islandName}) \u2014 or earn gold for the Shop!`
          )
        );
        this.victoryCargoText.setColor("#15803d");
        this.victoryPrimaryAction = "next";
        this.primaryVictoryBtn.setLabel(t("N\xE4chstes Level", "Next Level"));
        return;
      }
      if (nextCargo) {
        this.victoryCargoIcon.setVisible(true);
        this.victoryCargoIcon.setFrame(nextCargo.iconFrame);
        const coins = gameState.save.totalCoins;
        if (coins >= nextCargo.price) {
          this.victoryCargoText.setText(
            t(
              `N\xF6tige Ladung: ${nextCargo.name} (${nextCargo.price} M\xFCnzen)
Du hast genug Gold \u2013 wird sichtbar am Schiff montiert!`,
              `Required Cargo: ${nextCargo.name} (${nextCargo.price} Coins)
You have enough gold \u2014 it will mount right onto your ship!`
            )
          );
          this.victoryCargoText.setColor("#15803d");
          this.victoryPrimaryAction = "buy";
          this.primaryVictoryBtn.setLabel(t(`Kaufen (${nextCargo.price} Gold)`, `Buy (${nextCargo.price} Gold)`));
        } else {
          const missing = nextCargo.price - coins;
          this.victoryCargoText.setText(
            t(
              `N\xF6tig: ${nextCargo.name} (${nextCargo.price} M\xFCnzen)
Es fehlen noch ${missing} M\xFCnzen \u2013 spiel noch mal!`,
              `Needed: ${nextCargo.name} (${nextCargo.price} Coins)
You need ${missing} more coins \u2014 play again!`
            )
          );
          this.victoryCargoText.setColor("#c2410c");
          this.victoryPrimaryAction = "replay";
          this.primaryVictoryBtn.setLabel(t("Noch mal spielen", "Play Again"));
        }
      }
    }
    handlePrimaryVictoryAction() {
      if (this.victoryPrimaryAction === "buy") {
        const nextId2 = this.level.id + 1;
        if (gameState.purchaseCargo(nextId2)) {
          audioManager.playSfx(this, "sfx_purchase", 0.84);
          this.coinBadge.setCoins(gameState.save.totalCoins);
          this.ship.refreshUpgrades();
          this.victoryStatsText.setText(
            t(
              `${this.firstTryCorrect}/${this.questions.length} beim 1. Versuch \xB7 Gold \xFCbrig: ${gameState.save.totalCoins}`,
              `${this.firstTryCorrect}/${this.questions.length} on 1st try \xB7 Gold left: ${gameState.save.totalCoins}`
            )
          );
          this.refreshVictoryCargoBox();
          this.layoutVictoryOverlay(this.scale.width, this.scale.height);
          const badgeScale = this.coinBadge.container.scaleX || 1;
          this.tweens.killTweensOf(this.coinBadge.container);
          this.tweens.add({
            targets: this.coinBadge.container,
            scaleX: badgeScale * 1.16,
            scaleY: badgeScale * 1.16,
            duration: 150,
            yoyo: true,
            ease: "Back.easeOut"
          });
          spawnSparkleBurst(this, this.victoryCargoIcon.x, this.victoryCargoIcon.y, {
            depth: 58,
            count: 14,
            radius: 68
          });
          this.spawnConfettiOnly();
        }
        return;
      }
      if (this.victoryPrimaryAction === "replay") {
        if (this.playMode === "bonus") {
          this.scene.start("MapScene", { openBonusForLevel: this.level.id });
          return;
        }
        this.scene.start("PlayScene", { levelId: this.level.id, mode: this.playMode });
        return;
      }
      const nextId = this.level.id < 11 ? this.level.id + 1 : 11;
      gameState.activeLevelId = nextId;
      this.scene.start("PlayScene", { levelId: nextId, mode: this.playMode });
    }
    drawStoryCard(w) {
      const isPortrait = w < this.scale.height * 0.98;
      const speakReserve = ttsManager.isSupported() ? 42 : 0;
      const maxW = Math.min(w - 24 - speakReserve, isPortrait ? 400 : 600);
      this.storyCardText.setWordWrapWidth(maxW - 26);
      const cardW = Math.max(Math.min(w - 24 - speakReserve, 280), Math.min(maxW, this.storyCardText.width + 28));
      const cardH = Math.max(36, this.storyCardText.height + 14);
      this.storyCardBg.clear();
      this.storyCardBg.fillStyle(16708551, 0.95);
      this.storyCardBg.fillRoundedRect(
        this.storyCardText.x - cardW / 2,
        this.storyCardText.y - cardH / 2,
        cardW,
        cardH,
        14
      );
      this.storyCardBg.lineStyle(3, 7877903, 1);
      this.storyCardBg.strokeRoundedRect(
        this.storyCardText.x - cardW / 2,
        this.storyCardText.y - cardH / 2,
        cardW,
        cardH,
        14
      );
      const safeRight = getSafeAreaInsets().right;
      this.storySpeakBtn.setScale(0.88).setPosition(
        Math.min(w - 22 - safeRight, this.storyCardText.x + cardW / 2 + 22),
        this.storyCardText.y
      );
      return { cardW, cardH };
    }
    applyLayout(w, h) {
      const pad = Math.max(12, Math.round(Math.min(w, h) * 0.022));
      const safe = getSafeAreaInsets();
      const padLeft = pad + safe.left;
      const padRight = pad + safe.right;
      const padTop = pad + safe.top;
      const padBottom = pad + safe.bottom;
      const safeW = Math.max(240, w - padLeft - padRight);
      const centerX = padLeft + safeW / 2;
      const isNarrow = w < 720;
      const isShort = h < 480;
      const isPortrait = w < h * 0.98;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(w / 2, h / 2).setScale(bgScale);
      const horizonY = h / 2 + 151 * bgScale;
      this.weatherSystem?.resize(w, h, horizonY);
      const waveScale = Math.max(0.2, Math.min(0.32, h / 2150));
      this.waves.setPosition(w / 2, h + 6);
      this.waves.setSize(w / waveScale + 64, 640);
      this.waves.tilePositionY = 384;
      this.waves.setScale(waveScale);
      const audioW = this.audioControls.width;
      const neededHudW = 102 + 130 + audioW + (isNarrow ? 30 : 280);
      const hudScale = Math.min(isShort ? 0.86 : 1, Math.max(0.62, safeW / neededHudW));
      const hudY = padTop + 22;
      this.backBtn.setScale(hudScale).setPosition(padLeft + 51 * hudScale, hudY);
      this.audioControls.container.setScale(hudScale).setPosition(w - padRight - audioW / 2 * hudScale, hudY);
      this.coinBadge.container.setScale(hudScale).setPosition(w - padRight - (audioW + 71) * hudScale, hudY);
      const wBadge = getWeatherBadgeColors(this.currentWeather);
      const wLabel = `${wBadge.icon} ${getWeatherLabel(this.currentWeather)}`;
      if (isNarrow) {
        this.levelPillBg.clear();
        this.weatherPillBg.clear();
        this.weatherPillText.setVisible(false);
        this.levelPillText.setPosition(centerX, hudY);
        this.levelPillText.setText(
          this.playMode === "bonus" ? `\u2605 Bonus ${this.level.id}` : this.playMode === "cannon" ? t(`Lv ${this.level.id} \xB7 Kanone ${wBadge.icon}`, `Lv ${this.level.id} \xB7 Cannon ${wBadge.icon}`) : `Lv ${this.level.id}: ${this.level.title}`
        );
        this.levelPillText.setFontSize("15px");
        this.levelPillText.setVisible(safeW >= 440);
      } else {
        const progBarW = Math.min(230, safeW * 0.23);
        const maxLpW = Math.max(132, Math.floor(centerX - progBarW / 2 - (padLeft + 114) - 10));
        const lpLabel = this.playMode === "bonus" ? maxLpW < 210 ? `\u2605 Bonus ${this.level.id}` : `\u2605 Bonus ${this.level.id} \xB7 ${this.bonusDifficulty.label}` : this.playMode === "lock" ? t(`Lv ${this.level.id} \xB7 Schloss`, `Lv ${this.level.id} \xB7 Lock`) : this.playMode === "cannon" ? t(`Lv ${this.level.id} \xB7 Kanone`, `Lv ${this.level.id} \xB7 Cannon`) : `Lv ${this.level.id} \xB7 ${this.level.title}`;
        this.levelPillText.setVisible(true);
        this.levelPillText.setText(lpLabel);
        let lpFont = this.playMode === "bonus" && lpLabel.length > 22 ? 14 : 16;
        this.levelPillText.setFontSize(`${lpFont}px`);
        while (this.levelPillText.width > maxLpW - 18 && lpFont > 11.5) {
          lpFont -= 0.5;
          this.levelPillText.setFontSize(`${lpFont}px`);
        }
        const lpW = Math.min(maxLpW, Math.max(150, Math.ceil(this.levelPillText.width + 24)));
        const lpH = 38;
        const lpX = padLeft + 114 + lpW / 2;
        this.levelPillText.setPosition(lpX, hudY);
        this.levelPillBg.clear();
        this.levelPillBg.fillStyle(
          this.playMode === "bonus" ? 5774471 : this.playMode === "lock" ? 805486 : this.playMode === "cannon" ? 1976635 : 4528643,
          0.9
        );
        this.levelPillBg.fillRoundedRect(lpX - lpW / 2, padTop + 3, lpW, lpH, 19);
        this.levelPillBg.lineStyle(
          2.5,
          this.playMode === "bonus" ? 15235577 : this.playMode === "lock" ? 8246268 : this.playMode === "cannon" ? 16096779 : 16498468,
          1
        );
        this.levelPillBg.strokeRoundedRect(lpX - lpW / 2, padTop + 3, lpW, lpH, 19);
        this.weatherPillText.setVisible(true);
        this.weatherPillText.setText(wLabel).setColor(wBadge.text);
        const wpW = Math.max(118, this.weatherPillText.width + 20);
        const wpH = 24;
        const wpX = padLeft + wpW / 2;
        const wpY = padTop + 60;
        this.weatherPillText.setPosition(wpX, wpY);
        this.weatherPillBg.clear();
        this.weatherPillBg.fillStyle(wBadge.bg, 0.86);
        this.weatherPillBg.fillRoundedRect(wpX - wpW / 2, wpY - wpH / 2, wpW, wpH, 12);
        this.weatherPillBg.lineStyle(2, wBadge.border, 0.95);
        this.weatherPillBg.strokeRoundedRect(wpX - wpW / 2, wpY - wpH / 2, wpW, wpH, 12);
      }
      this.updateProgressUI(this.victoryShown ? this.questions.length : void 0);
      if (this.playMode === "bonus") {
        this.updateTimerBar();
      }
      const hudBottom = padTop + (isNarrow ? this.playMode === "bonus" ? 112 : 84 : this.playMode === "bonus" ? 66 : 42);
      this.storyCardText.setFontSize(isShort ? "12.5px" : isPortrait ? "13.5px" : "15px");
      this.storyCardText.setWordWrapWidth(Math.min(safeW - 32, isPortrait ? 394 : 594));
      const cardH = Math.max(36, this.storyCardText.height + 14);
      const storyY = hudBottom + (isShort ? 4 : 8) + cardH / 2;
      this.storyCardText.setPosition(centerX, storyY);
      this.drawStoryCard(w);
      const storyBottom = storyY + cardH / 2 + (isShort ? 4 : 6);
      const plankW = Math.min(safeW - 12, isPortrait ? 356 : isShort ? 340 : Math.min(440, h * 0.82));
      const plankH = Math.max(66, Math.min(108, plankW * 0.26));
      const plankY = storyBottom + plankH * 0.5;
      this.plankImg.setPosition(centerX, plankY).setDisplaySize(plankW, plankH);
      if (this.playMode === "lock") {
        const eqFont = Math.max(24, Math.min(40, Math.round(plankH * 0.39)));
        this.equationText.setFontSize(`${eqFont}px`);
        const slotW = Math.max(66, Math.round(plankW * 0.22));
        const slotH = Math.max(38, Math.round(plankH * 0.52));
        const slotY = plankY + plankH * 0.13;
        const eqX = centerX - slotW * 0.42;
        const slotX = eqX + this.equationText.width * 0.5 + slotW * 0.58;
        this.equationText.setPosition(eqX, slotY);
        this.lockSlotText.setPosition(slotX, slotY).setFontSize(`${Math.max(22, Math.round(eqFont * 0.86))}px`).setData("slotW", slotW).setData("slotH", slotH);
        this.drawLockSlotBox();
        const lx = centerX - plankW * 0.37;
        const ly = slotY;
        this.lockPadlockGfx.clear();
        this.lockPadlockGfx.lineStyle(3.5, 4528643, 1);
        this.lockPadlockGfx.beginPath();
        this.lockPadlockGfx.arc(lx, ly - 7, 7, Math.PI, 0);
        this.lockPadlockGfx.strokePath();
        this.lockPadlockGfx.fillStyle(16498468, 1);
        this.lockPadlockGfx.fillRoundedRect(lx - 10, ly - 5, 20, 17, 4);
        this.lockPadlockGfx.lineStyle(2.5, 4528643, 1);
        this.lockPadlockGfx.strokeRoundedRect(lx - 10, ly - 5, 20, 17, 4);
        this.lockPadlockGfx.fillStyle(4528643, 1);
        this.lockPadlockGfx.fillCircle(lx, ly + 3, 2.5);
      } else {
        this.equationText.setPosition(centerX, plankY + plankH * 0.13);
        this.equationText.setFontSize(`${Math.max(26, Math.min(46, Math.round(plankH * 0.43)))}px`);
      }
      const fbY = plankY + plankH * 0.5 + (isShort ? 18 : 22);
      this.feedbackContainer.setPosition(centerX, fbY);
      this.feedbackText.setFontSize(isShort ? "12.5px" : isPortrait ? "14px" : "16px");
      this.setFeedback(this.feedbackText.text, this.currentFeedbackBg, this.currentFeedbackColor);
      const fbBottom = fbY + 22;
      const islandSize = isPortrait ? Math.max(64, Math.min(96, Math.round(safeW * 0.22))) : Math.max(72, Math.min(126, Math.round(Math.min(w, h) * 0.175)));
      const shipSize = isPortrait ? Math.max(78, Math.min(116, Math.round(safeW * 0.265))) : Math.max(76, Math.min(134, Math.round(Math.min(w, h) * 0.19)));
      let voyageY;
      const islandX = w - padRight - islandSize * 0.5;
      if (isPortrait) {
        const josefineH = Math.max(90, Math.min(132, Math.round(Math.min(safeW * 0.31, h * 0.165))));
        const reservedBottom = this.playMode === "lock" ? Math.min(256, h * 0.34) : Math.min(220, h * 0.3);
        const maxVoyageY = h - reservedBottom - shipSize * 0.46 - padBottom;
        const minVoyageY = fbBottom + Math.max(shipSize * 0.5, josefineH * 0.55) + 4;
        const idealVoyageY = horizonY - shipSize * 0.14;
        voyageY = Math.max(minVoyageY, Math.min(maxVoyageY, idealVoyageY));
        this.josefine.setVisible(true);
        this.josefine.setPosition(padLeft + josefineH * 0.36, voyageY + shipSize * 0.44).setScale(josefineH / 512);
        this.shipStartX = Math.max(padLeft + josefineH * 0.72 + shipSize * 0.34, padLeft + safeW * 0.34);
        this.shipEndX = Math.max(
          this.shipStartX + 46,
          islandX - islandSize * 0.4 - shipSize * 0.26
        );
      } else {
        voyageY = Math.max(
          fbBottom + shipSize * 0.48 + 4,
          horizonY - shipSize * 0.18
        );
        this.shipStartX = Math.max(padLeft + shipSize * 0.55, padLeft + safeW * 0.18);
        this.shipEndX = islandX - islandSize * 0.45 - shipSize * 0.25;
        this.josefine.setVisible(true);
        const capScale = Math.min(w, h) * 76e-5;
        this.josefine.setPosition(Math.max(padLeft + 46, padLeft + safeW * 0.09), h - 14 - safe.bottom).setScale(capScale);
      }
      this.shipBaseY = voyageY;
      this.shipDisplaySize = shipSize;
      this.island.setPosition(islandX, voyageY - islandSize * 0.08).setDisplaySize(islandSize, islandSize);
      this.ship.setPosition(
        import_phaser8.default.Math.Linear(this.shipStartX, this.shipEndX, this.currentProgress),
        this.shipBaseY
      ).setDisplaySize(shipSize, shipSize);
      this.trackGfx.clear();
      const steps = isPortrait ? 12 : 16;
      for (let s = 1; s < steps; s++) {
        const px = import_phaser8.default.Math.Linear(this.shipStartX, islandX - 18, s / steps);
        this.trackGfx.fillStyle(947344, 0.55);
        this.trackGfx.fillCircle(px, voyageY + shipSize * 0.34 + 2, 5);
        this.trackGfx.fillStyle(16777215, 0.92);
        this.trackGfx.fillCircle(px, voyageY + shipSize * 0.34, 4);
      }
      const voyageBottom = voyageY + shipSize * 0.46;
      if (this.playMode !== "lock") {
        if (isPortrait) {
          const availH = Math.max(138, h - voyageBottom - padBottom);
          const maxBSize = Math.floor((availH - 18) / 2.12);
          const bSize = Math.max(62, Math.min(100, Math.min(Math.round(safeW * 0.22), maxBSize)));
          const gapX = Math.min(146, safeW * 0.36);
          const gapY = Math.max(8, Math.min(16, Math.round((availH - bSize * 2) * 0.35)));
          const row1Y = voyageBottom + Math.max(10, Math.round((availH - bSize * 2 - gapY) * 0.4)) + bSize * 0.5;
          const row2Y = Math.min(h - padBottom - bSize * 0.52 - 6, row1Y + bSize + gapY);
          const coords = [
            { x: centerX - gapX / 2, y: row1Y },
            { x: centerX + gapX / 2, y: row1Y },
            { x: centerX - gapX / 2, y: row2Y },
            { x: centerX + gapX / 2, y: row2Y }
          ];
          this.barrels.forEach((b, i) => this.layoutBarrel(b, coords[i].x, coords[i].y, bSize));
        } else {
          const bSize = Math.max(76, Math.min(118, Math.round(Math.min(safeW * 0.135, h * 0.185))));
          const spacing = Math.min(170, (safeW - (safeW >= 800 ? 180 : 24)) / 4.3);
          const centerOffset = safeW >= 800 ? 44 : 0;
          const startX = centerX + centerOffset - spacing * 1.5;
          const by = Math.min(
            h - padBottom - bSize * 0.54 - 4,
            Math.max(voyageY + shipSize * 0.5 + bSize * 0.55 + 8, h * 0.81)
          );
          this.barrels.forEach((b, i) => this.layoutBarrel(b, startX + i * spacing, by, bSize));
        }
      } else {
        this.layoutKeypad(w, h, padBottom, safe.left, safe.right, isPortrait, voyageBottom);
      }
      if (this.storyIntroOpen) {
        this.layoutStoryIntroOverlay(w, h);
      }
      if (this.victoryShown) {
        this.layoutVictoryOverlay(w, h);
      }
      if (this.timeUpShown) {
        this.layoutTimeUpOverlay(w, h);
      }
    }
    layoutKeypad(w, h, padBottom, safeLeft, safeRight, isPortrait, voyageBottom) {
      const safeW = Math.max(240, w - safeLeft - safeRight);
      const centerX = safeLeft + safeW / 2;
      const availH = Math.max(112, h - voyageBottom - Math.max(8, padBottom * 0.8));
      const padCenterX = isPortrait ? centerX : safeW >= 800 ? centerX + 54 : centerX;
      const maxAreaW = isPortrait ? Math.min(safeW - 12, 340) : Math.min(safeW - (safeW >= 800 ? 210 : 20), 680);
      const cols = isPortrait ? 3 : 6;
      const rows = isPortrait ? 4 : 2;
      const order = isPortrait ? ["1", "2", "3", "4", "5", "6", "7", "8", "9", "DEL", "0", "OK"] : ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "DEL", "OK"];
      const gapX = isPortrait ? 10 : 10;
      const gapY = isPortrait ? 8 : 10;
      const panelPadX = 14;
      const panelPadY = 12;
      const btnW = Math.max(
        48,
        Math.min(isPortrait ? 98 : 96, Math.floor((maxAreaW - panelPadX * 2 - gapX * (cols - 1)) / cols))
      );
      const btnH = Math.max(
        36,
        Math.min(isPortrait ? 54 : 62, Math.floor((availH - panelPadY * 2 - gapY * (rows - 1)) / rows))
      );
      const panelW = cols * btnW + (cols - 1) * gapX + panelPadX * 2;
      const panelH = rows * btnH + (rows - 1) * gapY + panelPadY * 2;
      const centerY = Math.min(
        h - padBottom - panelH / 2 - 4,
        voyageBottom + Math.max(panelH / 2 + 4, availH * 0.5)
      );
      this.keypadContainer.setPosition(padCenterX, centerY);
      this.keypadPanelBg.clear();
      this.keypadPanelBg.fillStyle(4528643, 0.92);
      this.keypadPanelBg.fillRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 20);
      this.keypadPanelBg.lineStyle(4, 16498468, 1);
      this.keypadPanelBg.strokeRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 20);
      this.keypadPanelBg.fillStyle(16498468, 1);
      const rxOff = panelW / 2 - 11;
      const ryOff = panelH / 2 - 11;
      for (const [rx, ry] of [
        [-rxOff, -ryOff],
        [rxOff, -ryOff],
        [-rxOff, ryOff],
        [rxOff, ryOff]
      ]) {
        this.keypadPanelBg.fillCircle(rx, ry, 3.5);
      }
      const startX = -((cols - 1) * (btnW + gapX)) / 2;
      const startY = -((rows - 1) * (btnH + gapY)) / 2;
      order.forEach((keyAction, idx) => {
        const btn = this.keypadButtons.find((b) => b.key === keyAction);
        if (!btn) return;
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const bx = startX + c * (btnW + gapX);
        const by = startY + r * (btnH + gapY);
        btn.container.setPosition(bx, by);
        btn.hitZone.setSize(btnW + 4, btnH + 4);
        const isOk = keyAction === "OK";
        const isDel = keyAction === "DEL";
        const fill = isOk ? 2278750 : isDel ? 16096779 : 16776171;
        const highlight = isOk ? 8843180 : isDel ? 16639626 : 16777215;
        const border = isOk ? 1332013 : 7877903;
        const radius = Math.min(14, btnH * 0.3);
        btn.shadow.clear();
        btn.shadow.fillStyle(1837569, 0.45);
        btn.shadow.fillRoundedRect(-btnW / 2, -btnH / 2 + 4, btnW, btnH, radius);
        btn.bg.clear();
        btn.bg.fillStyle(fill, 1);
        btn.bg.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, radius);
        btn.bg.fillStyle(highlight, 0.35);
        btn.bg.fillRoundedRect(-btnW / 2 + 4, -btnH / 2 + 3, btnW - 8, btnH * 0.36, Math.max(4, radius - 4));
        btn.bg.lineStyle(3, border, 1);
        btn.bg.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, radius);
        btn.txt.setColor(isOk ? "#ffffff" : "#451a03");
        btn.txt.setFontSize(
          isOk ? `${Math.max(15, Math.min(22, Math.round(btnH * 0.38)))}px` : `${Math.max(20, Math.min(30, Math.round(btnH * 0.56)))}px`
        );
      });
    }
    layoutBarrel(b, x, y, size) {
      b.baseX = x;
      b.baseY = y;
      b.container.setPosition(x, y);
      b.barrelImg.setDisplaySize(size, size);
      b.hitZone.setSize(size + 14, size + 14);
      b.buoyGfx.clear();
      if (this.playMode === "cannon") {
        const r = size * 0.45;
        b.buoyGfx.lineStyle(2.5, 3718648, 0.55);
        b.buoyGfx.strokeEllipse(0, r * 0.78, size * 0.86, size * 0.24);
        b.buoyGfx.fillStyle(988970, 0.35);
        b.buoyGfx.fillEllipse(0, r * 0.74, size * 0.72, size * 0.2);
        b.buoyGfx.lineStyle(3.5, 1976635, 1);
        b.buoyGfx.beginPath();
        b.buoyGfx.moveTo(0, -r * 0.72);
        b.buoyGfx.lineTo(0, -r * 1.15);
        b.buoyGfx.strokePath();
        b.buoyGfx.fillStyle(16707722, 0.32);
        b.buoyGfx.fillCircle(0, -r * 1.18, r * 0.42);
        b.buoyGfx.fillStyle(16498468, 1);
        b.buoyGfx.fillCircle(0, -r * 1.18, r * 0.2);
        b.buoyGfx.fillStyle(16777215, 0.92);
        b.buoyGfx.fillCircle(-r * 0.05, -r * 1.22, r * 0.08);
        b.buoyGfx.fillStyle(14427686, 1);
        b.buoyGfx.fillCircle(0, 0, r);
        b.buoyGfx.lineStyle(3.5, 4528643, 1);
        b.buoyGfx.strokeCircle(0, 0, r);
        b.buoyGfx.fillStyle(16708551, 1);
        b.buoyGfx.fillCircle(0, 0, r * 0.74);
        b.buoyGfx.fillStyle(15680580, 0.92);
        b.buoyGfx.fillCircle(0, 0, r * 0.54);
        const badgeW = size * 0.68;
        const badgeH = size * 0.46;
        b.badgeBg.clear();
        b.badgeBg.fillStyle(16776171, 0.98);
        b.badgeBg.fillRoundedRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, 14);
        b.badgeBg.lineStyle(3.5, 16096779, 1);
        b.badgeBg.strokeRoundedRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, 14);
      } else {
        const badgeW = size * 0.64;
        const badgeH = size * 0.44;
        b.badgeBg.clear();
        b.badgeBg.fillStyle(16776171, 0.96);
        b.badgeBg.fillRoundedRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, 14);
        b.badgeBg.lineStyle(3.5, 4528643, 1);
        b.badgeBg.strokeRoundedRect(-badgeW / 2, -badgeH / 2, badgeW, badgeH, 14);
      }
      b.valueText.setFontSize(`${Math.max(24, Math.round(size * 0.3))}px`);
    }
    layoutStoryIntroOverlay(w, h) {
      const safe = getSafeAreaInsets();
      this.introScrim.clear();
      this.introScrim.fillStyle(988970, 0.62);
      this.introScrim.fillRect(0, 0, w, h);
      const isBonus = this.playMode === "bonus";
      const isCannon = this.playMode === "cannon";
      const pw = Math.min(w - safe.left - safe.right - 24, 560);
      const ph = Math.min(h - safe.top - safe.bottom - 20, isBonus ? 530 : 490);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      this.introPanel.clear();
      this.introPanel.fillStyle(16776171, 0.98);
      this.introPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
      this.introPanel.lineStyle(6, isBonus ? 7020968 : isCannon ? 1976635 : 7877903, 1);
      this.introPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
      this.introPanel.fillStyle(
        isBonus ? 9647082 : this.playMode === "lock" ? 165063 : isCannon ? 1976635 : 16096779,
        1
      );
      this.introPanel.fillRoundedRect(px - pw / 2 + 12, py - ph / 2 + 12, pw - 24, 56, 16);
      this.introHeaderText.setPosition(px, py - ph / 2 + 40).setFontSize(pw < 380 ? "16.5px" : "20px").setWordWrapWidth(pw - 40);
      const jSize = Math.min(96, ph * 0.2);
      const shipIntroSize = Math.min(104, ph * 0.215);
      const josefineY = py - ph / 2 + 76 + jSize * 0.5;
      const pairOffset = Math.min(pw * 0.19, jSize * 0.72);
      this.introJosefine.setPosition(px - pairOffset, josefineY).setDisplaySize(jSize, jSize);
      this.introShip.setPosition(px + pairOffset, josefineY + 2).setDisplaySize(shipIntroSize, shipIntroSize);
      const btnY = py + ph / 2 - 38;
      if (ttsManager.isSupported()) {
        const btnScale2 = Math.min(1, (pw - 40) / 382);
        this.introStartBtn.setScale(btnScale2).setPosition(px - 62 * btnScale2, btnY);
        this.introSpeakBtn.setScale(btnScale2).setPosition(px + 124 * btnScale2, btnY);
        const bodyBottomBase = btnY - 34 * btnScale2 - 8;
        let bodyBottom2 = bodyBottomBase;
        if (isBonus) {
          const boxW = pw - 36;
          const boxH = Math.min(62, ph * 0.13);
          const boxY = btnY - 34 * btnScale2 - boxH / 2 - 10;
          this.introBonusRewardBg.clear();
          this.introBonusRewardBg.fillStyle(15984895, 1);
          this.introBonusRewardBg.fillRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
          this.introBonusRewardBg.lineStyle(2.5, 9647082, 1);
          this.introBonusRewardBg.strokeRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
          const iconX = px - boxW / 2 + 30;
          this.introBonusRewardIcon.setPosition(iconX, boxY);
          const textX = iconX + 28;
          this.introBonusRewardText.setPosition(textX, boxY).setFontSize(pw < 380 ? "11.5px" : "13px").setWordWrapWidth(px + boxW / 2 - 12 - textX);
          bodyBottom2 = boxY - boxH / 2 - 8;
        }
        const bodyTop2 = josefineY + jSize * 0.5 + 8;
        const availBodyH2 = Math.max(66, bodyBottom2 - bodyTop2);
        let fontSize2 = pw < 380 ? 14 : 15.5;
        this.introBodyText.setFontSize(`${fontSize2}px`).setWordWrapWidth(pw - 44);
        while (this.introBodyText.height > availBodyH2 && fontSize2 > 11) {
          fontSize2 -= 0.5;
          this.introBodyText.setFontSize(`${fontSize2}px`);
        }
        this.introBodyText.setPosition(px, bodyTop2 + availBodyH2 / 2);
        return;
      }
      const btnScale = Math.min(1, (pw - 40) / 260);
      this.introStartBtn.setScale(btnScale).setPosition(px, btnY);
      let bodyBottom = btnY - 34 * btnScale - 8;
      if (isBonus) {
        const boxW = pw - 36;
        const boxH = Math.min(62, ph * 0.13);
        const boxY = btnY - 34 * btnScale - boxH / 2 - 10;
        this.introBonusRewardBg.clear();
        this.introBonusRewardBg.fillStyle(15984895, 1);
        this.introBonusRewardBg.fillRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
        this.introBonusRewardBg.lineStyle(2.5, 9647082, 1);
        this.introBonusRewardBg.strokeRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
        const iconX = px - boxW / 2 + 30;
        this.introBonusRewardIcon.setPosition(iconX, boxY);
        const textX = iconX + 28;
        this.introBonusRewardText.setPosition(textX, boxY).setFontSize(pw < 380 ? "11.5px" : "13px").setWordWrapWidth(px + boxW / 2 - 12 - textX);
        bodyBottom = boxY - boxH / 2 - 8;
      }
      const bodyTop = josefineY + jSize * 0.5 + 8;
      const availBodyH = Math.max(66, bodyBottom - bodyTop);
      let fontSize = pw < 380 ? 14 : 15.5;
      this.introBodyText.setFontSize(`${fontSize}px`).setWordWrapWidth(pw - 44);
      while (this.introBodyText.height > availBodyH && fontSize > 11) {
        fontSize -= 0.5;
        this.introBodyText.setFontSize(`${fontSize}px`);
      }
      this.introBodyText.setPosition(px, bodyTop + availBodyH / 2);
    }
    layoutVictoryOverlay(w, h) {
      const safe = getSafeAreaInsets();
      this.victoryScrim.clear();
      this.victoryScrim.fillStyle(988970, 0.62);
      this.victoryScrim.fillRect(0, 0, w, h);
      const pw = Math.min(w - safe.left - safe.right - 24, 560);
      const ph = Math.min(h - safe.top - safe.bottom - 20, 560);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      this.victoryPanel.clear();
      this.victoryPanel.fillStyle(16776171, 0.98);
      this.victoryPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
      this.victoryPanel.lineStyle(
        6,
        this.playMode === "bonus" ? 7020968 : this.playMode === "cannon" ? 1976635 : 7877903,
        1
      );
      this.victoryPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
      this.victoryPanel.fillStyle(
        this.playMode === "bonus" ? 9647082 : this.playMode === "cannon" ? 1976635 : 16096779,
        1
      );
      this.victoryPanel.fillRoundedRect(px - pw / 2 + 12, py - ph / 2 + 12, pw - 24, 52, 16);
      this.victoryTitle.setPosition(px, py - ph / 2 + 38);
      this.victoryTitle.setFontSize(pw < 360 ? "20px" : "25px");
      this.victorySpeakBtn.setScale(0.88).setPosition(px + pw / 2 - 34, py - ph / 2 + 38);
      const chestSize = Math.min(82, ph * 0.15);
      const chestY = py - ph / 2 + 72 + chestSize * 0.5;
      this.victoryChest.setPosition(px, chestY).setDisplaySize(chestSize, chestSize);
      const starSize = Math.min(38, pw * 0.09);
      const starsY = chestY + chestSize * 0.5 + starSize * 0.55 + 2;
      this.victoryStars.forEach((star, i) => {
        star.setPosition(px + (i - 1) * (starSize + 10), starsY).setDisplaySize(starSize, starSize);
      });
      const btnY = py + ph / 2 - 36;
      const btnScale = Math.min(1, (pw - 32) / 486);
      this.primaryVictoryBtn.setScale(btnScale);
      this.mapBtn.setScale(btnScale);
      this.shopVictoryBtn.setScale(btnScale);
      this.primaryVictoryBtn.setPosition(px - 142 * btnScale, btnY);
      this.mapBtn.setPosition(px + 32 * btnScale, btnY);
      this.shopVictoryBtn.setPosition(px + 172 * btnScale, btnY);
      const boxW = pw - 36;
      const boxH = Math.min(72, ph * 0.135);
      const boxY = btnY - 30 * btnScale - boxH / 2 - 10;
      this.victoryCargoBg.clear();
      this.victoryCargoBg.fillStyle(this.playMode === "bonus" ? 15984895 : 16708551, 1);
      this.victoryCargoBg.fillRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
      this.victoryCargoBg.lineStyle(2.5, this.playMode === "bonus" ? 9647082 : 14251782, 1);
      this.victoryCargoBg.strokeRoundedRect(px - boxW / 2, boxY - boxH / 2, boxW, boxH, 14);
      const cIconSize = Math.min(48, boxH - 12);
      const hasCargoIcon = this.victoryCargoIcon.visible;
      const hasRewardIcon = this.victoryRewardIcon.visible;
      const hasAnyIcon = hasCargoIcon || hasRewardIcon;
      const iconX = px - boxW / 2 + cIconSize * 0.65 + 10;
      this.victoryCargoIcon.setPosition(iconX, boxY).setDisplaySize(cIconSize, cIconSize);
      this.victoryRewardIcon.setPosition(iconX, boxY);
      const textX = hasAnyIcon ? px - boxW / 2 + cIconSize + 22 : px - boxW / 2 + 16;
      const textW = px + boxW / 2 - 14 - textX;
      this.victoryCargoText.setPosition(textX, boxY).setFontSize(pw < 380 ? "11.5px" : "13.5px").setWordWrapWidth(textW);
      this.victoryStatsText.setFontSize(pw < 380 ? "13px" : "15px").setWordWrapWidth(pw - 36);
      const statsY = boxY - boxH / 2 - this.victoryStatsText.height / 2 - 8;
      this.victoryStatsText.setPosition(px, statsY);
      const outroTop = starsY + starSize * 0.55 + 6;
      const outroBottom = statsY - this.victoryStatsText.height / 2 - 6;
      const availOutroH = Math.max(54, outroBottom - outroTop);
      let outroSize = pw < 380 ? 13 : 14.5;
      this.victoryOutroText.setFontSize(`${outroSize}px`).setWordWrapWidth(pw - 42);
      while (this.victoryOutroText.height > availOutroH && outroSize > 10.5) {
        outroSize -= 0.5;
        this.victoryOutroText.setFontSize(`${outroSize}px`);
      }
      this.victoryOutroText.setPosition(px, outroTop + availOutroH / 2);
    }
    layoutTimeUpOverlay(w, h) {
      const safe = getSafeAreaInsets();
      this.timeUpScrim.clear();
      this.timeUpScrim.fillStyle(988970, 0.65);
      this.timeUpScrim.fillRect(0, 0, w, h);
      const pw = Math.min(w - safe.left - safe.right - 24, 520);
      const ph = Math.min(h - safe.top - safe.bottom - 24, 420);
      const px = safe.left + (w - safe.left - safe.right) / 2;
      const py = safe.top + (h - safe.top - safe.bottom) / 2;
      this.timeUpPanel.clear();
      this.timeUpPanel.fillStyle(16776171, 0.98);
      this.timeUpPanel.fillRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
      this.timeUpPanel.lineStyle(6, 7020968, 1);
      this.timeUpPanel.strokeRoundedRect(px - pw / 2, py - ph / 2, pw, ph, 26);
      this.timeUpPanel.fillStyle(9647082, 1);
      this.timeUpPanel.fillRoundedRect(px - pw / 2 + 12, py - ph / 2 + 12, pw - 24, 52, 16);
      this.timeUpTitle.setPosition(px, py - ph / 2 + 38).setFontSize(pw < 360 ? "20px" : "24px");
      const jSize = Math.min(100, ph * 0.24);
      const josefineY = py - ph / 2 + 76 + jSize * 0.5;
      this.timeUpJosefine.setPosition(px, josefineY).setDisplaySize(jSize, jSize);
      const btnY = py + ph / 2 - 40;
      const btnScale = Math.min(1, (pw - 36) / 365);
      this.timeUpRetryBtn.setScale(btnScale).setPosition(px - 80 * btnScale, btnY);
      this.timeUpMapBtn.setScale(btnScale).setPosition(px + 102 * btnScale, btnY);
      const bodyTop = josefineY + jSize * 0.5 + 10;
      const bodyBottom = btnY - 32 * btnScale - 10;
      const availH = Math.max(70, bodyBottom - bodyTop);
      let bodySize = pw < 380 ? 13.5 : 15.5;
      this.timeUpBodyText.setFontSize(`${bodySize}px`).setWordWrapWidth(pw - 44);
      while (this.timeUpBodyText.height > availH && bodySize > 11) {
        bodySize -= 0.5;
        this.timeUpBodyText.setFontSize(`${bodySize}px`);
      }
      this.timeUpBodyText.setPosition(px, bodyTop + availH / 2);
    }
  };

  // src/scenes/ShopScene.ts
  var import_phaser9 = __toESM(require_phaser(), 1);
  var ShopScene = class extends import_phaser9.default.Scene {
    returnTo = "MapScene";
    activeTab = "josefine";
    pageIndex = 0;
    transitionStarted = false;
    bg;
    waves;
    // Header
    backBtn;
    titlePill;
    titleText;
    coinBadge;
    audioControls;
    // Preview panel (left / top)
    previewPanel;
    previewLabel;
    previewSubLabel;
    previewJosefine;
    previewShip;
    replayHintText;
    // Catalog panel (right / bottom)
    catalogPanel;
    tabBtns = {};
    cards = [];
    prevPageBtn;
    nextPageBtn;
    pageText;
    // Toast
    toastContainer;
    toastBg;
    toastText;
    toastTimer;
    itemsPerPage = 4;
    constructor() {
      super({ key: "ShopScene" });
    }
    init(data) {
      this.returnTo = data?.returnTo ?? "MapScene";
      this.activeTab = data?.tab ?? "josefine";
      this.pageIndex = 0;
      this.transitionStarted = false;
      this.cards = [];
      gameState.snapshot.screen = "shop";
      gameState.syncSnapshotMeta();
    }
    create() {
      this.bg = this.add.image(0, 0, "ocean_sky").setOrigin(0.5).setDepth(0);
      this.waves = this.add.tileSprite(0, 0, 1280, 140, "ocean_waves").setOrigin(0.5, 1).setDepth(2);
      this.backBtn = createPirateButton(
        this,
        0,
        0,
        116,
        44,
        t("Zur\xFCck", "Back"),
        () => {
          if (this.transitionStarted) return;
          this.transitionStarted = true;
          this.scene.start(this.returnTo);
        },
        {
          fillColor: 14251782,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#ffffff",
          fontSize: 19,
          depth: 30
        }
      );
      this.titlePill = this.add.graphics().setDepth(25);
      this.titleText = this.add.text(0, 0, t("PIRATEN-LADEN", "PIRATE SHOP"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "28px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 6
      }).setOrigin(0.5).setDepth(26);
      this.coinBadge = createCoinBadge(this, 0, 0, 30);
      this.audioControls = createAudioControls(this, 0, 0, 30);
      this.previewPanel = this.add.graphics().setDepth(10);
      this.previewLabel = this.add.text(0, 0, t(`Kapit\xE4nin ${getPirateName()} & Koko`, `Captain ${getPirateName()} & Koko`), {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#451a03",
        align: "center"
      }).setOrigin(0.5).setDepth(12);
      this.previewSubLabel = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "13px",
        color: "#78350f",
        fontStyle: "bold",
        align: "center"
      }).setOrigin(0.5).setDepth(12);
      this.previewJosefine = new JosefineVisual(this, 0, 0, {
        mode: "static",
        anchorBottom: false,
        depth: 13
      });
      this.previewShip = new ShipVisual(this, 0, 0, { animated: true, depth: 13 });
      this.replayHintText = this.add.text(
        0,
        0,
        t("Tipp: Spiele Level noch mal f\xFCr extra Gold!", "Tip: Replay levels to earn extra gold!"),
        {
          fontFamily: FONT_BODY,
          fontSize: "13px",
          color: "#15803d",
          fontStyle: "bold",
          align: "center"
        }
      ).setOrigin(0.5).setDepth(12);
      this.catalogPanel = this.add.graphics().setDepth(10);
      const makeTab = (tab, label, color, border, highlight) => createPirateButton(
        this,
        0,
        0,
        130,
        42,
        label,
        () => {
          if (this.activeTab !== tab) {
            this.activeTab = tab;
            this.pageIndex = 0;
            this.refreshShop();
            this.applyLayout(this.scale.width, this.scale.height);
          }
        },
        {
          fillColor: color,
          borderColor: border,
          highlightColor: highlight,
          textColor: "#ffffff",
          fontSize: label.length > 12 ? 14 : 17,
          depth: 22
        }
      );
      this.tabBtns = {
        josefine: makeTab("josefine", getPirateName(), 14753096, 8917815, 16622767),
        parrot: makeTab("parrot", t("Papagei Koko", "Parrot Koko"), 1483594, 1332013, 8843180),
        ship: makeTab("ship", t("Schiff", "Ship"), 165063, 805486, 8246268)
      };
      for (let i = 0; i < this.itemsPerPage; i++) {
        const container = this.add.container(0, 0).setDepth(18);
        const bg = this.add.graphics();
        const iconBg = this.add.graphics();
        const cosmeticIcon = this.add.graphics();
        const cargoIcon = this.add.sprite(0, 0, "cargo_items", 0).setOrigin(0.5);
        const nameText = this.add.text(0, 0, "", {
          fontFamily: FONT_DISPLAY,
          fontSize: "18px",
          color: "#451a03"
        }).setOrigin(0, 0.5);
        const descText = this.add.text(0, 0, "", {
          fontFamily: FONT_BODY,
          fontSize: "13px",
          color: "#78350f",
          fontStyle: "bold"
        }).setOrigin(0, 0.5);
        const actionBg = this.add.graphics();
        const actionText = this.add.text(0, 0, "", {
          fontFamily: FONT_DISPLAY,
          fontSize: "16px",
          color: "#ffffff",
          align: "center"
        }).setOrigin(0.5);
        const actionZone = this.add.zone(0, 0, 110, 44).setInteractive({ useHandCursor: true });
        const row = {
          container,
          bg,
          iconBg,
          cosmeticIcon,
          cargoIcon,
          nameText,
          descText,
          actionBg,
          actionText,
          actionZone
        };
        actionZone.on("pointerover", () => {
          if (row.onAction) {
            actionBg.setAlpha(0.9);
          }
        });
        actionZone.on("pointerout", () => {
          actionBg.setAlpha(1);
        });
        actionZone.on("pointerup", () => {
          if (row.onAction) {
            audioManager.unlockAndStartMusic(this);
            row.onAction();
          }
        });
        container.add([bg, iconBg, cosmeticIcon, cargoIcon, nameText, descText, actionBg, actionText, actionZone]);
        this.cards.push(row);
      }
      this.prevPageBtn = createPirateButton(
        this,
        0,
        0,
        62,
        40,
        "<",
        () => {
          if (this.pageIndex > 0) {
            this.pageIndex--;
            this.refreshShop();
            this.applyLayout(this.scale.width, this.scale.height);
          }
        },
        {
          fillColor: 14251782,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#ffffff",
          fontSize: 20,
          depth: 22
        }
      );
      this.nextPageBtn = createPirateButton(
        this,
        0,
        0,
        62,
        40,
        ">",
        () => {
          const total = this.getTotalPages();
          if (this.pageIndex < total - 1) {
            this.pageIndex++;
            this.refreshShop();
            this.applyLayout(this.scale.width, this.scale.height);
          }
        },
        {
          fillColor: 14251782,
          highlightColor: 16639626,
          borderColor: 4528643,
          textColor: "#ffffff",
          fontSize: 20,
          depth: 22
        }
      );
      this.pageText = this.add.text(0, 0, "Seite 1 / 2", {
        fontFamily: FONT_DISPLAY,
        fontSize: "17px",
        color: "#451a03"
      }).setOrigin(0.5).setDepth(22);
      this.toastContainer = this.add.container(0, 0).setDepth(60).setAlpha(0);
      this.toastBg = this.add.graphics();
      this.toastText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        color: "#ffffff",
        fontStyle: "bold",
        align: "center",
        wordWrap: { width: 320 }
      }).setOrigin(0.5);
      this.toastContainer.add([this.toastBg, this.toastText]);
      this.refreshShop();
      const onResize = (size) => {
        this.applyLayout(size.width, size.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        ttsManager.stop();
      });
      this.applyLayout(this.scale.width, this.scale.height);
      audioManager.setContext(this, "shop");
    }
    update(_time, delta) {
      this.waves.tilePositionX += delta * 0.04;
    }
    getItemsForTab() {
      const items = getCosmeticItems();
      if (this.activeTab === "josefine") {
        return items.filter((c) => c.target === "josefine");
      }
      if (this.activeTab === "parrot") {
        return items.filter((c) => c.target === "parrot");
      }
      return [];
    }
    getTotalPages() {
      const count = this.activeTab === "ship" ? getCargoItems().length : this.getItemsForTab().length;
      return Math.max(1, Math.ceil(count / this.itemsPerPage));
    }
    refreshShop() {
      this.coinBadge.setCoins(gameState.save.totalCoins);
      this.previewJosefine.refreshEquipment();
      this.previewShip.refreshUpgrades();
      const showShip = this.activeTab === "ship";
      this.previewJosefine.setVisible(!showShip);
      this.previewShip.setVisible(showShip);
      if (showShip) {
        const cargoItems = getCargoItems();
        const ownedCount = gameState.save.purchasedCargo.length;
        this.previewLabel.setText(
          t(`${getPiratePossessive()} Piratenschiff`, `${getPiratePossessive()} Pirate Ship`)
        );
        this.previewSubLabel.setText(
          t(
            `${ownedCount} von ${cargoItems.length} Verbesserungen an Bord`,
            `${ownedCount} of ${cargoItems.length} upgrades on board`
          )
        );
      } else if (this.activeTab === "parrot") {
        this.previewLabel.setText(t("Papagei Koko", "Parrot Koko"));
        const eqCount = Object.keys(gameState.save.equippedCosmetics).filter((k) => k.startsWith("p_")).length;
        this.previewSubLabel.setText(
          eqCount === 1 ? t("1 Accessoire angelegt", "1 accessory equipped") : eqCount > 1 ? t(`${eqCount} Accessoires angelegt`, `${eqCount} accessories equipped`) : t("W\xE4hle schicke Piraten-Dinge f\xFCr Koko!", "Pick cool pirate gear for Koko!")
        );
      } else {
        this.previewLabel.setText(t(`Kapit\xE4nin ${getPirateName()}`, `Captain ${getPirateName()}`));
        const eqCount = Object.keys(gameState.save.equippedCosmetics).filter((k) => k.startsWith("j_")).length;
        this.previewSubLabel.setText(
          eqCount === 1 ? t("1 Ausr\xFCstung angelegt", "1 item equipped") : eqCount > 1 ? t(`${eqCount} Ausr\xFCstungen angelegt`, `${eqCount} items equipped`) : t(
            `Mach ${getPirateName()} bereit f\xFCr die Schatzsuche!`,
            `Get ${getPirateName()} ready for the treasure hunt!`
          )
        );
      }
      Object.keys(this.tabBtns).forEach((tab) => {
        this.tabBtns[tab].container.setAlpha(tab === this.activeTab ? 1 : 0.72);
      });
      const totalPages = this.getTotalPages();
      this.pageIndex = import_phaser9.default.Math.Clamp(this.pageIndex, 0, totalPages - 1);
      this.pageText.setText(t(`Seite ${this.pageIndex + 1} / ${totalPages}`, `Page ${this.pageIndex + 1} / ${totalPages}`));
      this.prevPageBtn.container.setAlpha(this.pageIndex > 0 ? 1 : 0.45);
      this.nextPageBtn.container.setAlpha(this.pageIndex < totalPages - 1 ? 1 : 0.45);
    }
    showToast(msg) {
      this.toastText.setWordWrapWidth(Math.min(460, Math.max(220, this.scale.width - 64)));
      this.toastText.setText(msg);
      const tw = Math.min(this.scale.width - 28, this.toastText.width + 34);
      const th = Math.max(42, this.toastText.height + 18);
      this.toastBg.clear();
      this.toastBg.fillStyle(4528643, 0.95);
      this.toastBg.fillRoundedRect(-tw / 2, -th / 2, tw, th, 14);
      this.toastBg.lineStyle(3, 16498468, 1);
      this.toastBg.strokeRoundedRect(-tw / 2, -th / 2, tw, th, 14);
      this.toastContainer.setAlpha(1);
      this.toastTimer?.remove();
      this.toastTimer = this.time.delayedCall(2400, () => {
        this.tweens.add({ targets: this.toastContainer, alpha: 0, duration: 240 });
      });
    }
    playPurchaseCelebration(row, itemName, isShip) {
      audioManager.playSfx(this, "sfx_purchase", 0.84);
      this.tweens.killTweensOf(this.coinBadge.container);
      const badgeScale = this.coinBadge.container.scaleX || 1;
      this.tweens.add({
        targets: this.coinBadge.container,
        scaleX: badgeScale * 1.16,
        scaleY: badgeScale * 1.16,
        duration: 150,
        yoyo: true,
        ease: "Back.easeOut"
      });
      this.tweens.killTweensOf(row.container);
      row.container.setScale(1);
      this.tweens.add({
        targets: row.container,
        scaleX: 1.045,
        scaleY: 1.045,
        duration: 160,
        yoyo: true,
        ease: "Back.easeOut"
      });
      const cardW = row.bg.getData("cardW");
      const cardH = row.bg.getData("cardH");
      if (cardW && cardH) {
        const flash = this.add.graphics().setPosition(row.container.x, row.container.y).setDepth(24);
        flash.fillStyle(16707722, 0.42);
        flash.fillRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 14);
        flash.lineStyle(4, 16498468, 1);
        flash.strokeRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 14);
        this.tweens.add({
          targets: flash,
          alpha: 0,
          scaleX: 1.03,
          scaleY: 1.05,
          duration: 460,
          ease: "Quad.easeOut",
          onComplete: () => flash.destroy()
        });
      }
      const iconWorldX = row.container.x + row.cosmeticIcon.x;
      const iconWorldY = row.container.y;
      spawnSparkleBurst(this, iconWorldX, iconWorldY, { depth: 36, count: 10, radius: 46 });
      const btnWorldX = row.container.x + row.actionZone.x;
      spawnSparkleBurst(this, btnWorldX, row.container.y, { depth: 36, count: 8, radius: 40 });
      const previewContainer = isShip ? this.previewShip.container : this.previewJosefine.container;
      this.tweens.killTweensOf(previewContainer);
      const pScale = previewContainer.scaleX || 1;
      const pBaseY = previewContainer.y;
      this.tweens.add({
        targets: previewContainer,
        scaleX: pScale * 1.12,
        scaleY: pScale * 1.12,
        y: pBaseY - 10,
        duration: 180,
        yoyo: true,
        ease: "Back.easeOut"
      });
      spawnSparkleBurst(this, previewContainer.x, pBaseY - 10, {
        depth: 38,
        count: 16,
        radius: 88,
        colors: [16707722, 16498468, 2278750, 3718648, 16777215]
      });
      const popLabel = this.add.text(previewContainer.x, pBaseY - 24, `\u2605 ${itemName}! \u2605`, {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#fef08a",
        stroke: "#451a03",
        strokeThickness: 5,
        align: "center"
      }).setOrigin(0.5).setDepth(42).setScale(0.6);
      this.tweens.add({
        targets: popLabel,
        y: pBaseY - 74,
        scaleX: 1.08,
        scaleY: 1.08,
        duration: 240,
        ease: "Back.easeOut",
        onComplete: () => {
          this.tweens.add({
            targets: popLabel,
            y: pBaseY - 94,
            alpha: 0,
            duration: 620,
            delay: 320,
            ease: "Quad.easeIn",
            onComplete: () => popLabel.destroy()
          });
        }
      });
    }
    applyLayout(w, h) {
      const pad = Math.max(10, Math.round(Math.min(w, h) * 0.02));
      const safe = getSafeAreaInsets();
      const padLeft = pad + safe.left;
      const padRight = pad + safe.right;
      const padTop = pad + safe.top;
      const padBottom = pad + safe.bottom;
      const safeW = Math.max(240, w - padLeft - padRight);
      const centerX = padLeft + safeW / 2;
      const isNarrow = w < 720;
      const isPortrait = w < h * 0.98;
      const isShort = h < 480;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(w / 2, h / 2).setScale(bgScale);
      const waveScale = Math.max(0.2, Math.min(0.32, h / 2100));
      this.waves.setPosition(w / 2, h + 6);
      this.waves.setSize(w / waveScale + 64, 640);
      this.waves.tilePositionY = 384;
      this.waves.setScale(waveScale);
      const audioW = this.audioControls.width;
      const neededHudW = 116 + 130 + audioW + (isNarrow ? 24 : 330);
      const hudScale = Math.min(isShort ? 0.82 : isNarrow ? 0.88 : 1, Math.max(0.62, safeW / neededHudW));
      const hudY = padTop + 22;
      this.backBtn.setScale(hudScale).setPosition(padLeft + 58 * hudScale, hudY);
      this.audioControls.container.setScale(hudScale).setPosition(w - padRight - audioW / 2 * hudScale, hudY);
      this.coinBadge.container.setScale(hudScale).setPosition(w - padRight - (audioW + 71) * hudScale, hudY);
      const pillW = Math.min(safeW, isNarrow ? 280 : 300);
      const pillH = isShort ? 42 : 46;
      const pillY = isNarrow ? padTop + 68 : padTop + 24;
      this.titlePill.clear();
      this.titlePill.fillStyle(4528643, 0.9);
      this.titlePill.fillRoundedRect(centerX - pillW / 2, pillY - pillH / 2, pillW, pillH, 16);
      this.titlePill.lineStyle(3, 16498468, 1);
      this.titlePill.strokeRoundedRect(centerX - pillW / 2, pillY - pillH / 2, pillW, pillH, 16);
      this.titleText.setPosition(centerX, pillY).setFontSize(isNarrow ? "21px" : "25px");
      const topAreaBottom = pillY + pillH / 2 + 10;
      const contentH = h - topAreaBottom - padBottom;
      let prevX;
      let prevY;
      let prevW;
      let prevH;
      let catX;
      let catY;
      let catW;
      let catH;
      if (isPortrait) {
        prevW = Math.min(safeW, 520);
        prevH = Math.max(155, Math.min(220, contentH * 0.34));
        prevX = centerX;
        prevY = topAreaBottom + prevH / 2;
        catW = prevW;
        catH = Math.max(250, contentH - prevH - 10);
        catX = centerX;
        catY = prevY + prevH / 2 + 10 + catH / 2;
      } else {
        const totalW = Math.min(safeW, 1120);
        const startX = padLeft + (safeW - totalW) / 2;
        prevW = Math.round(totalW * 0.36);
        catW = totalW - prevW - 14;
        prevH = contentH;
        catH = contentH;
        prevX = startX + prevW / 2;
        prevY = topAreaBottom + prevH / 2;
        catX = startX + prevW + 14 + catW / 2;
        catY = prevY;
      }
      this.previewPanel.clear();
      this.previewPanel.fillStyle(16776171, 0.94);
      this.previewPanel.fillRoundedRect(prevX - prevW / 2, prevY - prevH / 2, prevW, prevH, 22);
      this.previewPanel.lineStyle(4, 7877903, 1);
      this.previewPanel.strokeRoundedRect(prevX - prevW / 2, prevY - prevH / 2, prevW, prevH, 22);
      if (isPortrait) {
        const charSize = Math.min(prevH - 30, prevW * 0.4);
        this.previewJosefine.setPosition(prevX - prevW * 0.25, prevY + 4).setDisplaySize(charSize, charSize);
        this.previewShip.setPosition(prevX - prevW * 0.25, prevY + 4).setDisplaySize(charSize * 1.08, charSize * 1.08);
        const tx = prevX + prevW * 0.19;
        this.previewLabel.setPosition(tx, prevY - 26).setFontSize("17px").setWordWrapWidth(prevW * 0.5);
        this.previewSubLabel.setPosition(tx, prevY + 6).setFontSize("12.5px").setWordWrapWidth(prevW * 0.5);
        this.replayHintText.setPosition(tx, prevY + 38).setFontSize("11.5px").setWordWrapWidth(prevW * 0.5);
      } else {
        this.previewLabel.setPosition(prevX, prevY - prevH / 2 + 28).setFontSize(isShort ? "17px" : "21px").setWordWrapWidth(prevW - 24);
        this.previewSubLabel.setPosition(prevX, prevY - prevH / 2 + 54).setFontSize(isShort ? "12px" : "14px").setWordWrapWidth(prevW - 24);
        const charSize = Math.min(prevW - 36, prevH - 125);
        const charY = prevY + 8;
        this.previewJosefine.setPosition(prevX, charY).setDisplaySize(charSize, charSize);
        this.previewShip.setPosition(prevX, charY).setDisplaySize(charSize * 1.05, charSize * 1.05);
        this.replayHintText.setPosition(prevX, prevY + prevH / 2 - 24).setFontSize(isShort ? "11.5px" : "13.5px").setWordWrapWidth(prevW - 28);
      }
      this.catalogPanel.clear();
      this.catalogPanel.fillStyle(16776171, 0.96);
      this.catalogPanel.fillRoundedRect(catX - catW / 2, catY - catH / 2, catW, catH, 22);
      this.catalogPanel.lineStyle(4, 7877903, 1);
      this.catalogPanel.strokeRoundedRect(catX - catW / 2, catY - catH / 2, catW, catH, 22);
      const tabY = catY - catH / 2 + 32;
      const tabScale = Math.min(1, (catW - 36) / 420);
      const tabStep = (catW - 28) / 3;
      this.tabBtns.josefine.setScale(tabScale).setPosition(catX - tabStep, tabY);
      this.tabBtns.parrot.setScale(tabScale).setPosition(catX, tabY);
      this.tabBtns.ship.setScale(tabScale).setPosition(catX + tabStep, tabY);
      const footerY = catY + catH / 2 - 28;
      const navScale = Math.min(0.92, (catW - 40) / 280);
      this.prevPageBtn.setScale(navScale).setPosition(catX - 96 * navScale, footerY);
      this.pageText.setPosition(catX, footerY).setFontSize(isPortrait ? "15px" : "17px");
      this.nextPageBtn.setScale(navScale).setPosition(catX + 96 * navScale, footerY);
      const listTop = tabY + 30;
      const listBottom = footerY - 26;
      const listH = Math.max(160, listBottom - listTop);
      const gapY = 8;
      const cardH = Math.floor((listH - gapY * (this.itemsPerPage - 1)) / this.itemsPerPage);
      const cardW = catW - 28;
      this.layoutCards(catX, listTop, cardW, cardH, gapY);
      this.toastContainer.setPosition(centerX, pillY);
    }
    layoutCards(catX, listTop, cardW, cardH, gapY) {
      const startIdx = this.pageIndex * this.itemsPerPage;
      if (this.activeTab === "ship") {
        const levels = getLevels();
        const slice2 = getCargoItems().slice(startIdx, startIdx + this.itemsPerPage);
        this.cards.forEach((row, i) => {
          const cargo = slice2[i];
          if (!cargo) {
            row.container.setVisible(false);
            row.onAction = void 0;
            return;
          }
          row.container.setVisible(true);
          const cy = listTop + cardH / 2 + i * (cardH + gapY);
          const owned = gameState.isCargoPurchased(cargo.id);
          const prevCompleted = gameState.isLevelCompleted(cargo.id - 1);
          const canBuyNow = !owned && prevCompleted && gameState.save.totalCoins >= cargo.price;
          const lvl = levels.find((l) => l.id === cargo.id);
          this.renderCardShell(row, catX, cy, cardW, cardH, owned ? 15531509 : 16708551, owned ? 1483594 : 14251782);
          row.cosmeticIcon.setVisible(false);
          row.cargoIcon.setVisible(true);
          row.cargoIcon.setFrame(cargo.iconFrame);
          const iconSize = Math.min(48, cardH - 12);
          row.cargoIcon.setDisplaySize(iconSize, iconSize);
          row.nameText.setText(t(`${cargo.name} (Kap. ${cargo.id})`, `${cargo.name} (Ch. ${cargo.id})`));
          row.descText.setText(cargo.description);
          this.alignCardTexts(row);
          if (owned) {
            this.setCardAction(row, cardW, t("An Bord \u2713", "On Board \u2713"), 1483594, 1332013, void 0);
          } else if (prevCompleted) {
            const btnFill = canBuyNow ? 2278750 : 16096779;
            const btnBorder = canBuyNow ? 1332013 : 7877903;
            this.setCardAction(row, cardW, `${cargo.price} Gold`, btnFill, btnBorder, () => {
              if (gameState.purchaseCargo(cargo.id)) {
                this.refreshShop();
                this.applyLayout(this.scale.width, this.scale.height);
                this.playPurchaseCelebration(row, cargo.name, true);
                this.showToast(
                  t(
                    `${cargo.name} gekauft und sichtbar am Schiff montiert!`,
                    `Bought ${cargo.name} and mounted it on your ship!`
                  )
                );
              } else {
                const missing = cargo.price - gameState.save.totalCoins;
                audioManager.playSfx(this, "sfx_wrong", 0.5);
                this.showToast(
                  t(
                    `Es fehlen noch ${missing} M\xFCnzen! Spiele ein Level noch mal.`,
                    `You need ${missing} more coins! Replay a level to earn more.`
                  )
                );
              }
            });
          } else {
            this.setCardAction(
              row,
              cardW,
              t(`Ab Kap. ${cargo.id - 1}`, `From Ch. ${cargo.id - 1}`),
              6583435,
              3359061,
              () => {
                audioManager.playSfx(this, "sfx_wrong", 0.5);
                this.showToast(
                  t(
                    `Schaffe zuerst Kapitel ${cargo.id - 1} f\xFCr ${lvl?.islandName ?? "diese Ladung"}!`,
                    `Complete Chapter ${cargo.id - 1} first to unlock ${lvl?.islandName ?? "this cargo"}!`
                  )
                );
              }
            );
          }
        });
        return;
      }
      const items = this.getItemsForTab();
      const slice = items.slice(startIdx, startIdx + this.itemsPerPage);
      this.cards.forEach((row, i) => {
        const item = slice[i];
        if (!item) {
          row.container.setVisible(false);
          row.onAction = void 0;
          return;
        }
        row.container.setVisible(true);
        const cy = listTop + cardH / 2 + i * (cardH + gapY);
        const owned = gameState.isCosmeticOwned(item.id);
        const equipped = gameState.isCosmeticEquipped(item.id);
        const isBonusExclusive = item.bonusLevelId !== void 0;
        const cardBg = equipped ? 14482663 : owned ? 14742270 : isBonusExclusive ? 15984895 : 16708551;
        const cardBorder = equipped ? 1483594 : owned ? 165063 : isBonusExclusive ? 8141549 : 14251782;
        this.renderCardShell(row, catX, cy, cardW, cardH, cardBg, cardBorder);
        row.cargoIcon.setVisible(false);
        row.cosmeticIcon.setVisible(true);
        const iconSize = Math.min(48, cardH - 14);
        drawCosmeticIcon(row.cosmeticIcon, item.id, iconSize);
        row.nameText.setText(isBonusExclusive ? `\u2605\xA0${item.name}` : item.name);
        row.descText.setText(formatPirateText(item.description));
        this.alignCardTexts(row);
        if (equipped) {
          this.setCardAction(row, cardW, t("Angelegt \u2713", "Equipped \u2713"), 1483594, 1332013, () => {
            gameState.toggleEquipCosmetic(item.id);
            audioManager.playSfx(this, "sfx_click", 0.65);
            this.refreshShop();
            this.applyLayout(this.scale.width, this.scale.height);
            this.showToast(t(`${item.name} abgelegt.`, `Unequipped ${item.name}.`));
          });
        } else if (owned) {
          this.setCardAction(row, cardW, t("Anlegen", "Equip"), 165063, 805486, () => {
            gameState.toggleEquipCosmetic(item.id);
            audioManager.playSfx(this, "sfx_click", 0.7);
            this.refreshShop();
            this.applyLayout(this.scale.width, this.scale.height);
            this.showToast(t(`${item.name} angelegt!`, `Equipped ${item.name}!`));
          });
        } else if (isBonusExclusive) {
          this.setCardAction(
            row,
            cardW,
            t(`Bonus-Insel ${item.bonusLevelId}`, `Bonus Island ${item.bonusLevelId}`),
            8141549,
            4988309,
            () => {
              audioManager.playSfx(this, "sfx_click", 0.6);
              const bStory = getBonusStories().find((b) => b.levelId === item.bonusLevelId);
              const bName = bStory ? bStory.bonusIslandName : t(`Bonus-Insel ${item.bonusLevelId}`, `Bonus Island ${item.bonusLevelId}`);
              this.showToast(
                t(
                  `Exklusiv! Gewinne die Bonus-Insel \u201E${bName}\u201C (Insel ${item.bonusLevelId}).`,
                  `Exclusive! Win the Bonus Island \u201C${bName}\u201D (Island ${item.bonusLevelId}).`
                )
              );
            }
          );
        } else {
          const canAfford = gameState.save.totalCoins >= item.price;
          this.setCardAction(
            row,
            cardW,
            `${item.price} Gold`,
            canAfford ? 2278750 : 16096779,
            canAfford ? 1332013 : 7877903,
            () => {
              if (gameState.purchaseCosmetic(item.id)) {
                this.refreshShop();
                this.applyLayout(this.scale.width, this.scale.height);
                this.playPurchaseCelebration(row, item.name, false);
                this.showToast(
                  t(
                    `${item.name} gekauft und gleich angelegt!`,
                    `Bought and equipped ${item.name}!`
                  )
                );
              } else {
                const missing = item.price - gameState.save.totalCoins;
                audioManager.playSfx(this, "sfx_wrong", 0.5);
                this.showToast(
                  t(
                    `Es fehlen noch ${missing} Goldm\xFCnzen \u2013 spiele ein Level noch mal!`,
                    `You need ${missing} more gold coins \u2014 replay a level!`
                  )
                );
              }
            }
          );
        }
      });
    }
    renderCardShell(row, cx, cy, w, h, fillColor, borderColor) {
      row.container.setPosition(cx, cy);
      row.bg.setData("cardW", w);
      row.bg.setData("cardH", h);
      row.bg.clear();
      row.bg.fillStyle(fillColor, 1);
      row.bg.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
      row.bg.lineStyle(2.5, borderColor, 1);
      row.bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
      const iconBoxSize = Math.min(54, h - 10);
      const iconX = -w / 2 + iconBoxSize * 0.5 + 10;
      row.iconBg.clear();
      row.iconBg.fillStyle(16776171, 1);
      row.iconBg.fillRoundedRect(iconX - iconBoxSize / 2, -iconBoxSize / 2, iconBoxSize, iconBoxSize, 12);
      row.iconBg.lineStyle(2, 7877903, 0.8);
      row.iconBg.strokeRoundedRect(iconX - iconBoxSize / 2, -iconBoxSize / 2, iconBoxSize, iconBoxSize, 12);
      row.cosmeticIcon.setPosition(iconX, 0);
      row.cargoIcon.setPosition(iconX, 0);
      const btnW = Math.min(118, Math.max(94, w * 0.24));
      const textLeft = iconX + iconBoxSize / 2 + 12;
      const textRight = w / 2 - btnW - 18;
      const availW = Math.max(100, textRight - textLeft);
      const isCompact = h < 66 || w < 380;
      row.nameText.setFontSize(isCompact ? "14.5px" : "17px").setWordWrapWidth(availW);
      row.descText.setFontSize(isCompact ? "11px" : "13px").setWordWrapWidth(availW);
      row.container.setData("cardTextLayout", { textLeft, availW, h, isCompact });
    }
    alignCardTexts(row) {
      const meta = row.container.getData("cardTextLayout");
      if (!meta) return;
      let nameSize = meta.isCompact ? 14.5 : 17;
      row.nameText.setFontSize(`${nameSize}px`);
      while (row.nameText.height > (meta.isCompact ? 22 : 25) && nameSize > 11.5) {
        nameSize -= 0.5;
        row.nameText.setFontSize(`${nameSize}px`);
      }
      let descSize = meta.isCompact ? 11 : 13;
      row.descText.setFontSize(`${descSize}px`);
      while (row.nameText.height + 3 + row.descText.height > meta.h - 8 && descSize > 9.5) {
        descSize -= 0.5;
        row.descText.setFontSize(`${descSize}px`);
      }
      const gap = 3;
      const totalH = row.nameText.height + gap + row.descText.height;
      const topY = -totalH / 2;
      row.nameText.setPosition(meta.textLeft, topY + row.nameText.height / 2);
      row.descText.setPosition(meta.textLeft, topY + row.nameText.height + gap + row.descText.height / 2);
    }
    setCardAction(row, cardW, label, fill, border, onAction) {
      row.onAction = onAction;
      const btnW = Math.min(118, Math.max(94, cardW * 0.24));
      const btnH = 40;
      const bx = cardW / 2 - btnW / 2 - 10;
      row.actionBg.clear();
      row.actionBg.fillStyle(fill, 1);
      row.actionBg.fillRoundedRect(bx - btnW / 2, -btnH / 2, btnW, btnH, 12);
      row.actionBg.lineStyle(2.5, border, 1);
      row.actionBg.strokeRoundedRect(bx - btnW / 2, -btnH / 2, btnW, btnH, 12);
      row.actionText.setPosition(bx, 0).setText(label);
      let btnFontSize = label.length > 11 ? 13 : label.length > 9 ? 14 : 15;
      row.actionText.setFontSize(`${btnFontSize}px`);
      while (row.actionText.width > btnW - 10 && btnFontSize > 10) {
        btnFontSize -= 0.5;
        row.actionText.setFontSize(`${btnFontSize}px`);
      }
      row.actionZone.setPosition(bx, 0).setSize(btnW, btnH);
    }
  };

  // src/scenes/TitleScene.ts
  var import_phaser10 = __toESM(require_phaser(), 1);
  var TitleScene = class extends import_phaser10.default.Scene {
    bg;
    waves;
    ship;
    josefine;
    island;
    titleBanner;
    titleText;
    subtitleText;
    profilePillBg;
    profilePillText;
    speechContainer;
    speechBg;
    speechText;
    speechSpeakBtn;
    startBtn;
    shopBtn;
    profileBtn;
    langBtn;
    infoBtn;
    infoCompactBtn;
    audioControls;
    coinBadge;
    transitionStarted = false;
    constructor() {
      super({ key: "TitleScene" });
    }
    init() {
      this.transitionStarted = false;
      gameState.snapshot.screen = "title";
      gameState.syncSnapshotMeta();
    }
    create() {
      this.bg = this.add.image(0, 0, "ocean_sky").setOrigin(0.5).setDepth(0);
      this.island = this.add.image(0, 0, "treasure_island").setDepth(2);
      this.ship = new ShipVisual(this, 0, 0, { animated: true, depth: 3 });
      this.waves = this.add.tileSprite(0, 0, 1280, 140, "ocean_waves").setOrigin(0.5, 1).setDepth(4);
      this.josefine = new JosefineVisual(this, 0, 0, {
        mode: "animated",
        anchorBottom: true,
        depth: 6
      });
      this.titleBanner = this.add.image(0, 0, "wood_plank_banner").setDepth(10);
      this.titleText = this.add.text(0, 0, t("PIRATEN MALREIHE", "PIRATE TIMES TABLES"), {
        fontFamily: FONT_DISPLAY,
        fontSize: "44px",
        color: "#451a03",
        stroke: "#fef3c7",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(11);
      this.subtitleText = this.add.text(
        0,
        0,
        t(
          `${getPiratePossessive()} gro\xDFes Einmaleins-Abenteuer`,
          `${getPiratePossessive()} Great Multiplication Adventure`
        ),
        {
          fontFamily: FONT_DISPLAY,
          fontSize: "23px",
          color: "#fef3c7",
          stroke: "#451a03",
          strokeThickness: 6
        }
      ).setOrigin(0.5).setDepth(11);
      this.profilePillBg = this.add.graphics().setDepth(11);
      this.profilePillText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "13px",
        color: "#fef08a",
        fontStyle: "bold"
      }).setOrigin(0.5).setDepth(12);
      this.speechContainer = this.add.container(0, 0).setDepth(12);
      this.speechBg = this.add.graphics();
      this.speechText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "19px",
        color: "#451a03",
        align: "center",
        fontStyle: "bold"
      }).setOrigin(0.5);
      this.speechSpeakBtn = createSpeakButton(
        this,
        0,
        0,
        13,
        () => {
          ttsManager.speakOrStop(this.speechText.text);
        },
        { compact: true }
      );
      this.speechContainer.add([this.speechBg, this.speechText, this.speechSpeakBtn.container]);
      this.startBtn = createPirateButton(
        this,
        0,
        0,
        270,
        68,
        t("LOS GEHT\u2019S!", "LET\u2019S SAIL!"),
        () => this.goToMap(),
        {
          fillColor: 2278750,
          highlightColor: 8843180,
          borderColor: 1332013,
          textColor: "#ffffff",
          fontSize: 32,
          depth: 20
        }
      );
      this.shopBtn = createPirateButton(
        this,
        0,
        0,
        102,
        44,
        t("Laden", "Shop"),
        () => this.goToShop(),
        {
          fillColor: 14753096,
          highlightColor: 16622767,
          borderColor: 8917815,
          textColor: "#ffffff",
          fontSize: 19,
          depth: 25
        }
      );
      this.profileBtn = createProfileButton(this, 0, 0, 25, () => {
        if (this.transitionStarted || isInfoModalOpen()) return;
        openProfileModal({
          onChanged: () => this.refreshFromProfile()
        });
      });
      this.langBtn = createLanguageToggleButton(this, 0, 0, 25, () => {
        if (this.transitionStarted || isProfileModalOpen() || isInfoModalOpen()) return;
        this.refreshFromProfile();
      });
      const handleOpenInfo = () => {
        if (this.transitionStarted || isProfileModalOpen()) return;
        openInfoModal({
          onClickSfx: () => audioManager.playSfx(this, "sfx_click", 0.65)
        });
      };
      this.infoBtn = createInfoButton(this, 0, 0, 25, handleOpenInfo, false);
      this.infoCompactBtn = createInfoButton(this, 0, 0, 25, handleOpenInfo, true);
      this.coinBadge = createCoinBadge(this, 0, 0, 25);
      this.audioControls = createAudioControls(this, 0, 0, 25, {
        onTtsToggle: (enabled) => {
          if (enabled) {
            ttsManager.speak(this.speechText.text);
          }
        }
      });
      this.input.keyboard?.on("keydown-ENTER", () => {
        if (!isProfileModalOpen() && !isInfoModalOpen()) this.goToMap();
      });
      this.input.keyboard?.on("keydown-SPACE", () => {
        if (!isProfileModalOpen() && !isInfoModalOpen()) this.goToMap();
      });
      const onResize = (size) => {
        this.applyLayout(size.width, size.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        closeProfileModal();
        closeInfoModal();
        ttsManager.stop();
      });
      this.refreshFromProfile();
      this.applyLayout(this.scale.width, this.scale.height);
      audioManager.setContext(this, "title");
    }
    update(_time, delta) {
      this.waves.tilePositionX += delta * 0.045;
    }
    refreshFromProfile() {
      const profile = getActiveProfile();
      this.coinBadge.setCoins(gameState.save.totalCoins);
      this.ship.refreshUpgrades();
      this.josefine.refreshEquipment();
      this.audioControls.refresh();
      this.langBtn.refresh();
      this.titleText.setText(t("PIRATEN MALREIHE", "PIRATE TIMES TABLES"));
      this.startBtn.setLabel(t("LOS GEHT\u2019S!", "LET\u2019S SAIL!"));
      this.shopBtn.setLabel(t("Laden", "Shop"));
      this.profileBtn.setLabel(t("Profil", "Profile"));
      this.subtitleText.setText(
        t(
          `${getPiratePossessive()} gro\xDFes Einmaleins-Abenteuer`,
          `${getPiratePossessive()} Great Multiplication Adventure`
        )
      );
      this.speechText.setText(
        getGearTitleGreeting(gameState.save.equippedCosmetics, gameState.save.purchasedCargo)
      );
      this.profilePillText.setText(
        t(
          `Kapit\xE4n: ${profile.name} \xB7 Kapitel ${gameState.save.unlockedLevel}/11`,
          `Captain: ${profile.name} \xB7 Chapter ${gameState.save.unlockedLevel}/11`
        )
      );
      this.applyLayout(this.scale.width, this.scale.height);
    }
    goToMap() {
      if (this.transitionStarted || isProfileModalOpen() || isInfoModalOpen()) return;
      this.transitionStarted = true;
      ttsManager.stop();
      audioManager.unlockAndStartMusic(this);
      this.scene.start("MapScene");
    }
    goToShop() {
      if (this.transitionStarted || isProfileModalOpen() || isInfoModalOpen()) return;
      this.transitionStarted = true;
      ttsManager.stop();
      audioManager.unlockAndStartMusic(this);
      this.scene.start("ShopScene", { returnTo: "TitleScene" });
    }
    applyLayout(w, h) {
      const pad = Math.max(12, Math.round(Math.min(w, h) * 0.024));
      const safe = getSafeAreaInsets();
      const padLeft = pad + safe.left;
      const padRight = pad + safe.right;
      const padTop = pad + safe.top;
      const padBottom = pad + safe.bottom;
      const safeW = Math.max(240, w - padLeft - padRight);
      const centerX = padLeft + safeW / 2;
      const isPortrait = w < h * 0.95;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(w / 2, h / 2).setScale(bgScale);
      const horizonY = h / 2 + 151 * bgScale;
      const audioW = this.audioControls.width;
      const neededHudW = 290 + 130 + audioW + 24;
      const hudScale = Math.min(1, Math.max(0.56, safeW / neededHudW));
      const hudY = padTop + 22;
      this.shopBtn.setScale(hudScale).setPosition(padLeft + 51 * hudScale, hudY);
      this.profileBtn.setScale(hudScale).setPosition(padLeft + (51 + 106) * hudScale, hudY);
      this.langBtn.setScale(hudScale).setPosition(padLeft + (51 + 106 + 94) * hudScale, hudY);
      this.audioControls.container.setScale(hudScale).setPosition(w - padRight - audioW / 2 * hudScale, hudY);
      this.coinBadge.container.setScale(hudScale).setPosition(w - padRight - (audioW + 71) * hudScale, hudY);
      const waveScale = Math.max(0.22, Math.min(0.36, h / 1950));
      this.waves.setPosition(w / 2, h + 6);
      this.waves.setSize(w / waveScale + 64, 640);
      this.waves.tilePositionY = 384;
      this.waves.setScale(waveScale);
      const isShort = h < 460;
      const bannerW = Math.min(safeW, isPortrait ? 420 : Math.min(560, h * (isShort ? 0.78 : 0.88)));
      const bannerH = bannerW * 0.28;
      const minBannerY = padTop + 44 * hudScale + bannerH * 0.5 + 8;
      const bannerY = isPortrait ? Math.max(minBannerY, padTop + 92) : Math.max(padTop + Math.max(54, h * 0.13), safe.top > 0 ? minBannerY : 0);
      this.titleBanner.setPosition(centerX, bannerY);
      this.titleBanner.setDisplaySize(bannerW, bannerH);
      this.titleText.setPosition(centerX, bannerY + bannerH * 0.13);
      this.titleText.setFontSize(`${Math.max(22, Math.round(bannerW * 0.078))}px`);
      this.subtitleText.setPosition(centerX, bannerY + bannerH * 0.56);
      this.subtitleText.setFontSize(`${Math.max(14, Math.round(Math.min(23, bannerW * 0.041)))}px`);
      const pillY = this.subtitleText.y + (isShort ? 24 : 30);
      this.profilePillText.setFontSize(isShort || w < 380 ? "11.5px" : "13px");
      this.profilePillText.setPosition(centerX, pillY);
      const pillW = Math.min(safeW, Math.max(190, this.profilePillText.width + 26));
      const pillH = isShort ? 22 : 26;
      this.profilePillBg.clear();
      this.profilePillBg.fillStyle(4528643, 0.84);
      this.profilePillBg.fillRoundedRect(centerX - pillW / 2, pillY - pillH / 2, pillW, pillH, 13);
      this.profilePillBg.lineStyle(2, 16498468, 1);
      this.profilePillBg.strokeRoundedRect(centerX - pillW / 2, pillY - pillH / 2, pillW, pillH, 13);
      const shipScale = Math.min(w, h) * (isPortrait ? 74e-5 : 84e-5);
      const islandScale = shipScale * 0.95;
      const shipH = 512 * shipScale;
      const islandH = 512 * islandScale;
      if (isPortrait) {
        const islandY = horizonY - islandH * 0.2;
        const shipY = horizonY - shipH * 0.15;
        this.island.setPosition(padLeft + safeW * 0.75, islandY).setScale(islandScale);
        this.ship.setPosition(padLeft + safeW * 0.27, shipY).setScale(shipScale);
        const btnScale = Math.min(1, Math.max(0.76, (safeW - 104) / 270));
        const btnY = h - padBottom - 34 * btnScale;
        const btnTop = btnY - 34 * btnScale;
        this.startBtn.setPosition(centerX, btnY);
        this.startBtn.setScale(btnScale);
        this.infoBtn.container.setVisible(false);
        this.infoCompactBtn.container.setVisible(true);
        this.infoCompactBtn.setScale(1).setPosition(w - padRight - 22, btnY);
        const seaBottom = Math.max(shipY + shipH * 0.48, islandY + islandH * 0.48);
        const availMid = Math.max(96, btnTop - seaBottom);
        const capScale = Math.min(Math.min(w, h) * 76e-5, (availMid + 16) / 410);
        const capY = btnTop - 4;
        this.josefine.setPosition(Math.max(padLeft + 42, padLeft + safeW * 0.2), capY).setScale(capScale);
        this.speechText.setFontSize(w < 360 ? "13px" : "14px");
        const maxBubbleW = Math.min(258, Math.max(185, safeW - 112));
        this.speechText.setWordWrapWidth(maxBubbleW - 24);
        const bw = Math.min(maxBubbleW, Math.max(185, this.speechText.width + 26));
        const bh = Math.max(66, this.speechText.height + 22);
        this.drawSpeechBubble(bw, bh);
        this.speechContainer.setPosition(
          Math.min(w - padRight - bw / 2, Math.max(this.josefine.container.x + bw / 2 + 44, padLeft + safeW * 0.64)),
          Math.min(btnTop - bh / 2 - 8, Math.max(seaBottom + bh / 2 + 6, (seaBottom + btnTop) / 2))
        );
      } else {
        const capScale = Math.min(w, h) * 88e-5;
        this.island.setPosition(w - padRight - safeW * 0.15, horizonY - islandH * 0.22).setScale(islandScale);
        this.ship.setPosition(centerX + safeW * 0.02, horizonY - shipH * 0.18).setScale(shipScale);
        this.josefine.setPosition(Math.max(padLeft + 46, padLeft + safeW * 0.12), h * 0.94 - safe.bottom * 0.4).setScale(capScale);
        this.speechText.setFontSize(`${isShort ? 13 : Math.max(14, Math.min(19, Math.round(w * 0.015)))}px`);
        const maxBubbleW = isShort ? Math.min(256, safeW * 0.32) : Math.min(330, safeW * 0.34);
        this.speechText.setWordWrapWidth(maxBubbleW - 26);
        const bw = Math.max(isShort ? 220 : 260, Math.min(maxBubbleW, this.speechText.width + 30));
        const bh = Math.max(isShort ? 58 : 78, this.speechText.height + 22);
        this.drawSpeechBubble(bw, bh);
        this.speechContainer.setPosition(
          isShort ? Math.min(padLeft + safeW * 0.32, this.josefine.container.x + bw * 0.52 + 24) : Math.min(padLeft + safeW * 0.35, this.josefine.container.x + bw * 0.55 + 24),
          Math.max(pillY + bh / 2 + 10, h * 0.43)
        );
        const startScale = Math.min(1.05, Math.max(0.75, Math.min(w / 960, h / 520)));
        const startY = Math.min(h - padBottom - 34 * startScale, h * 0.85);
        this.startBtn.setPosition(centerX + safeW * 0.02, startY);
        this.startBtn.setScale(startScale);
        const infoScale = Math.min(1, Math.max(0.85, hudScale));
        this.infoCompactBtn.container.setVisible(false);
        this.infoBtn.container.setVisible(true);
        this.infoBtn.setScale(infoScale).setPosition(w - padRight - 40 * infoScale, Math.min(h - padBottom - 22 * infoScale, startY));
      }
    }
    drawSpeechBubble(bw, bh) {
      this.speechBg.clear();
      this.speechBg.fillStyle(16776171, 0.96);
      this.speechBg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 18);
      this.speechBg.lineStyle(4, 4528643, 1);
      this.speechBg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 18);
      this.speechSpeakBtn.setScale(0.76).setPosition(bw / 2 - 4, bh / 2 - 4);
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const renderer = game.renderer;
    const nodes = renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser11.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser11.default.Textures.WrapMode.REPEAT && f?.u0 === 0 && f?.v0 === 1 && f?.u1 === 1 && f?.v1 === 0;
      if (submitter._renderOptions) {
        submitter._renderOptions.wrapFrame = !hwRepeat;
      }
      if (hwRepeat && f && this.uvMatrix) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  function patchPhaserTextResolution() {
    const factoryProto = import_phaser11.default.GameObjects.GameObjectFactory.prototype;
    if (!factoryProto._hiDpiTextPatched) {
      factoryProto._hiDpiTextPatched = true;
      const origFactoryText = factoryProto.text;
      factoryProto.text = function(x, y, text, style) {
        const mergedStyle = style && style.resolution !== void 0 ? style : { ...style ?? {}, resolution: getTextResolution() };
        return origFactoryText.call(this, x, y, text, mergedStyle);
      };
    }
    const creatorProto = import_phaser11.default.GameObjects.GameObjectCreator.prototype;
    if (!creatorProto._hiDpiTextPatched) {
      creatorProto._hiDpiTextPatched = true;
      const origCreatorText = creatorProto.text;
      creatorProto.text = function(config2, addToScene) {
        const style = config2?.style;
        if (config2 && (!style || style.resolution === void 0)) {
          return origCreatorText.call(
            this,
            {
              ...config2,
              style: { ...style ?? {}, resolution: getTextResolution() }
            },
            addToScene
          );
        }
        return origCreatorText.call(this, config2, addToScene);
      };
    }
  }
  function updateContainerTextResolutions(objects, targetRes) {
    for (const obj of objects) {
      if (obj instanceof import_phaser11.default.GameObjects.Text) {
        if (obj.style.resolution !== targetRes) {
          obj.setResolution(targetRes);
        }
      } else if (obj instanceof import_phaser11.default.GameObjects.Container) {
        updateContainerTextResolutions(obj.list, targetRes);
      }
    }
  }
  function syncSceneTextResolutions(game) {
    const targetRes = getTextResolution();
    for (const scene of game.scene.scenes) {
      const list = scene.sys?.displayList?.list;
      if (list) {
        updateContainerTextResolutions(list, targetRes);
      }
    }
  }
  function enableHiDpiRendering(game) {
    if (game.renderer.type !== import_phaser11.default.WEBGL) return;
    const renderer = game.renderer;
    if (renderer._hiDpiPatched) return;
    renderer._hiDpiPatched = true;
    if (renderer.baseDrawingContext) {
      const dcProto = Object.getPrototypeOf(renderer.baseDrawingContext);
      if (dcProto && !dcProto._hiDpiScissorPatched) {
        dcProto._hiDpiScissorPatched = true;
        const origSetScissorBox = dcProto.setScissorBox;
        dcProto.setScissorBox = function(x, y, width, height) {
          const dpr = this.useCanvas ? this.renderer?._hiDpiScale ?? 1 : 1;
          if (dpr !== 1) {
            const sx = Math.round(x * dpr);
            const sy = Math.round(y * dpr);
            const sw = Math.round(width * dpr);
            const sh = Math.round(height * dpr);
            return origSetScissorBox.call(this, sx, sy, sw, sh);
          }
          return origSetScissorBox.call(this, x, y, width, height);
        };
      }
    }
    const origSetProj = renderer.setProjectionMatrixFromDrawingContext;
    renderer.setProjectionMatrixFromDrawingContext = function(drawingContext) {
      if (drawingContext.useCanvas && this._hiDpiLogicalWidth && this._hiDpiLogicalHeight) {
        return this.setProjectionMatrix(this._hiDpiLogicalWidth, this._hiDpiLogicalHeight, false);
      }
      return origSetProj.call(this, drawingContext);
    };
    const origResize = renderer.resize;
    renderer.resize = function(width, height) {
      const logicalW = Math.max(1, Math.round(width ?? game.scale.width));
      const logicalH = Math.max(1, Math.round(height ?? game.scale.height));
      const dpr = getRenderDpr();
      const physW = Math.max(1, Math.round(logicalW * dpr));
      const physH = Math.max(1, Math.round(logicalH * dpr));
      this._hiDpiScale = dpr;
      this._hiDpiLogicalWidth = logicalW;
      this._hiDpiLogicalHeight = logicalH;
      if (this.canvas.width !== physW || this.canvas.height !== physH) {
        this.canvas.width = physW;
        this.canvas.height = physH;
      }
      this.canvas.style.width = `${logicalW}px`;
      this.canvas.style.height = `${logicalH}px`;
      return origResize.call(this, physW, physH);
    };
    renderer.resize(game.scale.width, game.scale.height);
    syncSceneTextResolutions(game);
    game.scale.on(import_phaser11.default.Scale.Events.RESIZE, (gameSize) => {
      const dpr = getRenderDpr();
      const expectedW = Math.max(1, Math.round(gameSize.width * dpr));
      const expectedH = Math.max(1, Math.round(gameSize.height * dpr));
      if (renderer.canvas.width !== expectedW || renderer.canvas.height !== expectedH || renderer._hiDpiScale !== dpr) {
        renderer.resize(gameSize.width, gameSize.height);
      }
      syncSceneTextResolutions(game);
    });
  }
  patchPhaserTextResolution();
  var config = {
    type: import_phaser11.default.AUTO,
    parent: "game-container",
    width: window.innerWidth || 1280,
    height: window.innerHeight || 720,
    backgroundColor: "#0e7490",
    scale: {
      mode: import_phaser11.default.Scale.RESIZE,
      autoCenter: import_phaser11.default.Scale.CENTER_BOTH
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR"
    },
    scene: [BootScene, TitleScene, MapScene, PlayScene, DivisionPlayScene, ShopScene],
    callbacks: {
      postBoot: (game) => {
        enableTileSpriteHardwareRepeat(game);
        enableHiDpiRendering(game);
      }
    }
  };
  var phaserGame = new import_phaser11.default.Game(config);
  window.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
  });
  window.game = {
    get state() {
      gameState.snapshot.musicTrack = audioManager.getCurrentTrack();
      gameState.snapshot.musicContext = audioManager.getCurrentContext();
      return gameState.snapshot;
    },
    sim(seconds) {
      const steps = Math.max(1, Math.min(60, Math.round(seconds * 15)));
      const dt = seconds * 1e3 / steps;
      let t2 = phaserGame.loop.time || performance.now();
      for (let i = 0; i < steps; i++) {
        t2 += dt;
        phaserGame.step(t2, dt);
      }
    },
    pause() {
      phaserGame.pause();
    },
    resume() {
      phaserGame.resume();
    },
    unlockAll() {
      gameState.save.completedLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      gameState.save.purchasedCargo = [2, 3, 4, 5, 6, 7, 8, 9, 10];
      gameState.save.unlockedLevel = 11;
      for (let i = 1; i <= 11; i++) {
        gameState.save.stars[i] = Math.max(gameState.save.stars[i] ?? 0, 3);
      }
      gameState.save.lockCompletedLevels = Array.from(
        /* @__PURE__ */ new Set([...gameState.save.lockCompletedLevels, 1, 2, 3])
      ).sort((a, b) => a - b);
      gameState.save.cannonCompletedLevels = Array.from(
        /* @__PURE__ */ new Set([...gameState.save.cannonCompletedLevels, 1, 2])
      ).sort((a, b) => a - b);
      gameState.save.bonusCompletedLevels = Array.from(
        /* @__PURE__ */ new Set([...gameState.save.bonusCompletedLevels, 1, 2])
      ).sort((a, b) => a - b);
      gameState.save.unlockedDivisionMissions = [1, 2, 3, 4, 5, 6, 7, 8];
      gameState.save.completedDivisionMissions = Array.from(
        /* @__PURE__ */ new Set([...gameState.save.completedDivisionMissions, 1, 2])
      ).sort((a, b) => a - b);
      gameState.save.divisionStars[1] = Math.max(gameState.save.divisionStars[1] ?? 0, 3);
      gameState.save.divisionStars[2] = Math.max(gameState.save.divisionStars[2] ?? 0, 2);
      gameState.save.bottlesCollected = Math.max(gameState.save.bottlesCollected ?? 0, 2);
      gameState.save.totalCoins = Math.max(gameState.save.totalCoins, 600);
      gameState.syncSnapshotMeta();
      persistSaveData(gameState.save);
    },
    startPlay(levelId, mode, bonusDifficulty) {
      if (mode === "division") {
        this.startDivisionPlay?.(levelId);
        return;
      }
      gameState.activeLevelId = levelId;
      gameState.playMode = mode;
      phaserGame.scene.getScenes(true).forEach((s) => {
        if (s.scene.key !== "PlayScene") {
          s.scene.stop();
        }
      });
      phaserGame.scene.start("PlayScene", { levelId, mode, bonusDifficulty });
    },
    startDivisionPlay(missionId) {
      gameState.playMode = "division";
      phaserGame.scene.getScenes(true).forEach((s) => {
        if (s.scene.key !== "DivisionPlayScene") {
          s.scene.stop();
        }
      });
      phaserGame.scene.start("DivisionPlayScene", { missionId });
    },
    openTreasureVault(tab = "missions") {
      openTreasureVault({
        initialTab: tab,
        onStartMission: (missionId) => {
          window.game?.startDivisionPlay?.(missionId);
        },
        onCoinsChanged: () => {
          const mapScene = phaserGame.scene.getScene("MapScene");
          if (mapScene && mapScene.sys.isActive()) {
            mapScene.refreshFromProfile();
          }
        }
      });
    },
    spawnBottleNow() {
      const mapScene = phaserGame.scene.getScene("MapScene");
      if (mapScene && mapScene.sys.isActive()) {
        mapScene.trySpawnMessageBottle();
      }
    },
    openInfoModal() {
      openInfoModal();
    },
    setLanguage(lang) {
      gameState.setAppLanguage(lang);
      const activeScenes = phaserGame.scene.getScenes(true);
      for (const s of activeScenes) {
        if (s instanceof TitleScene) {
          s.refreshFromProfile();
        } else if (s instanceof MapScene) {
          s.refreshFromProfile();
        } else if (s instanceof ShopScene) {
          s.scene.restart({ returnTo: "MapScene" });
        }
      }
    }
  };
})();
