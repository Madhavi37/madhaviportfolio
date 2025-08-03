// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Bubble effect on click
const bubbleContainer = document.getElementById('bubble-container');
const clickableSections = document.querySelectorAll('.clickable');

clickableSections.forEach(section => {
  section.addEventListener('click', (e) => {
    for (let i = 0; i < 10; i++) {
      const bubble = document.createElement('div');
      bubble.classList.add('bubble');
      const size = Math.random() * 40 + 10;
      bubble.style.width = size + 'px';
      bubble.style.height = size + 'px';
      bubble.style.left = e.clientX - size/2 + Math.random()*50 - 25 + 'px';
      bubble.style.top = e.clientY - size/2 + Math.random()*50 - 25 + 'px';
      bubbleContainer.appendChild(bubble);

      setTimeout(() => bubble.remove(), 3000);
    }
  });
});
