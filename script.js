// ===== Mobile menu =====
const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("active");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== Photo slideshow (front / behind carousel) =====
const slides = Array.from(document.querySelectorAll("#slideshow .slide"));
const slideshow = document.getElementById("slideshow");
const slideDelay = 4000;
let current = 0;
let timer = null;

function renderSlides() {
  const total = slides.length;
  const prev = (current - 1 + total) % total;
  const next = (current + 1) % total;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === current);
    slide.classList.toggle("prev", i === prev);
    slide.classList.toggle("next", i === next);
  });
}

function goToSlide(index) {
  current = (index + slides.length) % slides.length;
  renderSlides();
}

function stopSlides() {
  clearInterval(timer);
}

function startSlides() {
  stopSlides();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  timer = setInterval(() => goToSlide(current + 1), slideDelay);
}

if (slides.length >= 3) {
  // Click a side image to bring it to the front
  slides.forEach((slide, i) => {
    slide.addEventListener("click", () => {
      if (i !== current) {
        goToSlide(i);
        startSlides();
      }
    });
  });

  // Pause while the mouse is over the slideshow
  slideshow.addEventListener("mouseenter", stopSlides);
  slideshow.addEventListener("mouseleave", startSlides);

  renderSlides();
  startSlides();
}