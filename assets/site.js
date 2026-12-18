(function () {
  "use strict";

  const supportsPopover =
    typeof HTMLElement !== "undefined" &&
    Object.hasOwn(HTMLElement.prototype, "popover");

  // 1. Adaptive Site Navigation (inline on wide, native popover on narrow)
  const header = document.querySelector(".site-header");
  const inner = header ? header.querySelector(".header-inner") : null;
  const menuButton = header ? header.querySelector(".menu-button") : null;
  const siteMenu = document.getElementById("site-menu");

  if (header && inner && menuButton && siteMenu) {
    let lastCollapsedWidth = 0;
    menuButton.setAttribute("aria-expanded", "false");

    if (supportsPopover) {
      siteMenu.addEventListener("toggle", (event) => {
        if (!header.classList.contains("is-wide")) {
          menuButton.setAttribute("aria-expanded", String(event.newState === "open"));
        }
      });
    }

    const isMenuOpen = () => {
      if (supportsPopover && siteMenu.hasAttribute("popover")) {
        return siteMenu.matches(":popover-open");
      }
      return siteMenu.classList.contains("is-open-fallback");
    };

    const closeFallbackMenu = () => {
      siteMenu.classList.remove("is-open-fallback");
      menuButton.setAttribute("aria-expanded", "false");
    };

    if (!supportsPopover) {
      menuButton.addEventListener("click", (event) => {
        event.stopPropagation();
        if (header.classList.contains("is-wide")) return;
        const open = !siteMenu.classList.contains("is-open-fallback");
        siteMenu.classList.toggle("is-open-fallback", open);
        menuButton.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", (event) => {
        if (
          siteMenu.classList.contains("is-open-fallback") &&
          !siteMenu.contains(event.target) &&
          !menuButton.contains(event.target)
        ) {
          closeFallbackMenu();
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && siteMenu.classList.contains("is-open-fallback")) {
          closeFallbackMenu();
          menuButton.focus();
        }
      });
    }

    const syncNavbar = (forceMeasure) => {
      const currentWidth = header.clientWidth;
      const currentlyWide = header.classList.contains("is-wide");

      if (!forceMeasure && !currentlyWide && currentWidth <= lastCollapsedWidth) {
        return;
      }

      const wasOpen = isMenuOpen();
      if (wasOpen && supportsPopover && siteMenu.hasAttribute("popover")) {
        try {
          siteMenu.hidePopover();
        } catch {
          // Ignore if already hidden
        }
      }
      closeFallbackMenu();

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      siteMenu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        header.classList.add("is-wide");
        siteMenu.removeAttribute("popover");
        lastCollapsedWidth = 0;
      } else {
        header.classList.remove("is-wide");
        lastCollapsedWidth = currentWidth;
        if (supportsPopover) {
          siteMenu.setAttribute("popover", "auto");
          if (wasOpen) {
            try {
              siteMenu.showPopover();
            } catch {
              // Ignore if detached
            }
          }
        } else if (wasOpen) {
          siteMenu.classList.add("is-open-fallback");
          menuButton.setAttribute("aria-expanded", "true");
        }
      }

      window.requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    // Close mobile popover when clicking an in-page anchor link
    siteMenu.addEventListener("click", (event) => {
      const link = event.target.closest("a[href^='#'], a[href*='#']");
      if (!link || header.classList.contains("is-wide")) return;
      if (supportsPopover && siteMenu.hasAttribute("popover") && siteMenu.matches(":popover-open")) {
        try {
          siteMenu.hidePopover();
        } catch {
          // Ignore
        }
      } else {
        closeFallbackMenu();
      }
    });

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver((entries) => {
        const listChanged = entries.some((entry) => entry.target === siteMenu);
        syncNavbar(listChanged);
      });
      ro.observe(header);
      ro.observe(siteMenu);
    } else {
      window.addEventListener("resize", () => syncNavbar(true));
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncNavbar(true));
    }

    syncNavbar(true);
  }

  // 2. Accessible Tab Switchers ([role="tablist"])
  const tablists = document.querySelectorAll('[role="tablist"]');
  tablists.forEach((tablist) => {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    const activateTab = (targetTab, moveFocus) => {
      tabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        const panelId = tab.getAttribute("aria-controls");
        if (panelId) {
          const panel = document.getElementById(panelId);
          if (panel) {
            panel.hidden = !selected;
          }
        }
      });
      if (moveFocus) {
        targetTab.focus();
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = -1;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex >= 0) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  });

  // 3. Copy-to-Clipboard Controls ([data-copy-target])
  let liveRegion = document.getElementById("copy-live-region");
  if (!liveRegion) {
    liveRegion = document.createElement("div");
    liveRegion.id = "copy-live-region";
    liveRegion.className = "visually-hidden";
    liveRegion.setAttribute("aria-live", "polite");
    document.body.appendChild(liveRegion);
  }

  const fallbackCopy = (text) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "visually-hidden";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
  };

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    const originalLabel = button.textContent.trim();
    button.addEventListener("click", async () => {
      const targetId = button.getAttribute("data-copy-target");
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return;

      const rawText = targetEl.textContent || "";
      const cleaned = rawText
        .split("\n")
        .map((line) => line.replace(/^\$\s+/, ""))
        .join("\n")
        .trim();

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(cleaned);
        } else {
          fallbackCopy(cleaned);
        }
        button.textContent = "Copied";
        button.dataset.copied = "true";
        liveRegion.textContent = "Command copied to clipboard.";
        window.setTimeout(() => {
          button.textContent = originalLabel;
          delete button.dataset.copied;
        }, 1800);
      } catch {
        button.textContent = "Copy failed";
        window.setTimeout(() => {
          button.textContent = originalLabel;
        }, 1800);
      }
    });
  });
})();
