(function () {
  const link = document.querySelector(".js-lead");
  const config = window.BG_PAY;
  if (!link || !config) return;


  link.addEventListener("click", function () {
    if (typeof window.ym === "function") {
      window.ym(config.metrika, "reachGoal", config.goalLead);
    }
  });
})();
