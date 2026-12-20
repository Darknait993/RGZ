// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'light' ? '🌙' : '☀️';

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeToggle.textContent = next === 'light' ? '🌙' : '☀️';
  });
}

// ===== МОДАЛЬНОЕ ОКНО =====
const modal = document.getElementById('booking-modal');
if (modal) {
  document.querySelectorAll('.btn-order').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  });
  const closeBtn = modal.querySelector('.close');
  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  window.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('active');
  });
}

// ===== ВАЛИДАЦИЯ ФОРМЫ =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  function showError(input, message) {
    const error = document.createElement('div');
    error.className = 'error';
    error.textContent = message;
    input.parentNode.appendChild(error);
  }
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactForm.querySelectorAll('.error').forEach(el => el.remove());
    let valid = true;
    const name = contactForm.querySelector('[name="name"]');
    const email = contactForm.querySelector('[name="email"]');
    const phone = contactForm.querySelector('[name="phone"]');
    const agree = contactForm.querySelector('[name="agree"]');

    if (!name.value.trim()) { showError(name, 'Введите имя'); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { showError(email, 'Введите корректный email'); valid = false; }
    if (phone.value && !/^[0-9+\-\s()]{10,}$/.test(phone.value)) { showError(phone, 'Неверный формат телефона'); valid = false; }
    if (!agree.checked) { showError(agree, 'Необходимо согласие'); valid = false; }

    if (valid) {
      alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
      contactForm.reset();
    }
  });
}

// ===== КАРУСЕЛЬ =====
const slides = document.querySelectorAll('.carousel-slide');
if (slides.length > 0) {
  let currentSlide = 0;
  function showSlide(n) {
    slides[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  }
  const prev = document.querySelector('.carousel-prev');
  const next = document.querySelector('.carousel-next');
  if (prev) prev.addEventListener('click', () => showSlide(currentSlide - 1));
  if (next) next.addEventListener('click', () => showSlide(currentSlide + 1));
}

// ===== ФИЛЬТРАЦИЯ КАТАЛОГА =====
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.product-card');
if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.dataset.category;
      cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ===== КАЛЬКУЛЯТОР =====
function calculate() {
  const items = parseInt(document.getElementById('items-count')?.value) || 0;
  const weeks = parseInt(document.getElementById('weeks-count')?.value) || 1;
  const itemsValue = document.getElementById('items-value');
  if (itemsValue) itemsValue.textContent = items;
  const pricePerItem = 150;
  let total = items * pricePerItem * weeks;
  if (items >= 10) total *= 0.9;
  const result = document.getElementById('calc-result');
  if (result) result.textContent = total.toFixed(0);
}
const itemsRange = document.getElementById('items-count');
if (itemsRange) itemsRange.addEventListener('input', calculate);