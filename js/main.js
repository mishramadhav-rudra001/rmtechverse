/**
 * ==============================================================================
 * RM TECHVERSE - Master Client Interactions (Vanilla JavaScript)
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initActiveNavLink();
  initScrollTop();
  initScrollReveal();
  initCyberParticles();
  applyContactConfig();
  applySocialConfig();
  initFaqAccordion();
});

/**
 * 1. Sticky Navigation & Mobile Menu Drawer
 */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const menuOverlay = document.getElementById("menuOverlay");

  // Sticky navbar shadow on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }
  }, { passive: true });

  // Mobile menu toggle
  if (menuToggle && navLinks && menuOverlay) {
    function toggleMenu(isOpen) {
      const active = isOpen !== undefined ? isOpen : !navLinks.classList.contains("active");
      menuToggle.classList.toggle("open", active);
      menuToggle.setAttribute("aria-expanded", String(active));
      navLinks.classList.toggle("active", active);
      menuOverlay.classList.toggle("active", active);
      document.body.style.overflow = active ? "hidden" : "";
    }

    menuToggle.addEventListener("click", () => toggleMenu());
    menuOverlay.addEventListener("click", () => toggleMenu(false));

    // Close mobile menu when a nav link is clicked
    navLinks.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => toggleMenu(false));
    });
  }
}

/**
 * 2. Highlight Active Navigation Link based on current page URL
 */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-links .nav-link");

  navLinks.forEach(link => {
    const linkPath = link.getAttribute("href");
    if (linkPath === currentPath || (currentPath === "" && linkPath === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/**
 * 3. Floating Scroll to Top Button
 */
function initScrollTop() {
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (!scrollTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  }, { passive: true });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/**
 * 4. IntersectionObserver for Smooth Scroll Reveal
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal-init");
  if (!revealElements.length) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: "0px 0px -60px 0px",
      threshold: 0.1
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add("revealed"));
  }
}

/**
 * 5. Interactive HTML5 Canvas Cyber Particle Background
 * Glowing electric blue and gold nodes connected with futuristic circuit lines.
 */
function initCyberParticles() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  // Respect user preference for reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let mouse = { x: null, y: null, maxDist: 140 };

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initParticles();
  });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Calculate particle count based on screen size (limit to prevent performance lag)
  const getParticleCount = () => {
    if (width < 768) return 24;
    if (width < 1200) return 45;
    return 65;
  };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 2 + 1.2;
      // 80% electric blue, 20% golden yellow
      this.isGold = Math.random() < 0.22;
      this.color = this.isGold ? "#FFD000" : "#087BFF";
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse proximity interaction (slight repulsion)
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.maxDist) {
          const force = (mouse.maxDist - dist) / mouse.maxDist;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = this.isGold ? 10 : 8;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  let particles = [];
  function initParticles() {
    particles = [];
    const count = getParticleCount();
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  initParticles();

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw all particles
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      // Connect nearby particles with subtle glowing lines
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < 115) {
          const opacity = (1 - dist / 115) * 0.22;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = particles[i].isGold || particles[j].isGold
            ? `rgba(255, 208, 0, ${opacity * 1.2})`
            : `rgba(8, 123, 255, ${opacity})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/**
 * 6. Contact Channels Dynamic Visibility & Data Injection
 * Enforces rule: Hide phone and WhatsApp until valid numbers are provided in RM_CONFIG.
 */
function applyContactConfig() {
  if (typeof RM_CONFIG === "undefined" || !RM_CONFIG.contact) return;

  const { phone, whatsapp } = RM_CONFIG.contact;

  // Footer Phone Item
  const footerPhoneItem = document.getElementById("footerPhoneItem");
  const footerPhoneLink = document.getElementById("footerPhoneLink");
  if (footerPhoneItem && footerPhoneLink) {
    if (phone && phone.trim() !== "") {
      footerPhoneLink.textContent = phone;
      footerPhoneLink.href = `tel:${phone.replace(/\s+/g, "")}`;
      footerPhoneItem.style.display = "flex";
    } else {
      footerPhoneItem.style.display = "none";
    }
  }

  // Footer WhatsApp Item
  const footerWhatsappItem = document.getElementById("footerWhatsappItem");
  const footerWhatsappLink = document.getElementById("footerWhatsappLink");
  if (footerWhatsappItem && footerWhatsappLink) {
    if (whatsapp && whatsapp.trim() !== "") {
      const cleanWa = whatsapp.replace(/\D/g, "");
      footerWhatsappLink.textContent = whatsapp;
      footerWhatsappLink.href = `https://wa.me/${cleanWa}`;
      footerWhatsappItem.style.display = "flex";
    } else {
      footerWhatsappItem.style.display = "none";
    }
  }

  // Contact Page Sidebar Phone
  const sidebarPhoneItem = document.getElementById("sidebarPhoneItem");
  const sidebarPhoneLink = document.getElementById("sidebarPhoneLink");
  if (sidebarPhoneItem && sidebarPhoneLink) {
    if (phone && phone.trim() !== "") {
      sidebarPhoneLink.textContent = phone;
      sidebarPhoneLink.href = `tel:${phone.replace(/\s+/g, "")}`;
      sidebarPhoneItem.style.display = "flex";
    } else {
      sidebarPhoneItem.style.display = "none";
    }
  }

  // Contact Page Sidebar WhatsApp
  const sidebarWhatsappItem = document.getElementById("sidebarWhatsappItem");
  const sidebarWhatsappLink = document.getElementById("sidebarWhatsappLink");
  if (sidebarWhatsappItem && sidebarWhatsappLink) {
    if (whatsapp && whatsapp.trim() !== "") {
      const cleanWa = whatsapp.replace(/\D/g, "");
      sidebarWhatsappLink.href = `https://wa.me/${cleanWa}`;
      sidebarWhatsappItem.style.display = "flex";
    } else {
      sidebarWhatsappItem.style.display = "none";
    }
  }
}

/**
 * 7. Social Media Links Dynamic Visibility
 * Enforces rule: Never show unconfigured social media icons.
 */
function applySocialConfig() {
  if (typeof RM_CONFIG === "undefined" || !RM_CONFIG.social) return;

  const socialList = document.getElementById("footerSocialList");
  if (!socialList) return;

  const { instagram, linkedin, facebook, youtube, github } = RM_CONFIG.social;

  // Icon SVG Definitions
  const icons = {
    instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    facebook: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`,
    youtube: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>`,
    github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`
  };

  const platforms = [
    { name: "Instagram", url: instagram, icon: icons.instagram },
    { name: "LinkedIn", url: linkedin, icon: icons.linkedin },
    { name: "Facebook", url: facebook, icon: icons.facebook },
    { name: "YouTube", url: youtube, icon: icons.youtube },
    { name: "GitHub", url: github, icon: icons.github }
  ];

  socialList.innerHTML = "";
  let activeLinksCount = 0;

  platforms.forEach(p => {
    // Check if valid URL exists (not empty and not a dummy '#')
    if (p.url && p.url.trim() !== "" && p.url.trim() !== "#") {
      activeLinksCount++;
      const li = document.createElement("li");
      li.innerHTML = `
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="${p.name} Profile">
          ${p.icon}
        </a>
      `;
      socialList.appendChild(li);
    }
  });

  // If no social profile is configured yet, keep the list cleanly hidden
  if (activeLinksCount === 0) {
    socialList.style.display = "none";
  } else {
    socialList.style.display = "flex";
  }
}

/**
 * 8. FAQ Accordion Functionality & Live Keyword Filtering
 */
function initFaqAccordion() {
  const accordion = document.getElementById("faqAccordion");
  if (!accordion) return;

  const items = accordion.querySelectorAll(".accordion-item");
  const searchInput = document.getElementById("faqSearchInput");
  const filterBtns = document.querySelectorAll("#faqCategoryFilters .faq-filter-btn");
  const noResults = document.getElementById("faqNoResults");

  // Accordion Toggle
  items.forEach(item => {
    const header = item.querySelector(".accordion-header");
    const collapse = item.querySelector(".accordion-collapse");

    header?.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all items
      items.forEach(other => {
        other.classList.remove("active");
        other.querySelector(".accordion-header")?.setAttribute("aria-expanded", "false");
        const otherCollapse = other.querySelector(".accordion-collapse");
        if (otherCollapse) otherCollapse.style.maxHeight = null;
      });

      // Toggle current item
      if (!isActive && collapse) {
        item.classList.add("active");
        header.setAttribute("aria-expanded", "true");
        collapse.style.maxHeight = collapse.scrollHeight + "px";
      }
    });
  });

  // Category Filtering
  let activeCategory = "all";
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-category") || "all";
      applyFaqFilters();
    });
  });

  // Search Input Filtering
  searchInput?.addEventListener("input", () => {
    applyFaqFilters();
  });

  function applyFaqFilters() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    items.forEach(item => {
      const category = item.getAttribute("data-category") || "";
      const text = item.textContent.toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = query === "" || text.includes(query);

      if (matchesCategory && matchesSearch) {
        item.style.display = "block";
        visibleCount++;
      } else {
        item.style.display = "none";
        item.classList.remove("active");
        const collapse = item.querySelector(".accordion-collapse");
        if (collapse) collapse.style.maxHeight = null;
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
  }
}
