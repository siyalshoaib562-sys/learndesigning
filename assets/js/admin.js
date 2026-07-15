// Lightweight admin studio for the existing Supabase-backed article table.
(function () {
  "use strict";

  const config = window.LEARNPIXEL_CONFIG || {};
  const helpers = window.LearnPixelArticles;
  let loadedArticles = [];

  document.addEventListener("DOMContentLoaded", initAdmin);

  function initAdmin() {
    if (document.body.dataset.page !== "admin") return;

    if (sessionStorage.getItem("isAdminLoggedIn") !== "true") {
      window.location.href = "login.html";
      return;
    }

    document.body.classList.remove("auth-required");
    bindAdminEvents();
    loadAdminArticles();
    fetchTrafficStats();
  }

  function bindAdminEvents() {
    const form = document.querySelector("[data-admin-form]");
    const list = document.querySelector("[data-admin-list]");
    const cancelButton = document.querySelector("[data-cancel-edit]");
    const logoutButton = document.querySelector("[data-logout]");

    if (form) form.addEventListener("submit", saveArticle);
    if (cancelButton) cancelButton.addEventListener("click", resetForm);
    if (logoutButton) logoutButton.addEventListener("click", logout);

    if (list) {
      list.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        const id = button.dataset.id;
        if (button.dataset.action === "edit") editArticle(id);
        if (button.dataset.action === "delete") deleteArticle(id);
      });
    }
  }

  async function loadAdminArticles() {
    const list = document.querySelector("[data-admin-list]");
    if (!list) return;

    list.innerHTML = '<p class="muted">Loading articles...</p>';

    try {
      loadedArticles = await fetchArticles();
      renderAdminList(list, loadedArticles);
    } catch (error) {
      list.innerHTML = '<p class="error-text">Could not load articles from Supabase.</p>';
    }
  }

  async function fetchArticles() {
    const response = await fetch(`${config.supabaseUrl}/rest/v1/articles?order=created_at.desc`, {
      headers: getSupabaseHeaders()
    });

    if (!response.ok) throw new Error(`Article request failed: ${response.status}`);
    const data = await response.json();
    return data.map(helpers.normalizeArticle).sort(helpers.sortNewestFirst);
  }

  function renderAdminList(list, articles) {
    list.innerHTML = "";

    if (!articles.length) {
      list.innerHTML = '<p class="muted">No published tutorials yet.</p>';
      return;
    }

    articles.forEach((article) => {
      const item = document.createElement("article");
      item.className = "admin-list-item";

      const content = document.createElement("div");
      content.className = "admin-list-item__content";

      const title = document.createElement("h3");
      title.textContent = article.title;

      const meta = document.createElement("p");
      meta.className = "muted";
      meta.textContent = `${article.category} · ${article.readingTime} min read`;

      const actions = document.createElement("div");
      actions.className = "button-row";

      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "button button--small button--secondary";
      edit.dataset.action = "edit";
      edit.dataset.id = article.id;
      edit.textContent = "Edit";

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "button button--small button--danger";
      remove.dataset.action = "delete";
      remove.dataset.id = article.id;
      remove.textContent = "Delete";

      content.append(title, meta);
      actions.append(edit, remove);
      item.append(content, actions);
      list.append(item);
    });
  }

  async function saveArticle(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const status = document.querySelector("[data-admin-status]");
    const submitButton = document.querySelector("[data-admin-submit]");
    const id = form.elements.editId.value;
    const articleData = {
      title: form.elements.articleTitle.value.trim(),
      tool: form.elements.designTool.value,
      image: form.elements.imageUrl.value.trim(),
      content: form.elements.articleContent.value.trim()
    };

    if (submitButton) submitButton.disabled = true;
    setStatus(status, "Saving changes...");

    try {
      const isEditing = id !== "-1";
      const endpoint = isEditing ? `${config.supabaseUrl}/rest/v1/articles?id=eq.${encodeURIComponent(id)}` : `${config.supabaseUrl}/rest/v1/articles`;
      const method = isEditing ? "PATCH" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: Object.assign(getSupabaseHeaders(), {
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        }),
        body: JSON.stringify(articleData)
      });

      if (!response.ok) throw new Error(`Save failed: ${response.status}`);
      resetForm();
      setStatus(status, "Saved. Public pages can now load the live update.");
      await loadAdminArticles();
    } catch (error) {
      setStatus(status, "Save failed. Check your connection and Supabase settings.", true);
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  }

  function editArticle(id) {
    const article = loadedArticles.find((item) => item.id === String(id));
    const form = document.querySelector("[data-admin-form]");
    if (!article || !form) return;

    form.elements.editId.value = article.id;
    form.elements.articleTitle.value = article.title;
    form.elements.designTool.value = article.category;
    form.elements.imageUrl.value = article.image;
    form.elements.articleContent.value = article.content;

    document.querySelector("[data-form-title]").textContent = "Edit tutorial";
    document.querySelector("[data-admin-submit]").textContent = "Save changes";
    document.querySelector("[data-cancel-edit]").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteArticle(id) {
    const article = loadedArticles.find((item) => item.id === String(id));
    if (!article || !window.confirm(`Delete "${article.title}"?`)) return;

    try {
      const response = await fetch(`${config.supabaseUrl}/rest/v1/articles?id=eq.${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: getSupabaseHeaders()
      });

      if (!response.ok) throw new Error(`Delete failed: ${response.status}`);
      await loadAdminArticles();
    } catch (error) {
      setStatus(document.querySelector("[data-admin-status]"), "Delete failed. Try again.", true);
    }
  }

  function resetForm() {
    const form = document.querySelector("[data-admin-form]");
    if (!form) return;

    form.reset();
    form.elements.editId.value = "-1";
    document.querySelector("[data-form-title]").textContent = "Publish a tutorial";
    document.querySelector("[data-admin-submit]").textContent = "Publish tutorial";
    document.querySelector("[data-cancel-edit]").hidden = true;
  }

  function setStatus(node, message, isError) {
    if (!node) return;
    node.textContent = message;
    node.dataset.state = isError ? "error" : "success";
  }

  function getSupabaseHeaders() {
    return {
      apikey: config.supabaseKey,
      Authorization: `Bearer ${config.supabaseKey}`
    };
  }

  function fetchTrafficStats() {
    const count = document.querySelector("[data-total-visits]");
    if (!count) return;

    fetch("https://api.counterapi.dev/v1/learnpixel/visits")
      .then((response) => response.json())
      .then((data) => {
        count.textContent = data.count || 0;
      })
      .catch(() => {
        count.textContent = "--";
      });
  }

  function logout() {
    sessionStorage.removeItem("isAdminLoggedIn");
    window.location.href = "login.html";
  }
})();
