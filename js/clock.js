// The clock at the top of every page. It shows the time where the visitor is.
// For 12-hour time, change "en-GB" to "en-US".
function tick() {
  document.getElementById("clock").textContent = new Date().toLocaleTimeString("en-GB");
}
tick();
setInterval(tick, 1000);
