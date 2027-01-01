"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // LIGHT AND DARK THEME
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function getSavedTheme() {
    try {
      return localStorage.getItem("divyashree-theme");
    } catch {
      return null;
    }
  }

  function setTheme(theme, remember = false) {
    root.dataset.theme = theme;

    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      );
    }

    if (themeMeta) {
      themeMeta.content =
        theme === "dark" ? "#101825" : "#fbfcfe";
    }

    if (remember) {
      try {
        localStorage.setItem("divyashree-theme", theme);
      } catch {
        // Theme works without local storage.
      }
    }
  }

  const savedTheme = getSavedTheme();

  setTheme(
    savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : systemDark.matches
        ? "dark"
        : "light"
  );

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTheme(
        root.dataset.theme === "dark" ? "light" : "dark",
        true
      );
    });
  }

  systemDark.addEventListener("change", event => {
    if (!getSavedTheme()) {
      setTheme(event.matches ? "dark" : "light");
    }
  });


  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {

    function setMenu(open) {
      navLinks.classList.toggle("open", open);

      menuToggle.setAttribute(
        "aria-expanded",
        String(open)
      );

      menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
      );
    }

    menuToggle.addEventListener("click", () => {
      setMenu(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", event => {
      if (
        event.key === "Escape" &&
        navLinks.classList.contains("open")
      ) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", event => {
      if (
        navLinks.classList.contains("open") &&
        !event.target.closest(".nav")
      ) {
        setMenu(false);
      }
    });

    window.matchMedia("(min-width: 881px)")
      .addEventListener("change", event => {
        if (event.matches) setMenu(false);
      });
  }


  // ACTIVE NAVIGATION SECTION
  if (navLinks && "IntersectionObserver" in window) {

    const links = [...navLinks.querySelectorAll("a")];

    const observer = new IntersectionObserver(entries => {

      const visible = entries.filter(
        entry => entry.isIntersecting
      );

      if (!visible.length) return;

      const section = visible.sort(
        (a, b) => b.intersectionRatio - a.intersectionRatio
      )[0].target.id;

      links.forEach(link => {
        if (link.hash === "#" + section) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });

    }, {
      rootMargin: "-15% 0px -55% 0px"
    });

    document.querySelectorAll("main section[id]")
      .forEach(section => observer.observe(section));
  }


  // PROJECT FILTERING
  const filterGroup = document.querySelector(".filters");
  const filters = [...document.querySelectorAll(".filter")];
  const projects = [...document.querySelectorAll(".project-card")];
  const projectStatus = document.getElementById("project-status");

  if (filterGroup) {
    filterGroup.hidden = false;
  }

  filters.forEach(button => {

    button.addEventListener("click", () => {

      const category = button.dataset.filter;

      filters.forEach(filter => {
        const active = filter === button;

        filter.classList.toggle("active", active);

        filter.setAttribute(
          "aria-pressed",
          String(active)
        );
      });

      let visibleCount = 0;

      projects.forEach(project => {

        const visible =
          category === "all" ||
          project.dataset.category === category;

        project.hidden = !visible;

        if (visible) visibleCount++;
      });

      if (projectStatus) {
        projectStatus.textContent =
          "Showing " + visibleCount +
          (visibleCount === 1 ? " project." : " projects.");
      }

    });
  });


  // OPTIONAL PROJECT AND PROFILE IMAGES
  function loadOptionalImage(image, onLoad) {

    if (!image.dataset.src) return;

    image.addEventListener("load", () => {
      image.hidden = false;

      if (onLoad) onLoad();

    }, { once: true });

    image.addEventListener("error", () => {
      image.hidden = true;

    }, { once: true });

    image.src = image.dataset.src;
  }

  document.querySelectorAll(".optional-image:not(.certificate-image)")
    .forEach(image => loadOptionalImage(image));


  // CERTIFICATE PREVIEW
  const dialog = document.getElementById("certificate-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogImage = document.getElementById("dialog-image");
  const dialogOpen = document.getElementById("dialog-open");
  const dialogClose = document.getElementById("dialog-close");

  let previewTrigger = null;

  document.querySelectorAll(".certificate-image")
    .forEach(image => {

      const preview = image.closest(".cert-preview");

      loadOptionalImage(image, () => {

        if (preview) {

          preview.disabled = false;

          const fallback =
            preview.querySelector(".cert-fallback");

          if (fallback) {
            fallback.hidden = true;
          }
        }
      });

      if (!preview) return;

      preview.addEventListener("click", () => {

        if (image.hidden) return;

        if (
          !dialog ||
          !dialogTitle ||
          !dialogImage ||
          !dialogOpen ||
          typeof dialog.showModal !== "function"
        ) {
          window.open(
            image.src,
            "_blank",
            "noopener,noreferrer"
          );

          return;
        }

        previewTrigger = preview;

        dialogTitle.textContent = image.alt;
        dialogImage.src = image.src;
        dialogImage.alt = image.alt;
        dialogOpen.href = image.src;

        dialog.showModal();

        if (dialogClose) dialogClose.focus();
      });
    });

  if (dialog && typeof dialog.close === "function") {

    if (dialogClose) {
      dialogClose.addEventListener("click", () => {
        dialog.close();
      });
    }

    dialog.addEventListener("click", event => {

      if (event.target === dialog) {

        const rect = dialog.getBoundingClientRect();

        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        ) {
          dialog.close();
        }
      }
    });

    dialog.addEventListener("close", () => {

      if (previewTrigger) previewTrigger.focus();

      if (dialogImage) {
        dialogImage.removeAttribute("src");
      }
    });
  }


  // AUTOMATIC COPYRIGHT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
