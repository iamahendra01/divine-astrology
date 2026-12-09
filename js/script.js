// DivineAstrology landing page — plain JavaScript
var PHONE = "917986214525";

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

// Har service card me Call + WhatsApp buttons add karo
(function () {
  var phone = "+917986214525";
  var display = "79862 14525";
  var waLink = "https://wa.me/917986214525?text=" +
    encodeURIComponent("Namaste, I'd like to know more about your astrology services.");

  document.querySelectorAll(".service .service-body").forEach(function (body) {
    if (body.querySelector(".service-actions")) return;

    var title = body.querySelector("h3");
    var serviceName = title ? title.textContent.trim() : "your services";
    var link = waLink.replace(
      encodeURIComponent("your astrology services"),
      encodeURIComponent(serviceName)
    );

    var box = document.createElement("div");
    box.className = "service-actions";
    box.innerHTML =
      '<a href="tel:' + phone + '" class="btn btn-maroon btn-sm" aria-label="Call for ' + serviceName + '">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg> ' + display +
      '</a>' +
      '<a href="' + link + '" target="_blank" rel="noopener" class="btn btn-wa btn-sm" aria-label="WhatsApp for ' + serviceName + '">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-message-circle"/></svg> ' + display +
      '</a>';
    body.appendChild(box);
  });
})();
