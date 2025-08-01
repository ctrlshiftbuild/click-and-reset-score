let click = 0;

function clicks() {
  click++;
  document.getElementById("text").textContent = click + " Clicks";
}

function reset() {
  click = 0;
    document.getElementById("text").textContent = click + " Clicks";
}