# tatawek.com

The portfolio of Tarek Al Ahmadieh, full-stack developer and security and machine learning researcher in Lebanon.

**Live site:** https://www.tatawek.com/ · **Write-ups:** https://www.tatawek.com/writing.html

Built with React 19, Vite and Tailwind CSS. The homepage is rendered to HTML at build time, so search engines and AI
assistants can read it without running JavaScript.

## Run it

```bash
npm install
npm run dev
```

The contact form uses EmailJS and reads its keys from `.env`.

## Where things are

- `src/sections`: the homepage sections
- `public/writing`: the write-ups, as plain HTML pages
- `prerender.js`: puts the rendered homepage into `dist/index.html` after the build
- `vercel.json`: hosting settings and security headers

To add a write-up, put the page in `public/writing`, then link it from `public/writing.html` and add it to
`public/sitemap.xml` and `public/llms.txt`.
