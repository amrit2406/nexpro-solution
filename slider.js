// project slider 



// project-slider for mobile
let currentIndex = 0;
let slideInterval = setInterval(nextSlide, 4000); // 4 seconds interval

function showSlide(index) {
  const sliderWrapper = document.querySelector(".sl-wrapper");
  const slides = document.querySelectorAll(".sli-item");
  const totalSlides = slides.length;

  // Ensure index is within bounds
  if (index < 0) {
    currentIndex = totalSlides - 1;
  } else if (index >= totalSlides) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }

  // Move the wrapper to show the current slide
  const offset = -currentIndex * 67; // Adjust based on width percentage
  sliderWrapper.style.transform = `translateX(${offset}%)`;
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

// Initialize the slider
showSlide(currentIndex);

// Get reference to the slider container
const sliderContainer = document.querySelector(".sl-container");

// Pause the automatic sliding on hover
sliderContainer.addEventListener("mouseover", () => {
  clearInterval(slideInterval);
});

// Resume the automatic sliding on mouseout
sliderContainer.addEventListener("mouseout", () => {
  slideInterval = setInterval(nextSlide, 4000); // Restart the interval
});
