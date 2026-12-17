/**
 * quiz.js ― クイズの進行と回答分岐
 */
"use strict";

(() => {
  const Boki = window.Boki;
  const { quizzes, practiceQuizzes, PASS_CORRECT } = Boki.data;
  const $ = (id) => document.getElementById(id);

  Boki.createQuiz = ({
    showScreen,
    goHome,
    stopStory,
    onPracticeQuestionShown = () => { },
    onChapterQuestionAnswered = () => { },
    onFinalChapterPassed = () => { }
  }) => {
    const el = {
      progress: $("quizProgress"),
      combo: $("quizCombo"),
      question: $("quizQuestion"),
      choices: $("quizChoices"),
      result: $("quizResult"),
      hintBtn: $("quizHintButton"),
      hint: $("quizHint"),
      nextBtn: $("nextChapterBtn")
    };
    let chapterNo = 0;
    let questions = [];
    let questionPool = [];
    let index = 0;
    let correct = 0;
    let comboCount = 0;
    let answered = false;
    let standalone = false;
    let standaloneLabel = "";
    let failureBranch = false;
    let story = null;

    const passLine = () => Math.min(PASS_CORRECT, questions.length);

    function getFirstHint(question) {
      const answerSide = question.answer.startsWith("借方") ? "借方" :
        question.answer.startsWith("貸方") ? "貸方" : "";
      if (question.hint.includes(question.answer) ||
        (answerSide && question.hint.includes(answerSide))) {
        return "問題文の状況を整理し、何について聞かれているか考えよう。";
      }
      return question.hint;
    }

    function setStory(storyApi) {
      story = storyApi;
    }

    function shuffle(array) {
      const copy = [...array];
      for (let n = copy.length - 1; n > 0; n -= 1) {
        const m = Math.floor(Math.random() * (n + 1));
        [copy[n], copy[m]] = [copy[m], copy[n]];
      }
      return copy;
    }

    function getChoicePresentation(question) {
      const journalChoices = question.choices.filter((choice) =>
        choice.startsWith("借方") || choice.startsWith("貸方")
      );
      const isJournalQuestion = journalChoices.some((choice) => choice.startsWith("借方")) &&
        journalChoices.some((choice) => choice.startsWith("貸方"));
      if (standalone && question.choices.length === 2 && isJournalQuestion) {
        const choices = [...question.choices].sort((left, right) =>
          Number(left.startsWith("貸方")) - Number(right.startsWith("貸方"))
        );
        return { choices, isJournalQuestion: true };
      }
      if (standalone) return { choices: question.choices, isJournalQuestion: false };
      return { choices: question.choices, isJournalQuestion };
    }

    function start(n, questionSet = quizzes[n], isStandalone = false, resultLabel = "") {
      stopStory();
      chapterNo = n;
      questionPool = questionSet;
      standalone = isStandalone;
      standaloneLabel = resultLabel;
      questions = selectQuestions();
      index = 0;
      correct = 0;
      failureBranch = false;
      $("quizPanel").dataset.chapter = String(n);
      $("quizPanel").classList.toggle("practice-quiz", standalone);
      window.resetDopamineEffect();
      showScreen("quiz");
      showQuestion();
    }

    function selectQuestions() {
      if (!standalone && chapterNo === 3 && questionPool.length > 3) {
        return shuffle(questionPool).slice(0, 3);
      }
      return questionPool;
    }

    function showQuestion() {
      const current = questions[index];
      if (standalone) onPracticeQuestionShown(current);
      answered = false;
      failureBranch = false;
      $("quizPanel").classList.remove("quiz-failure-branch");
      el.progress.textContent = `第${index + 1}問 / ${questions.length}問　正解数：${correct}問`;
      el.combo.textContent = comboCount >= 2 ? `連続×${comboCount}` : "";
      el.combo.classList.toggle("is-visible", comboCount >= 2);
      el.question.textContent = `「${current.question}」`;
      el.result.textContent = "";
      el.hint.textContent = "";
      el.hintBtn.classList.remove("hidden");
      el.nextBtn.classList.add("hidden");

      const { choices, isJournalQuestion } = getChoicePresentation(current);
      el.choices.classList.toggle("journal-choices", isJournalQuestion);
      const displayedChoices = isJournalQuestion || chapterNo === 9 ? choices : shuffle(choices);
      el.choices.replaceChildren(...displayedChoices.map((choice) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice;
        button.dataset.value = choice;
        if (choice.startsWith("借方")) button.classList.add("choice-debit");
        if (choice.startsWith("貸方")) button.classList.add("choice-credit");
        button.addEventListener("click", () => answer(button));
        return button;
      }));
    }

    function answer(chosenButton) {
      if (answered) return;
      answered = true;
      const current = questions[index];
      const isCorrect = chosenButton.dataset.value === current.answer;
      if (isCorrect) {
        correct += 1;
        comboCount += 1;
      } else {
        comboCount = 0;
      }
      if (!standalone) onChapterQuestionAnswered(isCorrect);

      el.choices.querySelectorAll("button").forEach((button) => {
        button.disabled = true;
        if (button.dataset.value === current.answer) button.classList.add("is-correct");
        else if (button === chosenButton) button.classList.add("is-wrong");
      });
      if (isCorrect) window.triggerSuccessDopamineEffect(comboCount, chosenButton);
      else window.triggerIncorrectEffect(chosenButton);

      el.combo.textContent = comboCount >= 2 ? `連続×${comboCount}` : "";
      el.combo.classList.toggle("is-visible", comboCount >= 2);
      const feedback = `${isCorrect ? "○ 正解" : "× 不正解"}　${current.explanation}`;
      el.hint.textContent = "";
      el.hintBtn.classList.add("hidden");

      index += 1;
      failureBranch = false;
      if (!isCorrect) {
        $("quizPanel").classList.add("quiz-failure-branch");
        el.result.textContent = current.explanation;
      } else if (index < questions.length) {
        el.result.textContent =
          ` \n${feedback}`;
      }

      if (index < questions.length) {
        el.nextBtn.textContent = "次の問題へ";
      } else {
        const passed = correct >= passLine();
        el.progress.textContent = `結果：${correct} / ${questions.length}問 正解`;
        el.result.textContent = standalone ? `${standaloneLabel}　${questions.length}問中${correct}問正解` : `${feedback}\n${passed ? `${passLine()}問以上正解しました。次へ進めます。` :
          `次へ進むには、${passLine()}問以上正解する必要があります。`
          }`;
        el.nextBtn.textContent = standalone ? "ホームへ戻る" :
          passed ? (chapterNo === 4 ? "第2章へ進む" : chapterNo === Boki.data.chapters.length - 1 ? "ホームへ戻る" : `チャプター${chapterNo + 2}へ`) :
            "もう一度挑戦";
      }
      el.nextBtn.classList.remove("hidden");
      el.nextBtn.focus();
    }

    el.hintBtn.addEventListener("click", () => {
      el.hint.textContent = `ヒント：${getFirstHint(questions[index])}`;
    });

    el.nextBtn.addEventListener("click", () => {
      if (failureBranch) {
        showQuestion();
      } else if (index < questions.length) {
        showQuestion();
      } else if (standalone) {
        goHome();
      } else if (correct < passLine()) {
        questions = selectQuestions();
        index = 0;
        correct = 0;
        showQuestion();
      } else if (chapterNo < Boki.data.chapters.length - 1) {
        story.open(chapterNo + 1);
      } else {
        onFinalChapterPassed({ correct, total: questions.length });
      }
    });

    function pick(n) {
      const button = el.choices.children[n];
      if (button) button.click();
    }

    function resetCombo() {
      comboCount = 0;
    }

    return { start, pick, resetCombo, setStory };
  };
})();
