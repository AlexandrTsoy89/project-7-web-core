import '../scss/style.scss'

console.log('It works!')


let swiper;
function swiperOn() {
  swiper = new Swiper(".swiper", {
    direction: "horizontal",
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      768: {
        // начиная с 768px
        enabled: false, // отключаем свайпер
      },
    },
  });
}

function swiperOff() {
  if (swiper) {
    swiper.destroy(true, true);
    swiper = null;
  }
}
function swiperState() {
  if (window.innerWidth < 768) {
    if (!swiper) {
      swiperOn();
    }
  } else {
    swiperOff();
  }
}
swiperState();
window.addEventListener("resize", swiperState);

function showContent() {
  document
    .querySelectorAll(".content")
    .forEach((el) => (el.style.display = "flex")); /* added */
  document.getElementById("showBtn").style.display = "none";
  document.getElementById("hideBtn").style.display = "inline-flex";
}

function hideContent() {
  document
    .querySelectorAll(".content")
    .forEach((el) => (el.style.display = "none")); /* added */
  document.getElementById("showBtn").style.display = "inline-flex";
  document.getElementById("hideBtn").style.display = "none";
}

// Убедимся, что при загрузке контент скрыт и активна кнопка "Показать"
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("content").style.display = "none";
  document.getElementById("showBtn").style.display = "inline-flex";
  document.getElementById("hideBtn").style.display = "none";
});
