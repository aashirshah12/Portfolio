/* Particles.js Config */
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 70, "density": { "enable": true, "value_area": 800 } },
    "color": { "value": "#ff0000" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5 },
    "size": { "value": 3, "random": true },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#ff0000",
      "opacity": 0.4,
      "width": 1
    },
    "move": { "enable": true, "speed": 3, "direction": "none", "out_mode": "bounce" }
  },
  "interactivity": {
    "events": {
      "onhover": { "enable": true, "mode": "grab" },
      "onclick": { "enable": true, "mode": "push" }
    },
    "modes": {
      "grab": { "distance": 200, "line_linked": { "opacity": 1 } },
      "push": { "particles_nb": 4 }
    }
  },
  "retina_detect": true
});

/* Typed.js Config */
var typed = new Typed("#typed-text", {
  strings: ["Computer Science Student", "Web Developer", "Freelancer", "Programmer"],
  typeSpeed: 60,
  backSpeed: 40,
  backDelay: 1500,
  loop: true
});


 AOS.init({
      duration: 1200, // animation speed
      once: false     // false = har scroll pe chalega, true = sirf ek dafa chalega
    });
