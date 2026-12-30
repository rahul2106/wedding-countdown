// Wedding date: 28 April 2027, midnight in India (IST, UTC+05:30).
const targetTime = new Date("2027-04-28T00:00:00+05:30").getTime();

const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
const closing = document.getElementById("closing");

function updateCountdown() {
  const remaining = targetTime - Date.now();

  if (remaining <= 0) {
    Object.values(fields).forEach((field) => field.textContent = "00");
    closing.textContent = "Today, forever begins. ♥";
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const values = {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };

  Object.entries(values).forEach(([unit, value]) => {
    fields[unit].textContent = unit === "days"
      ? String(value)
      : String(value).padStart(2, "0");
  });
}

updateCountdown();
const timer = setInterval(() => {
  updateCountdown();
  if (Date.now() >= targetTime) clearInterval(timer);
}, 1000);
