# 管理后台使用指南

## 访问后台
`http://localhost:3000/admin`（本地）或 `https://你的域名/admin`（线上）
默认密码：`admin123`

## 文章管理

### 状态说明
- **已发布** — 前台可见，绿色圆点标识
- **草稿** — 前台不可见，仅后台可见，黄色圆点标识

### 操作流程
1. **新建文章** → 填写内容 → 勾选「创建后立即发布」或保存为草稿
2. **编辑文章** → 修改内容 → 点「保存」（仅存为草稿）或「保存并发布」（保存 + 部署）
3. **发布/下架** → 在文章列表点击按钮切换状态
4. **部署此篇** → 单篇文章提交 git + 部署到 Vercel
5. **部署全部** → 一次提交所有改动并部署

> **建议**：先「保存」攒几篇，最后点「部署全部」一次上线

## 从 Obsidian 导入

1. 点顶部导航「Obsidian 导入」
2. 浏览 vault 中的 Markdown 文件
3. 点「导入」→ 自动解析标题和日期 → 创建为草稿
4. 导入后自动跳转到编辑页，可继续修改

## 编辑器
- 支持 Markdown 格式（工具栏：加粗、斜体、标题、链接、图片、列表、引用、代码块）
- 可切换「编辑/预览」模式
- 中英文正文左右并排

## 文件结构
```
data/posts.json                ← 文章数据（含 published 字段）
src/app/admin/                 ← 管理后台
src/app/admin/(protected)/     ← 需要登录的页面
src/app/admin/login/           ← 登录页
src/app/api/posts/             ← 文章 CRUD API
src/app/api/deploy/            ← 部署 API
src/app/api/obsidian/          ← Obsidian 导入 API
src/components/admin/          ← 管理后台组件
```

## 命令行部署
```bash
cd ~/Documents/develop/personal-blog
git add -A && git commit -m "update posts"
vercel --prod --yes
```
