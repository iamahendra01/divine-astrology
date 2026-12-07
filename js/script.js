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
