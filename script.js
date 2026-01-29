document.addEventListener("DOMContentLoaded", () => {

 const themeBtn = document.getElementById("theme");
const themeIcon = document.getElementById("themechange");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeIcon.classList.replace("fa-sun", "fa-moon");
  } else {
    themeIcon.classList.replace("fa-moon", "fa-sun");
  }
});


  /* ===== TYPE EFFECT ===== */
  const text = "PORTFOLIO";
  let i = 0;
  const typeEl = document.getElementById("type");

  typeEl.textContent = "";

  function typeEffect() {
    if (i < text.length) {
      typeEl.textContent += text[i];
      i++;
      setTimeout(typeEffect, 200);
    }
  }
  typeEffect();

  /* ===== CONTACT FORM ===== */
  window.sendMessage = function () {
    let email = document.getElementById("email").value.trim();
    let name = document.getElementById("name").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    if (!email || !email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email address");
      return;
    }

    if (!name || !subject || !message) {
      alert("Please fill all fields");
      return;
    }

    alert("Message sent successfully ✅");
    document.getElementById("contactForm").reset();
  };

  /* ===== HAMBURGER MENU ===== */
  const hamburger = document.getElementById("hamburger");
  const navitems = document.querySelector(".navitems");

  hamburger.addEventListener("click", () => {
    navitems.classList.toggle("show");
  });

});
const searchIcon = document.getElementById("search");
const searchBox = document.querySelector(".search-box");
const searchInput = document.getElementById("searchInput");

searchIcon.addEventListener("click", () => {
  searchBox.classList.toggle("active");
  searchInput.focus();
});
