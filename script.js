// hamburger menu
document.querySelector(".hamburger").addEventListener("click", function () {
  const mobileMenu = document.querySelector(".mobile-menu");
  mobileMenu.classList.toggle("active"); // Add/remove the active class
});

// Toggle dropdown in mobile menu
document.querySelectorAll(".dropdown-toggle").forEach((toggle) => {
  toggle.addEventListener("click", function (event) {
      event.preventDefault(); // Prevents the default link action

      const dropdown = this.nextElementSibling; // Select the associated dropdown content

      // Toggle display for the clicked dropdown
      if (dropdown.style.display === "flex") {
          dropdown.style.display = "none";
      } else {
          dropdown.style.display = "flex";
      }

      // Optional: Close other open dropdowns
      document.querySelectorAll(".mobile-dropdown-content").forEach((content) => {
          if (content !== dropdown) {
              content.style.display = "none";
          }
      });

      console.log("Dropdown visibility toggled");
  });
});


// Navbar Scroll Effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 0) {
    // If scrolled down
    navbar.classList.add("scroll-active"); // Add class to apply styles for scrolling
  } else {
    navbar.classList.remove("scroll-active"); // Remove class to revert to original styles
  }
});


// Technicalstack
// Tech Tabs
document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".tab-button");
  const contents = document.querySelectorAll(".tab-content");
  const line = document.querySelector(".line");

  // Ensure any previous line elements are removed
  const existingLine = document.querySelector(".line");
  if (existingLine) {
    existingLine.remove();
  }
  // Function to show the selected tab
  function showTab(index) {
    // Hide all content
    contents.forEach((content) => content.classList.remove("active"));
    // Show selected content
    contents[index].classList.add("active");

    // Update the line position
    const button = tabs[index];
    line.style.width = `${button.offsetWidth}px`;
    line.style.left = `${button.offsetLeft}px`;
  }

  // Add click event to each tab button
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      // Remove active class from all buttons
      tabs.forEach((t) => t.classList.remove("active"));
      // Add active class to clicked button
      tab.classList.add("active");
      // Show the corresponding tab content
      showTab(index);
    });
  });

  // Show the first tab by default
  tabs[0].click();
});

// gallery carousel
// Add this JavaScript code to automatically cycle through the slides
const slider = document.getElementById("slider");
const radios = slider.querySelectorAll('input[type="radio"]');
let currentSlide = 0;

function cycleSlides() {
  radios[currentSlide].checked = false;
  currentSlide = (currentSlide + 1) % radios.length;
  radios[currentSlide].checked = true;
}

setInterval(cycleSlides, 4000); // Change the interval to 4000 milliseconds (4 seconds)
