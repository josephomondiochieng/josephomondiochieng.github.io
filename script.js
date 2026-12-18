"use strict";
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
function setMenu(open) {
  siteNav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  menuToggle.querySelector('span').textContent = open ? '✕' : '☰';
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
siteNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 800) setMenu(false); });

const themeToggle = document.getElementById('themeToggle');
function applyTheme(light) {
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  themeToggle.setAttribute('aria-pressed', String(light));
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  themeToggle.innerHTML = light ? '☾ <span>Dark mode</span>' : '☀ <span>Light mode</span>';
}
applyTheme(false);
themeToggle.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme !== 'light'));

const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');
const fields = [
  {id:'name', label:'Full name', validate:v => v.length < 2 ? 'Please enter at least 2 characters.' : ''},
  {id:'email', label:'Email address', validate:v => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Please enter a valid email address.' : ''},
  {id:'message', label:'Message', validate:v => v.length < 10 ? 'Please write at least 10 characters.' : ''}
];
function validateField(field) {
  const input = document.getElementById(field.id);
  const value = input.value.trim();
  const error = !value ? `${field.label} is required.` : field.validate(value);
  document.getElementById(field.id + 'Error').textContent = error;
  input.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
}
fields.forEach(field => document.getElementById(field.id).addEventListener('input', () => {
  if (document.getElementById(field.id).getAttribute('aria-invalid') === 'true') validateField(field);
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const valid = fields.map(validateField).every(Boolean);
  feedback.className = `form-feedback ${valid ? 'success' : 'error'}`;
  if (valid) {
    feedback.textContent = 'Your details passed validation. This demo does not actually send messages.';
    form.reset();
    fields.forEach(field => document.getElementById(field.id).setAttribute('aria-invalid','false'));
  } else {
    feedback.textContent = 'Please correct the highlighted fields.';
    const firstInvalid = fields.find(field => document.getElementById(field.id).getAttribute('aria-invalid') === 'true');
    document.getElementById(firstInvalid.id).focus();
  }
});