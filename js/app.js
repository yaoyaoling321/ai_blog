/**
 * Application Initialization & Interactive Features
 * ========================================
 * - Dark mode toggle with localStorage persistence
 * - Search overlay management
 * - Mobile menu toggle
 * - Back-to-top button behavior
 * - Navigation link click handling
 */

(function () {
  'use strict';

  // ==========================================
  // Dark Mode
  // ==========================================

  const themeToggle = document.getElementById('themeToggle');
  const hljsLight = document.getElementById('hljs-light');
  const hljsDark = document.getElementById('hljs-dark');

  /**
   * Apply the given theme and persist to localStorage.
   * @param {'light'|'dark'} theme
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Toggle highlight.js theme
    if (theme === 'dark') {
      hljsLight.setAttribute('disabled', '');
      hljsDark.removeAttribute('disabled');
    } else {
      hljsDark.setAttribute('disabled', '');
      hljsLight.removeAttribute('disabled');
    }
  }

  /**
   * Determine the initial theme from localStorage or system preference.
   */
  function getInitialTheme() {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    // Fall back to system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  // Apply initial theme
  const initialTheme = getInitialTheme();
  applyTheme(initialTheme);

  // Listen for system preference changes (only when no manual override)
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  // Toggle button
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ==========================================
  // Search Overlay
  // ==========================================

  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function openSearch() {
    searchOverlay.classList.add('active');
    searchInput.focus();
    // If there's text, trigger search
    if (searchInput.value.trim()) {
      showSearchResults(searchInput.value.trim());
    }
  }

  function closeSearch() {
    searchOverlay.classList.remove('active');
    searchResults.innerHTML = '';
  }

  searchToggle.addEventListener('click', () => {
    if (searchOverlay.classList.contains('active')) {
      closeSearch();
    } else {
      openSearch();
    }
  });

  searchClose.addEventListener('click', closeSearch);

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
      closeSearch();
      searchToggle.focus();
    }
    // Open with Ctrl+K or Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  // Live search as user types
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim();
    if (query) {
      showSearchResults(query);
    } else {
      searchResults.innerHTML = '';
    }
  });

  // ==========================================
  // Mobile Menu
  // ==========================================

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    const isActive = mobileMenu.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isActive);
  });

  // Close mobile menu on link click
  mobileMenu.addEventListener('click', (e) => {
    if (e.target.classList.contains('mobile-link')) {
      mobileMenu.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Close mobile menu on window resize (if desktop)
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileMenu.classList.contains('active')) {
      mobileMenu.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // ==========================================
  // Back to Top Button
  // ==========================================

  const backToTop = document.getElementById('backToTop');

  function toggleBackToTop() {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==========================================
  // Navigation Link Click (close mobile menu)
  // ==========================================

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // ==========================================
  // Initialize Router
  // ==========================================

  initRouter();

  // Log startup info
  console.log(
    `%c${SITE_CONFIG.name}%c ready · ${ARTICLES.length} articles loaded`,
    'font-weight:700;color:#2563eb;', 'color:#64748b;'
  );

})();
