"use strict";

(() => {
  const Boki = (window.Boki = window.Boki || {});
  const banks = Boki.questionBanks || {};
  const entries = {
    "beginner:journal": banks.beginnerJournal || [],
    "beginner:account": banks.beginnerAccount || [],
    "beginner:worksheet": banks.beginnerWorksheet || [],
    "beginner:ledger": banks.beginnerLedger || [],
    "normal:journal": banks.normalJournal || [],
    "normal:account": banks.normalAccount || [],
    "normal:worksheet": banks.normalWorksheet || [],
    "normal:ledger": banks.normalLedger || [],
    "hard:journal": banks.hardJournal || [],
    "hard:account": banks.hardAccount || [],
    "hard:worksheet": banks.hardWorksheet || [],
    "hard:ledger": banks.hardLedger || []
  };
  Boki.questionBank = {
    get(mode, type) {
      return entries[`${mode}:${type}`] || [];
    }
  };
})();
