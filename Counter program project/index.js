const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");
const stepInput = document.getElementById("stepInput");
const startInput = document.getElementById("startInput");
const applyStart = document.getElementById("applyStart");
const themeToggle = document.getElementById("themeToggle");

let count = parseInt(localStorage.getItem("count")) || 0;
let darkMode = localStorage.getItem("darkMode") === "true";

if (darkMode) document.body.classList.add("dark");
updateDisplay();

function updateCount(change) {
  count += change;
  localStorage.setItem("count", count);
  animateLabel();
  updateDisplay();
}

function updateDisplay() {
  countLabel.textContent = count;
  countLabel.style.color =
    count > 0 ? "limegreen" : count < 0 ? "tomato" : "white";
}

function animateLabel() {
  countLabel.classList.add("bump");
  setTimeout(() => countLabel.classList.remove("bump"), 150);
}

increaseBtn.onclick = () => updateCount(parseInt(stepInput.value));
decreaseBtn.onclick = () => updateCount(-parseInt(stepInput.value));
resetBtn.onclick = () => {
  count = parseInt(startInput.value) || 0;
  localStorage.setItem("count", count);
  updateDisplay();
};

applyStart.onclick = () => {
  count = parseInt(startInput.value);
  localStorage.setItem("count", count);
  updateDisplay();
};

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") increaseBtn.click();
  if (e.key === "ArrowDown") decreaseBtn.click();
  if (e.key === "0") resetBtn.click();
});

// Theme toggle
themeToggle.onclick = () => {
  darkMode = !darkMode;
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", darkMode);
};
