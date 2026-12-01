'use strict';

const menuButton = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const header = document.getElementById('site-header');
const backToTop = document.getElementById('back-to-top');
const currentYear = document.getElementById('current-year');

if (currentYear) currentYear.textContent = new Date().getFullYear();

const navigationLinks = [...document.querySelectorAll('.nav-link, .mobile-link')];
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

function setActiveNavigation(href) {
  navigationLinks.forEach((link) => {
    const active = link.getAttribute('href') === href;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', href.includes('#') ? 'location' : 'page');
    else link.removeAttribute('aria-current');
  });
}

setActiveNavigation(currentPage);

const observedSections = navigationLinks
  .map((link) => ({ link, url: new URL(link.getAttribute('href'), window.location.href) }))
  .filter(({ url }) => url.origin === window.location.origin
    && (url.pathname.split('/').pop() || 'index.html') === currentPage && url.hash)
  .map(({ link, url }) => ({ link, section: document.getElementById(url.hash.slice(1)) }))
  .filter(({ section }) => section);

const navigationObserver = new IntersectionObserver((entries) => {
  const activeEntry = entries.filter((entry) => entry.isIntersecting)
    .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
  if (activeEntry) {
    const active = observedSections.find(({ section }) => section === activeEntry.target);
    if (active) setActiveNavigation(active.link.getAttribute('href'));
  }
}, { rootMargin: '-30% 0px -55%', threshold: [0, 0.25, 0.5, 0.75, 1] });

observedSections.forEach(({ link, section }) => {
  link.addEventListener('click', () => setActiveNavigation(link.getAttribute('href')));
  navigationObserver.observe(section);
});

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.classList.toggle('hidden');
  menuButton.setAttribute('aria-label', isOpen ? 'Menü öffnen' : 'Menü schließen');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    mobileMenu.classList.add('hidden');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Menü öffnen');
    menuButton.focus();
  }
});

document.querySelectorAll('#mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Menü öffnen');
  });
});

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 40;
  header?.classList.toggle('scrolled', scrolled);
  backToTop?.classList.toggle('hidden', window.scrollY < 600);
}, { passive: true });

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

function initializeComparison(comparison) {
  if (comparison.dataset.initialized) return;
  comparison.dataset.initialized = 'true';

  const range = comparison.querySelector('input[type="range"]');
  const after = comparison.querySelector('.comparison-after');
  const afterImage = after.querySelector('img');

  const updateComparison = () => {
    const value = `${range.value}%`;
    after.style.width = value;
    if (comparison.clientWidth > 0) afterImage.style.width = `${comparison.clientWidth}px`;
    range.setAttribute('aria-valuetext', `${range.value} Prozent Vorher-Bild`);
    comparison.style.setProperty('--position', value);
  };

  range.addEventListener('input', updateComparison);
  window.addEventListener('resize', updateComparison);
  comparison.addEventListener('comparison:refresh', updateComparison);
  updateComparison();
}

document.querySelectorAll('[data-comparison]').forEach(initializeComparison);

document.querySelectorAll('[data-project-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.projectFilter;
    document.querySelectorAll('[data-project-filter]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-project-category]').forEach((project) => {
      project.closest('.project-card')?.classList.toggle(
        'hidden',
        category !== 'alle' && project.dataset.projectCategory !== category
      );
      project.dispatchEvent(new Event('comparison:refresh'));
    });
  });
});

const reviewsList = document.getElementById('reviews-list');
const reviewsPrevious = document.getElementById('reviews-previous');
const reviewsNext = document.getElementById('reviews-next');
const reviewsPagination = document.getElementById('reviews-pagination');

function reviewsPageWidth() {
  const card = reviewsList?.querySelector('.review-card');
  if (!card || !reviewsList) return 0;
  const gap = Number.parseFloat(window.getComputedStyle(reviewsList).gap) || 0;
  return card.getBoundingClientRect().width + gap;
}

function createReviewDots() {
  if (!reviewsList || !reviewsPagination) return;
  const pageCount = reviewsList.querySelectorAll('.review-card').length;
  reviewsPagination.innerHTML = '';
  Array.from({ length: pageCount }, (_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `review-dot${index === 0 ? ' is-active' : ''}`;
    dot.setAttribute('aria-label', `Bewertung ${index + 1} von ${pageCount}`);
    dot.setAttribute('aria-controls', 'reviews-list');
    dot.addEventListener('click', () => {
      reviewsList.scrollTo({ left: index * reviewsPageWidth(), behavior: 'smooth' });
    });
    reviewsPagination.append(dot);
  });
}

function updateReviewsControls() {
  if (!reviewsList || !reviewsPrevious || !reviewsNext) return;
  const isFirstPage = reviewsList.scrollLeft < 10;
  const isLastPage = reviewsList.scrollLeft >= reviewsList.scrollWidth - reviewsList.clientWidth - 10;
  reviewsPrevious.disabled = isFirstPage;
  reviewsNext.disabled = isLastPage;
  const currentPage = Math.round(reviewsList.scrollLeft / reviewsPageWidth());
  reviewsPagination?.querySelectorAll('.review-dot').forEach((dot, index) => {
    dot.classList.toggle('is-active', index === currentPage);
    dot.setAttribute('aria-current', index === currentPage ? 'true' : 'false');
  });
}

reviewsPrevious?.addEventListener('click', () => reviewsList.scrollBy({ left: -reviewsPageWidth(), behavior: 'smooth' }));
reviewsNext?.addEventListener('click', () => reviewsList.scrollBy({ left: reviewsPageWidth(), behavior: 'smooth' }));
reviewsList?.addEventListener('scroll', updateReviewsControls, { passive: true });
window.addEventListener('resize', () => {
  createReviewDots();
  updateReviewsControls();
});
createReviewDots();
updateReviewsControls();

const form = document.getElementById('contact-form');
const submitButton = document.getElementById('submit-button');
const formStatus = document.getElementById('form-status');

const validators = {
  name: (value) => value.trim().length >= 2 ? '' : 'Bitte geben Sie Ihren Namen ein.',
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
  phone: (value) => !value.trim() || /^[+\d\s()\/-]{6,}$/.test(value.trim()) ? '' : 'Bitte prüfen Sie die Telefonnummer.',
  service: (value) => value ? '' : 'Bitte wählen Sie eine Leistung aus.',
  message: (value) => value.trim().length >= 15 ? '' : 'Bitte beschreiben Sie Ihr Projekt mit mindestens 15 Zeichen.',
  privacy: (_, field) => field.checked ? '' : 'Bitte bestätigen Sie, dass Sie die Datenschutzerklärung zur Kenntnis genommen haben.'
};

function validateField(field) {
  const validator = validators[field.name];
  if (!validator) return true;

  const message = validator(field.value, field);
  const wrapper = field.closest('div');
  const error = wrapper ? wrapper.querySelector('.error-message') : null;

  field.classList.toggle('invalid', Boolean(message));
  field.setAttribute('aria-invalid', String(Boolean(message)));
  if (error) {
    error.id = `${field.id}-error`;
    error.textContent = message;
    field.setAttribute('aria-describedby', error.id);
  }

  return !message;
}

form?.querySelectorAll('input, select, textarea').forEach((field) => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.classList.contains('invalid')) validateField(field);
  });
});

form?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const fields = [...form.querySelectorAll('input, select, textarea')];
  const isValid = fields.map(validateField).every(Boolean);

  if (!isValid) {
    formStatus.textContent = 'Bitte prüfen Sie die markierten Felder.';
    formStatus.className = 'text-sm text-red-600';
    form.querySelector('.invalid')?.focus();
    return;
  }

  const emailJsConfig = {
    publicKey: form.dataset.emailjsPublicKey?.trim(),
    serviceId: form.dataset.emailjsServiceId?.trim(),
    templateId: form.dataset.emailjsTemplateId?.trim()
  };

  if (Object.values(emailJsConfig).some((value) => !value)) {
    formStatus.textContent = 'Das Kontaktformular ist noch nicht mit EmailJS verbunden.';
    formStatus.className = 'text-sm text-amber-700';
    return;
  }

  try {
    submitButton.disabled = true;
    submitButton.textContent = 'Wird gesendet …';
    formStatus.textContent = '';

    if (!window.emailjs) {
      throw new Error('EmailJS konnte nicht geladen werden.');
    }

    await window.emailjs.sendForm(
      emailJsConfig.serviceId,
      emailJsConfig.templateId,
      form,
      { publicKey: emailJsConfig.publicKey }
    );

    form.reset();
    formStatus.textContent = 'Vielen Dank! Ihre Anfrage wurde erfolgreich gesendet.';
    formStatus.className = 'text-sm text-green-700';
  } catch (error) {
    console.error('Fehler beim Senden:', error);
    formStatus.textContent = 'Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder rufen Sie uns an.';
    formStatus.className = 'text-sm text-red-600';
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Unverbindliche Anfrage senden <span aria-hidden="true">→</span>';
  }
});
