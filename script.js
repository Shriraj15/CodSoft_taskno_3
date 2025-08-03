const display = document.getElementById("display");
const themeIcon = document.getElementById("themeIcon");
const clickSound = document.getElementById("clickSound");
const themeSound = document.getElementById("themeSound");

function playClick() {
  clickSound.currentTime = 0;
  clickSound.play();
}

function appendValue(value) {
  display.value += value;
  playClick();
}

function clearDisplay() {
  display.value = "";
  playClick();
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
  playClick();
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
  playClick();
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");
  themeIcon.textContent = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
  themeSound.currentTime = 0;
  themeSound.play();
}
