/**
 * ==============================================================================
 * RM TECHVERSE - Services Page Logic
 * Handles deep linking, highlight animations, and enquiry preselection dispatch.
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  handleServiceDeepLink();
});

/**
 * Checks URL hash or query params to smoothly highlight a targeted service
 */
function handleServiceDeepLink() {
  const hash = window.location.hash.replace("#", "");
  const params = new URLSearchParams(window.location.search);
  const targetId = hash || params.get("service") || params.get("highlight");

  if (!targetId) return;

  const targetCard = document.getElementById(targetId);
  if (targetCard) {
    setTimeout(() => {
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      targetCard.classList.add("animate-pulse-electric");

      // Remove intense pulse after a short duration
      setTimeout(() => {
        targetCard.classList.remove("animate-pulse-electric");
      }, 3500);
    }, 300);
  }
}
