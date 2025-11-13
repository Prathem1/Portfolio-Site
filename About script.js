// Function to check the visibility of the content
function checkVisibility() {
  const scrollContent = document.querySelectorAll('.scroll-content');
  scrollContent.forEach(function(content) {
    const scrollPosition = window.innerHeight + window.scrollY;
    const contentPosition = content.offsetTop;
    // If the content is visible in the viewport, show it
    if (scrollPosition > contentPosition) {
      content.classList.add('show');
    } else {
      content.classList.remove('show');
    }
  });
}

// Add scroll event listener
document.addEventListener('scroll', checkVisibility);

// Check visibility on page load
window.addEventListener('load', checkVisibility);

// Optional: Check visibility if the window is resized
window.addEventListener('resize', checkVisibility);







// Set up the IntersectionObserver
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // Add the 'show' class when in view
        } else {
            entry.target.classList.remove('show'); // Remove the 'show' class when out of view
        }
    });
});

// Target all <header> elements using querySelectorAll
const headers = document.querySelectorAll('header');

// Observe each header element
headers.forEach(header => {
    observer.observe(header); // Start observing each header element

});


















