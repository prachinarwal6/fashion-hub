/* ============================================
   FASHION HUB — JavaScript
   ============================================ */

// ========== Page Loader ==========
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader-wrapper');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 800);
  }
});

// ========== Custom Cursor ==========
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

if (cursor && cursorDot) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
    cursorDot.style.left = e.clientX - 3 + 'px';
    cursorDot.style.top = e.clientY - 3 + 'px';
  });

  // Scale cursor on interactive elements
  const interactiveEls = document.querySelectorAll('a, button, .product-card, .filter-btn, input, textarea');
  interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
}

// ========== Navbar Scroll Effect ==========
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ========== Mobile Nav Toggle ==========
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// ========== Scroll Reveal Animation ==========
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const windowHeight = window.innerHeight;

  reveals.forEach((el, i) => {
    const top = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (top < windowHeight - revealPoint) {
      // Stagger delay for elements in the same parent
      setTimeout(() => {
        el.classList.add('active');
      }, i * 80);
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ========== Cart System ==========
let cartCount = 0;

function updateCartCount() {
  const counters = document.querySelectorAll('.cart-count');
  counters.forEach(c => c.textContent = cartCount);
}

function showToast(message) {
  // Remove existing toast
  const existing = document.querySelector('.cart-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'cart-toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// Add to cart buttons
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-to-cart')) {
    cartCount++;
    updateCartCount();

    // Get product name from closest card
    const card = e.target.closest('.product-card');
    const name = card ? card.querySelector('h3').textContent : 'Item';
    showToast(`✓ ${name} added to cart!`);

    // Button feedback animation
    e.target.textContent = '✓ Added!';
    e.target.style.background = 'var(--gradient-btn)';
    e.target.style.color = 'var(--black)';
    setTimeout(() => {
      e.target.textContent = 'Add to Cart';
      e.target.style.background = '';
      e.target.style.color = '';
    }, 1500);
  }
});

// ========== Shop Page — Category Filter ==========
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.shop-grid .product-card');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.category;

      productCards.forEach((card, index) => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
          card.style.animation = `fadeInUp 0.5s ease ${index * 0.05}s forwards`;
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initFilters);

// ========== Contact Form ==========
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('.btn-submit');
    const originalText = btn.textContent;

    btn.textContent = 'Sending...';
    btn.classList.add('sending');

    // Simulate send
    setTimeout(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = 'linear-gradient(135deg, var(--pastel-mint), var(--pastel-blue))';
      btn.classList.remove('sending');

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 2500);
    }, 1500);
  });
}

// ========== Smooth Page Transitions ==========
const pageTransition = document.querySelector('.page-transition');

document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  // Only apply to internal .html links
  if (href && href.endsWith('.html') && !href.startsWith('http')) {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (pageTransition) {
        pageTransition.classList.add('active');
        setTimeout(() => {
          window.location.href = href;
        }, 500);
      } else {
        window.location.href = href;
      }
    });
  }
});

// ========== Newsletter Form ==========
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    if (input.value) {
      showToast('🎉 Subscribed successfully!');
      input.value = '';
    }
  });
}
