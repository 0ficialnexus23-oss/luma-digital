const WHATSAPP_NUMBER = "50585737649";

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const modal = document.getElementById("request-modal");
const form = document.getElementById("project-form");
const modalTitle = document.getElementById("modal-title");
const modalKicker = document.getElementById("modal-kicker");
let lastFocused = null;

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileMenu.classList.toggle("open", open);
});

mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("open");
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

const field = (name, label, type = "text", placeholder = "", required = false) => {
  if (type === "select") return "";
  return `<div class="form-field ${required ? "required-field" : ""}">
    <label for="${name}">${label}${required ? " *" : " <span>(opcional)</span>"}</label>
    ${type === "textarea"
      ? `<textarea id="${name}" name="${name}" placeholder="${placeholder}" ${required ? "required" : ""}></textarea>`
      : `<input id="${name}" name="${name}" type="${type}" placeholder="${placeholder}" ${required ? "required" : ""}>`}
    <span class="form-error"></span>
  </div>`;
};

const selectField = (name, label, options, required = true) => `
  <div class="form-field required-field">
    <label for="${name}">${label}${required ? " *" : ""}</label>
    <select id="${name}" name="${name}" ${required ? "required" : ""}>
      <option value="">Seleccioná una opción</option>
      ${options.map(option => `<option value="${option}">${option}</option>`).join("")}
    </select>
    <span class="form-error"></span>
  </div>`;

const checkboxField = (name, label, options) => `
  <div class="form-field">
    <label>${label}</label>
    <div class="checkbox-grid">
      ${options.map((option, index) => `
        <label class="check-option" for="${name}-${index}">
          <input id="${name}-${index}" type="checkbox" name="${name}" value="${option}">
          ${option}
        </label>`).join("")}
    </div>
  </div>`;

const formConfigs = {
  web: {
    title: "Solicitud de página web",
    fields: `
      ${field("name", "Nombre del cliente", "text", "Tu nombre", true)}
      ${field("business", "Nombre del negocio", "text", "Nombre del negocio")}
      ${selectField("type", "Tipo de página web", ["Página para negocio","Página de presentación","Portafolio","Página para restaurante","Página para barbería","Página para servicios","Otro tipo de página"])}
      ${field("description", "Descripción de la idea", "textarea", "Contame brevemente qué necesitás", true)}
      ${checkboxField("features", "Funciones que desea incluir", ["Diseño personalizado","Adaptación a celulares","Presentación de servicios","Galería","Formulario","WhatsApp","Optimización básica"])}
      ${field("extra", "Información adicional", "textarea", "Detalles, referencias o plazos")}
      <button class="btn btn-primary submit-form" type="submit">Enviar solicitud por WhatsApp <span>↗</span></button>`
  },
  app: {
    title: "Solicitud de aplicación",
    fields: `
      ${field("name", "Nombre", "text", "Tu nombre", true)}
      ${field("project", "Nombre del proyecto", "text", "Nombre de la aplicación")}
      ${selectField("type", "Tipo de aplicación", ["Aplicación para negocio","Aplicación de compras y ventas","Aplicación de reservas","Aplicación social","Aplicación de servicios","Aplicación personalizada"])}
      ${field("description", "Descripción de la idea", "textarea", "Explicá qué problema resolverá la aplicación", true)}
      ${checkboxField("features", "Funciones que desea", ["Inicio de sesión","Perfiles","Notificaciones","Chat","Pagos","Reservas","Compras y ventas","Panel administrativo","Otra función"])}
      ${field("extra", "Información adicional", "textarea", "Plataformas, referencias o detalles")}
      <button class="btn btn-primary submit-form" type="submit">Enviar solicitud por WhatsApp <span>↗</span></button>`
  },
  system: {
    title: "Solicitud de sistema digital",
    fields: `
      ${field("name", "Nombre", "text", "Tu nombre", true)}
      ${field("business", "Nombre del negocio", "text", "Nombre del negocio")}
      ${selectField("type", "Tipo de sistema", ["Inventario","Administración","Gestión de clientes","Facturación","Automatización","Sistema personalizado"])}
      ${field("problem", "Problema que desea solucionar", "textarea", "Describí el problema o proceso a mejorar", true)}
      ${checkboxField("features", "Funciones que necesita", ["Registro de usuarios","Inventario","Reportes","Gestión de clientes","Facturación","Notificaciones","Automatización","Exportación de datos"])}
      ${field("extra", "Información adicional", "textarea", "Usuarios, procesos o detalles especiales")}
      <button class="btn btn-primary submit-form" type="submit">Enviar solicitud por WhatsApp <span>↗</span></button>`
  },
  store: {
    title: "Solicitud de tienda digital",
    fields: `
      ${field("name", "Nombre", "text", "Tu nombre", true)}
      ${field("business", "Nombre del negocio", "text", "Nombre del negocio")}
      ${selectField("storeType", "Tipo de tienda", ["Catálogo digital","Tienda con carrito","Catálogo por categorías","Catálogo con pedidos por WhatsApp","Tienda personalizada"])}
      ${field("description", "Descripción de la idea", "textarea", "Contame qué productos ofrece tu negocio", true)}
      ${checkboxField("features", "Funciones que necesita", ["Catálogo de productos","Categorías","Buscador","Carrito de compras","Precios","Stock","Pedidos por WhatsApp","Diseño adaptable"])}
      ${field("extra", "Información adicional", "textarea", "Cantidad aproximada de productos o detalles adicionales")}
      <button class="btn btn-primary submit-form" type="submit">Enviar solicitud por WhatsApp <span>↗</span></button>`
  }
};

function openModal(type) {
  const config = formConfigs[type];
  if (!config) return;
  lastFocused = document.activeElement;
  modalTitle.textContent = config.title;
  modalKicker.textContent = type === "web" ? "Página web" : type === "app" ? "Aplicación móvil" : type === "system" ? "Sistema digital" : "Tienda digital";
  form.innerHTML = config.fields;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => document.getElementById("name")?.focus());
  form.dataset.category = type;
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  lastFocused?.focus();
}

document.querySelectorAll("[data-open-form]").forEach(button => {
  button.addEventListener("click", () => openModal(button.dataset.openForm));
});
document.querySelectorAll("[data-close-modal]").forEach(element => element.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

form.addEventListener("submit", event => {
  event.preventDefault();
  let valid = true;
  form.querySelectorAll("[required]").forEach(control => {
    const wrapper = control.closest(".form-field");
    const error = wrapper?.querySelector(".form-error");
    if (!control.value.trim()) {
      valid = false;
      wrapper?.classList.add("invalid");
      if (error) error.textContent = "Este campo es obligatorio.";
    } else {
      wrapper?.classList.remove("invalid");
      if (error) error.textContent = "";
    }
  });
  if (!valid) {
    form.querySelector(".invalid input, .invalid select, .invalid textarea")?.focus();
    return;
  }

  const data = new FormData(form);
  const category = form.dataset.category;
  let message = "";

  if (category === "web") {
    message = `Hola, quiero solicitar un proyecto de página web.\n\nNombre: ${data.get("name")}.\nNegocio: ${data.get("business") || "No especificado"}.\nTipo de página: ${data.get("type")}.\nDescripción: ${data.get("description")}.\nFunciones: ${data.getAll("features").join(", ") || "Por definir"}.\nInformación adicional: ${data.get("extra") || "No especificada"}.\n\nMe gustaría recibir información sobre el desarrollo de mi proyecto.`;
  } else if (category === "app") {
    message = `Hola, quiero solicitar el desarrollo de una aplicación.\n\nNombre: ${data.get("name")}.\nNombre del proyecto: ${data.get("project") || "No especificado"}.\nTipo de aplicación: ${data.get("type")}.\nDescripción: ${data.get("description")}.\nFunciones: ${data.getAll("features").join(", ") || "Por definir"}.\nInformación adicional: ${data.get("extra") || "No especificada"}.\n\nMe gustaría conversar sobre el desarrollo de mi aplicación.`;
  } else if (category === "system") {
    message = `Hola, quiero solicitar el desarrollo de un sistema digital.\n\nNombre: ${data.get("name")}.\nNegocio: ${data.get("business") || "No especificado"}.\nTipo de sistema: ${data.get("type")}.\nProblema a solucionar: ${data.get("problem")}.\nFunciones: ${data.getAll("features").join(", ") || "Por definir"}.\nInformación adicional: ${data.get("extra") || "No especificada"}.\n\nMe gustaría conversar sobre el desarrollo de mi sistema.`;
  } else {
    message = `Hola, quiero solicitar el desarrollo de una tienda digital.\n\nNombre: ${data.get("name")}.\nNegocio: ${data.get("business") || "No especificado"}.\nTipo de tienda: ${data.get("storeType")}.\nDescripción: ${data.get("description")}.\nFunciones: ${data.getAll("features").join(", ") || "Por definir"}.\nInformación adicional: ${data.get("extra") || "No especificada"}.\n\nMe gustaría conversar sobre el desarrollo de mi tienda digital.`;
  }

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

form.addEventListener("input", event => {
  const wrapper = event.target.closest(".form-field");
  if (event.target.required && event.target.value.trim()) {
    wrapper?.classList.remove("invalid");
    const error = wrapper?.querySelector(".form-error");
    if (error) error.textContent = "";
  }
});

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2600);
}
document.querySelectorAll(".concept-button").forEach(button => {
  button.addEventListener("click", () => showToast("Demostración conceptual disponible próximamente."));
});
document.getElementById("year").textContent = new Date().getFullYear();
