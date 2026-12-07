# High-Level Design (HLD) — DevFolio

## 1. System Architecture
```
[Browser Client]
   ├── index.html (Semantic HTML5 + ARIA landmarks)
   ├── styles.css (Responsive Grid/Flexbox layout)
   └── app.js (ES Module)
         ├── Closure-cached Category Filter
         ├── Hash Router (#/project/:slug)
         ├── Async Stats Loader (Promise/Callback + async/await)
         └── Contact Form Validator
```

## 2. Deployment & CI/CD
- Static assets are hosted on GitHub Pages with `.nojekyll` and automated deployment on pushes to `main` via `.github/workflows/deploy.yml`.

## 3. Key Design Decisions
- **Zero-dependency ES Modules**: Keeps bundle size minimal and allows `app.js` to be imported directly in Node.js unit tests (`tests/app.test.mjs`) by guarding DOM initialization behind `typeof document !== "undefined"`.
- **Event Loop & Async Handling**: Uses `queueMicrotask` + `setTimeout` scheduling and Promise-wrapped callback adapters for predictable UI updates.
