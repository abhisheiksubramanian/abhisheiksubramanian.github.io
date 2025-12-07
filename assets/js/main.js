// Run everything after DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  // Init AOS
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 700,
      easing: "ease-out",
      once: true,
      offset: 80
    });
  }

  // Typed.js
  const typedElement = document.querySelector(".typed");
  if (typedElement && typeof Typed !== "undefined") {
    const items = typedElement.getAttribute("data-typed-items");
    if (items) {
      new Typed(".typed", {
        strings: items.split(","),
        typeSpeed: 70,
        backSpeed: 35,
        backDelay: 1500,
        loop: true
      });
    }
  }

  // Back to top visibility
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    });
  }

  // Smooth scroll for nav links
  document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId.length > 1) {
        const el = document.querySelector(targetId);
        if (el) {
          e.preventDefault();
          const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    });
  });

  // Animate skill bars when visible
  const skillBars = document.querySelectorAll(".skill-bar-inner");
  if (skillBars.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const value = bar.getAttribute("data-skill") || "0";
          bar.style.transformOrigin = "left";
          bar.style.transform = "scaleX(" + (value / 100) + ")";
          bar.classList.add("visible");
          observer.unobserve(bar);
        }
      });
    }, {
      threshold: 0.4
    });

    skillBars.forEach(bar => observer.observe(bar));
  } else {
    // Fallback: if no IntersectionObserver, just show them
    skillBars.forEach(bar => {
      const value = bar.getAttribute("data-skill") || "0";
      bar.style.transformOrigin = "left";
      bar.style.transform = "scaleX(" + (value / 100) + ")";
      bar.classList.add("visible");
    });
  }
});
