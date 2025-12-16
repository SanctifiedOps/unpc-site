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
  if (!btn || !sourceEl || !titleEl || !detailEl || !linkEl) return;

  const pool = [
    {
      source: "KnowYourMeme",
      title: "Doge",
      detail: "Much unpredictable. Very wow. Such chaos.",
      link: "https://knowyourmeme.com/memes/doge",
    },
    {
      source: "KnowYourMeme",
      title: "Pepe the Frog",
      detail: "Meme OG energy to guide (or doom) your calls.",
      link: "https://knowyourmeme.com/memes/pepe-the-frog",
    },
    {
      source: "Polymarket",
      title: "Wildcard prediction",
      detail: "Browse the latest bets people are making on the unexpected.",
      link: "https://polymarket.com",
    },
    {
      source: "YouTube",
      title: "Random hype clip",
      detail: "A classic rickroll—because predicting anything is a joke anyway.",
      link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
    {
      source: "Random browse",
      title: "Wikipedia: List of implosions",
      detail: "A reminder that not everything goes up and to the right.",
      link: "https://en.wikipedia.org/wiki/Category:Implosions",
    },
    {
      source: "Random browse",
      title: "Useless Web",
      detail: "Click into the void and see where it sends you.",
      link: "https://theuselessweb.com/",
    },
  ];

  const roll = () => {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    sourceEl.textContent = pick.source;
    titleEl.textContent = pick.title;
    detailEl.textContent = pick.detail;
    linkEl.href = pick.link;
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
