/**
 * DevFolio interactive module.
 * Demonstrates closures, hoisting-safe helpers, event loop scheduling,
 * callback-to-Promise adapters, async/await, client-side hash routing,
 * and form validation.
 */

export const PROJECTS = [
  {
    slug: "jeevanswar",
    title: "JeevanSwar",
    category: "Health",
    summary: "A Hindi-first, voice-enabled medicine diary and daily planner for seniors and their families.",
    repo: "https://github.com/parthsmart/jeevanswar",
    stack: ["HTML", "Web Speech API", "LocalStorage"]
  },
  {
    slug: "mistakememo",
    title: "MistakeMemo",
    category: "Developer tools",
    summary: "A personal archive for recording debugging mistakes and finding the fix when a similar issue comes up.",
    repo: "https://github.com/parthsmart/Mistake-Memo",
    stack: ["TypeScript", "Search", "IndexedDB"]
  },
  {
    slug: "navigator",
    title: "AI Career Navigator",
    category: "Education",
    summary: "A learning roadmap that connects the skills you need for a target role to projects and milestones.",
    repo: "https://github.com/parthsmart/AINAVIGATOR",
    stack: ["React", "LLM Prompts", "Roadmaps"]
  }
];

/**
 * Closure-based memoized project filter factory.
 * Encapsulates a private cache map inside the returned function's lexical scope.
 */
export function createProjectFilter(projects = PROJECTS) {
  const cache = new Map();

  return function filterByCategory(category = "All") {
    const key = String(category).trim().toLowerCase() || "all";
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result =
      key === "all"
        ? [...projects]
        : projects.filter((p) => p.category.toLowerCase() === key);
    cache.set(key, result);
    return result;
  };
}

/**
 * Callback-based async simulation converted into a Promise (Promises vs callbacks).
 */
export function fetchStatsWithCallback(slug, callback) {
  setTimeout(() => {
    const found = PROJECTS.find((p) => p.slug === slug);
    if (!found) {
      callback(new Error(`Unknown project: ${slug}`), null);
      return;
    }
    callback(null, { slug, stars: 12, status: "active" });
  }, 10);
}

export function fetchProjectStats(slug) {
  return new Promise((resolve, reject) => {
    fetchStatsWithCallback(slug, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}

/**
 * Event loop microtask vs macrotask scheduler helper.
 */
export function scheduleUiFlush(onMicrotask, onMacrotask) {
  queueMicrotask(() => {
    onMicrotask("microtask");
  });
  setTimeout(() => {
    onMacrotask("macrotask");
  }, 0);
}

/**
 * Pure contact form validator.
 */
export function validateContactForm({ name, email, message }) {
  const errors = {};
  const trimmedName = String(name ?? "").trim();
  const trimmedEmail = String(email ?? "").trim();
  const trimmedMessage = String(message ?? "").trim();

  if (trimmedName.length < 2) {
    errors.name = "Please enter at least 2 characters for your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }
  if (trimmedMessage.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name: trimmedName, email: trimmedEmail, message: trimmedMessage }
  };
}

/**
 * Client-side hash router parser.
 */
export function parseHashRoute(hash = "") {
  const match = String(hash).match(/^#\/project\/([a-z0-9-]+)$/i);
  return match ? { route: "project", slug: match[1].toLowerCase() } : { route: "home", slug: null };
}

/* Browser DOM wiring (skipped when imported in Node unit tests) */
if (typeof document !== "undefined") {
  initPortfolio();
}

function initPortfolio() {
  const filterProjects = createProjectFilter(PROJECTS);
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectList = document.querySelector(".project-grid");
  const detailBanner = document.querySelector("#project-detail");
  const form = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  function renderProjects(category) {
    if (!projectList) return;
    const items = filterProjects(category);
    projectList.replaceChildren(
      ...items.map((proj) => {
        const li = document.createElement("li");
        const article = document.createElement("article");
        article.className = "project-card";
        article.innerHTML = `
          <p class="label">${escapeHtml(proj.category)}</p>
          <h3>${escapeHtml(proj.title)}</h3>
          <p>${escapeHtml(proj.summary)}</p>
          <div class="card-actions">
            <a href="#/project/${encodeURIComponent(proj.slug)}">Quick view</a>
            <a href="${encodeURI(proj.repo)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        `;
        li.appendChild(article);
        return li;
      })
    );
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      renderProjects(btn.dataset.filter);
    });
  });

  async function handleRouteChange() {
    if (!detailBanner) return;
    const parsed = parseHashRoute(window.location.hash);
    if (parsed.route !== "project") {
      detailBanner.hidden = true;
      return;
    }
    const project = PROJECTS.find((p) => p.slug === parsed.slug);
    if (!project) {
      detailBanner.hidden = true;
      return;
    }
    detailBanner.hidden = false;
    detailBanner.textContent = `Loading ${project.title} details...`;
    try {
      const stats = await fetchProjectStats(project.slug);
      detailBanner.innerHTML = `
        <strong>${escapeHtml(project.title)}</strong> (${escapeHtml(project.category)}) —
        Stack: ${escapeHtml(project.stack.join(", "))} • Status: ${escapeHtml(stats.status)}
        <a href="#projects" class="close-detail">Close</a>
      `;
    } catch (err) {
      detailBanner.textContent = err.message;
    }
  }

  window.addEventListener("hashchange", handleRouteChange);
  handleRouteChange();

  if (form && formStatus) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = {
        name: form.elements.name?.value,
        email: form.elements.email?.value,
        message: form.elements.message?.value
      };
      const result = validateContactForm(data);
      if (!result.valid) {
        formStatus.className = "form-status error";
        formStatus.textContent = Object.values(result.errors).join(" ");
        return;
      }
      formStatus.className = "form-status loading";
      formStatus.textContent = "Validating and queueing message...";
      await new Promise((r) => setTimeout(r, 150));
      formStatus.className = "form-status success";
      formStatus.textContent = `Thanks, ${result.sanitized.name}! Your message is ready to send.`;
      form.reset();
    });
  }
}

// Function declaration hoisted for use inside initPortfolio above
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
