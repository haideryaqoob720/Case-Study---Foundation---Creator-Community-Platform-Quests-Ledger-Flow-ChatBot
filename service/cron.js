var cron = require("node-cron");
const LedgerController = require("../controller/LedgerController");
const _ref = process.env.REFERENCE_PUBLIC_SOURCE;
const REFERENCE_PUBLIC_SOURCE =
  _ref === undefined || _ref === ""
    ? true
    : _ref !== "false" && _ref !== "0";

module.exports = cronIntialize = () => {
  if (REFERENCE_PUBLIC_SOURCE) {
    console.log(
      "[reference] Cron jobs are not registered. Set REFERENCE_PUBLIC_SOURCE=false in your deployment environment to enable them."
    );
    return;
  }

  // */1 * * * * * -- Run At every 2 second
  // 0 10 * * 5  ---  Run every Friday at 10 AM
  // 0 10 * * 1  ---  Run every Monday at 10 AM

  cron.schedule("0 10 * * 5", () => {
    LedgerController.getLstActAndEmailForAllUsers();
  });

  cron.schedule("0 0 1 * *", () => {
    LedgerController.deleteGuestOver30Days();
  });
};
