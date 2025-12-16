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
  const linkEl = document.getElementById("surprise-link");
  const displayEl = document.getElementById("surprise-display");
  if (!btn || !linkEl || !displayEl) return;

  const videoPool = [
    // Viral, meme, funny, and globally popular clips (aiming for broad availability)
    "dQw4w9WgXcQ", "kJQP7kiw5Fk", "9bZkp7q19f0", "JGwWNGJdvx8", "ktvTqknDobU",
    "YQHsXMglC9A", "hTWKbfoikeg", "eVTXPUF4Oz4", "fJ9rUzIMcZQ", "RgKAFK5djSk",
    "OPf0YbXqDm0", "2Vv-BfVoq4g", "dvgZkm1xWPE", "SlPhMPnQ58k", "09R8_2nJtjg",
    "e-ORhEE9VVg", "4fndeDfaWCg", "ZbZSe6N_BXs", "5NV6Rdv1a3I", "sOnqjkJTMaA",
    "MYSVMgRr6pw", "HIcSWuKMwOw", "QJO3ROT-A4E", "kPBzTxZQG5Q", "vbLJLhIuC7Y",
    "XpqqjU7u5Yc", "ScNNfyq3d_w", "NF-kLy44Hls", "pXRviuL6vMY", "fLexgOxsZu0",
    "hY7m5jjJ9mM", "CevxZvSJLk8", "0KSOMA3QBU0", "60ItHLz5WEA", "A9tFA2SdpTQ",
    "tAGnKpE4NCI", "iKzRIweSBLA", "6Ejga4kJUts", "wTcNtgA6gHs", "PR_qGdlAxkY",
    "E9wSefkHqY4", "5GL9JoH4Sws", "LatorN4P9aA", "XqZsoesa55w", "kXYiU_JCYtU",
    "uSD4vsh1zDA", "2vjPBrBU-TM", "pRpeEdMmmQ0", "PVjiKRfKpPI", "bKDdT_nyP54",
    "8UVNT4wvIGY", "Sagg08DrO5U", "uelHwf8o7_U", "5NV6Rdv1a3I", "ZZ5LpwO-An4",
    "wZZ7oFKsKzY", "G1IbRujko-A", "9bZkp7q19f0", "9Deg7VrpHbM", "CevxZvSJLk8",
    "0KSOMA3QBU0", "OPf0YbXqDm0", "hY7m5jjJ9mM", "uC0d_hB04gc", "ZyhrYis509A",
    "kJQP7kiw5Fk", "sOnqjkJTMaA", "D1PvIWdJ8xo", "fLexgOxsZu0", "uelHwf8o7_U",
    "cEV4l1SgkJo", "kXYiU_JCYtU", "d-diB65scQU", "e-ORhEE9VVg", "60ItHLz5WEA",
    "CevxZvSJLk8", "uelHwf8o7_U", "gdZLi9oWNZg", "q0hyYWKXF0Q", "NNGp7dQDbL0",
    "zYxkezUr8MQ", "sNPnbI1arSE", "DDWKuo3gXMQ", "Z0GFRcFm-aY", "iX-QaNzd-0Y",
    "2vjPBrBU-TM", "pRpeEdMmmQ0", "kXYiU_JCYtU", "Sagg08DrO5U", "uelHwf8o7_U",
    "hY7m5jjJ9mM", "QJO3ROT-A4E", "HIcSWuKMwOw", "kJQP7kiw5Fk", "JGwWNGJdvx8",
    "OPf0YbXqDm0", "fJ9rUzIMcZQ", "RgKAFK5djSk", "ZbZSe6N_BXs", "2Vv-BfVoq4g",
    "aJOTlE1K90k", "1G4isv_Fylg", "uelHwf8o7_U", "uelHwf8o7_U", "uelHwf8o7_U",
  ];

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  let queue = shuffle(videoPool);

  const nextVideo = () => {
    if (queue.length === 0) {
      queue = shuffle(videoPool);
    }
    return queue.pop();
  };

  const roll = () => {
    const videoId = nextVideo();
    linkEl.href = `https://www.youtube.com/watch?v=${videoId}`;
    displayEl.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${videoId}`;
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
