// Mobile nav
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// CTA form
document.querySelector('.cta-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  const email = input.value.trim();
  if (!email) return;

  const msg = document.createElement('p');
  msg.className = 'form-success';
  msg.textContent = "You're on the list! We'll be in touch at ";
  const strong = document.createElement('strong');
  strong.textContent = email;
  msg.appendChild(strong);
  msg.appendChild(document.createTextNode('.'));
  e.target.replaceWith(msg);
});
