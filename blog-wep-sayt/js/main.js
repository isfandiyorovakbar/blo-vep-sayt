import BlogPost from "./BlogPost.js";
import ContactForm from "./ContactForm.js";

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM tayyor ✅");

  // Blog postlar
  new BlogPost("blog-container");

  // Contact form (Telegram)
  new ContactForm("contactForm");

  //  Dark mode
  const toggle = document.getElementById("themeToggle");

  if (toggle) {
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
    });
  } else {
    console.warn("themeToggle topilmadi ❌");
  }
});
