# 现代 Web 开发技巧分享

分享一些实用的前端开发技巧和最佳实践，助你写出更高质量的代码。

---

## 1. 善用 CSS 自定义属性

CSS 自定义属性（变量）让主题切换和样式管理变得简单：

```css
:root {
  --color-primary: #2563eb;
  --color-bg: #ffffff;
  --color-text: #1e293b;
  --spacing-unit: 8px;
}

[data-theme="dark"] {
  --color-bg: #0f172a;
  --color-text: #f1f5f9;
}

.card {
  background: var(--color-bg);
  color: var(--color-text);
  padding: calc(var(--spacing-unit) * 3);
}
```

### 优势

- 全局修改一处，所有引用自动更新
- 运行时动态切换，无需重新编译
- 配合 `prefers-color-scheme` 实现自动暗色模式

---

## 2. 语义化 HTML 提升可访问性

使用正确的 HTML 标签不仅有利于 SEO，还能让屏幕阅读器更好地理解页面结构：

```html
<!-- ❌ 不推荐 -->
<div class="header">
  <div class="nav">
    <div class="button" onclick="...">菜单</div>
  </div>
</div>

<!-- ✅ 推荐 -->
<header>
  <nav aria-label="主导航">
    <button aria-expanded="false" aria-label="打开菜单">菜单</button>
  </nav>
</header>
```

### 常用语义标签

| 标签 | 用途 |
|------|------|
| `<header>` | 页头 / 区块头部 |
| `<nav>` | 导航链接组 |
| `<main>` | 页面主要内容 |
| `<article>` | 独立的内容单元 |
| `<section>` | 内容分区 |
| `<aside>` | 侧边栏 / 补充内容 |
| `<footer>` | 页脚 |

---

## 3. 图片懒加载

只需添加 `loading="lazy"` 属性，浏览器就会在图片即将进入视口时才加载：

```html
<img
  src="large-photo.jpg"
  loading="lazy"
  alt="风景照片"
  width="800"
  height="600"
/>
```

**注意**：始终设置 `width` 和 `height` 属性，避免加载时页面布局抖动（CLS）。

---

## 4. 使用 `fetch` 的现代化写法

```javascript
// 带超时的 fetch
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

// 使用
try {
  const data = await fetchWithTimeout('/api/data', 3000);
  console.log(data);
} catch (err) {
  console.error('请求失败:', err.message);
}
```

---

## 5. 防抖与节流

高频事件（滚动、输入、resize）需要用防抖或节流控制执行频率：

```javascript
// 防抖：延迟执行，适合搜索输入
function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// 节流：固定频率执行，适合滚动事件
function throttle(fn, interval = 100) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn.apply(this, args);
    }
  };
}
```

---

## 6. 使用 `Intl` API 格式化

原生国际化 API，无需第三方库：

```javascript
// 日期格式化
const formatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});
formatter.format(new Date()); // "2025年8月10日"

// 相对时间
const rtf = new Intl.RelativeTimeFormat('zh-CN', { numeric: 'auto' });
rtf.format(-3, 'day'); // "3天前"

// 数字格式化
new Intl.NumberFormat('zh-CN').format(1234567); // "1,234,567"
```

---

## 总结

这些技巧都是日常开发中非常实用的。坚持使用它们，你的代码质量和开发体验都会有明显提升。

如果你有其他好用的技巧，欢迎在评论区分享讨论！
