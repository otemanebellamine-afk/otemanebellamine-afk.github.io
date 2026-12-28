(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav menu toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Bilingual EN / FR toggle
  const langToggle = document.getElementById("langToggle");
  let currentLang = "en";

  const applyLanguage = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en][data-fr]").forEach((el) => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });
    if (langToggle) {
      langToggle.textContent = lang === "en" ? "FR" : "EN";
    }
  };

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "fr" : "en");
    });
  }

  // Copy email button
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "";
      try {
        await navigator.clipboard.writeText(email);
        const doneText = currentLang === "en" ? "Copied!" : "Copié !";
        copyBtn.textContent = doneText;
        window.setTimeout(() => {
          copyBtn.textContent = copyBtn.getAttribute(`data-${currentLang}`);
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Subtle reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
