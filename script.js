// === Modal functionality ===
const modal = document.getElementById("contactModal");
const closeModal = document.getElementById("closeModal");
const contactBtn = document.getElementById("contactBtn");
const contactBtn2 = document.getElementById("contactBtn2");

contactBtn.onclick = () => modal.style.display = "flex";
contactBtn2.onclick = () => modal.style.display = "flex";
closeModal.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

// === Contact form validation ===
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message").value.trim();
  const error = document.getElementById("formError");

  if (!name || !email || !msg) {
    error.textContent = "Please fill in all fields.";
  } else if (!email.includes("@")) {
    error.textContent = "Please enter a valid email.";
  } else {
    error.textContent = "";
    alert("Message sent successfully!");
    this.reset();
    modal.style.display = "none";
  }
});

// === View Resume Button ===
document.getElementById("viewResume").addEventListener("click", () => {
  window.location.href = "resume.html";
});

// === Canvas Galaxy Zoom Effect ===
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
const starCount = 100; // fewer, smaller stars
const fov = 300;
let centerX = canvas.width / 2;
let centerY = canvas.height / 2;

class Star {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width - centerX;
    this.y = Math.random() * canvas.height - centerY;
    this.z = Math.random() * canvas.width;
    this.size = Math.random() * 0.6 + 0.1;
  }
  update() {
    this.z -= 2.5;
    if (this.z <= 0) this.reset();
  }
  draw() {
    const scale = fov / this.z;
    const x2d = this.x * scale + centerX;
    const y2d = this.y * scale + centerY;
    if (x2d < 0 || x2d >= canvas.width || y2d < 0 || y2d >= canvas.height) {
      this.reset();
      return;
    }
    const brightness = Math.max(100, (1 - this.z / canvas.width) * 255);
    ctx.fillStyle = `rgb(${brightness},${brightness},${brightness})`;
    ctx.beginPath();
    ctx.arc(x2d, y2d, Math.max(0.2, this.size * scale), 0, Math.PI * 2);
    ctx.fill();
  }
}

function initStars() {
  stars = [];
  for (let i = 0; i < starCount; i++) stars.push(new Star());
}

function animateStars() {
  if (document.body.classList.contains("cinematic")) {
    ctx.fillStyle = "rgba(0, 0, 0, 1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let star of stars) {
      star.update();
      star.draw();
    }
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(animateStars);
}

initStars();
animateStars();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  centerX = canvas.width / 2;
  centerY = canvas.height / 2;
  initStars();
});

// === Profile Picture, Intro Text & Cinematic Mode ===
const profilePic = document.getElementById("profilePic");
const introText = document.querySelector(".intro-text");
const nameText = document.querySelector("h2 span + text, h2"); // your name
const buttons = document.querySelectorAll(".btn-group button");

const pic1 = "ivann.jpg";
const pic2 = "ivannj.jpg";

let isPic1 = true;
let isCinematic = localStorage.getItem("cinematic") === "true";

// Intro text content
const defaultIntro = "I’m an IT student passionate about learning, growing, and building creative digital projects.";
const cinematicIntro = "I’m a student pilot working hard to reach the skies, proving that dedication can turn even the biggest dreams into flight.";

// === Fade transition helper ===
function fadeTextChange(element, newText) {
  element.style.transition = "opacity 0.6s ease";
  element.style.opacity = 0;
  setTimeout(() => {
    element.textContent = newText;
    element.style.opacity = 1;
  }, 600);
}

// === Apply initial mode on load ===
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  if (isCinematic) {
    body.classList.add('cinematic');
    if (introText) introText.textContent = cinematicIntro;
  } else {
    if (introText) introText.textContent = defaultIntro;
  }
});

// === Toggle cinematic mode ===
if (profilePic) {
  profilePic.addEventListener("click", () => {
    isPic1 = !isPic1;
    profilePic.src = isPic1 ? pic1 : pic2;
    isCinematic = !isCinematic;
    localStorage.setItem('cinematic', isCinematic);
    const body = document.body;

    if (isCinematic) {
      body.classList.add('cinematic');
      fadeTextChange(introText, cinematicIntro);
      initStars();

      // glow effects
      profilePic.classList.add("gold-glow");
      document.querySelector("h2").classList.add("gold-text");
      buttons.forEach(btn => btn.classList.add("cinematic-btn"));

    } else {
      body.classList.remove('cinematic');
      fadeTextChange(introText, defaultIntro);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // remove glow effects
      profilePic.classList.remove("gold-glow");
      document.querySelector("h2").classList.remove("gold-text");
      buttons.forEach(btn => btn.classList.remove("cinematic-btn"));
    }
  });
}
