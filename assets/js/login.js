// Static admin gate for the existing LearnPixel editor page.
(function () {
  "use strict";

  const adminPassword = "PixelAdmin2026";

  document.addEventListener("DOMContentLoaded", () => {
    if (document.body.dataset.page !== "login") return;

    const form = document.querySelector("[data-login-form]");
    const error = document.querySelector("[data-login-error]");

    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const password = form.elements.adminPassword.value;

      if (password === adminPassword) {
        sessionStorage.setItem("isAdminLoggedIn", "true");
        window.location.href = "admin.html";
        return;
      }

      if (error) {
        error.textContent = "Invalid password. Access denied.";
        error.hidden = false;
      }
    });
  });
})();
