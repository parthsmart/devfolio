# Product Requirements Document (PRD) — DevFolio

## 1. Overview
DevFolio is a responsive developer portfolio for Parth Garg showcasing projects across Health, Developer Tools, and Education, with interactive category filtering, client-side hash routing, and a validated contact form.

## 2. Goals & Target Users
- **Recruiters & Reviewers**: Quickly browse projects, filter by domain, inspect stack/status via quick-view routing, and send inquiries.
- **Accessibility**: Keyboard-navigable UI with skip links, `aria-pressed` filter states, and `aria-live` status announcements.

## 3. Functional Requirements
- **FR-1**: Display responsive hero, project grid, and contact footer across mobile (`390px`) and desktop (`1280px`).
- **FR-2**: Filter projects by category (`All`, `Health`, `Developer tools`, `Education`) with memoized lookup.
- **FR-3**: Support client-side hash routing (`#/project/:slug`) to load project stack and active status asynchronously.
- **FR-4**: Validate contact form inputs (`name >= 2 chars`, valid `email`, `message >= 10 chars`) and display loading/error/success states.

## 4. Non-Functional Requirements
- Zero runtime framework overhead (vanilla ES modules + semantic HTML/CSS).
- Automated deployment to GitHub Pages via `.github/workflows/deploy.yml`.
- Unit test coverage via `node --test`.
