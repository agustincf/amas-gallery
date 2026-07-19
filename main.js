/* =========================================================
   AMAS gallery — interacciones
   Progresivo: sin JS el sitio se lee completo; el JS agrega
   el "encendido" de las salas, el menú móvil, el resaltado
   de la sala actual y el formulario.
   ========================================================= */
(function () {
  "use strict";

  /* -------- Datos de contacto (editá acá cuando estén confirmados) -------- */
  const CONTACTO = {
    correo: "contacto@amasgallery.com.uy",
    instagram: "amasgallery",   // sin @
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =================== NAV: scroll + menú móvil =================== */
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("nav-menu");
  // zonas que quedan inertes (sin foco ni clics) mientras el menú está abierto
  const zonasFondo = [document.querySelector("main"), document.querySelector(".pie")];

  const onScroll = () => {
    if (window.scrollY > 24) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const abrirMenu = (abrir) => {
    menu.classList.toggle("is-open", abrir);
    nav.classList.toggle("is-menu-open", abrir);
    document.body.classList.toggle("menu-abierto", abrir);
    toggle.setAttribute("aria-expanded", String(abrir));
    toggle.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    zonasFondo.forEach((zona) => { if (zona) zona.inert = abrir; });
    // al abrir, llevamos el foco al menú; al cerrar, vuelve al botón
    if (abrir) {
      const primer = menu.querySelector("a");
      if (primer) primer.focus();
    }
  };

  toggle.addEventListener("click", () => {
    abrirMenu(!menu.classList.contains("is-open"));
  });

  menu.addEventListener("click", (e) => {
    // un enlace navega y cierra; tocar el vacío del overlay también cierra
    if (e.target.tagName === "A" || e.target === menu) abrirMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      abrirMenu(false);
      toggle.focus();
    }
  });

  // cerrar el menú si se pasa a escritorio
  window.matchMedia("(min-width: 900px)").addEventListener("change", (e) => {
    if (e.matches) abrirMenu(false);
  });

  /* =================== Scrollspy: la sala actual =================== */
  const enlaces = Array.from(document.querySelectorAll('.nav__menu a[href^="#"]'));
  const porId = new Map(enlaces.map((a) => [a.getAttribute("href").slice(1), a]));
  let enlaceActivo = null;

  const marcarSala = (enlace) => {
    if (enlaceActivo === enlace) return;
    if (enlaceActivo) {
      enlaceActivo.classList.remove("is-activa");
      enlaceActivo.removeAttribute("aria-current");
    }
    enlaceActivo = enlace || null;
    if (enlaceActivo) {
      enlaceActivo.classList.add("is-activa");
      enlaceActivo.setAttribute("aria-current", "true");
    }
  };

  if ("IntersectionObserver" in window) {
    const espia = new IntersectionObserver(
      (entradas) => {
        const visibles = entradas.filter((e) => e.isIntersecting);
        if (!visibles.length) return;   // ninguna en la franja: se mantiene la previa
        // desempatar por cercanía al centro del viewport, no por orden del lote
        const centro = window.innerHeight / 2;
        visibles.sort((a, b) => {
          const ca = Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - centro);
          const cb = Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - centro);
          return ca - cb;
        });
        // el hero (#portada) no tiene enlace: apaga el resaltado
        marcarSala(porId.get(visibles[0].target.id));
      },
      // activa cuando la sección cruza la franja media de la pantalla
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    const observables = [...porId.keys(), "portada"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    observables.forEach((s) => espia.observe(s));
  }

  /* =================== Reveal / encendido de salas =================== */
  const revelables = document.querySelectorAll("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revelables.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visible");
            obs.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revelables.forEach((el) => io.observe(el));
  }

  /* =================== Canales de contacto =================== */
  const linkCorreo = document.querySelector("[data-correo]");
  const linkInsta = document.querySelector("[data-instagram]");

  if (CONTACTO.correo && linkCorreo) {
    linkCorreo.textContent = CONTACTO.correo;
    linkCorreo.setAttribute("href", "mailto:" + CONTACTO.correo);
  }
  if (CONTACTO.instagram && linkInsta) {
    linkInsta.textContent = "@" + CONTACTO.instagram;
    linkInsta.setAttribute("href", "https://instagram.com/" + CONTACTO.instagram);
    linkInsta.setAttribute("target", "_blank");
    linkInsta.setAttribute("rel", "noopener");
    linkInsta.setAttribute("aria-label", "Instagram @" + CONTACTO.instagram + " (abre en pestaña nueva)");
  }

  /* =================== Formulario =================== */
  const form = document.querySelector(".formulario");
  const aviso = document.querySelector(".formulario__aviso");

  // la región vive siempre en el árbol (se oculta vacía por CSS :empty),
  // así el lector de pantalla anuncia el cambio de texto de forma fiable
  const mostrarAviso = (texto) => {
    aviso.textContent = texto;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (CONTACTO.correo) {
      // Sin backend: abre el cliente de correo con el mensaje ya armado.
      const asunto = encodeURIComponent("Consulta web — AMAS gallery");
      const cuerpo = encodeURIComponent(
        `Nombre: ${nombre}\nCorreo: ${email}\n\n${mensaje}`
      );
      window.location.href =
        `mailto:${CONTACTO.correo}?subject=${asunto}&body=${cuerpo}`;
      // NO reseteamos: si no hay cliente de correo, el usuario conserva su texto.
      mostrarAviso(
        "Gracias, " + nombre + ". Si no se abrió tu cliente de correo, " +
        "escribinos directamente a " + CONTACTO.correo + "."
      );
    } else {
      mostrarAviso(
        "¡Gracias, " + nombre + "! El formulario todavía no está conectado. " +
        "Escribinos directamente al correo del proyecto (por confirmar) y te respondemos."
      );
      form.reset();
    }
  });
})();
