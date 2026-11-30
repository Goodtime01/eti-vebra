// Register PWA Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js"));
}

// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();

// Code-Gated Rate Card (NGN / USD)
let activeCurrency = "NGN";
const rateCard = document.getElementById("rateCard");
const priceList = document.getElementById("priceList");
const codeError = document.getElementById("codeError");

function renderPrices() {
  priceList.innerHTML = RATE_CARD.map(item => `
    <div class="price-item">
      <strong>${item.name}</strong>
      <span class="price-val">${item[activeCurrency]}</span>
    </div>
  `).join("");
}

document.getElementById("unlockPriceBtn").addEventListener("click", () => {
  const entered = document.getElementById("accessCodeInput").value.trim().toUpperCase();
  if (entered === RATE_ACCESS_CODE.toUpperCase()) {
    codeError.textContent = "";
    document.getElementById("pricingGate").classList.add("hidden");
    rateCard.classList.remove("hidden");
    renderPrices();
  } else {
    codeError.textContent = "Invalid code. Please request a valid access code from Eti via WhatsApp or Email.";
  }
});

document.querySelectorAll(".curr-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".curr-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCurrency = btn.dataset.curr;
    renderPrices();
  });
});

// Portfolio Category Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".port-item").forEach(item => {
      item.style.display = (filter === "all" || item.dataset.cat === filter) ? "block" : "none";
    });
  });
});

// CV Before / After Toggle
const cvPreview = document.getElementById("cvPreview");
cvPreview.innerHTML = CV_SAMPLES.before;
document.querySelectorAll(".cv-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cv-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    cvPreview.innerHTML = CV_SAMPLES[btn.dataset.view];
  });
});

// Story Modal (Chapters 1 & 2 Cliffhanger)
const storyModal = document.getElementById("storyModal");
function loadChapter(index) {
  const chap = STORY_CHAPTERS[index];
  document.getElementById("storyTitle").textContent = chap.title;
  document.getElementById("storyBody").innerHTML = chap.paragraphs.map(p => `<p>${p}</p>`).join("");
  document.querySelectorAll(".chap-btn").forEach((b, i) => b.classList.toggle("active", i === index));
}

document.getElementById("openStoryBtn").addEventListener("click", () => {
  loadChapter(0);
  storyModal.classList.remove("hidden");
});
document.getElementById("closeStoryBtn").addEventListener("click", () => storyModal.classList.add("hidden"));
storyModal.addEventListener("click", e => { if (e.target === storyModal) storyModal.classList.add("hidden"); });
document.querySelectorAll(".chap-btn").forEach(btn => {
  btn.addEventListener("click", () => loadChapter(Number(btn.dataset.chap)));
});

// Render Blog Posts
document.getElementById("blogGrid").innerHTML = BLOG_POSTS.map(post => `
  <article class="card">
    <span class="badge">${post.tag}</span>
    <h3>${post.title}</h3>
    <p>${post.summary}</p>
  </article>
`).join("");

// Smart Contact Form (WhatsApp & Email)
function getContactText() {
  const name = document.getElementById("cName").value.trim() || "A prospective client";
  const service = document.getElementById("cService").value;
  const msg = document.getElementById("cMsg").value.trim();
  if (!msg) { alert("Please enter a short message first."); return null; }
  return `Hello Eti, my name is ${name}. I'm interested in: ${service}.\n\nDetails: ${msg}`;
}

document.getElementById("sendWaBtn").addEventListener("click", () => {
  const text = getContactText();
  if (text) window.open(`https://wa.me/2349117659325?text=${encodeURIComponent(text)}`, "_blank");
});

document.getElementById("sendMailBtn").addEventListener("click", () => {
  const text = getContactText();
  const service = document.getElementById("cService").value;
  if (text) window.location.href = `mailto:obopetini999@outlook.com?subject=${encodeURIComponent("Eti-Vebra Inquiry: " + service)}&body=${encodeURIComponent(text)}`;
});