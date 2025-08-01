const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

let currentIndex = 0;

// Show specific slide
function showSlide(index) {
  if (index < 0) {
    currentIndex = totalSlides - 1;
  } else if (index >= totalSlides) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }

  const offset = -currentIndex * 100;
  slider.style.transform = `translateX(${offset}%)`;
}

// Button controls
document.getElementById('prevBtn').addEventListener('click', () => {
  showSlide(currentIndex - 1);
});

document.getElementById('nextBtn').addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

// Auto-slide every 5 seconds
setInterval(() => {
  showSlide(currentIndex + 1);
}, 5000);

// Initialize
showSlide(currentIndex);
