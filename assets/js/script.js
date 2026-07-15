// Shared LearnPixel behavior: navigation, theme, article rendering, metadata, and utilities.
(function () {
  "use strict";

  const helpers = window.LearnPixelArticles;
  const config = window.LEARNPIXEL_CONFIG || {};
  const fallbackArticles = window.LEARNPIXEL_ARTICLES || [];
  let cachedArticles = [];
  let revealObserver = null;

  const select = (selector, scope) => (scope || document).querySelector(selector);
  const selectAll = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));

  document.documentElement.classList.add("js");
  document.addEventListener("DOMContentLoaded", init);

  function init() {
    setFooterYear();
    setActiveNavigation();
    initThemeToggle();
    initMobileNavigation();
    initScrollProgress();
    initScrollTopButton();
    initRevealAnimations();
    initContactForm();

    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (page === "article") initArticlePage();
  }

  async function initHomePage() {
    const articles = await loadArticles();
    renderFeaturedArticles(articles);

    if (window.LearnPixelSearch) {
      window.LearnPixelSearch.init(articles);
    }

    updateStructuredData({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: config.siteName || "LearnPixel",
      url: config.siteUrl || window.location.origin,
      description: "Beginner-friendly design tutorials for pixels, resolution, DPI, PPI, and creative tools.",
      publisher: {
        "@type": "Organization",
        name: config.siteName || "LearnPixel",
        email: config.contactEmail || ""
      },
      potentialAction: {
        "@type": "SearchAction",
        target: `${config.siteUrl || window.location.origin}/?q={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    });
  }

  async function initArticlePage() {
    const articles = await loadArticles();
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || params.get("slug");
    const article = helpers.getArticleById(articles, id);

    if (!article) {
      renderArticleError();
      return;
    }

    renderArticle(article, articles);
  }

  async function loadArticles() {
    if (cachedArticles.length) return cachedArticles;

    try {
      const liveArticles = await fetchLiveArticles();
      cachedArticles = liveArticles.length ? liveArticles : fallbackArticles;
    } catch (error) {
      cachedArticles = fallbackArticles;
    }

    return cachedArticles;
  }

  async function fetchLiveArticles() {
    if (!config.supabaseUrl || !config.supabaseKey || !helpers) return [];

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4500);

    try {
      const response = await fetch(`${config.supabaseUrl}/rest/v1/articles?order=created_at.desc`, {
        headers: {
          apikey: config.supabaseKey,
          Authorization: `Bearer ${config.supabaseKey}`
        },
        signal: controller.signal
      });

      if (!response.ok) throw new Error(`Article request failed: ${response.status}`);
      const data = await response.json();
      return data.map(helpers.normalizeArticle).sort(helpers.sortNewestFirst);
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function createArticleCard(article, options) {
    const settings = options || {};
    const card = document.createElement("a");
    card.className = settings.featured ? "article-card article-card--featured reveal" : "article-card reveal";
    card.href = helpers.getArticleUrl(article);
    card.setAttribute("aria-label", `Read ${article.title}`);

    const media = document.createElement("span");
    media.className = "article-card__media";

    const image = document.createElement("img");
    image.src = article.image;
    image.alt = `${article.title} cover image`;
    image.loading = settings.featured ? "eager" : "lazy";
    image.decoding = "async";
    media.append(image);

    const body = document.createElement("span");
    body.className = "article-card__body";

    const meta = document.createElement("span");
    meta.className = "article-meta";

    const category = document.createElement("span");
    category.className = "eyebrow";
    category.textContent = article.category;

    const time = document.createElement("time");
    time.dateTime = article.created_at;
    time.textContent = formatDate(article.created_at);

    meta.append(category, time);

    const title = document.createElement("span");
    title.className = "article-card__title";
    title.textContent = article.title;

    const excerpt = document.createElement("span");
    excerpt.className = "article-card__excerpt";
    excerpt.textContent = article.excerpt;

    const details = document.createElement("span");
    details.className = "article-card__details";
    details.textContent = `${article.readingTime} min read`;

    const readLink = document.createElement("span");
    readLink.className = "read-link";
    readLink.textContent = "Read article";

    body.append(meta, title, excerpt, details, readLink);
    card.append(media, body);
    observeReveal(card);
    return card;
  }

  function renderFeaturedArticles(articles) {
    const container = select("[data-featured-articles]");
    if (!container || !helpers) return;

    container.innerHTML = "";
    helpers.getFeaturedArticles(articles).forEach((article, index) => {
      container.append(createArticleCard(article, { featured: index === 0 }));
    });
  }

  function renderArticle(article, articles) {
    const root = select("[data-article-root]");
    const relatedRoot = select("[data-related-articles]");
    if (!root) return;

    document.title = `${article.title} | LearnPixel`;
    updateMeta("description", article.excerpt);
    updateMeta("og:title", `${article.title} | LearnPixel`, "property");
    updateMeta("og:description", article.excerpt, "property");
    updateMeta("og:image", article.image, "property");
    updateMeta("og:url", `${config.siteUrl || window.location.origin}/${helpers.getArticleUrl(article)}`, "property");
    updateMeta("twitter:title", `${article.title} | LearnPixel`);
    updateMeta("twitter:description", article.excerpt);
    updateMeta("twitter:image", article.image);
    updateCanonical(`${config.siteUrl || window.location.origin}/${helpers.getArticleUrl(article)}`);

    root.innerHTML = "";

    const articleNode = document.createElement("article");
    articleNode.className = "article-detail reveal";

    const header = document.createElement("header");
    header.className = "article-detail__header";

    const backLink = document.createElement("a");
    backLink.className = "text-link";
    backLink.href = "index.html#articles";
    backLink.textContent = "Back to tutorials";

    const category = document.createElement("span");
    category.className = "eyebrow";
    category.textContent = article.category;

    const title = document.createElement("h1");
    title.textContent = article.title;

    const meta = document.createElement("p");
    meta.className = "article-detail__meta";
    meta.textContent = `${formatDate(article.created_at)} · ${article.readingTime} min read`;

    const shareButton = document.createElement("button");
    shareButton.className = "button button--secondary";
    shareButton.type = "button";
    shareButton.textContent = "Share";
    shareButton.addEventListener("click", () => shareArticle(article));

    const shareStatus = document.createElement("span");
    shareStatus.className = "status-message";
    shareStatus.setAttribute("role", "status");
    shareStatus.dataset.shareStatus = "";

    header.append(backLink, category, title, meta, shareButton, shareStatus);

    const image = document.createElement("img");
    image.className = "article-detail__image";
    image.src = article.image;
    image.alt = `${article.title} cover image`;
    image.loading = "eager";
    image.decoding = "async";

    const body = document.createElement("div");
    body.className = "article-body";
    renderArticleBody(body, article.content);

    articleNode.append(header, image, body);
    root.append(articleNode);
    observeReveal(articleNode);

    if (relatedRoot) {
      renderRelatedArticles(relatedRoot, helpers.getRelatedArticles(articles, article, 3));
    }

    updateStructuredData({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.excerpt,
      image: article.image,
      datePublished: article.created_at,
      dateModified: article.created_at,
      author: {
        "@type": "Organization",
        name: config.siteName || "LearnPixel"
      },
      publisher: {
        "@type": "Organization",
        name: config.siteName || "LearnPixel"
      },
      mainEntityOfPage: `${config.siteUrl || window.location.origin}/${helpers.getArticleUrl(article)}`
    });
  }

  function renderArticleBody(container, content) {
    const blocks = String(content || "").split(/\n{2,}/).map((block) => block.trim()).filter(Boolean);
    blocks.forEach((block) => appendArticleBlock(container, block));
  }

  function appendArticleBlock(container, block) {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!lines.length) return;

    if (lines.length > 1 && isHeadingCandidate(lines[0])) {
      appendHeading(container, lines[0]);
      appendArticleBlock(container, lines.slice(1).join("\n"));
      return;
    }

    if (lines.length === 1 && isHeadingCandidate(lines[0])) {
      appendHeading(container, lines[0]);
      return;
    }

    if (lines.some((line) => line.includes("\t"))) {
      appendTable(container, lines);
      return;
    }

    if (lines.length > 1 && lines.every((line) => line.length <= 140)) {
      const list = document.createElement("ul");
      lines.forEach((line) => {
        const item = document.createElement("li");
        item.textContent = line;
        list.append(item);
      });
      container.append(list);
      return;
    }

    const paragraph = document.createElement("p");
    paragraph.textContent = block.replace(/\n/g, " ");
    container.append(paragraph);
  }

  function appendHeading(container, text) {
    const heading = document.createElement("h2");
    heading.textContent = text;
    container.append(heading);
  }

  function appendTable(container, lines) {
    const table = document.createElement("table");
    const rows = lines.map((line) => line.split("\t").map((cell) => cell.trim()));
    const headerCells = rows.shift();

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    headerCells.forEach((cell) => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = cell;
      headerRow.append(th);
    });
    thead.append(headerRow);

    const tbody = document.createElement("tbody");
    rows.forEach((row) => {
      const tr = document.createElement("tr");
      row.forEach((cell) => {
        const td = document.createElement("td");
        td.textContent = cell;
        tr.append(td);
      });
      tbody.append(tr);
    });

    table.append(thead, tbody);
    container.append(table);
  }

  function isHeadingCandidate(line) {
    return line.length <= 90 && !line.endsWith(".") && !line.endsWith(",") && !line.includes(" = ");
  }

  function renderRelatedArticles(container, articles) {
    container.innerHTML = "";
    if (!articles.length) {
      const note = document.createElement("p");
      note.className = "muted";
      note.textContent = "More tutorials are coming soon.";
      container.append(note);
      return;
    }

    articles.forEach((article) => container.append(createArticleCard(article)));
  }

  function renderArticleError() {
    const root = select("[data-article-root]");
    if (!root) return;

    root.innerHTML = "";
    const section = document.createElement("section");
    section.className = "empty-state empty-state--large";
    section.setAttribute("aria-labelledby", "missing-article-title");

    const title = document.createElement("h1");
    title.id = "missing-article-title";
    title.textContent = "Article not found";

    const copy = document.createElement("p");
    copy.textContent = "The tutorial you are looking for may have moved or been removed.";

    const link = document.createElement("a");
    link.className = "button";
    link.href = "index.html#articles";
    link.textContent = "Browse tutorials";

    section.append(title, copy, link);
    root.append(section);
  }

  function initThemeToggle() {
    const toggle = select("[data-theme-toggle]");
    const storedTheme = localStorage.getItem("learnpixel-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = storedTheme || (prefersDark ? "dark" : "light");
    setTheme(theme);

    if (!toggle) return;
    toggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      localStorage.setItem("learnpixel-theme", nextTheme);
    });
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const toggle = select("[data-theme-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
      toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  function initMobileNavigation() {
    const toggle = select("[data-menu-toggle]");
    const menu = select("[data-nav-menu]");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      menu.dataset.open = String(!isOpen);
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        menu.dataset.open = "false";
      }
    });
  }

  function setActiveNavigation() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    selectAll("[data-nav-link]").forEach((link) => {
      const href = link.getAttribute("href").split("#")[0] || "index.html";
      const isActive = href === path || (path === "" && href === "index.html");
      if (isActive) link.setAttribute("aria-current", "page");
    });
  }

  function initScrollProgress() {
    const progress = select("[data-reading-progress]");
    if (!progress) return;

    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      progress.style.width = `${percent}%`;
    };

    update();
    window.addEventListener("scroll", requestTick(update), { passive: true });
    window.addEventListener("resize", update);
  }

  function initScrollTopButton() {
    const button = select("[data-scroll-top]");
    if (!button) return;

    const update = () => {
      button.dataset.visible = String(window.scrollY > 700);
    };

    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    update();
    window.addEventListener("scroll", requestTick(update), { passive: true });
  }

  function initRevealAnimations() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      selectAll(".reveal").forEach((element) => element.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    selectAll(".reveal").forEach((element) => revealObserver.observe(element));
  }

  function observeReveal(element) {
    if (!element) return;
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add("is-visible");
    }
  }

  function initContactForm() {
    const form = select("[data-contact-form]");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = formData.get("name") || "LearnPixel reader";
      const email = formData.get("email") || "";
      const message = formData.get("message") || "";
      const subject = encodeURIComponent(`LearnPixel message from ${name}`);
      const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
      window.location.href = `mailto:${config.contactEmail || "siyalshoaib562@gmail.com"}?subject=${subject}&body=${body}`;
    });
  }

  async function shareArticle(article) {
    const url = `${config.siteUrl || window.location.origin}/${helpers.getArticleUrl(article)}`;
    const status = select("[data-share-status]");

    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, text: article.excerpt, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        if (status) status.textContent = "Link copied.";
      }
    } catch (error) {
      if (status) status.textContent = "Sharing was cancelled.";
    }
  }

  function requestTick(callback) {
    let ticking = false;
    return function ticked() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          callback();
          ticking = false;
        });
        ticking = true;
      }
    };
  }

  function formatDate(value) {
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
  }

  function setFooterYear() {
    selectAll("[data-current-year]").forEach((node) => {
      node.textContent = new Date().getFullYear();
    });
  }

  function updateMeta(name, value, attribute) {
    const attr = attribute || "name";
    let node = select(`meta[${attr}="${name}"]`);
    if (!node) {
      node = document.createElement("meta");
      node.setAttribute(attr, name);
      document.head.append(node);
    }
    node.setAttribute("content", value);
  }

  function updateCanonical(url) {
    let link = select('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.append(link);
    }
    link.href = url;
  }

  function updateStructuredData(data) {
    const node = select("#structuredData");
    if (node) node.textContent = JSON.stringify(data);
  }

  window.LearnPixelUI = Object.freeze({
    createArticleCard,
    observeReveal,
    loadArticles
  });
})();

