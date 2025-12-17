document.addEventListener("DOMContentLoaded", () => {
  const toggleButtons = document.querySelectorAll("[data-toggle]");

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-toggle");
      const list = document.querySelector(`.product-list[data-section="${key}"]`);
      
      if (!list) return;

      const expanded = list.getAttribute("data-expanded") === "true";
      const newState = !expanded;

      // Update state
      list.setAttribute("data-expanded", newState ? "true" : "false");
      btn.textContent = newState ? "Voir moins ▲" : "Voir tout ➜";

      // Smooth scroll to section after expansion
      if (newState) {
        setTimeout(() => {
          const hiddenCards = list.querySelectorAll(".product-card:nth-child(n + 5)");
          if (hiddenCards.length > 0) {
            hiddenCards[0].scrollIntoView({
              behavior: "smooth",
              block: "nearest"
            });
          }
        }, 100);
      }
    });
  });

  // Add smooth scrolling for horizontal product rows
  const productRows = document.querySelectorAll(".product-row");
  
  productRows.forEach((row) => {
    let isDown = false;
    let startX;
    let scrollLeft;

    row.addEventListener("mousedown", (e) => {
      // Only enable drag on actual row background, not on cards
      if (e.target.closest(".product-card")) return;
      
      isDown = true;
      row.style.cursor = "grabbing";
      startX = e.pageX - row.offsetLeft;
      scrollLeft = row.scrollLeft;
    });

    row.addEventListener("mouseleave", () => {
      isDown = false;
      row.style.cursor = "grab";
    });

    row.addEventListener("mouseup", () => {
      isDown = false;
      row.style.cursor = "grab";
    });

    row.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - row.offsetLeft;
      const walk = (x - startX) * 2;
      row.scrollLeft = scrollLeft - walk;
    });
  });

  // Add keyboard navigation support
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      // Ensure focused elements are visible
      setTimeout(() => {
        const focused = document.activeElement;
        if (focused && focused.classList.contains("product-card")) {
          focused.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center"
          });
        }
      }, 100);
    }
  });

  // Lazy loading animation for product cards
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px 50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Initial animation setup
  const allCards = document.querySelectorAll(".product-card");
  allCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = `opacity 0.4s ease ${index * 0.05}s, transform 0.4s ease ${index * 0.05}s`;
    observer.observe(card);
  });

  // Handle window resize for responsive adjustments
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Recalculate any dynamic elements if needed
      console.log("Window resized - layout adjusted");
    }, 250);
  });
});