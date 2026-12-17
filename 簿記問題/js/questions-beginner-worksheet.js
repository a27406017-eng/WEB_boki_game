"use strict";

(() => {
  const Boki = (window.Boki = window.Boki || {});
  Boki.questionBanks = Boki.questionBanks || {};
  Boki.questionBanks.beginnerWorksheet = [
    { question: "現金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・借方", hint: "現金は資産だよ。", explanation: "現金は資産なので、貸借対照表の借方に入るよ。", check: false },
    { question: "売上は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "損益計算書・貸方", hint: "売上は収益だよ。", explanation: "売上は収益なので、損益計算書の貸方に入るよ。", check: false },
    { question: "借入金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・貸方", hint: "借入金は負債だよ。", explanation: "借入金は負債なので、貸借対照表の貸方に入るよ。", check: false },
    { question: "給料は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "損益計算書・借方", hint: "給料は費用だよ。", explanation: "給料は費用なので、損益計算書の借方に入るよ。", check: false },
    { question: "売掛金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・借方", hint: "あとで代金を受け取る権利だよ。", explanation: "売掛金は資産なので、貸借対照表の借方に入るよ。", check: false },
    { question: "買掛金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・貸方", hint: "あとで支払う義務だよ。", explanation: "買掛金は負債なので、貸借対照表の貸方に入るよ。", check: false },
    { question: "受取利息は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "損益計算書・貸方", hint: "受け取った利息は収益だよ。", explanation: "受取利息は収益なので、損益計算書の貸方に入るよ。", check: false },
    { question: "支払家賃は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "損益計算書・借方", hint: "家賃は事業の費用だよ。", explanation: "支払家賃は費用なので、損益計算書の借方に入るよ。", check: false },
    { question: "備品は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・借方", hint: "長く使う財産だよ。", explanation: "備品は資産なので、貸借対照表の借方に入るよ。", check: false },
    { question: "資本金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・貸方", hint: "会社の元手は純資産だよ。", explanation: "資本金は純資産なので、貸借対照表の貸方に入るよ。", check: false }
  ];
})();
