


const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;
const totalSlides = slides.length;

// Show slide by index
function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  index = (i + totalSlides) % totalSlides; // wrap around
  slides[index].classList.add('active');
  dots[index].classList.add('active');
}

// Auto-slide every 3 seconds
let slideInterval = setInterval(() => {
  showSlide(index + 1);
}, 3000);

// Arrow controls
nextBtn.addEventListener('click', () => {
  showSlide(index + 1);
  resetInterval();
});

prevBtn.addEventListener('click', () => {
  showSlide(index - 1);
  resetInterval();
});

// Dot controls
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    showSlide(i);
    resetInterval();
  });
});

// Reset interval after manual control
function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    showSlide(index + 1);
  }, 3000);
}


// Update year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200; // lower is faster

const animateCounter = (counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;

    const increment = Math.ceil(target / speed);

    if(count < target) {
      counter.innerText = count + increment;
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
};

// Trigger when section is in viewport
const counterSection = document.querySelector('.counter-section');
let countersStarted = false;

window.addEventListener('scroll', () => {
  const sectionPos = counterSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight;

  if(sectionPos < screenPos && !countersStarted) {
    counters.forEach(counter => animateCounter(counter));
    countersStarted = true;
  }
});



