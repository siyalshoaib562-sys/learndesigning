// Homepage search, category filtering, and article grid rendering.
(function () {
  "use strict";

  const state = {
    articles: [],
    query: "",
    category: "All"
  };

  function init(articles) {
    state.articles = articles || [];
    renderCategoryFilters();
    bindSearchControls();
    renderResults();
  }

  function bindSearchControls() {
    const searchInput = document.querySelector("[data-search-input]");
    const resetButton = document.querySelector("[data-reset-search]");

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value.trim().toLowerCase();
        renderResults();
      });
    }

    if (resetButton) {
      resetButton.addEventListener("click", () => {
        state.query = "";
        state.category = "All";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        renderCategoryFilters();
        renderResults();
      });
    }
  }

  function renderCategoryFilters() {
    const filterList = document.querySelector("[data-category-filters]");
    if (!filterList || !window.LearnPixelArticles) return;

    const categories = ["All"].concat(window.LearnPixelArticles.getCategories(state.articles));
    filterList.innerHTML = "";

    categories.forEach((category) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.className = "filter-chip";
      button.type = "button";
      button.textContent = category;
      button.dataset.category = category;
      button.setAttribute("aria-pressed", String(category === state.category));

      button.addEventListener("click", () => {
        state.category = category;
        renderCategoryFilters();
        renderResults();
      });

      item.append(button);
      filterList.append(item);
    });
  }

  function renderResults() {
    const grid = document.querySelector("[data-article-grid]");
    const count = document.querySelector("[data-results-count]");
    const empty = document.querySelector("[data-empty-state]");
    if (!grid || !window.LearnPixelUI) return;

    const filtered = getFilteredArticles();
    grid.innerHTML = "";

    filtered.forEach((article, index) => {
      grid.append(window.LearnPixelUI.createArticleCard(article, { index }));
    });

    if (count) {
      count.textContent = `${filtered.length} ${filtered.length === 1 ? "tutorial" : "tutorials"}`;
    }

    if (empty) {
      empty.hidden = filtered.length !== 0;
    }
  }

  function getFilteredArticles() {
    return state.articles.filter((article) => {
      const matchesCategory = state.category === "All" || article.category === state.category;
      const haystack = `${article.title} ${article.category} ${article.content}`.toLowerCase();
      const matchesQuery = !state.query || haystack.includes(state.query);
      return matchesCategory && matchesQuery;
    });
  }

  window.LearnPixelSearch = Object.freeze({ init });
})();
