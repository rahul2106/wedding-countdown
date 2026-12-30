// All event countdowns use midnight India time (IST, UTC+05:30).
const timers = [...document.querySelectorAll(".timer[data-target]")];
function updateTimer(timer) {
  const target = new Date(timer.dataset.target).getTime();
  const total = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const values = {days:Math.floor(total/86400),hours:Math.floor((total%86400)/3600),minutes:Math.floor((total%3600)/60),seconds:total%60};
  Object.entries(values).forEach(([unit,value]) => {
    const field = timer.querySelector('[data-unit="'+unit+'"]');
    if (field) field.textContent = unit === "days" ? String(value) : String(value).padStart(2,"0");
  });
}
function updateAllTimers(){timers.forEach(updateTimer)}
updateAllTimers();
setInterval(updateAllTimers,1000);

// Accessible mobile navigation.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.textContent = isOpen ? "×" : "☰";
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.setAttribute("aria-label","Open navigation");
    menuButton.textContent = "☰";
  }));
}
