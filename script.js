// script.js – Complete with typing effect, progress bars, observer, smooth scroll, form, and IMAGE CAROUSEL
(function () {
  "use strict";

  /* -------------------------------------------------------------------------- */
  /* 1. TYPING EFFECT FOR ROLE                                                  */
  /* -------------------------------------------------------------------------- */
  const targetSpan = document.getElementById("typing-target");
  if (targetSpan) {
    const phrases = ["Full Stack Developer", "React Engineer", "ML Enthusiast"];
    let idx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function typeEffect() {
      const current = phrases[idx];
      if (isDeleting) {
        targetSpan.textContent = current.substring(0, charIdx - 1);
        charIdx--;
      } else {
        targetSpan.textContent = current.substring(0, charIdx + 1);
        charIdx++;
      }

      if (!isDeleting && charIdx === current.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        idx = (idx + 1) % phrases.length;
        setTimeout(typeEffect, 300);
      } else {
        setTimeout(typeEffect, isDeleting ? 60 : 100);
      }
    }
    setTimeout(typeEffect, 500);
  }

  /* -------------------------------------------------------------------------- */
  /* 2. INTERSECTION OBSERVER (reveal animations + progress bars)              */
  /* -------------------------------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  const progressBars = document.querySelectorAll(".progress-bar");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          // fill progress bar inside this card if any (only once)
          const barSpan = entry.target.querySelector(".progress-bar span");
          if (barSpan && !barSpan.dataset.filled) {
            const parentBar = entry.target.querySelector(".progress-bar");
            const progress = parentBar?.dataset.progress || 70;
            barSpan.style.width = progress + "%";
            barSpan.dataset.filled = "true";
          }
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -30px 0px" }
  );

  reveals.forEach((r) => observer.observe(r));

  // also check progress bars that might already be visible on load
  window.addEventListener("load", () => {
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add("active");
        const barSpan = el.querySelector(".progress-bar span");
        if (barSpan && !barSpan.dataset.filled) {
          const parentBar = el.querySelector(".progress-bar");
          const progress = parentBar?.dataset.progress || 70;
          barSpan.style.width = progress + "%";
          barSpan.dataset.filled = "true";
        }
      }
    });
  });

  /* -------------------------------------------------------------------------- */
  /* 3. SMOOTH SCROLL NAVIGATION                                                */
  /* -------------------------------------------------------------------------- */
  const navLinks = document.querySelectorAll(
    '.nav-links a, .btn-primary[href^="#"]'
  );
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      if (targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const offset = 80; // navbar height
        window.scrollTo({
          top: targetEl.offsetTop - offset,
          behavior: "smooth",
        });
        history.pushState(null, null, targetId);
      }
    });
  });

  /* -------------------------------------------------------------------------- */
  /* 4. CONTACT FORM (demo)                                                     */
  /* -------------------------------------------------------------------------- */
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✨ your message has been launched into the cosmos ✨");
      form.reset();
    });
  }

  /* -------------------------------------------------------------------------- */
  /* 5. IMAGE CAROUSEL – COSMIC SHOWCASE (added as a new feature)              */
  /*    Place this carousel anywhere you like; here we add it after hero,       */
  /*    but you can move it. For this demo we'll dynamically inject it after    */
  /*    the hero section. It shows space/tech images related to portfolio.      */
  /* -------------------------------------------------------------------------- */
  function createImageCarousel() {
    // Carousel container HTML (will be inserted after hero)
    const carouselSection = document.createElement("section");
    carouselSection.id = "showcase";
    carouselSection.className = "section";
    carouselSection.setAttribute("aria-label", "Project showcase carousel");

    // Array of space/project related images (high-quality Unsplash / free)
    const images = [
      {
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        alt: "Earth from space, representing global impact",
      },
      {
        url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        alt: "Astronaut and nebula, symbolising exploration",
      },
      {
        url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        alt: "Deep space galaxy, representing innovation",
      },
      {
        url: "https://images.unsplash.com/photo-1541873676-a18131494184?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        alt: "Rocket launch, symbolising full stack development",
      },
    ];

    let currentIndex = 0;

    // Build carousel HTML
    carouselSection.innerHTML = `
        <div class="container">
          <h2 class="section-title reveal">Cosmic Showcase</h2>
          <div class="carousel-container glass reveal" style="padding: 1.5rem; border-radius: 32px;">
            <div class="carousel-slide" style="position: relative; width: 100%; height: 400px; overflow: hidden; border-radius: 24px;">
              <img src="${images[0].url}" alt="${images[0].alt}" style="width: 100%; height: 100%; object-fit: cover; transition: opacity 0.5s ease;" id="carousel-image">
              <div style="position: absolute; bottom: 20px; left: 20px; background: rgba(0,0,0,0.5); backdrop-filter: blur(5px); padding: 0.5rem 1.5rem; border-radius: 40px; border: 1px solid #22D3EE;">
                <span style="color: white;" id="carousel-caption">${images[0].alt}</span>
              </div>
            </div>
            <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1.5rem;">
              <button class="carousel-btn" id="prevBtn" style="background: rgba(99,102,241,0.2); border: 1px solid #6366F1; color: white; padding: 0.6rem 2rem; border-radius: 40px; font-weight: 600; cursor: pointer; transition: 0.3s;">← Prev</button>
              <button class="carousel-btn" id="nextBtn" style="background: rgba(99,102,241,0.2); border: 1px solid #6366F1; color: white; padding: 0.6rem 2rem; border-radius: 40px; font-weight: 600; cursor: pointer; transition: 0.3s;">Next →</button>
            </div>
          </div>
        </div>
      `;

    // Insert carousel after the hero section (you can change the insertion point)
    const heroSection = document.getElementById("home");
    if (heroSection && heroSection.nextElementSibling) {
      heroSection.parentNode.insertBefore(
        carouselSection,
        heroSection.nextElementSibling
      );
    } else if (heroSection) {
      heroSection.parentNode.appendChild(carouselSection);
    } else {
      // fallback: append to body main
      document.querySelector("main").appendChild(carouselSection);
    }

    // Carousel functionality
    const imgElement = document.getElementById("carousel-image");
    const captionElement = document.getElementById("carousel-caption");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    function updateCarousel(index) {
      imgElement.style.opacity = "0.6";
      setTimeout(() => {
        imgElement.src = images[index].url;
        imgElement.alt = images[index].alt;
        captionElement.textContent = images[index].alt;
        imgElement.style.opacity = "1";
      }, 150);
    }

    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateCarousel(currentIndex);
    });

    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % images.length;
      updateCarousel(currentIndex);
    });

    // Auto-rotate every 5 seconds
    let interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % images.length;
      updateCarousel(currentIndex);
    }, 5000);

    // Pause auto-rotate on hover
    const slideDiv = document.querySelector(".carousel-slide");
    slideDiv.addEventListener("mouseenter", () => clearInterval(interval));
    slideDiv.addEventListener("mouseleave", () => {
      interval = setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        updateCarousel(currentIndex);
      }, 5000);
    });
  }

  // Initialize carousel after DOM is fully loaded
  window.addEventListener("DOMContentLoaded", createImageCarousel);
})();
