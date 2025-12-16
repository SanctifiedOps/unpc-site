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

  const pool = [
    { id: "dQw4w9WgXcQ" },
    { id: "kJQP7kiw5Fk" },
    { id: "9bZkp7q19f0" },
    { id: "JGwWNGJdvx8" },
    { id: "ktvTqknDobU" },
    { id: "YQHsXMglC9A" },
    { id: "hTWKbfoikeg" },
    { id: "eVTXPUF4Oz4" },
    { id: "XqZsoesa55w" },
    { id: "fJ9rUzIMcZQ" },
    { id: "RgKAFK5djSk" },
    { id: "OPf0YbXqDm0" },
    { id: "60ItHLz5WEA" },
    { id: "2Vv-BfVoq4g" },
    { id: "dvgZkm1xWPE" },
    { id: "SlPhMPnQ58k" },
    { id: "09R8_2nJtjg" },
    { id: "e-ORhEE9VVg" },
    { id: "Sagg08DrO5U" },
    { id: "uelHwf8o7_U" },
    { id: "4fndeDfaWCg" },
    { id: "ZbZSe6N_BXs" },
    { id: "5NV6Rdv1a3I" },
    { id: "sOnqjkJTMaA" },
    { id: "MYSVMgRr6pw" },
    { id: "HIcSWuKMwOw" },
    { id: "48rz8udZBmQ" },
    { id: "QJO3ROT-A4E" },
    { id: "kPBzTxZQG5Q" },
    { id: "uelHwf8o7_U" },
    { id: "vbLJLhIuC7Y" },
    { id: "XpqqjU7u5Yc" },
    { id: "ScNNfyq3d_w" },
    { id: "NF-kLy44Hls" },
    { id: "pXRviuL6vMY" },
    { id: "iP6XpLQM2Cs" },
    { id: "fLexgOxsZu0" },
    { id: "hY7m5jjJ9mM" },
    { id: "9Deg7VrpHbM" },
    { id: "CevxZvSJLk8" },
    { id: "0KSOMA3QBU0" },
    { id: "uelHwf8o7_U" },
    { id: "uelHwf8o7_U" },
  ];

  const roll = () => {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    linkEl.href = `https://www.youtube.com/watch?v=${pick.id}`;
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
