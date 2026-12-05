    const themeToggle = document.getElementById("ThemeToggle");

    themeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.dataset.theme === "dark";

      document.documentElement.dataset.theme = isDark ? "light" : "dark";
      themeToggle.textContent = isDark ? "☾" : "☀";
    });