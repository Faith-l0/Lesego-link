/* ==========================================================================
   Lesego's Portfolio Interactive Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initSparkleParticles();
  initProjectFilters();
  initProjectModals();
  initContactForm();
  initPortfolioShare();
});

function initPortfolioShare() {
  const canonicalLink = document.querySelector('link[rel="canonical"]')?.href;
  const fallbackUrl = canonicalLink && canonicalLink !== "https://www.lesego.dev/"
    ? canonicalLink
    : window.location.href;

  const portfolioUrl = new URL(fallbackUrl, window.location.href).toString();
  const portfolioLink = document.getElementById("portfolio-link");
  const qrImage = document.getElementById("portfolio-qr");
  const copyButton = document.getElementById("copy-link-btn");
  const openLinkButton = document.getElementById("open-link-btn");

  if (portfolioLink) {
    portfolioLink.textContent = portfolioUrl;
  }

  if (qrImage) {
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(portfolioUrl)}`;
  }

  if (openLinkButton) {
    openLinkButton.href = portfolioUrl;
  }

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(portfolioUrl);
        const originalText = copyButton.textContent;
        copyButton.textContent = "Copied!";

        setTimeout(() => {
          copyButton.textContent = originalText;
        }, 1800);
      } catch (error) {
        copyButton.textContent = "Copy failed";
      }
    });
  }
}

/* --------------------------------------------------------------------------
   1. Theme Toggle (Light / Dark Romantic Mood)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const htmlTag = document.documentElement;
  const icon = toggleBtn.querySelector("i");

  // Load saved preference from localStorage
  const savedTheme = localStorage.getItem("preferred-theme") || "light";
  htmlTag.setAttribute("data-theme", savedTheme);
  updateThemeIcon(icon, savedTheme);

  toggleBtn.addEventListener("click", () => {
    const currentTheme = htmlTag.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    htmlTag.setAttribute("data-theme", newTheme);
    localStorage.setItem("preferred-theme", newTheme);
    updateThemeIcon(icon, newTheme);
  });
}

function updateThemeIcon(iconElement, theme) {
  if (theme === "dark") {
    iconElement.classList.replace("fa-moon", "fa-sun");
  } else {
    iconElement.classList.replace("fa-sun", "fa-moon");
  }
}

/* --------------------------------------------------------------------------
   2. Floating Ambient Sparkle Particles Canvas
   -------------------------------------------------------------------------- */
function initSparkleParticles() {
  const canvas = document.getElementById("sparkle-canvas");
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const sparkles = Array.from({ length: 35 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 2 + 1,
    speedY: Math.random() * 0.4 + 0.1,
    opacity: Math.random() * 0.6 + 0.2,
    fadeSpeed: Math.random() * 0.008 + 0.003
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    sparkles.forEach((s) => {
      s.y -= s.speedY;
      s.opacity += s.fadeSpeed;

      if (s.opacity > 0.8 || s.opacity < 0.1) {
        s.fadeSpeed = -s.fadeSpeed;
      }

      if (s.y < 0) {
        s.y = height;
        s.x = Math.random() * width;
      }

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244, 143, 177, ${s.opacity})`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   3. Project Category Filter
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const categories = card.getAttribute("data-category").split(" ");
        if (filterValue === "all" || categories.includes(filterValue)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Project Breakdown Modals
   -------------------------------------------------------------------------- */
const projectModalData = {
  "robot-world": {
    title: "Robot World Game Engine",
    subtitle: "Enterprise Java • Socket Multi-Threading • Persistence",
    details: `
      <p style="margin-bottom: 12px; color: var(--text-muted);">
        A distributed game simulation built around client-server socket communication. Server handles concurrent robot commands, computes collisions on a 2D matrix boundary, and records battle match states using JDBC with SQLite.
      </p>
      <h5 style="margin-top: 14px; margin-bottom: 6px; font-weight: 600;">Key Engineering Highlights:</h5>
      <ul style="padding-left: 20px; color: var(--text-muted); font-size: 0.95rem;">
        <li>Implemented multi-threaded request processing handling simultaneous JSON commands.</li>
        <li>Wrote over 40+ unit tests using JUnit 5 verifying collision and navigation boundaries.</li>
        <li>Engineered clean Separation of Concerns (Domain logic, Network protocol, Persistence).</li>
      </ul>
    `
  },
  "expense-tracker": {
    title: "Expense Intelligence API",
    subtitle: "Python • FastAPI • SQLAlchemy • SQLite",
    details: `
      <p style="margin-bottom: 12px; color: var(--text-muted);">
        A high-performance CRUD REST API delivering category-based budgeting calculations and filtering endpoints. Designed with automatic schema validation and comprehensive Pytest fixtures.
      </p>
      <h5 style="margin-top: 14px; margin-bottom: 6px; font-weight: 600;">Key Engineering Highlights:</h5>
      <ul style="padding-left: 20px; color: var(--text-muted); font-size: 0.95rem;">
        <li>Pydantic data validation with strict input serialization.</li>
        <li>Optimized ORM relationship mappings using SQLAlchemy.</li>
        <li>Automated test suite achieving complete code branch coverage.</li>
      </ul>
    `
  },
  "mars-rover": {
    title: "Autonomous Mars Rover Simulator",
    subtitle: "Python 3 • OOP • Test-Driven Development",
    details: `
      <p style="margin-bottom: 12px; color: var(--text-muted);">
        An autonomous navigation system parsing raw command files to steer rovers across plateau coordinates while safeguarding against topological obstacles and circular bounds.
      </p>
      <h5 style="margin-top: 14px; margin-bottom: 6px; font-weight: 600;">Key Engineering Highlights:</h5>
      <ul style="padding-left: 20px; color: var(--text-muted); font-size: 0.95rem;">
        <li>Built purely through TDD (Red-Green-Refactor cycles).</li>
        <li>Resilient string and file parsing for navigational commands.</li>
        <li>Strict encapsulation and object-oriented boundary defenses.</li>
      </ul>
    `
  }
};

function initProjectModals() {
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content");
  const closeBtn = document.getElementById("modal-close");
  const detailButtons = document.querySelectorAll(".view-details-btn");

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const data = projectModalData[key];

      if (data) {
        modalContent.innerHTML = `
          <span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--accent-blush-hover);">${data.subtitle}</span>
          <h3 style="font-family: var(--font-serif); font-size: 1.8rem; margin: 6px 0 16px;">${data.title}</h3>
          ${data.details}
        `;
        modal.classList.add("active");
      }
    });
  });

  closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Contact Form Submission Simulation
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value;

    feedback.textContent = `Thank you, ${name}! Your note has been received. 🌸`;
    feedback.classList.add("show");
    form.reset();

    setTimeout(() => {
      feedback.classList.remove("show");
    }, 5000);
  });
}