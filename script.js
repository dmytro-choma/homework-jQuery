// Hero swiper (full-screen slider)
const heroSwiper = new Swiper('.hero-swiper', {
  direction: 'horizontal',
  loop: true,

  pagination: {
    el: '.hero-swiper .swiper-pagination',
    type: 'bullets',
    clickable: true,
  },

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});

const itemsSwiper = new Swiper('.items-swiper', {
  direction: 'horizontal',
  loop: true,
  slidesPerView: 1,
  spaceBetween: 20,

  breakpoints: {
    768: {
      slidesPerView: 3,
    },
    1280: {
      slidesPerView: 5,
    }
  },

  navigation: {
    nextEl: '.items-swiper .swiper-button-next',
    prevEl: '.items-swiper .swiper-button-prev',
  },

  pagination: {
    el: '.items-swiper .swiper-pagination',
    type: 'bullets',
    clickable: true,
  },
});

const partnersSwiper = new Swiper('.partners-swiper', {
  direction: 'horizontal',
  loop: true,
  slidesPerView: 2,
  spaceBetween: 20,
  speed: 5000,
  allowTouchMove: false,

  breakpoints: {
    768: {
      slidesPerView: 6,
    },
    1280: {
      slidesPerView: 9,
    }
  },

  autoplay: {
    delay: 0,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  },

  freeMode: true,
  freeModeMomentum: false,
});