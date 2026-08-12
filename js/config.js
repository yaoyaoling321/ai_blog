/**
 * Site Configuration & Article Metadata
 * ========================================
 * Edit this file to add/update articles and site settings.
 * Articles reference markdown files in the /posts/ directory.
 */

const SITE_CONFIG = {
  name: 'DevBlog',
  description: '个人技术博客 — 分享 Web 开发、编程技巧与技术思考',
  author: 'Blog Author',
  avatar: '👨‍💻',
  language: 'zh-CN',
  social: {
    github: 'https://github.com',
    email: 'hello@example.com',
  },
  footer: {
    copyright: '© 2025 DevBlog. All rights reserved.',
    powered: 'Powered by HTML, CSS & JavaScript · Hosted on GitHub Pages',
  },
};

/**
 * Articles array.
 * Each article requires:
 *   slug       - URL-friendly unique identifier (matches the .md filename)
 *   title      - Display title
 *   date       - ISO date string (YYYY-MM-DD)
 *   summary    - Short description for cards and SEO
 *   tags       - Array of tag strings
 *   file       - Path to the markdown file (relative to index.html)
 *
 * Articles are displayed in array order (newest first is recommended).
 */
const ARTICLES = [
  {
    slug: 'hello-world',
    title: '欢迎来到我的博客',
    date: '2025-08-01',
    summary: '这是我的第一篇博客文章。在这里我将分享技术学习心得、项目经验和一些有趣的发现。',
    tags: ['随笔', '公告'],
    file: 'posts/hello-world.md',
  },
  {
    slug: 'markdown-guide',
    title: 'Markdown 写作指南',
    date: '2025-08-05',
    summary: '一篇全面的 Markdown 语法指南，涵盖标题、代码块、表格、任务列表等常用格式。',
    tags: ['教程', '工具'],
    file: 'posts/markdown-guide.md',
  },
  {
    slug: 'web-dev-tips',
    title: '现代 Web 开发技巧分享',
    date: '2025-08-10',
    summary: '分享一些实用的前端开发技巧和最佳实践，包括性能优化、无障碍访问和开发工具的使用。',
    tags: ['前端', 'JavaScript', '教程'],
    file: 'posts/web-dev-tips.md',
  },
];

/**
 * About page content. Edit to personalize.
 */
const ABOUT_CONTENT = {
  name: 'Blog Author',
  avatar: '👨‍💻',
  bio: '热爱技术与写作的全栈开发者，专注于 Web 开发和开源项目。',
  sections: [
    {
      title: '关于我',
      content: '你好！我是一名全栈开发者，热爱构建优雅、实用的 Web 应用。工作之余，我喜欢探索新技术、写博客分享知识，并为开源社区做贡献。\n\n这个博客记录了我的学习历程和思考，希望能对你有所启发。',
    },
    {
      title: '技能 & 兴趣',
      skills: ['JavaScript', 'TypeScript', 'React', 'Vue.js', 'Node.js', 'Python', 'CSS', 'Git', 'Docker', 'Linux'],
    },
    {
      title: '联系我',
      content: '欢迎通过以下方式与我交流，无论是技术讨论还是合作想法，都很乐意沟通！',
    },
  ],
};

/**
 * Helper: Get tag statistics for the tag cloud.
 * Returns an array of { tag, count } sorted by count descending.
 */
function getTagStats() {
  const tagMap = {};
  ARTICLES.forEach(article => {
    article.tags.forEach(tag => {
      tagMap[tag] = (tagMap[tag] || 0) + 1;
    });
  });
  return Object.entries(tagMap)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Helper: Get articles filtered by tag.
 */
function getArticlesByTag(tag) {
  return ARTICLES.filter(article =>
    article.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Helper: Search articles by query (matches title, summary, and tags).
 */
function searchArticles(query) {
  const q = query.toLowerCase().trim();
  if (!q) return ARTICLES;
  return ARTICLES.filter(article =>
    article.title.toLowerCase().includes(q) ||
    article.summary.toLowerCase().includes(q) ||
    article.tags.some(t => t.toLowerCase().includes(q))
  );
}

/**
 * Helper: Get a single article by slug.
 */
function getArticleBySlug(slug) {
  return ARTICLES.find(a => a.slug === slug) || null;
}

/**
 * Helper: Format a date string for display.
 */
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
