const toggleBtn = document.getElementById("mode-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Change icon depending on mode
  if (body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "🌙"; // Dark mode icon
  } else {
    toggleBtn.textContent = "☀️"; // Light mode icon
  }
});
