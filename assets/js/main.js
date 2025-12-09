// Main JavaScript + jQuery interactions

// Theme toggle with localStorage
(function () {
  const body = document.body;
  const toggleBtn = document.getElementById("themeToggle");
  const iconSpan = toggleBtn ? toggleBtn.querySelector(".theme-icon") : null;

  const storedTheme = window.localStorage.getItem("pk-theme");
  if (storedTheme === "light") {
    body.classList.add("light");
    if (iconSpan) iconSpan.textContent = "☀️";
  }

  function toggleTheme() {
    const isLight = body.classList.toggle("light");
    if (iconSpan) iconSpan.textContent = isLight ? "☀️" : "🌙";
    window.localStorage.setItem("pk-theme", isLight ? "light" : "dark");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleTheme);
  }
})();

// Footer year
document.addEventListener("DOMContentLoaded", function () {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

// jQuery for simple animations and interactions
$(function () {
  // Smooth scroll for internal links
  $('a[href^="#"]').on("click", function (e) {
    const targetId = $(this).attr("href");
    if (!targetId || targetId === "#") return;
    const target = $(targetId);
    if (target.length) {
      e.preventDefault();
      $("html, body").animate(
        {
          scrollTop: target.offset().top - 80
        },
        600
      );
    }
  });

  // Contact form demo submit
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const message = $("#message").val().trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    alert(
      "Thanks, " +
        name +
        "! This is a demo form. In a real deployment, the message would be sent to your backend or an email service."
    );

    this.reset();
  });

  // Print biodata button
  $("#printBiodata").on("click", function () {
    window.print();
  });
});
