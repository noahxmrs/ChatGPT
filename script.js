const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('site-nav');

menuBtn?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

const revealElements = document.querySelectorAll('.reveal, .reveal-on-scroll');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((el) => {
  observer.observe(el);
});

window.addEventListener('mousemove', (event) => {
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;
  document.documentElement.style.setProperty('--mx', x.toFixed(3));
  document.documentElement.style.setProperty('--my', y.toFixed(3));
});
