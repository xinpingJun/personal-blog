# 如何管理文章

## 方式一：通过管理后台（推荐）

访问 `http://localhost:3000/admin`（本地）或 `https://你的域名/admin`（线上）

1. **登录**：输入管理员密码
2. **新建文章**：点击右上角「新建文章」，填写中英文标题、简介、标签和正文
3. **编辑文章**：在文章列表点击「编辑」
4. **删除文章**：在文章列表点击「删除」
5. **部署上线**：编辑完成后，点击「部署到线上」一键部署

## 方式二：直接编辑数据文件

修改 `data/posts.json`，在数组末尾添加新文章：

```json
{
  "slug": "your-post-slug",
  "title": "English Title",
  "titleZh": "中文标题",
  "description": "English description...",
  "descriptionZh": "中文简介...",
  "date": "2026-06-11",
  "tags": ["AI", "LLM"],
  "tagsZh": ["AI", "大语言模型"],
  "content": "Full article content in English...",
  "contentZh": "完整的中文文章内容..."
}
```

### 可用标签
- `AI` / `LLM` / `Python` / `Tutorial` / `RAG`
- `React` / `Next.js` / `TypeScript` / `JavaScript` / `CSS` / `Design`
- 新增标签会自动使用默认颜色
- 如需添加新标签颜色，编辑 `src/components/BlogCard.tsx` 中的 `tagColors`

## 部署

```bash
# 方式一：管理后台点击「部署到线上」
# 方式二：命令行
cd ~/Documents/develop/personal-blog
git add -A && git commit -m "update posts"
vercel --prod --yes
```

## 文件结构速查

```
data/posts.json          ← 文章数据（增删改这里）
src/lib/posts.ts         ← 读取 data/posts.json 供页面使用
src/app/admin/           ← 管理后台页面
src/app/api/posts/       ← 文章 CRUD API
src/app/api/deploy/      ← 部署 API
src/messages/en.json     ← 英文翻译
src/messages/zh.json     ← 中文翻译
```
