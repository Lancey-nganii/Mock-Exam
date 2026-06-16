const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
  themeToggle.setAttribute('aria-pressed', isDark);
  localStorage.setItem('reviewerTheme', theme);
}

function loadTheme() {
  const saved = localStorage.getItem('reviewerTheme');
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved);
    return;
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(nextTheme);
}

function showSection(targetId) {
  sections.forEach(section => {
    section.classList.toggle('visible', section.id === targetId);
  });

  navButtons.forEach(button => {
    const isActive = button.dataset.target === targetId;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', isActive);
  });

  const targetSection = document.getElementById(targetId);
  if (targetSection) {
    targetSection.focus({ preventScroll: true });
  }
}

navButtons.forEach(button => {
  button.addEventListener('click', () => showSection(button.dataset.target));
});

window.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    const activeIndex = Array.from(navButtons).findIndex(btn => btn.classList.contains('active'));
    if (activeIndex === -1) return;
    const increment = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (activeIndex + increment + navButtons.length) % navButtons.length;
    showSection(navButtons[nextIndex].dataset.target);
  }
});

if (window.location.hash) {
  const hashTarget = window.location.hash.replace('#', '');
  if (document.getElementById(hashTarget)) {
    showSection(hashTarget);
  }
}

themeToggle.addEventListener('click', toggleTheme);

window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace('#', '');
  if (document.getElementById(hash)) {
    showSection(hash);
  }
});

loadTheme();
