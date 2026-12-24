/**
 * game.js ― 画面管理、進捗保存、遊び方
 * 本編ストーリーは story.js、クイズは quiz.js が担当する。
 */
"use strict";

(() => {
  const Boki = window.Boki;
  const { chapters, chapterTitles, practiceQuizzes, tutorialLines, tutorialTips } = Boki.data;
  const challengeQuestions = Boki.challengeQuestions;
  const questionBank = Boki.questionBank;
  const { storage, DialogueEngine } = Boki;
  const $ = (id) => document.getElementById(id);

  const screens = {
    title: $("title-section"),
    story: $("window"),
    quiz: $("quizPanel"),
    ending: $("endingPanel"),
    bonusEnding: $("bonusEndingPanel"),
    tutorial: $("tutorialPanel")
  };
  let currentScreen = "title";

  function showScreen(name) {
    currentScreen = name;
    Object.entries(screens).forEach(([key, node]) => node.classList.toggle("hidden", key !== name));
    if (name === "title") updateContinueButton();
  }

  const PROGRESS_KEY = "boki.progress";
  const BONUS_UNLOCK_KEY = "boki.bonus-story-unlocked";
  const LAST_PRACTICE_QUESTION_KEY = "boki.last-practice-question";
  const CAMPAIGN_STATS_KEY = "boki.campaign-stats";
  const storedLastPracticeQuestion = storage.get(LAST_PRACTICE_QUESTION_KEY, "");
  let lastPracticeQuestion = typeof storedLastPracticeQuestion === "string" ? storedLastPracticeQuestion : "";
  const storedCampaignStats = storage.get(CAMPAIGN_STATS_KEY, null);
  let campaignStats = storedCampaignStats &&
    Number.isSafeInteger(storedCampaignStats.attempted) &&
    Number.isSafeInteger(storedCampaignStats.correct) &&
    storedCampaignStats.attempted >= 0 &&
    storedCampaignStats.correct >= 0 &&
    storedCampaignStats.correct <= storedCampaignStats.attempted
    ? { attempted: storedCampaignStats.attempted, correct: storedCampaignStats.correct }
    : { attempted: 0, correct: 0 };
  const progress = {
    load() {
      const data = storage.get(PROGRESS_KEY, null);
      const chapter = data && data.chapter;
      return Number.isInteger(chapter) && chapter >= 0 && chapter < chapters.length ? chapter : null;
    },
    save(chapter) {
      storage.set(PROGRESS_KEY, { chapter });
    }
  };

  function updateContinueButton() {
    const button = $("start-or-continue-btn");
    const note = $("continue-note");
    const chapter = progress.load();
    const canContinue = chapter !== null && chapter > 0;
    button.textContent = canContinue ? "続きから" : "始める";
    if (note) note.classList.toggle("hidden", !canContinue);
    if (canContinue && note) {
      note.textContent = `メモ：${chapterTitles[chapter]}`;
    }
  }

  let story;
  let quiz;
  let tutorial;

  function goHome() {
    if (story) story.engine.stop();
    if (tutorial) tutorial.engine.stop();
    $("challengeMode").classList.add("hidden");
    $("challengeSetup").classList.add("hidden");
    $("chapterMenu").classList.add("hidden");
    $("menu-btn").setAttribute("aria-expanded", "false");
    showScreen("title");
  }

  function makeChallengeQuestions(questionCount, source) {
    const selected = [];
    let previous = lastPracticeQuestion;
    while (selected.length < questionCount) {
      const candidates = source.filter((question) => question.question !== previous);
      const available = candidates.length > 0 ? candidates : source;
      const question = available[Math.floor(Math.random() * available.length)];
      selected.push(question);
      previous = question.question;
    }
    return selected;
  }

  function isBonusStoryUnlocked() {
    return storage.get(BONUS_UNLOCK_KEY, false) === true;
  }

  function getPracticeQuestions(mode, type) {
    return questionBank.get(mode, type);
  }

  function getModeLabel(mode) {
    return {
      beginner: "初心者向け",
      normal: "ノーマルモード",
      hard: "ハードモード"
    }[mode];
  }

  function resetCampaignStats() {
    campaignStats = { attempted: 0, correct: 0 };
    storage.set(CAMPAIGN_STATS_KEY, campaignStats);
  }

  quiz = Boki.createQuiz({
    showScreen,
    goHome,
    stopStory: () => story && story.engine.stop(),
    onPracticeQuestionShown: (question) => {
      lastPracticeQuestion = question.question;
      storage.set(LAST_PRACTICE_QUESTION_KEY, lastPracticeQuestion);
    },
    onChapterQuestionAnswered: (isCorrect) => {
      campaignStats.attempted += 1;
      if (isCorrect) campaignStats.correct += 1;
      storage.set(CAMPAIGN_STATS_KEY, campaignStats);
    },
    onFinalChapterPassed: () => {
      storage.set(BONUS_UNLOCK_KEY, true);
      const accuracy = Math.round((campaignStats.correct / campaignStats.attempted) * 100);
      $("endingScore").textContent =
        `回答数：${campaignStats.attempted}問　正解数：${campaignStats.correct}問`;
      $("endingAccuracy").textContent = `正解率：${accuracy}%`;
      showScreen("ending");
    }
  });
  story = Boki.createStory({
    showScreen,
    goHome,
    saveProgress: progress.save,
    startQuiz: (chapterNo) => quiz.start(chapterNo)
  });
  quiz.setStory(story);

  tutorial = (() => {
    const choicesEl = $("tutorialChoices");
    const feedback = $("tutorialFeedback");
    const guide = $("tutorialGuide");
    const closeBtn = $("tutorialCloseBtn");
    let answered = false;
    let mode = "tutorial";

    const engine = new DialogueEngine({
      nameEl: $("tutorialName"),
      textEl: $("tutorialText"),
      speedBtn: $("tutorialSpeedBtn"),
      pauseBtn: $("tutorialPauseBtn"),
      autoAdvanceAtEnd: false,
      canAdvance: (line) => !line.quiz || answered,
      onShow: renderLine,
      onLineDone: (line, isLast) => {
        if (isLast && !line.quiz) {
          if (mode === "tutorial") showChoice();
          else showTipsEnd();
        }
      },
      onEnd: () => {
        if (mode === "tutorial") showChoice();
        else showTipsEnd();
      }
    });

    function renderLine(line) {
      answered = false;
      $("tutorialPanel").classList.toggle("show-tutorial-account-image", line.visual === "simple-accounts");
      feedback.textContent = "";
      choicesEl.replaceChildren();
      choicesEl.classList.toggle("hidden", !line.quiz);
      guide.textContent = line.quiz ? "答えを選んでね" : "画面をクリックして進む";
      if (!line.quiz) return;

      line.quiz.choices.forEach((choice, choiceIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice;
        button.addEventListener("click", (event) => {
          event.stopPropagation();
          if (choiceIndex === line.quiz.answer) {
            answered = true;
            feedback.textContent = line.quiz.explain;
            guide.textContent = "画面をクリックして続ける";
          } else {
            feedback.textContent = `ヒント：${line.quiz.hint}`;
            guide.textContent = "もう一度答えを選んでね";
          }
        });
        choicesEl.appendChild(button);
      });
    }

    function showEnd() {
      guide.textContent = "体験終了！ホームに戻ってゲームを始めよう";
      closeBtn.classList.remove("hidden");
    }

    function showChoice() {
      feedback.textContent = "";
      guide.textContent = "「見る」か「見ない」を選んでね";
      closeBtn.classList.add("hidden");
      choicesEl.replaceChildren();

      const viewButton = document.createElement("button");
      viewButton.type = "button";
      viewButton.textContent = "見る";
      viewButton.addEventListener("click", (event) => {
        event.stopPropagation();
        mode = "tips";
        feedback.textContent = "";
        guide.textContent = "画面をクリックして進む";
        choicesEl.replaceChildren();
        choicesEl.classList.add("hidden");
        engine.start(tutorialTips, { speed: 0 });
      });

      const skipButton = document.createElement("button");
      skipButton.type = "button";
      skipButton.textContent = "見ない";
      skipButton.addEventListener("click", (event) => {
        event.stopPropagation();
        goHome();
      });

      choicesEl.replaceChildren(viewButton, skipButton);
      choicesEl.classList.remove("hidden");
    }

    function showTipsEnd() {
      choicesEl.replaceChildren();
      choicesEl.classList.add("hidden");
      feedback.textContent = "";
      guide.textContent = "コツの説明が終わりました";
      showEnd();
    }

    function open() {
      showScreen("tutorial");
      closeBtn.classList.add("hidden");
      mode = "tutorial";
      feedback.textContent = "";
      choicesEl.classList.add("hidden");
      engine.start(tutorialLines, { speed: 0 });
    }

    $("tutorialWindow").addEventListener("click", () => engine.advance());
    closeBtn.addEventListener("click", goHome);
    return { engine, open };
  })();

  Boki.game = {
    startNew: () => {
      resetCampaignStats();
      quiz.resetCombo();
      story.open(0);
    },
    startOrContinue: () => {
      const chapter = progress.load();
      if (chapter !== null && chapter > 0) {
        Boki.game.continueGame();
      } else {
        Boki.game.startNew();
      }
    },
    startPractice: (questionCount, mode, type) => {
      quiz.resetCombo();
      const availableQuestions = getPracticeQuestions(mode, type);
      if (availableQuestions.length === 0) {
        $("challengeModeError").textContent = "この種類の問題は、まだありません。";
        $("challengeMode").classList.remove("hidden");
        return;
      }
      const questions = makeChallengeQuestions(questionCount, availableQuestions);
      const typeLabels = {
        journal: "仕訳",
        account: "勘定科目の分類",
        worksheet: "精算表",
        ledger: "帳簿・試算表"
      };
      quiz.start(-1, questions, true, `${getModeLabel(mode)}・${typeLabels[type]}`);
    },
    continueGame: () => {
      quiz.resetCombo();
      story.open(progress.load() ?? 0);
    },
    openChapter: (n) => {
      if (n === 0) resetCampaignStats();
      quiz.resetCombo();
      story.open(n);
    },
    openBonusStory: () => {
      if (isBonusStoryUnlocked()) story.openBonus();
    },
    isBonusStoryUnlocked,
    openTutorial: tutorial.open,
    goHome,
    advance() {
      if (currentScreen === "story") story.engine.advance();
      else if (currentScreen === "tutorial") tutorial.engine.advance();
    },
    pickQuizChoice: quiz.pick,
    get screen() {
      return currentScreen;
    }
  };

  showScreen("title");
})();
