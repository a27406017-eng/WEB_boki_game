"use strict";

(() => {
  const Boki = (window.Boki = window.Boki || {});
  Boki.questionBanks = Boki.questionBanks || {};
  Boki.questionBanks.normalWorksheet = [
    { question: "商品は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・借方", hint: "販売前の商品の残りは財産だよ。", explanation: "商品は資産なので貸借対照表の借方に入るよ。", check: false },
    { question: "仕入は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "損益計算書・借方", hint: "商品の仕入れにかかった費用だよ。", explanation: "仕入は費用なので損益計算書の借方に入るよ。", check: false },
    { question: "売掛金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・借方", hint: "あとで代金を受け取る権利だよ。", explanation: "売掛金は資産なので貸借対照表の借方に入るよ。", check: false },
    { question: "買掛金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・貸方", hint: "あとで支払う義務だよ。", explanation: "買掛金は負債なので貸借対照表の貸方に入るよ。", check: false },
    { question: "受取利息は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "損益計算書・貸方", hint: "受け取った利息は収益だよ。", explanation: "受取利息は収益なので損益計算書の貸方に入るよ。", check: false },
    { question: "給料は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "損益計算書・借方", hint: "働いた人に支払う費用だよ。", explanation: "給料は費用なので損益計算書の借方に入るよ。", check: false },
    { question: "建物は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・借方", hint: "長く使う会社の財産だよ。", explanation: "建物は資産なので貸借対照表の借方に入るよ。", check: false },
    { question: "借入金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・貸方", hint: "あとで返す義務だよ。", explanation: "借入金は負債なので貸借対照表の貸方に入るよ。", check: false },
    { question: "支払家賃は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "損益計算書・借方", hint: "事業に使った家賃は費用だよ。", explanation: "支払家賃は費用なので損益計算書の借方に入るよ。", check: false },
    { question: "資本金は精算表のどこに入る？", choices: ["損益計算書・借方", "損益計算書・貸方", "貸借対照表・借方", "貸借対照表・貸方"], answer: "貸借対照表・貸方", hint: "会社の元手は純資産だよ。", explanation: "資本金は純資産なので貸借対照表の貸方に入るよ。", check: false }
  ];
})();
