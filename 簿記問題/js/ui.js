/**
 * ui.js ― 画面まわりの配線
 *   ・タイトルのボタン / チャプターメニュー / 勘定科目一覧モーダル
 *   ・効果音のON/OFF
 *   ・キーボード操作 (Enter・Space・Esc・数字キー)
 *   ・コピー防止
 * ゲームの進行そのものは game.js が担当する。
 */
"use strict";

(() => {
  const { game, data, sound, storage } = window.Boki;
  const $ = (id) => document.getElementById(id);

  // ===== タイトル画面のボタン =====
  $("start-or-continue-btn").addEventListener("click", game.startOrContinue);
  const challengeSetup = $("challengeSetup");
  const challengeMode = $("challengeMode");
  const challengeSetupForm = $("challengeSetupForm");
  const challengeQuestionCount = $("challengeQuestionCount");
  const challengeSetupError = $("challengeSetupError");
  const challengeModeError = $("challengeModeError");
  const challengeSelectionSummary = $("challengeSelectionSummary");
  let selectedChallengeMode = null;
  let selectedChallengeType = null;

  function normalizeDigits(value) {
    return value.replace(/[０-９]/g, (digit) =>
      String.fromCharCode(digit.charCodeAt(0) - "０".charCodeAt(0) + "0".charCodeAt(0))
    );
  }

  function validateChallengeCount(value) {
    const normalized = normalizeDigits(value.trim());
    const withoutLeadingZeros = normalized.replace(/^0+(?=\d)/, "");
    if (withoutLeadingZeros === "0") return "0問は選べません。1〜30の数字を入力してください。";
    if (/^\d+$/.test(withoutLeadingZeros) && Number(withoutLeadingZeros) > 30) {
      return "30問までです。1〜30の数字を入力してください。";
    }
    if (!/^[1-9]\d*$/.test(withoutLeadingZeros) || Number(withoutLeadingZeros) > 30) {
      return "1〜30の数字を入力してください。";
    }
    return "";
  }

  $("practice-btn").addEventListener("click", () => {
    challengeModeError.textContent = "";
    challengeMode.classList.remove("hidden");
  });
  function openChallengeSetup(mode, type) {
    selectedChallengeMode = mode;
    selectedChallengeType = type;
    challengeModeError.textContent = "";
    challengeSetupError.textContent = "";
    challengeQuestionCount.value = "";
    challengeQuestionCount.removeAttribute("aria-invalid");
    const modeLabels = {
      beginner: "初心者向け",
      normal: "ノーマルモード",
      hard: "ハードモード"
    };
    const typeLabels = {
      journal: "仕訳",
      account: "勘定科目の分類",
      ledger: "帳簿・試算表"
    };
    $("challengeSetupTitle").textContent = "何問解きますか？";
    challengeSelectionSummary.textContent = `${modeLabels[mode]}・${typeLabels[type]}`;
    challengeMode.classList.add("hidden");
    challengeSetup.classList.remove("hidden");
    challengeQuestionCount.focus();
  }
  challengeMode.querySelectorAll("[data-challenge-mode][data-challenge-type]").forEach((button) => {
    button.addEventListener("click", () => {
      openChallengeSetup(button.dataset.challengeMode, button.dataset.challengeType);
    });
  });
  $("challengeModeHomeButton").addEventListener("click", game.goHome);
  $("challengeModeBackButton").addEventListener("click", () => {
    challengeSetup.classList.add("hidden");
    challengeMode.classList.remove("hidden");
  });
  $("challengeHomeButton").addEventListener("click", game.goHome);
  challengeQuestionCount.addEventListener("input", () => {
    challengeSetupError.textContent = "";
    challengeQuestionCount.removeAttribute("aria-invalid");
  });
  challengeSetupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = validateChallengeCount(challengeQuestionCount.value);
    if (error) {
      challengeSetupError.textContent = error;
      challengeQuestionCount.setAttribute("aria-invalid", "true");
      challengeQuestionCount.focus();
      return;
    }
    const count = Number(normalizeDigits(challengeQuestionCount.value.trim()).replace(/^0+(?=\d)/, ""));
    challengeSetup.classList.add("hidden");
    game.startPractice(count, selectedChallengeMode, selectedChallengeType);
  });
  $("how-to-play-btn").addEventListener("click", game.openTutorial);
  $("endingBonusButton").addEventListener("click", game.openBonusStory);
  $("endingHomeButton").addEventListener("click", game.goHome);
  $("bonusEndingHomeButton").addEventListener("click", game.goHome);

  // ===== チャプターメニュー =====
  const menu = $("chapterMenu");
  const menuBtn = $("menu-btn");
  let bonusStoryButton;

  function openMenu() {
    if (bonusStoryButton) {
      bonusStoryButton.classList.toggle("hidden", !game.isBonusStoryUnlocked());
    }
    menu.classList.remove("hidden");
    menuBtn.setAttribute("aria-expanded", "true");
    $("closeBtn").focus();
  }

  function closeMenu() {
    menu.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.focus();
  }

  // 章ボタンを押すと、その中にチャプター一覧が開く
  function buildChapterList() {
    data.chapterGroups.forEach((chapterGroup, groupIndex) => {
      const group = document.createElement("div");
      group.className = "chapter-group";

      const rootButton = document.createElement("button");
      rootButton.type = "button";
      rootButton.textContent = chapterGroup.title;
      rootButton.setAttribute("aria-expanded", "false");
      rootButton.setAttribute("aria-controls", `chapterSubList${groupIndex}`);

      const subList = document.createElement("div");
      subList.id = `chapterSubList${groupIndex}`;
      subList.className = "chapter-sub-list hidden";

      rootButton.addEventListener("click", () => {
        const isExpanded = rootButton.getAttribute("aria-expanded") === "true";
        rootButton.setAttribute("aria-expanded", String(!isExpanded));
        subList.classList.toggle("hidden", isExpanded);
      });

      data.chapterTitles.slice(chapterGroup.start, chapterGroup.end).forEach((title, offset) => {
        const chapterNo = chapterGroup.start + offset;
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = title;
        button.addEventListener("click", () => {
          game.openChapter(chapterNo);
          closeMenu();
        });
        subList.appendChild(button);
      });

      if (groupIndex === data.chapterGroups.length - 1) {
        bonusStoryButton = document.createElement("button");
        bonusStoryButton.type = "button";
        bonusStoryButton.textContent = "おまけストーリー";
        bonusStoryButton.classList.add("hidden");
        bonusStoryButton.addEventListener("click", () => {
          game.openBonusStory();
          closeMenu();
        });
        subList.appendChild(bonusStoryButton);
      }

      group.append(rootButton, subList);
      $("chapterList").appendChild(group);
    });
  }

  menuBtn.addEventListener("click", openMenu);
  $("closeBtn").addEventListener("click", closeMenu);
  $("homeBtn").addEventListener("click", () => {
    game.goHome();
    closeMenu();
  });
  buildChapterList();

  // ===== 勘定科目一覧モーダル =====
  const chartModal = $("chartModal");

  function openChart() {
    chartModal.classList.remove("hidden");
    $("chartCloseBtn").focus();
  }

  function closeChart() {
    chartModal.classList.add("hidden");
    $("chart").focus();
  }

  $("chart").addEventListener("click", openChart);
  $("chartCloseBtn").addEventListener("click", closeChart);

  // ===== 効果音のON/OFF (設定は保存される) =====
  const SOUND_KEY = "boki.muted";
  const soundBtn = $("sound-btn");

  function renderSoundButton() {
    const muted = sound.muted;
    soundBtn.dataset.muted = String(muted);
    soundBtn.setAttribute("aria-pressed", String(muted));
    soundBtn.setAttribute("aria-label", muted ? "効果音をオンにする" : "効果音をオフにする");
  }

  const muted = storage.get(SOUND_KEY, false);
  sound.setMuted(muted);
  renderSoundButton();
  soundBtn.addEventListener("click", () => {
    sound.setMuted(!sound.muted);
    storage.set(SOUND_KEY, sound.muted);
    renderSoundButton();
  });

  // ===== キーボード操作 =====
  const isOpen = (element) => !element.classList.contains("hidden");

  document.addEventListener("keydown", (event) => {
    // Esc: 開いているものを閉じる (モーダル → メニューの順)
    if (event.key === "Escape") {
      if (isOpen(chartModal)) closeChart();
      else if (isOpen(menu)) closeMenu();
      return;
    }

    // メニューやモーダルが開いている間は、裏のゲームを進めない
    if (isOpen(menu) || isOpen(chartModal)) return;

    // クイズ: 数字キー 1〜9 で上から順に選択
    if (game.screen === "quiz" && /^[1-9]$/.test(event.key)) {
      game.pickQuizChoice(Number(event.key) - 1);
      return;
    }

    // ストーリー・遊び方: Enter / Space で進む (ボタンにフォーカス中は通常のクリック動作を優先)
    if ((event.key === "Enter" || event.key === " ") &&
        !(event.target instanceof HTMLButtonElement) &&
        (game.screen === "story" || game.screen === "tutorial")) {
      event.preventDefault();
      game.advance();
    }
  });

  // ===== コピー防止 =====
  ["contextmenu", "copy", "cut", "selectstart"].forEach((type) => {
    document.addEventListener(type, (event) => event.preventDefault());
  });

  const BLOCKED_SHORTCUT_KEYS = ["c", "x", "a", "s", "u"];
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && BLOCKED_SHORTCUT_KEYS.includes(event.key.toLowerCase())) {
      event.preventDefault();
    }
  });
})();
