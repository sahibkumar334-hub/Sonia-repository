// Tell CSS that JavaScript is running
document.documentElement.classList.add('js');

// ===== Mobile hamburger menu =====
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}

menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => setMenu(false)); // close after choosing a link
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ===== Active link and back-to-top button =====
const sections = document.querySelectorAll('main section');
const links = document.querySelectorAll('.menu a');
const toTop = document.querySelector('.to-top');

function onScroll() {
  let current = 'home';
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= window.innerHeight / 3) current = section.id;
  });
  // At the very bottom, always highlight Contact
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = 'contact';

  links.forEach(link => link.classList.toggle('active', link.hash === '#' + current));
  toTop.classList.toggle('show', window.scrollY > 500);
}
window.addEventListener('scroll', onScroll);
onScroll();

// ===== Reveal items as they scroll into view =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(item => observer.observe(item));

// ===== Contact form: opens the visitor's email app =====
document.getElementById('form').addEventListener('submit', event => {
  event.preventDefault();
  const value = id => document.getElementById(id).value.trim();
  const subject = encodeURIComponent('Portfolio message from ' + value('name'));
  const body = encodeURIComponent(value('message') + '\n\nFrom: ' + value('name') + ' (' + value('email') + ')');

  window.location.href = `mailto:sahibkumar334@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById('status').textContent =
    'Press Send in your email app. If nothing opened, email sahibkumar334@gmail.com directly.';
});

// ===== Current year in the footer =====
document.getElementById('year').textContent = new Date().getFullYear();
