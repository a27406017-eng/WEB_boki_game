"use strict";

(() => {
  const Boki = (window.Boki = window.Boki || {});
  Boki.questionBanks = Boki.questionBanks || {};
  Boki.questionBanks.beginnerJournal = [
    { question: "現金が増えた場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "借方（左）", hint: "資産が増える側を考えよう。", explanation: "現金は資産なので、増えたときは借方（左）だよ。", check: false },
    { question: "現金が減った場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "貸方（右）", hint: "資産が減る側を考えよう。", explanation: "現金は資産なので、減ったときは貸方（右）だよ。", check: false },
    { question: "商品を仕入れて仕入が増えた場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "借方（左）", hint: "費用が増える側を考えよう。", explanation: "仕入は費用なので、増えたときは借方（左）だよ。", check: false },
    { question: "商品を売って売上が増えた場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "貸方（右）", hint: "収益が増える側を考えよう。", explanation: "売上は収益なので、増えたときは貸方（右）だよ。", check: false },
    { question: "給料を支払って給料が増えた場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "借方（左）", hint: "費用の増加側を考えよう。", explanation: "給料は費用なので、増えたときは借方（左）だよ。", check: false },
    { question: "借入金が増えた場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "貸方（右）", hint: "返す義務が増える側を考えよう。", explanation: "借入金は負債なので、増えたときは貸方（右）だよ。", check: false },
    { question: "借入金を返済して借入金が減った場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "借方（左）", hint: "負債が減る側を考えよう。", explanation: "借入金は負債なので、減ったときは借方（左）だよ。", check: false },
    { question: "買掛金が増えた場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "貸方（右）", hint: "あとで支払う義務が増えるよ。", explanation: "買掛金は負債なので、増えたときは貸方（右）だよ。", check: false },
    { question: "売掛金が増えた場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "借方（左）", hint: "あとで代金を受け取る権利だよ。", explanation: "売掛金は資産なので、増えたときは借方（左）だよ。", check: false },
    { question: "純資産が増えた場合は、どちらに書く？", choices: ["借方（左）", "貸方（右）"], answer: "貸方（右）", hint: "純資産が増えるときは、決まった側に書くよ。", explanation: "純資産は貸方が定位置なので、増えたときは貸方（右）だよ。", check: false }
  ];
})();
