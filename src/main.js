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
