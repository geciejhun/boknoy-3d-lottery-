
function updateTimer() {
  const now = new Date();
  const next = new Date();
  next.setHours(14, 0, 0, 0);

  if (now > next) {
    next.setHours(17, 0, 0, 0);
  }

  if (now > next) {
    next.setHours(21, 0, 0, 0);
  }

  const diff = next - now;

  const hrs = Math.floor(diff / (1000 * 60 * 60));
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("timer").innerHTML =
    `${hrs}h ${mins}m ${secs}s`;
}

setInterval(updateTimer, 1000);
updateTimer();
