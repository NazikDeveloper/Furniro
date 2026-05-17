document.querySelectorAll(".productSwiper").forEach((el) => {
    new Swiper(el, {
        spaceBetween: 5,
        slidesPerView: 2,
        
    breakpoints: {
      480: {
            slidesPerView: 2,
        spaceBetween: 14,
          
        },
        712: {
            slidesPerView: 3,
        spaceBetween: 14,
            
        },

      768: {
          slidesPerView: 3,
        spaceBetween: 14,
          
      },
      1000: {
          slidesPerView: 4,
        spaceBetween: 14,
          
      },
    },

    scrollbar: {
      el: el.querySelector(".swiper-scrollbar"),
      draggable: true,
    },
  });
});

