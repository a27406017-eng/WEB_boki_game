"use strict";

(() => {
  const Boki = (window.Boki = window.Boki || {});
  Boki.questionBanks = Boki.questionBanks || {};
  Boki.questionBanks.hardAccount = [
    { question: "当座預金はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "資産", hint: "銀行に預けてある会社のお金だよ。", explanation: "当座預金は会社の財産なので資産だよ。", check: false },
    { question: "借入金はどの分類？", choices: ["資産", "負債", "純資産", "収益"], answer: "負債", hint: "借りたお金は返さなければならないよ。", explanation: "借入金は返済する義務なので負債だよ。", check: false },
    { question: "売掛金はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "資産", hint: "あとで代金を受け取る権利だよ。", explanation: "売掛金は将来お金を受け取る権利なので資産だよ。", check: false },
    { question: "買掛金はどの分類？", choices: ["資産", "負債", "純資産", "費用"], answer: "負債", hint: "あとで代金を支払う義務だよ。", explanation: "買掛金は将来支払う義務なので負債だよ。", check: false },
    { question: "仕入はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "費用", hint: "商品を仕入れるために使ったものだよ。", explanation: "仕入は費用として記録するよ。", check: false },
    { question: "受取利息はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "収益", hint: "銀行から受け取る利息だよ。", explanation: "受取利息は会社の収益だよ。", check: false },
    { question: "普通預金はどの分類？", choices: ["資産", "負債", "純資産", "費用"], answer: "資産", hint: "銀行に預けている自分のお金だよ。", explanation: "普通預金は会社の財産なので資産だよ。", check: false },
    { question: "支払家賃はどの分類？", choices: ["資産", "負債", "収益", "費用"], answer: "費用", hint: "お店の家賃として支払うものだよ。", explanation: "支払家賃は事業のために使った費用だよ。", check: false },
    { question: "現金はどの分類？", choices: ["資産", "負債", "収益", "純資産"], answer: "資産", hint: "会社が手元に持っているお金だよ。", explanation: "現金は会社が持っている財産なので資産だよ。", check: false },
    { question: "自分で出した元手はどの分類？", choices: ["資産", "負債", "純資産", "費用"], answer: "純資産", hint: "借りたお金ではなく、自分で用意したお金だよ。", explanation: "自分で出した元手は純資産にあたるよ。", check: false }
  ];
})();
