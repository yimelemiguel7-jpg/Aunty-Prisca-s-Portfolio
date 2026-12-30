const pageLinks = {
  about: [
    { href: "contact.html", label: "Find Me Online", style: "contact", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.7 9.7a16 16 0 0 0 6.6 6.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z"/></svg>' },
    { href: "parkour.html", label: "Professional Experience", style: "experience", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 6h8M8 10h8"/></svg>' }
  ],
  contact: [
    { href: "index.html", label: "About", style: "about", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
    { href: "parkour.html", label: "Professional Experience", style: "experience", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 6h8M8 10h8"/></svg>' }
  ],
  experience: [
    { href: "index.html", label: "About", style: "about", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
    { href: "contact.html", label: "Find Me Online", style: "contact", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.7 9.7a16 16 0 0 0 6.6 6.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z"/></svg>' }
  ]
};

const nav = document.querySelector(".floating-nav");
const links = pageLinks[document.body.dataset.page] || [];

if (nav) {
  nav.innerHTML = links.map(({ href, label, style, icon }) =>
    `<a class="nav-link nav-${style}" href="${href}" aria-label="${label}" title="${label}">${icon}</a>`
  ).join("");
}

const copyPopup = document.querySelector(".copy-popup");
let copyPopupTimer;

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand("copy");
  textArea.remove();
}

document.querySelectorAll(".copy-contact").forEach((button) => {
  button.addEventListener("click", async () => {
    const text = button.dataset.copy;
    if (!text) return;

    try {
      await copyToClipboard(text);
      if (copyPopup) {
        copyPopup.textContent = "Copied to clipboard";
        copyPopup.classList.add("is-visible");
        clearTimeout(copyPopupTimer);
        copyPopupTimer = setTimeout(() => copyPopup.classList.remove("is-visible"), 2200);
      }
    } catch {
      if (copyPopup) {
        copyPopup.textContent = "Unable to copy";
        copyPopup.classList.add("is-visible");
        clearTimeout(copyPopupTimer);
        copyPopupTimer = setTimeout(() => copyPopup.classList.remove("is-visible"), 2200);
      }
    }
  });
});
