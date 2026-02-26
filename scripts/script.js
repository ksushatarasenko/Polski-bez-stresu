// кнопка для подсказки --------------------------------------------
function toggleHints(hintsId) {
  var hints = document.getElementById(hintsId);
  if (hints.style.display === "none") {
    hints.style.display = "block";
  } else {
    hints.style.display = "none";
  }
}

// prowerka Optima

function toggleHint2(element) {
  element.classList.toggle("active");
}

// Увеличение картинки при клике
document.addEventListener("DOMContentLoaded", function () {
  var zoomableImages = document.querySelectorAll(".zoomable");

  zoomableImages.forEach(function (img) {
    img.addEventListener("click", function () {
      this.classList.toggle("zoomed");
    });
  });
});

//   prokrutka

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {
  scrollBtn.style.display =
    document.body.scrollTop > 300 || document.documentElement.scrollTop > 300
      ? "block"
      : "none";
});

scrollBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});