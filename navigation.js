
/* ==================================
   NAVYA PORTFOLIO - NAVIGATION
================================== */

(() => {
  const pages = [
    "index.html",
    "about.html",
    "education.html",
    "projects.html",
    "experience.html",
    "contact.html"
  ];

  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  const currentIndex = pages.indexOf(currentPage);

  // Highlight the current navigation link
  document.querySelectorAll("nav a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Smooth navigation when clicking internal page links
  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener("click", event => {
      const url = new URL(link.href, window.location.href);

      if (
        url.origin !== window.location.origin ||
        url.pathname === window.location.pathname ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      document.body.classList.add("page-exit");

      setTimeout(() => {
        window.location.href = url.href;
      }, 220);
    });
  });

  // Navigate between pages
  function goToPage(index) {
    if (index < 0 || index >= pages.length) return;

    document.body.classList.add("page-exit");

    setTimeout(() => {
      window.location.href = pages[index];
    }, 220);
  }

  // Swipe navigation on touch screens
  let startX = 0;
  let startY = 0;

  document.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) return;

    const target = event.target;

    // Allow normal scrolling and interaction with controls
    if (target.closest("nav, a, button, input, textarea, select")) {
      startX = 0;
      return;
    }

    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });

  document.addEventListener("touchend", event => {
    if (!startX || currentIndex === -1) return;

    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const differenceX = endX - startX;
    const differenceY = endY - startY;

    startX = 0;

    // Only respond to clear horizontal swipes
    if (
      Math.abs(differenceX) < 90 ||
      Math.abs(differenceY) > Math.abs(differenceX) * 0.8
    ) {
      return;
    }

    // Swipe left = next page
    if (differenceX < 0) {
      goToPage(currentIndex + 1);
    }

    // Swipe right = previous page
    if (differenceX > 0) {
      goToPage(currentIndex - 1);
    }
  }, { passive: true });

  // Keyboard navigation on desktop
  document.addEventListener("keydown", event => {
    if (
      event.target.closest("input, textarea, select") ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }

    if (event.key === "ArrowRight") {
      goToPage(currentIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      goToPage(currentIndex - 1);
    }
  });
})();
