const root = document.documentElement, btn = document.getElementById('theme');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const label = () => btn.textContent = isDark() ? 'Light mode' : 'Dark mode';
btn.addEventListener('click', () => { root.dataset.theme = isDark() ? 'light' : 'dark'; label(); });
label();

const el = document.getElementById('typed');
const lines = ['"Learn something new"', '"Practise coding"', '"Grow every day"'];
let line = 0, len = lines[0].length, deleting = true;
function type() {
  len += deleting ? -1 : 1;
  el.textContent = lines[line].slice(0, len);
  let wait = deleting ? 40 : 80;
  if (len === 0) { deleting = false; line = (line + 1) % lines.length; }
  else if (len === lines[line].length) { deleting = true; wait = 1800; }
  setTimeout(type, wait);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(type, 1800);
