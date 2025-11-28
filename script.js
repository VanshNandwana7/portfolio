/* ---------------- PRELOADER ---------------- */
window.onload = () => {
    setTimeout(() => {
      document.getElementById("preloader").style.opacity = "0";
      setTimeout(() => {
        document.getElementById("preloader").style.display = "none";
      }, 600);
    }, 800);
  };
  
  /* ---------------- SCROLL REVEAL ---------------- */
  function reveal() {
    let reveals = document.querySelectorAll(".reveal");
  
    for (let i = 0; i < reveals.length; i++) {
      let windowHeight = window.innerHeight;
      let elementTop = reveals[i].getBoundingClientRect().top;
  
      if (elementTop < windowHeight - 80) {
        reveals[i].classList.add("active");
      }
    }
  }
  window.addEventListener("scroll", reveal);
  
  /* ---------------- SKILL BAR ANIMATION ---------------- */
  function animateSkills() {
    let skills = document.querySelectorAll(".skill-level");
  
    skills.forEach(skill => {
      let level = skill.getAttribute("data-level");
      skill.style.width = level + "%";
    });
  }
  window.addEventListener("scroll", animateSkills);
  
  /* ---------------- NAVBAR COLOR ON SCROLL ---------------- */
  window.addEventListener("scroll", () => {
    let header = document.querySelector("header");
    if (window.scrollY > 50) {
      header.style.background = "rgba(0,0,0,0.7)";
    } else {
      header.style.background = "rgba(0,0,0,0.3)";
    }
  });
  
  /* ---------------- SMOOTH SCROLLING ---------------- */
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      document.querySelector(link.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    });
  });
  