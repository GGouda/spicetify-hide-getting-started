(function hideGettingStarted() {
  const api = Spicetify?.Platform?.LocalStorageAPI;
  if (!api) return setTimeout(hideGettingStarted, 300);
  const completedAt = api.getItem("onboarding-checklist-completed-at");
  if (typeof completedAt !== "number" || Date.now() - completedAt <= 36e5) {
    api.setItem("onboarding-checklist-completed-at", 1);
  }
})();
