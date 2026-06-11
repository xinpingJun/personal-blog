export interface Post {
  slug: string;
  title: string;
  titleZh: string;
  description: string;
  descriptionZh: string;
  date: string;
  tags: string[];
  tagsZh: string[];
  content: string;
  contentZh: string;
}

const posts: Post[] = [
  {
    slug: "hello-world",
    title: "Hello World",
    titleZh: "你好，世界",
    description: "Welcome to my blog! This is where I'll share what I'm learning and building.",
    descriptionZh: "欢迎来到我的博客！这里我会分享我正在学习和构建的东西。",
    date: "2026-06-11",
    tags: ["Next.js", "TypeScript"],
    tagsZh: ["Next.js", "TypeScript"],
    content: "This is my first post. I'm excited to start sharing my journey in web development and creative coding. Stay tuned for more content about React, Next.js, animations, and design!",
    contentZh: "这是我的第一篇文章。我很兴奋能开始分享我在 Web 开发和创意编程方面的旅程。敬请期待更多关于 React、Next.js、动画和设计的内容！",
  },
  {
    slug: "building-with-tailwind",
    title: "Building Beautiful UIs with Tailwind CSS",
    titleZh: "用 Tailwind CSS 构建美观界面",
    description: "How Tailwind CSS makes styling faster and more consistent.",
    descriptionZh: "Tailwind CSS 如何让样式编写更快更一致。",
    date: "2026-06-10",
    tags: ["CSS", "Design"],
    tagsZh: ["CSS", "设计"],
    content: "Tailwind CSS has completely changed how I approach styling. Instead of writing custom CSS, I can compose utility classes directly in my markup. This leads to faster development, more consistent designs, and less context switching.",
    contentZh: "Tailwind CSS 彻底改变了我处理样式的方式。不用写自定义 CSS，直接在标记中组合工具类。这让开发更快，设计更一致，上下文切换更少。",
  },
  {
    slug: "framer-motion-guide",
    title: "Getting Started with Framer Motion",
    titleZh: "Framer Motion 入门指南",
    description: "A practical introduction to animations in React with Framer Motion.",
    descriptionZh: "使用 Framer Motion 在 React 中实现动画的实战入门。",
    date: "2026-06-09",
    tags: ["React", "JavaScript"],
    tagsZh: ["React", "JavaScript"],
    content: "Framer Motion is a powerful animation library for React. In this post, I'll cover the basics: from simple fades and slides to more complex gesture-based interactions.",
    contentZh: "Framer Motion 是一个强大的 React 动画库。在这篇文章中，我会介绍基础知识：从简单的淡入淡出和滑动，到更复杂的基于手势的交互。",
  },
];

export function getAllPosts(locale: string) {
  return posts.map((p) => ({
    slug: p.slug,
    title: locale === "zh" ? p.titleZh : p.title,
    description: locale === "zh" ? p.descriptionZh : p.description,
    date: p.date,
    tags: locale === "zh" ? p.tagsZh : p.tags,
  }));
}

export function getPostBySlug(slug: string, locale: string) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return null;
  return {
    slug: post.slug,
    title: locale === "zh" ? post.titleZh : post.title,
    description: locale === "zh" ? post.descriptionZh : post.description,
    date: post.date,
    tags: locale === "zh" ? post.tagsZh : post.tags,
    content: locale === "zh" ? post.contentZh : post.content,
  };
}
