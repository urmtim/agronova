// Header scroll effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile nav
const burger = document.querySelector('.header__burger');
const mobileNav = document.querySelector('.mobile-nav');
const mobileClose = document.querySelector('.mobile-nav__close');

burger?.addEventListener('click', () => mobileNav.classList.add('open'));
mobileClose?.addEventListener('click', () => mobileNav.classList.remove('open'));
mobileNav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// Catalog tabs
document.querySelectorAll('.catalog__tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const brand = tab.dataset.brand;
    document.querySelectorAll('.catalog__tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.cat-card').forEach(card => {
      card.style.display = card.dataset.brand === brand ? '' : 'none';
    });
  });
});

// Video lightbox
const modal = document.getElementById('videoModal');
const iframe = document.getElementById('videoIframe');
const modalBackdrop = modal?.querySelector('.video-modal__backdrop');
const modalClose = modal?.querySelector('.video-modal__close');

document.querySelectorAll('.video-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    const id = thumb.dataset.id;
    iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1`;
    modal.classList.add('open');
  });
});

function closeModal() {
  modal.classList.remove('open');
  iframe.src = '';
}

modalClose?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Fade-in on scroll
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
