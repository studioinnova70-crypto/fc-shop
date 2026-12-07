const LEADS_URL = "https://wa.link/8thuoj";

const header = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

window.addEventListener("scroll", () => {
  if (window.scrollY > 8) {
    header.classList.add("is-scrolled");
  } else {
    header.classList.remove("is-scrolled");
  }
}, { passive: true });

if (menuBtn && nav) {
  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuBtn.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menú");
    document.body.classList.remove("menu-open");
  };

  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuBtn.classList.toggle("is-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("menu-open", isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const mobileCta = document.querySelector(".mobile-cta");
const registroSection = document.getElementById("registro");

if (mobileCta && registroSection && "IntersectionObserver" in window) {
  const ctaObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      mobileCta.classList.toggle("is-hidden", entry.isIntersecting);
    });
  }, { threshold: 0.08 });

  ctaObserver.observe(registroSection);
}

const revealEls = document.querySelectorAll(".reveal");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReduced) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

const numberFormat = new Intl.NumberFormat("es-BO");
const statNums = document.querySelectorAll(".stat__num");

const animateCounter = (el) => {
  const target = Number(el.dataset.count || 0);
  const suffix = el.dataset.suffix || "";
  const duration = 1500;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = numberFormat.format(value) + suffix;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

if ("IntersectionObserver" in window && !prefersReduced) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach((el) => counterObserver.observe(el));
} else {
  statNums.forEach((el) => {
    el.textContent = numberFormat.format(Number(el.dataset.count || 0)) + (el.dataset.suffix || "");
  });
}

document.querySelectorAll(".faq__item").forEach((item) => {
  const button = item.querySelector(".faq__q");
  const panel = item.querySelector(".faq__a");

  button.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    document.querySelectorAll(".faq__item.is-open").forEach((openItem) => {
      if (openItem !== item) {
        openItem.classList.remove("is-open");
        openItem.querySelector(".faq__q").setAttribute("aria-expanded", "false");
        openItem.querySelector(".faq__a").style.maxHeight = null;
      }
    });

    item.classList.toggle("is-open", !isOpen);
    button.setAttribute("aria-expanded", String(!isOpen));
    panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
  });
});

window.addEventListener("resize", () => {
  const openPanel = document.querySelector(".faq__item.is-open .faq__a");
  if (openPanel) {
    openPanel.style.maxHeight = openPanel.scrollHeight + "px";
  }
});

const offerLinks = document.querySelectorAll("[data-pack]");
const packSelect = document.getElementById("pack");

offerLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!packSelect) return;
    const wanted = link.dataset.pack;
    const match = Array.from(packSelect.options).find((option) => option.text === wanted);
    if (match) {
      packSelect.value = match.value;
    }
  });
});

const form = document.getElementById("registroForm");
const success = document.getElementById("formSuccess");
const codeEl = document.getElementById("codigo");
const waLink = document.getElementById("waLink");
const copyBtn = document.getElementById("copyData");
const resetBtn = document.getElementById("resetForm");

let leadMessage = "";
let copyTimeout = null;

const makeCode = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return "FC30-" + code;
};

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  }
};

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const nombre = String(data.get("nombre") || "").trim();
    const whatsapp = String(data.get("whatsapp") || "").trim();
    const email = String(data.get("email") || "").trim();
    const zona = String(data.get("zona") || "").trim();
    const talla = String(data.get("talla") || "").trim();
    const pack = String(data.get("pack") || "").trim();
    const fuente = String(data.get("fuente") || "").trim();
    const code = makeCode();

    leadMessage = [
      "Hola FC SHOP! Quiero activar mi 30% OFF de diciembre.",
      "",
      "Codigo: " + code,
      "Nombre: " + nombre,
      "WhatsApp: " + whatsapp,
      "Correo: " + email,
      "Zona de entrega: " + zona,
      "Talla habitual: " + talla,
      "Promocion elegida: " + pack,
      "Nos encontro en: " + fuente
    ].join("\n");

    if (codeEl) codeEl.textContent = code;
    if (waLink) waLink.href = LEADS_URL;
    if (copyBtn) copyBtn.textContent = "Copiar mis datos";

    form.hidden = true;
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
    }
  });
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    if (!leadMessage) return;
    const ok = await copyText(leadMessage);
    copyBtn.textContent = ok ? "¡Datos copiados!" : "No se pudo copiar, intentá de nuevo";
    if (copyTimeout) clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => {
      copyBtn.textContent = "Copiar mis datos";
    }, 2600);
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (success) success.hidden = true;
    if (form) {
      form.hidden = false;
      form.reset();
    }
    leadMessage = "";
  });
}
