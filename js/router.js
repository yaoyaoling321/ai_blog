/**
 * Hash-based Router
 * ========================================
 * Simple SPA router that matches URL hash fragments to route handlers.
 * Routes support:
 *   - Static: #/about
 *   - Parameterized: #/article/:slug, #/tag/:tag
 *   - Default: #/ (home)
 *   - Fallback: 404 for unmatched routes
 */

/**
 * Route table definition.
 * Each route has a `pattern` (regex) and a `handler` function.
 * Patterns are tested in order; first match wins.
 */
const routes = [
  {
    // Home: #/ or empty hash
    pattern: /^#\/$|^$/,
    handler: (match) => renderHome(),
  },
  {
    // Article detail: #/article/some-slug
    pattern: /^#\/article\/([a-z0-9-]+)$/,
    handler: (match) => renderArticle(match[1]),
  },
  {
    // Tag filter: #/tag/some-tag
    pattern: /^#\/tag\/(.+)$/,
    handler: (match) => renderHome(decodeURIComponent(match[1])),
  },
  {
    // About: #/about
    pattern: /^#\/about$/,
    handler: () => renderAbout(),
  },
];

/**
 * Router initialization: listen for hash changes and handle the current route.
 */
function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  // Handle initial route (including empty hash)
  handleRoute();
}

/**
 * Match the current hash against the route table and invoke the handler.
 */
function handleRoute() {
  const hash = window.location.hash || '#/';

  // Scroll to top on route change
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Update active nav link styling
  updateActiveNavLink(hash);

  // Find and execute matching route
  for (const route of routes) {
    const match = hash.match(route.pattern);
    if (match) {
      route.handler(match);
      return;
    }
  }

  // No match → 404
  render404();
}

/**
 * Navigate to a route programmatically.
 */
function navigateTo(path) {
  window.location.hash = path;
}

/**
 * Update the active state of navigation links.
 */
function updateActiveNavLink(hash) {
  const links = document.querySelectorAll('[data-route]');
  links.forEach(link => {
    const route = link.getAttribute('data-route');
    if (route === '/' && (hash === '#/' || hash === '')) {
      link.classList.add('active');
    } else if (route !== '/' && hash === `#${route}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Also update mobile menu links
  const mobileLinks = document.querySelectorAll('.mobile-link[data-route]');
  mobileLinks.forEach(link => {
    const route = link.getAttribute('data-route');
    if (route === '/' && (hash === '#/' || hash === '')) {
      link.classList.add('active');
    } else if (route !== '/' && hash === `#${route}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
