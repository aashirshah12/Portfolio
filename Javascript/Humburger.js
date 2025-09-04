
  // Select hamburger and nav-links
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Toggle menu on click
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
