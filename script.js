// ===== Modal Script =====
const modal = document.getElementById("myModal");
const closeBtn = document.getElementById("closeModal");
const openBtn = document.getElementById("openModal"); // use id instead of class

// Open modal when clicking "View Project Details"
openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

// Close modal on X
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal if clicked outside
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// ===== Slider Script =====
const slides = document.querySelector('.slides');
const slide = document.querySelectorAll('.slide');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let index = 0;

function showSlide(i) {
  index = (i + slide.length) % slide.length;
  slides.style.transform = `translateX(${-index * 100}%)`;
}

prev.addEventListener('click', () => showSlide(index - 1));
next.addEventListener('click', () => showSlide(index + 1));

// Auto slide every 5 sec
setInterval(() => showSlide(index + 1), 5000);
