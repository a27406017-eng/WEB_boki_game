"use strict";

(() => {
  const Boki = (window.Boki = window.Boki || {});
  Boki.questionBanks = Boki.questionBanks || {};
  Boki.questionBanks.normalAccount = [
    { question: "売掛金はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "資産", hint: "あとで代金を受け取る権利だよ。", explanation: "売掛金は将来お金を受け取る権利なので資産だよ。", check: false },
    { question: "買掛金はどの分類？", choices: ["資産", "負債", "純資産", "収益"], answer: "負債", hint: "あとで代金を支払う義務だよ。", explanation: "買掛金は将来支払う義務なので負債だよ。", check: false },
    { question: "商品はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "資産", hint: "まだ売っていない商品は、会社の持ち物だよ。", explanation: "まだ売っていない商品は会社の財産なので資産だよ。", check: false },
    { question: "支払家賃はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "費用", hint: "事業のために支払ったものだよ。", explanation: "支払家賃は事業に必要な費用だよ。", check: false },
    { question: "受取利息はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "収益", hint: "受け取った利息はもうけになるよ。", explanation: "受取利息は会社の収益だよ。", check: false },
    { question: "借入金はどの分類？", choices: ["資産", "負債", "純資産", "費用"], answer: "負債", hint: "借りたお金は返す必要があるよ。", explanation: "借入金は返済する義務なので負債だよ。", check: false },
    { question: "現金はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "資産", hint: "会社が手元に持っているお金だよ。", explanation: "現金は会社が持っている財産なので資産だよ。", check: false },
    { question: "売上はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "収益", hint: "商品を売って得たものだよ。", explanation: "売上は会社の収益だよ。", check: false },
    { question: "通信費はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "費用", hint: "電話代など、事業のために使ったお金だよ。", explanation: "通信費は事業のために使った費用だよ。", check: false },
    { question: "純資産はどの分類？", choices: ["資産", "負債", "純資産", "費用"], answer: "純資産", hint: "自分で出したお金に関係する分類だよ。", explanation: "自分で出したお金などは純資産にあたるよ。", check: false }
  ];
})();
