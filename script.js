const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const themeColor = document.querySelector('meta[name="theme-color"]');
const profileImage = document.querySelector('.profile-image');
const profilePlaceholder = document.querySelector('.profile-placeholder');
const imageLightbox = document.getElementById('imageLightbox');

if (themeToggle) {
  const savedTheme = localStorage.getItem('portfolio-theme');

  const setTheme = (theme) => {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
    themeToggle.title = `Switch to ${isDark ? 'light' : 'dark'} theme`;

    if (themeIcon) {
      themeIcon.textContent = isDark ? '☀' : '☾';
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Light' : 'Dark';
    }
    if (themeColor) {
      themeColor.content = isDark ? '#0c1511' : '#f6f7f5';
    }
  };

  const initialTheme = savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : 'dark';
  setTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });
}

if (imageLightbox) {
  const lightboxImage = imageLightbox.querySelector('img');
  const closeButton = imageLightbox.querySelector('.lightbox-close');

  if (lightboxImage && closeButton) {
    let returnFocusTo = null;

    const closeLightbox = () => {
      if (imageLightbox.open) {
        imageLightbox.close();
      }
      returnFocusTo?.focus();
      returnFocusTo = null;
    };

    document.querySelectorAll('.zoomable-image').forEach((image) => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `View full-size image: ${image.alt}`);

      const openLightbox = () => {
        lightboxImage.src = image.currentSrc;
        lightboxImage.alt = image.alt;
        returnFocusTo = image;
        imageLightbox.showModal();
      };

      image.addEventListener('click', openLightbox);
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox();
        }
      });
    });

    closeButton.addEventListener('click', closeLightbox);
    imageLightbox.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      }
    });
    imageLightbox.addEventListener('cancel', closeLightbox);
    imageLightbox.addEventListener('click', (event) => {
      if (event.target === imageLightbox) {
        closeLightbox();
      }
    });
  }
}

if (profileImage && profilePlaceholder) {
  const showProfilePlaceholder = () => {
    profileImage.hidden = true;
    profilePlaceholder.classList.add('is-visible');
  };

  profileImage.addEventListener('error', showProfilePlaceholder, { once: true });
  if (profileImage.complete && profileImage.naturalWidth === 0) {
    showProfilePlaceholder();
  }
}

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}
