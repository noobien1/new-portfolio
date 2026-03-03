// =====================================================
//  PORTFOLIO SCRIPT — Premium Edition
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

  // Initialize Feather Icons
  if (window.feather) {
    feather.replace();
  }

  // Handle Mobile Nav Clicks
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // ===== PAGE TRANSITION =====
  const pageTransition = document.getElementById("page-transition");

  function triggerPageTransition(callback) {
    let overlay = document.querySelector(".page-transition-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "page-transition-overlay";
      document.body.appendChild(overlay);
    }

    // Start dissolve
    overlay.classList.add("active");
    
    setTimeout(() => {
      if (callback) callback();
      
      // Gentle fade back
      setTimeout(() => {
        overlay.classList.remove("active");
      }, 400);
    }, 600);
  }

  // Initial entrance animation
  pageTransition && pageTransition.classList.add("slide-out");


  // ===== SMOOTH SCROLL WITH TRANSITION (Nav links) =====
  const navLinks = document.querySelectorAll(".nav-link, a[href^='#']");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      e.preventDefault();

      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);
      if (!targetSection) return;

      // Update active link
      document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
      const matchingNavLink = document.querySelector(`.nav-link[href="${href}"]`);
      if (matchingNavLink) matchingNavLink.classList.add("active");

      // Short overlay flash, then smooth scroll
      triggerPageTransition(() => {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  });


  // ===== ACTIVE NAV ON SCROLL =====
  const sections = document.querySelectorAll("section[id]");
  const allNavLinks = document.querySelectorAll(".nav-link");

  function updateActiveNav() {
    let current = "";
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 100) current = sec.getAttribute("id");
    });
    allNavLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });


  // ===== SCROLL REVEAL =====
  const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .stagger");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  revealElements.forEach(el => revealObserver.observe(el));


  // ===== THEME TOGGLE (UNIFIED) =====
  const navToggle = document.getElementById("darkModeToggle");
  const floatingToggle = document.getElementById("floatingThemeToggle");
  
  function updateThemeIcons(isLight) {
    const sunIcon = '<i data-feather="sun"></i>';
    const moonIcon = '<i data-feather="moon"></i>';
    
    if (navToggle) navToggle.innerHTML = isLight ? moonIcon : sunIcon;
    if (floatingToggle) {
      const iconSpan = floatingToggle.querySelector(".icon");
      if (iconSpan) iconSpan.innerHTML = isLight ? moonIcon : sunIcon;
    }
    
    if (window.feather) {
      feather.replace();
    }
  }

  function applyTheme(isLight) {
    if (isLight) {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
    } else {
      document.body.classList.remove("light-mode");
      document.body.classList.add("dark-mode");
    }
    updateThemeIcons(isLight);
    localStorage.setItem("theme", isLight ? "light" : "dark");
  }

  function toggleTheme() {
    const isCurrentlyLight = document.body.classList.contains("light-mode");
    applyTheme(!isCurrentlyLight);
  }

  // Load saved preference (default = dark)
  const savedPreference = localStorage.getItem("theme");
  applyTheme(savedPreference === "light");

  if (navToggle) navToggle.addEventListener("click", toggleTheme);
  if (floatingToggle) floatingToggle.addEventListener("click", toggleTheme);


  // ===== BUTTON RIPPLE EFFECT =====
  document.querySelectorAll(".btn-primary, .cta-button, #contactForm button").forEach(btn => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });


  // ===== CONTACT FORM =====
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name) {
        showModal("⚠️ Missing Field", "Please enter your name.", "⚠️");
        return;
      }
      if (!email) {
        showModal("⚠️ Missing Field", "Please enter your email address.", "⚠️");
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showModal("⚠️ Invalid Email", "Please enter a valid email address.", "⚠️");
        return;
      }

      showModal(
        "Message Sent! 🎉",
        `Thank you, ${name}! Your message has been received. I'll get back to you soon.`,
        "✉️"
      );
      contactForm.reset();
    });
  }


  // ===== CUSTOM MODAL =====
  const modalOverlay = document.getElementById("customModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalMessage = document.getElementById("modalMessage");
  const modalIcon = document.getElementById("modalIcon");
  const closeModalBtn = document.getElementById("closeModal");

  function showModal(title, message, icon = "✉️") {
    if (!modalOverlay) return;
    if (modalTitle) modalTitle.textContent = title;
    if (modalMessage) modalMessage.textContent = message;
    if (modalIcon) modalIcon.textContent = icon;
    modalOverlay.classList.add("show");
    document.body.style.overflow = "hidden";

    // Focus trap
    setTimeout(() => closeModalBtn && closeModalBtn.focus(), 100);
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Close with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("show")) {
      closeModal();
    }
  });


  // ===== HEADER SCROLL EFFECTS =====
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }, { passive: true });


  // ===== FOOTER LINKS SMOOTH SCROLL =====
  document.querySelectorAll("footer a[href^='#']").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        triggerPageTransition(() => {
          target.scrollIntoView({ behavior: "smooth" });
        });
      }
    });
  });

});
