"use strict";

(() => {
  const Boki = (window.Boki = window.Boki || {});
  Boki.questionBanks = Boki.questionBanks || {};
  Boki.questionBanks.beginnerAccount = [
    { question: "現金はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "資産", hint: "手元にある財産だよ。", explanation: "現金は会社が持っている財産なので資産だよ。", check: false },
    { question: "普通預金はどの分類？", choices: ["資産", "負債", "純資産", "費用"], answer: "資産", hint: "銀行に預けている自分のお金だよ。", explanation: "普通預金は会社の財産なので資産だよ。", check: false },
    { question: "商品はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "資産", hint: "まだ売っていない財産だよ。", explanation: "商品は売るまで会社の財産なので資産だよ。", check: false },
    { question: "売掛金はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "資産", hint: "あとで代金を受け取る権利だよ。", explanation: "売掛金は後でお金を受け取る権利なので資産だよ。", check: false },
    { question: "買掛金はどの分類？", choices: ["資産", "負債", "純資産", "収益"], answer: "負債", hint: "あとで支払う義務だよ。", explanation: "買掛金は後で支払う義務なので負債だよ。", check: false },
    { question: "借入金はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "負債", hint: "借りたお金は返す必要があるよ。", explanation: "借入金は返済義務なので負債だよ。", check: false },
    { question: "自分で出したお金はどの分類？", choices: ["収益", "負債", "純資産", "費用"], answer: "純資産", hint: "借りたお金ではなく、自分で用意したお金だよ。", explanation: "自分で出したお金は純資産にあたるよ。", check: false },
    { question: "売上はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "収益", hint: "商品を売って得たものだよ。", explanation: "売上は会社の収益だよ。", check: false },
    { question: "受取利息はどの分類？", choices: ["資産", "純資産", "収益", "費用"], answer: "収益", hint: "受け取った利息はもうけになるよ。", explanation: "受取利息は会社の収益だよ。", check: false },
    { question: "給料はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "費用", hint: "働いた人に支払うお金だよ。", explanation: "給料は事業のために使う費用だよ。", check: false }
  ];
})();
