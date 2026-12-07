// DivineAstrology landing page — plain JavaScript
var PHONE = "917986214525";

// Lead form -> opens WhatsApp with the filled details
document.getElementById("leadForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("fName").value.trim();
  var phone = document.getElementById("fPhone").value.trim();
  var problem = document.getElementById("fProblem").value;
  var msg = "Namaste, my name is " + name + ". Phone: " + phone + ". I need help with: " + problem + ".";
  window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();


// Reusable auto-rotating sliders with clickable pagination dots.
function setupDotSlider(slideSelector, dotSelector, intervalMs) {
  var slides = Array.prototype.slice.call(document.querySelectorAll(slideSelector));
  var dots = Array.prototype.slice.call(document.querySelectorAll(dotSelector));
  if (!slides.length || slides.length !== dots.length) return;
  var current = 0;
  var timer;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === current);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === current);
      dot.setAttribute('aria-pressed', i === current ? 'true' : 'false');
    });
  }
  function start() {
    window.clearInterval(timer);
    timer = window.setInterval(function () { show(current + 1); }, intervalMs);
  }
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { show(i); start(); });
  });
  var holder = slides[0].parentElement;
  if (holder) {
    holder.addEventListener('mouseenter', function () { window.clearInterval(timer); });
    holder.addEventListener('mouseleave', start);
    holder.addEventListener('focusin', function () { window.clearInterval(timer); });
    holder.addEventListener('focusout', start);
  }
  show(0);
  start();
}
setupDotSlider('.banner-slide', '.banner-dot', 3000);
setupDotSlider('.testi-slide', '.testi-dot', 5000);
