// Both milestones use midnight India time (IST, UTC+05:30).
const countdowns = [...document.querySelectorAll(".countdown[data-target]")];
function updateCountdown(element) {
  const target = new Date(element.dataset.target).getTime();
  const remaining = target - Date.now();
  const total = Math.max(0, Math.floor(remaining / 1000));
  const values = {days:Math.floor(total/86400),hours:Math.floor((total%86400)/3600),minutes:Math.floor((total%3600)/60),seconds:total%60};
  Object.entries(values).forEach(([unit,value]) => {
    const field = element.querySelector('[data-unit="'+unit+'"]');
    if (field) field.textContent = unit === "days" ? String(value) : String(value).padStart(2,"0");
  });
}
function updateAllCountdowns(){countdowns.forEach(updateCountdown)}
updateAllCountdowns();
setInterval(updateAllCountdowns,1000);

// Reveal each invitation as it enters the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, {threshold:0.2});
  revealItems.forEach((item) => observer.observe(item));
} else { revealItems.forEach((item) => item.classList.add("visible")); }