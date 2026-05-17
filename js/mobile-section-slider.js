var mobileSwiper = new Swiper(".mobileSwiper", {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 8,
  centeredSlides: false,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    600: {
      slidesPerView: 2,
    },
    700: {
      slidesPerView: 3,
    },
    900: {
      slidesPerView: 4,
    },
  },
  pagination: {
  el: ".mobile-section__pagination",
  clickable: true,
  }, 
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
