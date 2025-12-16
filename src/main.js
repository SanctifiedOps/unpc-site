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

  const basePool = [
    // Core viral/pop hits
    "dQw4w9WgXcQ","kJQP7kiw5Fk","9bZkp7q19f0","JGwWNGJdvx8","ktvTqknDobU",
    "YQHsXMglC9A","hTWKbfoikeg","eVTXPUF4Oz4","fJ9rUzIMcZQ","RgKAFK5djSk",
    "OPf0YbXqDm0","2Vv-BfVoq4g","dvgZkm1xWPE","SlPhMPnQ58k","09R8_2nJtjg",
    "e-ORhEE9VVg","4fndeDfaWCg","ZbZSe6N_BXs","5NV6Rdv1a3I","sOnqjkJTMaA",
    "MYSVMgRr6pw","HIcSWuKMwOw","QJO3ROT-A4E","kPBzTxZQG5Q","vbLJLhIuC7Y",
    "XpqqjU7u5Yc","ScNNfyq3d_w","NF-kLy44Hls","pXRviuL6vMY","fLexgOxsZu0",
    "hY7m5jjJ9mM","CevxZvSJLk8","0KSOMA3QBU0","60ItHLz5WEA","A9tFA2SdpTQ",
    "tAGnKpE4NCI","iKzRIweSBLA","6Ejga4kJUts","wTcNtgA6gHs","PR_qGdlAxkY",
    "E9wSefkHqY4","5GL9JoH4Sws","LatorN4P9aA","XqZsoesa55w","kXYiU_JCYtU",
    "uSD4vsh1zDA","2vjPBrBU-TM","pRpeEdMmmQ0","PVjiKRfKpPI","bKDdT_nyP54",
    "8UVNT4wvIGY","Sagg08DrO5U","uC0d_hB04gc","ZyhrYis509A","D1PvIWdJ8xo",
    "cEV4l1SgkJo","d-diB65scQU","gdZLi9oWNZg","q0hyYWKXF0Q","NNGp7dQDbL0",
    "zYxkezUr8MQ","sNPnbI1arSE","DDWKuo3gXMQ","Z0GFRcFm-aY","iX-QaNzd-0Y",
    "aJOTlE1K90k","1G4isv_Fylg",
    // Extra meme/funny/viral adds (100+)
    "QH2-TGUlwu4","lXMskKTw3Bc","EwTZ2xpQwpA","dMH0bHeiRNg","oHg5SJYRHA0",
    "ub82Xb1C8os","CduA0TULnow","tVj0ZTS4WF4","j5-yKhDd64s","mWRsgZuwf_8",
    "kffacxfA7G4","B7xai5u_tnk","NyUTYwZe_l4","L_jWHffIx5E","CSvFpBOe8eY",
    "KQ6zr6kCPj8","lvpqk-SPa-Y","F57P9C4SAW4","nSXIYzMyxpI","UceaB4D0jpo",
    "GibiNYg-JZ0","4N3N1MlvVc4","-50NdPawLVY","RubBzkZzpUA","k85mRPqvMbE",
    "tPEE9ZwTmy0","DLzxrzFCyOs","y6120QOlsfU","tCXGJQYZ9JA","LDU_Txk06tM",
    "Zi_XLOBDo_Y","3tmd-ClpJxA","wJnBTPUQS5A","jofNR_WkoCE","E5ONTXHS2mM",
    "l5-gja10qkw","rYEDA3JcQqw","V-_O7nl0Ii0","pVu5i0pql0U","0qisGSwZym4",
    "VYOjWnS4cMY","YykjpeuMNEk","hp8VfW7ZJGM","l9PxOanFjxQ","HgzGwKwLmgM",
    "o1tj2zJ2Wvg","M11SvDtPBhA","iEPTlhBmwRg","EgqUJOudrcM","RcbiGsDMmCM",
    "8ybW48rKBME","q6EoRBvdVPQ","5sMKX22BHeE","afPeR6vYc5g","NUsoVlDFqZg",
    "VBmMU_iwe6U","QK8mJJJvaes","hLQl3WQQoQ0","T2neU5u3yL0","csGllrE3mN8",
    "L9rxxo6lV10","cQ54GDm1eL0","Jc_vh1jw8L8","FzG4uDgje3M","6_b7RDuLwcI",
    "Ptw2wo3adEQ","iD2rhdFRehU","7QU1nvuxaMA","YqeW9_5kURI","4bhNC2mGQk8",
    "vz9d4M2XBk8","g7f6HiQctXg","eCwG6Z6u2Yc","1y6smkh6c-0","bg1sT4ILG0w",
    "s7L2PVdrb_8","fRh_vgS2dFE","mx86-rTclzM","PtFNsJ5-1qU","b3KUyPKbR7Q",
    "CsHiG-43Fzg","cDUd5v9Z4Fw","OJWJE0x7T4Q","tCtb0b0Zc4U","hc1J1YrebLs",
    "nuHfVn_cfHU","1hHMwLxN6EM","XqZsoesa55w","9bZkp7q19f0","RcbiGsDMmCM",
    "QH2-TGUlwu4","dQw4w9WgXcQ","kXYiU_JCYtU","uC0d_hB04gc","y6120QOlsfU",
    "M11SvDtPBhA","L_jWHffIx5E","WchseC9aKTU","CVxY9XHEV8M","hTWKbfoikeg",
  ];
  const videoPool = Array.from(new Set(basePool));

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
