import "./styles.css";

const CONTRACT = "2wUMJ3c1VMjbZ5iDUtoXbmq2qbyeCr4ALR9J3c2qpump";
const CONTRACT_DISPLAY = `${CONTRACT.slice(0, 6)}...${CONTRACT.slice(-4)}`;

const toast = document.getElementById("toast");

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1400);
};

const copyCA = async () => {
  try {
    await navigator.clipboard.writeText(CONTRACT);
    showToast("Copied");
  } catch (err) {
    // Fallback for browsers without clipboard API permissions.
    const fallback = document.createElement("textarea");
    fallback.value = CONTRACT;
    document.body.appendChild(fallback);
    fallback.select();
    document.execCommand("copy");
    document.body.removeChild(fallback);
    showToast("Copied");
  }
};

document.querySelectorAll("[data-copy-ca]").forEach((button) => {
  button.addEventListener("click", copyCA);
});

document.querySelectorAll("[data-ca-text]").forEach((node) => {
  node.textContent = CONTRACT_DISPLAY;
  node.setAttribute("title", CONTRACT);
});

const initMenuToggle = () => {
  const toggle = document.querySelector(".menu-toggle");
  const navActions = document.getElementById("nav-actions");
  if (!toggle || !navActions) return;
  toggle.addEventListener("click", () => {
    const isOpen = navActions.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
};

initMenuToggle();

const initSurprise = () => {
  const btn = document.querySelector("[data-randomize]");
  const sourceEl = document.getElementById("surprise-source");
  const titleEl = document.getElementById("surprise-title");
  const detailEl = document.getElementById("surprise-detail");
  const linkEl = document.getElementById("surprise-link");
  const displayEl = document.getElementById("surprise-display");
  if (!btn || !sourceEl || !titleEl || !detailEl || !linkEl || !displayEl) return;

  const pool = [
    {
      title: "Unexpected classic meme",
      detail: "A timeless clip to remind you the internet is chaotic.",
      id: "dQw4w9WgXcQ",
    },
    {
      title: "Deep dive doc",
      detail: "A doc-style watch to make you forget charts for a bit.",
      id: "N9x7lQ2O6gk",
    },
    {
      title: "Wild vlogger energy",
      detail: "A day-in-the-life detour for pure unpredictability.",
      id: "oHg5SJYRHA0",
    },
    {
      title: "Coding chaos",
      detail: "A how-to that might derail into something unexpected.",
      id: "tkLBbJc7SSE",
    },
    {
      title: "Speedrun madness",
      detail: "Watch someone break a game in ways you didn’t think possible.",
      id: "dqB9zp5WAnY",
    },
    {
      title: "Live music detour",
      detail: "A musical break because markets need vibes.",
      id: "ktvTqknDobU",
    },
    {
      title: "Retro meme rewind",
      detail: "An old-school internet gem. Pure nostalgia.",
      id: "9bZkp7q19f0",
    },
    {
      title: "Documentary bite",
      detail: "A short-form doc clip that goes somewhere unexpected.",
      id: "LJ2iH57Fs3M",
    },
    {
      title: "Feel-good chaos",
      detail: "A wholesome rollercoaster you didn’t ask for.",
      id: "kXYiU_JCYtU",
    },
    {
      title: "Random how-to",
      detail: "Because learning something random is on-brand.",
      id: "C0DPdy98e4c",
    },
  ];

  const roll = () => {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    sourceEl.textContent = "YouTube";
    titleEl.textContent = pick.title;
    detailEl.textContent = pick.detail;
    linkEl.href = `https://www.youtube.com/watch?v=${pick.id}`;
    // Render embed
    displayEl.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${pick.id}`;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    displayEl.appendChild(iframe);
  };

  btn.addEventListener("click", roll);
  roll();
};

initSurprise();

const initChaosTitle = () => {
  const title = document.querySelector(".hero-title");
  if (!title) return;
  const baseText = (title.textContent || "Unpredictable Coin").trim();
  title.setAttribute("aria-label", baseText);
  if (!title.dataset.morphed) {
    const frag = document.createDocumentFragment();
    baseText.split("").forEach((char) => {
      const span = document.createElement("span");
      span.dataset.base = char;
      span.textContent = char === " " ? "\u00a0" : char;
      frag.appendChild(span);
    });
    title.textContent = "";
    title.appendChild(frag);
    title.dataset.morphed = "true";
  }

  const spans = Array.from(title.querySelectorAll("span"));
  const colors = ["#026cff", "#0f172a", "#1e3a8a", "#2563eb"];

  const jitter = () => {
    spans.forEach((span) => {
      const base = span.dataset.base || " ";
      if (base === " ") {
        span.textContent = "\u00a0";
        span.style.fontSize = "1em";
        span.style.transform = "translate(0, 0) rotate(0deg)";
        span.style.color = "#0f172a";
        span.style.fontWeight = "700";
        return;
      }
      const char = Math.random() > 0.5 ? base.toUpperCase() : base.toLowerCase();
      span.textContent = char;
      const size = (0.85 + Math.random() * 0.7).toFixed(2);
      const tx = (Math.random() * 4 - 2).toFixed(1);
      const ty = (Math.random() * 4 - 2).toFixed(1);
      const rot = (Math.random() * 8 - 4).toFixed(1);
      span.style.fontSize = `${size}em`;
      span.style.color = colors[Math.floor(Math.random() * colors.length)];
      span.style.fontWeight = Math.random() > 0.5 ? "800" : "700";
      span.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
    });
  };

  jitter();
  setInterval(jitter, 1200);
};

initChaosTitle();
