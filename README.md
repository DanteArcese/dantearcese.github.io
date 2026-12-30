# dantearcese.github.io

My personal site, built with [Astro](https://astro.build) and hosted on GitHub Pages.

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run deploy   # publish main
```

## Write a post

Add a file to `src/content/writing/`. Its name becomes the address, so `my-post.mdx` is published at `/writing/my-post/`.

```md
---
title: The title
summary: One sentence for the home page and search results.
date: 2027-01-05
category: Ghost Controller
---

The post.
```

Projects are listed in `src/data/projects.ts`.
