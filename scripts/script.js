const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });
  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// El control musical queda preparado visualmente. No reproduce audio hasta añadir una pista autorizada.
const musicButton = document.querySelector('.music-button');
if (musicButton) {
  musicButton.addEventListener('click', () => {
    const state = musicButton.querySelector('.music-state');
    if (state) state.textContent = 'Próximamente';
    musicButton.setAttribute('aria-pressed', 'false');
    musicButton.title = 'Añadiremos música cuando elijas una pista';
  });
}

const revealTargets = document.querySelectorAll('.intro-section, .detail-heading, .detail-content, .ideas-section, .contact-section');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(target => {
    target.classList.add('reveal');
    observer.observe(target);
  });
}

// Invitación sonora: aparece cuando la persona comienza a explorar la página.
const musicPanel = document.querySelector('#music-panel');
const musicOpen = document.querySelector('.music-open');
const musicClose = document.querySelector('.music-close');
const musicWidget = document.querySelector('.music-widget');
const musicSideButtons = document.querySelectorAll('.music-side');
const selectionDescription = document.querySelector('.selection-description');
let musicPanelShown = false;

function setMusicPanel(open) {
  if (!musicPanel || !musicOpen) return;
  musicPanel.classList.toggle('is-visible', open);
  musicPanel.setAttribute('aria-hidden', String(!open));
  musicOpen.setAttribute('aria-expanded', String(open));
}

musicOpen?.addEventListener('click', () => {
  setMusicPanel(!musicPanel.classList.contains('is-visible'));
});
musicClose?.addEventListener('click', () => setMusicPanel(false));

musicSideButtons.forEach(button => {
  button.addEventListener('click', () => {
    musicSideButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    if (selectionDescription) {
      selectionDescription.textContent = button.dataset.side === 'logico'
        ? 'Tres canciones elegidas por mí para pensar, explorar y concentrarse.'
        : 'Tres canciones elegidas por mí para imaginar, sentir y crear.';
    }
  });
});

window.addEventListener('scroll', () => {
  if (!musicPanelShown && window.scrollY > 160) {
    musicPanelShown = true;
    setMusicPanel(true);
  }
}, { passive: true });
