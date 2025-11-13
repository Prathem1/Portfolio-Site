// JavaScript to toggle sections
const wireframeBtn = document.getElementById('wireframeBtn');
const sketchBtn = document.getElementById('sketchBtn');
const wireframeSection = document.getElementById('wireframeSection');
const sketchSection = document.getElementById('sketchSection');

wireframeBtn.addEventListener('click', () => {
  wireframeSection.classList.add('active');
  sketchSection.classList.remove('active');
});

sketchBtn.addEventListener('click', () => {
  sketchSection.classList.add('active');
  wireframeSection.classList.remove('active');
});












