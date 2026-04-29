/* ================================
   QUICK CART — APP.JS 🔥
   Shared JavaScript for all pages
================================ */

/* ====== THEME TOGGLE ====== */
function initTheme() {
  const saved = localStorage.getItem('qc_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = theme === 'dark' ? '🌙' : '☀️';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('qc_theme', next);
  updateThemeIcon(next);
}

/* ====== CART ====== */
function getCart() {
  return JSON.parse(localStorage.getItem('qc_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('qc_cart', JSON.stringify(cart));
}

function addToCart(name, price) {
  const cart = getCart();
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  saveCart(cart);
  updateCartCount();
  showCartToast(name);
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = total;
  });
}

function showCartToast(name) {
  // Remove existing toast
  const old = document.getElementById('cartToast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'cartToast';
  toast.innerHTML = `🛒 <strong>${name}</strong> added to cart!`;
  toast.style.cssText = `
    position: fixed;
    bottom: 28px;
    right: 28px;
    background: linear-gradient(135deg, #FF4500, #FF8C00);
    color: #fff;
    padding: 14px 22px;
    border-radius: 50px;
    font-size: 14px;
    font-weight: 600;
    font-family: 'Outfit', sans-serif;
    z-index: 9999;
    box-shadow: 0 8px 30px rgba(255,69,0,0.4);
    animation: slideInToast 0.4s cubic-bezier(0.4,0,0.2,1);
    display: flex;
    align-items: center;
    gap: 8px;
  `;
  document.body.appendChild(toast);

  // Add animation keyframes if not already added
  if (!document.getElementById('toastStyle')) {
    const style = document.createElement('style');
    style.id = 'toastStyle';
    style.textContent = `
      @keyframes slideInToast {
        from { opacity: 0; transform: translateY(20px) scale(0.9); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes slideOutToast {
        from { opacity: 1; transform: translateY(0) scale(1); }
        to { opacity: 0; transform: translateY(20px) scale(0.9); }
      }
    `;
    document.head.appendChild(style);
  }

  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'slideOutToast 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }
  }, 2500);
}

/* ====== HAMBURGER MENU ====== */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    btn.textContent = menu.classList.contains('open') ? '✕' : '☰';
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.textContent = '☰';
    }
  });
}

/* ====== NAVBAR SCROLL ====== */
function initNavbarScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.style.boxShadow = '0 4px 30px rgba(255,69,0,0.12)';
    } else {
      nav.style.boxShadow = 'none';
    }
  });
}

/* ====== SCROLL ANIMATIONS ====== */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Animate cards
  const targets = document.querySelectorAll(
    '.product-card, .feature-card, .cat-card, .team-card, .testimonial-card, .bundle-card, .contact-info-card, .timeline-item'
  );
  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
    observer.observe(el);
  });
}

/* ====== INIT ALL ====== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCartCount();
  initHamburger();
  initNavbarScroll();

  // Attach theme toggle
  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleTheme);

  // Small delay for animations to avoid flash
  setTimeout(initScrollAnimations, 100);
});