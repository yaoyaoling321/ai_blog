/**
 * Page Renderers
 * ========================================
 * Each function renders a full page into the #mainContent container.
 * Uses the SITE_CONFIG, ARTICLES, ABOUT_CONTENT from config.js.
 */

const mainContent = document.getElementById('mainContent');

// Track loaded articles to avoid re-fetching
const articleCache = {};

/**
 * Load and parse a markdown file.
 */
async function loadMarkdown(filePath) {
  if (articleCache[filePath]) {
    return articleCache[filePath];
  }
  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error(`Failed to load ${filePath}`);
    const markdown = await response.text();
    articleCache[filePath] = markdown;
    return markdown;
  } catch (err) {
    console.error('Error loading markdown:', err);
    return null;
  }
}

/**
 * Render the home page — article cards + sidebar.
 * @param {string|null} tagFilter - Optional tag to filter articles by.
 */
async function renderHome(tagFilter = null) {
  const articles = tagFilter ? getArticlesByTag(tagFilter) : ARTICLES;
  const tagStats = getTagStats();
  const recentArticles = ARTICLES.slice(0, 5);

  const titleText = tagFilter
    ? `标签: ${tagFilter}`
    : '最新文章';

  const subtitleText = tagFilter
    ? `找到 ${articles.length} 篇相关文章`
    : `共 ${ARTICLES.length} 篇文章`;

  const articlesHTML = articles.length > 0
    ? articles.map(article => `
      <article class="article-card">
        <h2 class="article-card-title">
          <a href="#/article/${article.slug}">${escapeHTML(article.title)}</a>
        </h2>
        <div class="article-card-meta">
          <span class="article-card-date">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            ${formatDate(article.date)}
          </span>
          <div class="article-card-tags">
            ${article.tags.map(tag => `<a href="#/tag/${encodeURIComponent(tag)}" class="tag">${escapeHTML(tag)}</a>`).join('')}
          </div>
        </div>
        <p class="article-card-summary">${escapeHTML(article.summary)}</p>
        <a href="#/article/${article.slug}" class="article-card-readmore">
          阅读全文
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </article>
    `).join('')
    : `
      <div style="text-align:center;padding:48px 0;color:var(--text-muted);">
        <p style="font-size:1.1rem;margin-bottom:8px;">暂无文章</p>
        <p style="font-size:0.9rem;">${tagFilter ? '该标签下还没有文章，试试其他标签吧' : '还没有发布任何文章'}</p>
        ${tagFilter ? '<a href="#/" style="color:var(--accent);">查看全部文章</a>' : ''}
      </div>
    `;

  mainContent.className = 'main-content page-home';
  mainContent.innerHTML = `
    <div class="articles-section">
      <h1 class="section-header">${escapeHTML(titleText)}</h1>
      <p class="section-subtitle">${escapeHTML(subtitleText)}</p>
      ${articlesHTML}
    </div>

    <aside class="sidebar">
      <!-- Search widget -->
      <div class="sidebar-widget">
        <h3 class="sidebar-widget-title">搜索</h3>
        <div class="sidebar-search">
          <input type="text" id="sidebarSearchInput" placeholder="搜索文章..." autocomplete="off">
          <button id="sidebarSearchBtn">搜索</button>
        </div>
      </div>

      <!-- Tag cloud -->
      <div class="sidebar-widget">
        <h3 class="sidebar-widget-title">标签</h3>
        <div class="tag-cloud">
          ${tagStats.map(({ tag, count }) => `
            <a href="#/tag/${encodeURIComponent(tag)}" class="tag">
              ${escapeHTML(tag)}<span class="tag-count">(${count})</span>
            </a>
          `).join('')}
        </div>
      </div>

      <!-- Recent posts -->
      <div class="sidebar-widget">
        <h3 class="sidebar-widget-title">最近文章</h3>
        <ul class="recent-posts">
          ${recentArticles.map(article => `
            <li class="recent-post-item">
              <a href="#/article/${article.slug}">
                ${escapeHTML(article.title)}
                <span class="recent-post-date">${formatDate(article.date)}</span>
              </a>
            </li>
          `).join('')}
        </ul>
      </div>
    </aside>
  `;

  // Bind sidebar search
  setTimeout(() => {
    const sidebarInput = document.getElementById('sidebarSearchInput');
    const sidebarBtn = document.getElementById('sidebarSearchBtn');
    if (sidebarInput && sidebarBtn) {
      const doSidebarSearch = () => {
        const query = sidebarInput.value.trim();
        if (query) {
          window.location.hash = '#/';
          setTimeout(() => showSearchResults(query), 100);
        }
      };
      sidebarBtn.addEventListener('click', doSidebarSearch);
      sidebarInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') doSidebarSearch();
      });
    }
  }, 0);
}

/**
 * Render an article detail page.
 * @param {string} slug - Article slug.
 */
async function renderArticle(slug) {
  const article = getArticleBySlug(slug);

  if (!article) {
    render404();
    return;
  }

  const markdown = await loadMarkdown(article.file);

  if (markdown === null) {
    mainContent.className = 'main-content page-404';
    mainContent.innerHTML = `
      <div class="page-404">
        <div class="code-404">!</div>
        <p class="message-404">无法加载文章内容，请稍后重试。</p>
        <a href="#/" class="btn-home">返回首页</a>
      </div>
    `;
    return;
  }

  // Configure marked.js
  marked.setOptions({
    highlight: function (code, lang) {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return hljs.highlight(code, { language: lang }).value;
        } catch (e) {
          // fall through
        }
      }
      return hljs.highlightAuto(code).value;
    },
    breaks: true,
    gfm: true,
  });

  const htmlContent = marked.parse(markdown);

  // Nav links
  const currentIndex = ARTICLES.findIndex(a => a.slug === slug);
  const prevArticle = currentIndex > 0 ? ARTICLES[currentIndex - 1] : null;
  const nextArticle = currentIndex < ARTICLES.length - 1 ? ARTICLES[currentIndex + 1] : null;

  const navHTML = (prevArticle || nextArticle) ? `
    <nav class="article-footer-nav">
      ${prevArticle ? `
        <a href="#/article/${prevArticle.slug}" class="article-nav-item">
          <div class="article-nav-label">← 上一篇</div>
          <div class="article-nav-title">${escapeHTML(prevArticle.title)}</div>
        </a>
      ` : '<div></div>'}
      ${nextArticle ? `
        <a href="#/article/${nextArticle.slug}" class="article-nav-item article-nav-next">
          <div class="article-nav-label">下一篇 →</div>
          <div class="article-nav-title">${escapeHTML(nextArticle.title)}</div>
        </a>
      ` : '<div></div>'}
    </nav>
  ` : '';

  mainContent.className = 'main-content page-article';
  mainContent.innerHTML = `
    <a href="#/" class="article-back">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
      返回首页
    </a>

    <header class="article-header">
      <h1 class="article-title">${escapeHTML(article.title)}</h1>
      <div class="article-meta">
        <span class="article-date">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
          </svg>
          ${formatDate(article.date)}
        </span>
        <div class="article-tags">
          ${article.tags.map(tag => `<a href="#/tag/${encodeURIComponent(tag)}" class="tag">${escapeHTML(tag)}</a>`).join('')}
        </div>
      </div>
    </header>

    <div class="article-content">
      ${htmlContent}
    </div>

    ${navHTML}
  `;

  // Scroll to top after render
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/**
 * Render the about page.
 */
function renderAbout() {
  const sectionsHTML = ABOUT_CONTENT.sections.map(section => {
    if (section.skills) {
      return `
        <div class="about-block">
          <h2>${escapeHTML(section.title)}</h2>
          <ul class="skills-list">
            ${section.skills.map(skill => `<li class="skill-item">${escapeHTML(skill)}</li>`).join('')}
          </ul>
        </div>
      `;
    }
    // Convert newlines to <br> for multi-paragraph content
    const paragraphs = (section.content || '').split('\n').filter(p => p.trim());
    const contentHTML = paragraphs.map(p => `<p>${escapeHTML(p)}</p>`).join('\n');
    return `
      <div class="about-block">
        <h2>${escapeHTML(section.title)}</h2>
        ${contentHTML}
      </div>
    `;
  }).join('\n');

  mainContent.className = 'main-content page-about';
  mainContent.innerHTML = `
    <div class="about-header">
      <div class="about-avatar">${escapeHTML(ABOUT_CONTENT.avatar)}</div>
      <h1 class="about-name">${escapeHTML(ABOUT_CONTENT.name)}</h1>
      <p class="about-bio">${escapeHTML(ABOUT_CONTENT.bio)}</p>
    </div>

    <div class="about-content">
      ${sectionsHTML}
    </div>

    <div class="about-block" style="margin-top:32px;">
      <h2>联系我</h2>
      <div class="social-links">
        ${SITE_CONFIG.social.github ? `
          <a href="${escapeHTML(SITE_CONFIG.social.github)}" target="_blank" rel="noopener noreferrer" class="social-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </a>
        ` : ''}
        ${SITE_CONFIG.social.email ? `
          <a href="mailto:${escapeHTML(SITE_CONFIG.social.email)}" class="social-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            邮件
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Render the 404 page.
 */
function render404() {
  mainContent.className = 'main-content page-404';
  mainContent.innerHTML = `
    <div class="page-404">
      <div class="code-404">404</div>
      <p class="message-404">抱歉，你访问的页面不存在。</p>
      <a href="#/" class="btn-home">返回首页</a>
    </div>
  `;
}

/**
 * Show search results in the search overlay.
 */
function showSearchResults(query) {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  if (!overlay || !input || !results) return;

  input.value = query;
  overlay.classList.add('active');

  const matched = searchArticles(query);

  if (matched.length === 0) {
    results.innerHTML = `<p class="search-result-empty">未找到相关文章</p>`;
    return;
  }

  results.innerHTML = matched.map(article => `
    <a href="#/article/${article.slug}" class="search-result-item">
      <div class="result-title">${escapeHTML(article.title)}</div>
      <div class="result-summary">${escapeHTML(article.summary)}</div>
    </a>
  `).join('');
}

/**
 * Escape HTML entities to prevent XSS.
 */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
