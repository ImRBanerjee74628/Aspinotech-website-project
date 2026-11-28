// 1. Hero Typing Animation
const phrases = [
  "Internet of Things (IoT)",
  "Artificial Intelligence",
  "AR / VR & 3D Printing",
  "Smart Web Solutions"
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typing-text");

function typeEffect() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 50 : 90;
  if (!isDeleting && charIndex === current.length) {
    speed = 1800; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }
  setTimeout(typeEffect, speed);
}
typeEffect();

// 2. Mobile Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// 3. Dynamic Industry Impact Data (from Aspinotech's site)
const industryData = {
  education: [
    { value: "$43.47 B", label: "Artificial Intelligence" },
    { value: "$51.34 B", label: "Augmented Reality" },
    { value: "$410.30 B", label: "Web & App Development" }
  ],
  healthcare: [
    { value: "$148.4 B", label: "Artificial Intelligence" },
    { value: "$960.2 B", label: "Internet of Medical Things" },
    { value: "$75.8 B", label: "Surgical Robotics" }
  ],
  agriculture: [
    { value: "$121.43 B", label: "Agricultural Drones" },
    { value: "$71.75 B", label: "IoT Monitoring" },
    { value: "$86.5 B", label: "Robotics & Automation" }
  ],
  industry: [
    { value: "$2.11 T", label: "Industrial IoT (IIoT)" },
    { value: "$191.76 B", label: "Artificial Intelligence" },
    { value: "$48.81 B", label: "Cloud Computing" }
  ],
  finance: [
    { value: "$424.72 B", label: "Cyber Security" },
    { value: "$153.2 B", label: "IoT in Finance" },
    { value: "$50.7 B", label: "Blockchain Solutions" }
  ]
};

const statsContainer = document.getElementById("stats-container");
const tabBtns = document.querySelectorAll(".tab-btn");

function renderStats(industryKey) {
  const items = industryData[industryKey];
  statsContainer.innerHTML = items
    .map(
      (item) => `
      <div class="glass-card p-8 rounded-2xl text-center transform transition duration-300 hover:scale-105">
        <div class="text-4xl font-extrabold text-cyan-400 mb-2">${item.value}</div>
        <div class="text-slate-300 font-medium">${item.label}</div>
      </div>
    `
    )
    .join("");
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderStats(btn.dataset.industry);
  });
});

// Load default tab
renderStats("education");

// 4. Contact Form Frontend Feedback
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("form-status").classList.remove("hidden");
  e.target.reset();
});


window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("fade-out");
  }, 1300);
});

