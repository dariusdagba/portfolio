// ==========================================================================
// SKYWAVE — comportements interactifs
// ==========================================================================

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Nav: background on scroll + mobile toggle ---------- */
const nav = document.querySelector(".nav");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

const onScroll = () => {
  if (window.scrollY > 12) {
    nav.classList.add("is-scrolled");
  } else {
    nav.classList.remove("is-scrolled");
  }
};
document.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Reveal on scroll ---------- */
const revealTargets = document.querySelectorAll(
  ".tx-card, .band, .status-panel, .profile-text, .section-head"
);

if ("IntersectionObserver" in window && !reduceMotion) {
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((el) => io.observe(el));
}

/* ---------- Signal bars in transmission cards ---------- */
document.querySelectorAll(".tx-id .bars").forEach((barsEl) => {
  const count = 14;
  for (let i = 0; i < count; i++) {
    const bar = document.createElement("span");
    const h = 4 + Math.round(Math.random() * 16);
    bar.style.height = h + "px";
    barsEl.appendChild(bar);
  }
});

/* ---------- Signature waveform (oscilloscope) ---------- */
const canvas = document.getElementById("waveform");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let width, height, dpr;
  let mouseInfluence = 0;
  let targetInfluence = 0;
  let raf;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, width, height);

    const midY = height / 2;
    const amp = height * 0.28 * (1 + mouseInfluence * 0.6);

    // Faint baseline
    ctx.strokeStyle = "rgba(126, 151, 163, 0.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(width, midY);
    ctx.stroke();

    // Main signal — layered sine waves (skywave-style composite signal)
    ctx.beginPath();
    ctx.lineWidth = 1.6;
    const grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0, "rgba(70, 232, 208, 0.05)");
    grad.addColorStop(0.5, "rgba(70, 232, 208, 0.95)");
    grad.addColorStop(1, "rgba(70, 232, 208, 0.05)");
    ctx.strokeStyle = grad;

    const points = Math.floor(width);
    for (let x = 0; x <= points; x += 2) {
      const nx = x / width;
      const y =
        midY +
        Math.sin(nx * Math.PI * 4 + t * 0.0009) * amp * 0.55 +
        Math.sin(nx * Math.PI * 9 + t * 0.0016) * amp * 0.28 +
        Math.sin(nx * Math.PI * 1.5 - t * 0.0006) * amp * 0.4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Glow pass
    ctx.save();
    ctx.shadowColor = "rgba(70, 232, 208, 0.65)";
    ctx.shadowBlur = 10;
    ctx.globalAlpha = 0.5;
    ctx.stroke();
    ctx.restore();

    mouseInfluence += (targetInfluence - mouseInfluence) * 0.04;
  }

  function loop(t) {
    drawFrame(t);
    raf = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener("resize", resize);

  const heroSection = document.querySelector(".hero");
  if (heroSection) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      targetInfluence = (e.clientX - rect.left) / rect.width - 0.5;
    });
    heroSection.addEventListener("mouseleave", () => {
      targetInfluence = 0;
    });
  }

  if (reduceMotion) {
    drawFrame(0);
  } else {
    loop(0);
  }
}

/* ---------- Reveal CSS injected via JS to keep CSS file animation-free by default ---------- */
const style = document.createElement("style");
style.textContent = `
  .reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.is-visible { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);

/* ---------- Current year in footer ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
