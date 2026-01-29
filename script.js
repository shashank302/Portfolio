// ================= PORTFOLIO SCRIPT =================
console.log("Portfolio Loaded");

// --------- DARK MODE TOGGLE ----------
const toggle = document.getElementById("themeToggle");

if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        toggle.textContent = document.body.classList.contains("dark-mode")
            ? "☀️"
            : "🌙";
    });
}

// --------- SCROLL TO TOP BUTTON ----------
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (topBtn) {
        topBtn.style.display =
            window.scrollY > 200 ? "block" : "none";
    }
});

if (topBtn) {
    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// --------- TYPING EFFECT (HERO SECTION) ----------
const typingElement = document.getElementById("typing");
const text = " MCA Student & Aspiring Data Analyst ";
let index = 0;

function typeEffect() {
    if (typingElement && index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 70);
    }
}

// Start typing after page load
window.addEventListener("load", typeEffect);
