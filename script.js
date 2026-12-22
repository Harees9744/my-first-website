// --- 1. Dark Mode (with LocalStorage) ---
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "Light Mode";
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.textContent = "Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// --- 2. Like Counter (with LocalStorage) ---
let likes = Number(localStorage.getItem("likes")) || 0;
const likeBtn = document.getElementById("like-btn");
const likeCount = document.getElementById("like-count");

likeCount.textContent = likes;

likeBtn.onclick = function () {
  likes = likes + 1;
  likeCount.textContent = likes;
  localStorage.setItem("likes", likes);
};

// --- 3. Live Greeting ---
const nameInput = document.getElementById("name-input");
const greeting = document.getElementById("greeting");

nameInput.oninput = function () {
  if (nameInput.value === "") {
    greeting.textContent = "Welcome, Visitor!";
  } else {
    greeting.textContent = "Welcome, " + nameInput.value + "!";
  }
};

// --- 4. Random Dev Tip ---
const tips = [
  "Build small projects every day instead of just watching tutorials.",
  "Always save your files with Ctrl + S before refreshing the browser.",
  "Use browser Inspect (F12) to test CSS changes live.",
  "Every developer Googles syntax—focus on understanding the logic.",
  "Clean spacing (padding and margin) makes any site look professional."
];

const tipBtn = document.getElementById("tip-btn");
const tipText = document.getElementById("tip-text");

tipBtn.onclick = function () {
  const randomIndex = Math.floor(Math.random() * tips.length);
  tipText.textContent = tips[randomIndex];
};