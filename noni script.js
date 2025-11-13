
function toggleMode() {
  var element = document.body;
  element.classList.toggle("dark-mode");






  // Toggle background color of aaa div
  var aaaDiv = document.querySelector('.aaa');
  if (aaaDiv) {
    if (aaaDiv.style.backgroundColor === "rgb(245, 245, 245)") {
      aaaDiv.style.backgroundColor = "black";
    } else {
      aaaDiv.style.backgroundColor = "#F5F5F5";
    }
  }
// Change text color of all p tags with class 'qqq'

  const paragraphs = document.querySelectorAll('.qqq'); // Select all elements with class 'qqq'

  const checkbox = document.getElementById('checkbox');

  paragraphs.forEach(function(paragraph) {

    if (checkbox.checked) {

      paragraph.classList.add('red-text');

    } else {

      paragraph.classList.remove('red-text');

    }

  });














/*

// Toggle background color of custom div
  var divElement = document.querySelector('.in-body');
  if (divElement) {
    divElement.classList.toggle('in-body-dark-mode');
 } 

  
  
  
  
  
  
// Toggle background color of all divs with class 'idea'
var ideaElements = document.querySelectorAll('.idea');
ideaElements.forEach(function(ideaElement) {
  ideaElement.classList.toggle('idea-dark-mode');
}); 









  // Additional code for the icon footer-icon
  var footericon1 = document.querySelector('.footer-icon1');
  if (footericon1) {
    footericon1.classList.toggle('footer-icon1-dark-mode');
  }

*/


  



function toggleMenu() {
  var menu = document.getElementById('menu');
  menu.classList.toggle('active');
  
}

var footericon1 = document.querySelector('.footer-icon1');

  if (footericon1) {

    footericon1.classList.toggle('footer-icon1-dark-mode');
    }

  
  
  
  var box = document.querySelector('.box');

  if (box) {

    box.classList.toggle('box-dark-mode');
    }
  var box = document.querySelector('.box-3');

  if (box) {

    box.classList.toggle('box-3-dark-mode');
    
    
    const carder = document.querySelector('.carder');
  carder.classList.toggle('dark-mode');
    }

}












document.addEventListener('DOMContentLoaded', () => {
    let currentlyOpenBox = null;
    const acwoElement = document.querySelector('.acwo');
    const toggleButton = document.getElementById('checkbox');

    // Remove any background color set on acwoElement initially
    acwoElement.style.backgroundColor = '';

    // Checkbox change event listener
    toggleButton.addEventListener('change', () => {
        if (toggleButton.checked) {
            // Set the background to black when the checkbox is checked
            acwoElement.style.backgroundColor = 'black';
        } else {
            // Reset to default state when the checkbox is unchecked
            acwoElement.style.backgroundColor = '';

            // Reset currentlyOpenBox when the checkbox is unchecked
            currentlyOpenBox = null;
        }
    });

    // Box click event listeners
    document.querySelectorAll('.box').forEach(box => {
        box.addEventListener('click', (event) => {
            if (!event.target.matches('a')) {
                event.preventDefault();

                if (toggleButton.checked) {
                    // New functionality when checkbox is checked
                    if (currentlyOpenBox === box) {
                        // Close the box and reset the background to black
                        box.classList.toggle('open-right');
                        acwoElement.style.backgroundColor = 'black';
                        currentlyOpenBox = null;
                    } else {
                        // Close the currently open box, if any
                        if (currentlyOpenBox) {
                            currentlyOpenBox.classList.remove('open-right');
                        }
                        // Open the clicked box and change the background to green
                        box.classList.add('open-right');
                        acwoElement.style.backgroundColor = '#101010';
                        currentlyOpenBox = box;
                    }
                } else {
                    // Normal functionality when checkbox is unchecked
                    if (currentlyOpenBox === box) {
                        // If the clicked box is the same as the currently open box, toggle off the class
                        box.classList.toggle('open-right');
                        acwoElement.style.backgroundColor = box.classList.contains('open-right') ? '#F8F8F8' : '';
                        currentlyOpenBox = box.classList.contains('open-right') ? box : null;
                    } else {
                        // Close the currently open box if any
                        if (currentlyOpenBox) {
                            currentlyOpenBox.classList.remove('open-right');
                        }
                        // Add 'open-right' class to the new box and change acwo background color
                        box.classList.add('open-right');
                        acwoElement.style.backgroundColor = '#F8F8F8';
                        currentlyOpenBox = box;
                    }
                }
            }
        });              
    });

// Body click event listener to reset everything to normal

    document.body.addEventListener('click', (event) => {

        if (!event.target.closest('.box') && !event.target.closest('#checkbox')) {

          
            // Reset background color and close any open box

            acwoElement.style.backgroundColor = '';

            if (currentlyOpenBox) {

                currentlyOpenBox.classList.remove('open-right');

                currentlyOpenBox = null;

            }

        }

    });    
});







document.addEventListener('scroll', function() {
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
});











  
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













document.addEventListener("DOMContentLoaded", function() {
        // JavaScript to detect when the element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show'); // Add the .show class when in view
                } else {
                    entry.target.classList.remove('show'); // Remove the class when out of view (optional)
                }
            });
        });

        // Target specific elements with a class (e.g., headright)
        const headright = document.querySelector('.headright');
        if (headright) {
            observer.observe(headright); // Observe only this element
        }
    });
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    /* here is a three section of wireframing, music, project videos, */
    function toggleShutter(element) {

  // Close all other boxes

  document.querySelectorAll('.polaroid').forEach(box => {

    if (box !== element) box.classList.remove('open');

  });

  // Toggle the clicked box

  const isOpen = element.classList.toggle('open');

  // Add body click listener to close box if it's open

  if (isOpen) {

    document.addEventListener('click', function closeOnBodyClick(event) {

      if (!element.contains(event.target)) {

        element.classList.remove('open');

        document.removeEventListener('click', closeOnBodyClick); // Clean up the listener

      }

    });

  }

}
    














let currentIndex = 0;
const slider = document.querySelector('.cv-slider');
const totalSlides = document.querySelectorAll('.cv-slider-item').length;

// Function to show the slide
function showSlide(index) {
  if (index >= totalSlides) currentIndex = 0;
  else if (index < 0) currentIndex = totalSlides - 1;
  else currentIndex = index;

  slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Functions for manual navigation
function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

// Automatically play the next video every 10 seconds
setInterval(() => {
  nextSlide();
}, 10000);



































