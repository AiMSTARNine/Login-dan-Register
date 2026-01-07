const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

loginTab.onclick = () => {
  loginTab.classList.add('active');
  registerTab.classList.remove('active');
  loginForm.classList.add('active');
  registerForm.classList.remove('active');
};

registerTab.onclick = () => {
  registerTab.classList.add('active');
  loginTab.classList.remove('active');
  registerForm.classList.add('active');
  loginForm.classList.remove('active');
};

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isStrongPassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);
}

loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value;

  if (!isValidEmail(email)) return alert('Email tidak valid');
  if (password.length < 8) return alert('Password minimal 8 karakter');

  alert('Login OK (frontend)');
});

registerForm.addEventListener('submit', e => {
  e.preventDefault();

  if (regName.value.length < 3) return alert('Nama terlalu pendek');
  if (!isValidEmail(regEmail.value)) return alert('Email tidak valid');
  if (!isStrongPassword(regPassword.value))
    return alert('Password lemah');

  alert('Register OK (frontend)');
});