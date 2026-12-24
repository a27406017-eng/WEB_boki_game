/**
 * story.js ― 本編ストーリーの進行
 */
"use strict";

(() => {
  const Boki = window.Boki;
  const { chapters, quizzes, bonusStory } = Boki.data;
  const { DialogueEngine } = Boki;
  const $ = (id) => document.getElementById(id);

  Boki.createStory = ({ showScreen, goHome, saveProgress, startQuiz }) => {
    const skipBtn = $("skipStoryBtn");
    const chartBtn = $("chartBtn");
    let chapterNo = 0;
    let bonusStoryActive = false;

    const engine = new DialogueEngine({
      nameEl: $("name"),
      textEl: $("text"),
      speakerEls: [$("window")],
      speedBtn: $("speedBtn"),
      pauseBtn: $("pauseBtn"),
      onShow: (line) => {
        const windowEl = $("window");
        const isChapter7 = chapterNo === 6;
        const isChapter8 = chapterNo === 7;
        windowEl.classList.toggle("has-chapter-7-office", isChapter7);
        windowEl.classList.toggle("has-counterparty", isChapter7 && line.name === "取引先の人");
        windowEl.classList.toggle("has-bank-office", isChapter8);
        windowEl.classList.toggle("has-banker", isChapter8 && line.name === "銀行員");
        windowEl.classList.toggle("has-trial-balance", line.visual === "trial-balance");
        if (line.visual === "trial-balance") {
          windowEl.classList.remove("has-balance-sheet", "has-simple-accounts", "has-accounting-period", "has-debit-credit", "has-journal-book", "has-general-ledger");
        } else if (line.visual === "term") {
          windowEl.classList.remove("has-balance-sheet", "has-simple-accounts", "has-debit-credit", "has-journal-book", "has-general-ledger");
          windowEl.classList.add("has-accounting-period");
        } else if (line.visual === "debit-credit") {
          windowEl.classList.remove("has-balance-sheet", "has-simple-accounts", "has-accounting-period", "has-journal-book", "has-general-ledger");
          windowEl.classList.add("has-debit-credit");
        } else if (line.visual === "journal-book") {
          windowEl.classList.remove("has-balance-sheet", "has-simple-accounts", "has-accounting-period", "has-debit-credit", "has-general-ledger");
          windowEl.classList.add("has-journal-book");
        } else if (line.visual === "general-ledger") {
          windowEl.classList.remove("has-balance-sheet", "has-simple-accounts", "has-accounting-period", "has-debit-credit", "has-journal-book");
          windowEl.classList.add("has-general-ledger");
        } else if (line.visual === "none") {
          windowEl.classList.remove("has-balance-sheet", "has-simple-accounts", "has-accounting-period", "has-debit-credit", "has-journal-book", "has-general-ledger");
        } else if (
          !line.visual &&
          (windowEl.classList.contains("has-accounting-period") ||
            (chapterNo === 3 && windowEl.classList.contains("has-simple-accounts")) ||
            windowEl.classList.contains("has-journal-book") ||
            windowEl.classList.contains("has-general-ledger"))
        ) {
          return;
        } else {
          windowEl.classList.toggle("has-balance-sheet", line.visual === "balance-sheet");
          windowEl.classList.toggle("has-simple-accounts", line.visual === "simple-accounts");
          windowEl.classList.remove("has-accounting-period", "has-debit-credit");
        }
      },
      onEnd: finishChapter
    });

    function clearStoryVisuals() {
      $("window").classList.remove(
        "has-balance-sheet",
        "has-simple-accounts",
        "has-account-reference",
        "has-accounting-period",
        "has-debit-credit",
        "has-journal-book",
        "has-general-ledger",
        "has-trial-balance",
        "has-chapter-7-office",
        "has-counterparty",
        "has-bank-office",
        "has-banker"
      );
      chartBtn.setAttribute("aria-pressed", "false");
    }

    function open(n) {
      bonusStoryActive = false;
      chapterNo = n;
      saveProgress(n);
      clearStoryVisuals();
      skipBtn.classList.toggle("hidden", !quizzes[n]);
      if (!chapters[n] || chapters[n].length === 0) {
        if (quizzes[n]) {
          startQuiz(n);
        } else {
          goHome();
        }
        return;
      }
      showScreen("story");
      engine.start(chapters[n]);
    }

    function openBonus() {
      bonusStoryActive = true;
      chapterNo = -1;
      clearStoryVisuals();
      skipBtn.classList.add("hidden");
      showScreen("story");
      engine.start(bonusStory);
    }

    function finishChapter() {
      if (bonusStoryActive) {
        bonusStoryActive = false;
        showScreen("bonusEnding");
        return;
      }
      if (quizzes[chapterNo]) {
        clearChapter7Visuals();
        startQuiz(chapterNo);
      } else if (chapterNo < chapters.length - 1) {
        open(chapterNo + 1);
      } else {
        goHome();
      }
    }

    function skipToQuiz() {
      if (quizzes[chapterNo]) {
        clearChapter7Visuals();
        startQuiz(chapterNo);
      }
    }

    function clearChapter7Visuals() {
      $("window").classList.remove(
        "has-chapter-7-office",
        "has-counterparty",
        "has-bank-office",
        "has-banker"
      );
    }

    $("window").addEventListener("click", () => engine.advance());
    chartBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = $("window").classList.toggle("has-account-reference");
      chartBtn.setAttribute("aria-pressed", String(isOpen));
    });
    skipBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      skipToQuiz();
    });

    return { engine, open, openBonus };
  };
})();
