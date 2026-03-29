// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
  
  // Smooth scroll animation
  document.querySelectorAll("a").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      // Skip callback link and other handlers
      if (this.id === "callback-link") return;
      
      if (this.getAttribute("href").startsWith("#") && this.getAttribute("href") !== "#") {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
          .scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Fade-in animation on scroll
  const elements = document.querySelectorAll(".service-box, .location-item");

  window.addEventListener("scroll", () => {
    elements.forEach(el => {
      const position = el.getBoundingClientRect().top;
      const screenHeight = window.innerHeight;

      if (position < screenHeight - 50) {
        el.style.opacity = 1;
        el.style.transform = "translateY(0)";
      }
    });
  });

  // Initial hidden state
  elements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(50px)";
    el.style.transition = "0.6s ease";
  });

  // Callback popup functionality
  const callbackLink = document.getElementById("callback-link");
  const callbackPopup = document.getElementById("callback-popup");
  const closePopupBtn = document.getElementById("close-popup");

  // Open popup when "Request a Callback" is clicked
  if (callbackLink) {
    callbackLink.addEventListener("click", function (e) {
      e.preventDefault();
      callbackPopup.style.display = "flex";
    });
  }

  // Close popup when X button is clicked
  if (closePopupBtn) {
    closePopupBtn.addEventListener("click", function () {
      callbackPopup.style.display = "none";
    });
  }

  // Close popup when clicking outside the popup content
  if (callbackPopup) {
    window.addEventListener("click", function (e) {
      if (e.target === callbackPopup) {
        callbackPopup.style.display = "none";
      }
    });
  }

});