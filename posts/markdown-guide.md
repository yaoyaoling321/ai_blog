# Markdown 写作指南

一份全面的 Markdown 语法参考，助你快速上手博客写作。

---

## 标题

使用 `#` 号标记标题级别：

```markdown
# 一级标题
## 二级标题
### 三级标题
#### 四级标题
```

## 文本格式

- **粗体**：`**粗体**`
- *斜体*：`*斜体*`
- ~~删除线~~：`~~删除线~~`
- `行内代码`：`` `行内代码` ``

## 列表

### 无序列表

```markdown
- 项目一
- 项目二
  - 子项目 2.1
  - 子项目 2.2
```

### 有序列表

```markdown
1. 第一步
2. 第二步
3. 第三步
```

### 任务列表

```markdown
- [x] 已完成
- [ ] 待办事项
- [ ] 另一项任务
```

## 引用

> 这是一段引用文本。
>
> > 引用可以嵌套。

## 代码块

使用三个反引号包裹代码块，并指定语言：

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet('World');
```

```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(10))  # 55
```

```css
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}
```

## 表格

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `name` | `string` | `""` | 组件名称 |
| `size` | `number` | `16` | 字体大小 |
| `disabled` | `boolean` | `false` | 是否禁用 |

## 链接与图片

- 链接：`[Google](https://www.google.com)`
- 图片：`![替代文本](图片URL)`

## 分割线

三个或更多的 `-`、`*` 或 `_`：

---

## 行内 HTML

Markdown 支持直接插入 HTML：

<details>
<summary>点击展开更多内容</summary>

这里是隐藏的详细内容。

- 可以包含列表
- 和其他 Markdown 元素

</details>

---

## 提示

> **💡 写作建议**：好的技术文章应该结构清晰、代码可运行、解释到位。写完后再读一遍，确保新手也能看懂。
