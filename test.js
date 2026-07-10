// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  if (themeToggle) themeToggle.textContent = '🌙';
}

themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight? 'light' : 'dark');
  themeToggle.textContent = isLight? '🌙' : '☀️';
});

// ===== SIDEBAR TOGGLE =====
const sidebar = document.getElementById('sidebar');
const openBtn = document.getElementById('openSidebar');
const closeBtn = document.getElementById('closeSidebar');

openBtn?.addEventListener('click', () => sidebar.classList.add('open'));
closeBtn?.addEventListener('click', () => sidebar.classList.remove('open'));

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
  if (window.innerWidth < 1024 &&
      sidebar?.classList.contains('open') &&
     !sidebar.contains(e.target) &&
     !openBtn.contains(e.target)) {
    sidebar.classList.remove('open');
  }
});

// ===== SIGNUP LOGIC =====
const signupForm = document.getElementById('signupForm');
signupForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('suName').value.trim();
  const email = document.getElementById('suEmail').value.trim();
  const password = document.getElementById('suPassword').value;

  if (password.length < 8) {
    alert('Password must be at least 8 characters');
    return;
  }

  const user = { name, email, password };
  localStorage.setItem('studyhub_user', JSON.stringify(user));

  alert('Account created! Redirecting to login...');
  window.location.href = 'login.html';
});

// ===== LOGIN LOGIC =====
const loginForm = document.getElementById('loginForm');
loginForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  const savedUser = JSON.parse(localStorage.getItem('studyhub_user'));

  if (!savedUser) {
    alert('No account found. Please sign up first.');
    return;
  }

  if (email === savedUser.email && password === savedUser.password) {
    localStorage.setItem('studyhub_loggedin', 'true');
    window.location.href = 'index.html';
  } else {
    alert('Invalid email or password');
  }
});

// ===== PROTECT HOME PAGE =====
if (window.location.pathname.includes('index.html')) {
  const loggedIn = localStorage.getItem('studyhub_loggedin');
  const user = JSON.parse(localStorage.getItem('studyhub_user'));

  if (!loggedIn) {
    window.location.href = 'login.html';
  } else if (user) {
    document.getElementById('userName').textContent = user.name.split(' ')[0];
  }
}

// ===== LOGOUT =====
document.querySelectorAll('.logout').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('studyhub_loggedin');
    window.location.href = 'login.html';
  });
});