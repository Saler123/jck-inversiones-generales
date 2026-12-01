// ===== Clientes principales: mapa interactivo con recorrido automático =====
(function () {
  if (typeof L === "undefined") return;

  // Colores por cliente (tomados de la paleta JCK)
  const CLIENTES = {
    pacasmayo: { ini: "CP", nombre: "Cementos Pacasmayo", sector: "Cementera", color: "#2e86c1" },
    dino:      { ini: "DN", nombre: "DINO – Distribuidora Norte Pacasmayo", sector: "Distribución", color: "#1fa2a6" },
    casagrande:{ ini: "CG", nombre: "Agroindustrial Casa Grande", sector: "Azucarera", color: "#3db27a" },
    aurora:    { ini: "AA", nombre: "AgroAurora", sector: "Azucarera / Etanol", color: "#8cc63f" },
  };

  // Ubicaciones y trabajos (referenciales)
  const PUNTOS = [
    {
      cliente: "pacasmayo", coords: [-7.401, -79.571],
      titulo: "Planta Pacasmayo", lugar: "Pacasmayo, La Libertad",
      cat: "Residuos", img: "assets/img/seguridad.jpg",
      desc: "Servicio de eliminación de desmonte y residuos industriales durante trabajos de mantenimiento de planta.",
      tareas: ["Retiro de escombros y material de obra", "Transporte a botadero autorizado", "Personal con EPP y protocolos de seguridad"],
    },
    {
      cliente: "pacasmayo", coords: [-5.235, -80.632],
      titulo: "Planta Piura", lugar: "Piura",
      cat: "Telecomunicaciones", img: "assets/img/tel_patch.jpg",
      desc: "Implementación de cableado estructurado y red de datos en oficinas administrativas de planta.",
      tareas: ["Cableado Cat. 6 y certificación de puntos", "Ordenamiento de gabinete de comunicaciones", "Pruebas de conectividad"],
    },
    {
      cliente: "dino", coords: [-8.112, -79.029],
      titulo: "Centro de distribución Trujillo", lugar: "Trujillo, La Libertad",
      cat: "Telecomunicaciones", img: "assets/img/almacen.jpg",
      desc: "Tendido de fibra óptica y puntos de red para el almacén y la zona de despacho.",
      tareas: ["Enlace de fibra óptica entre naves", "Instalación de access points", "Mantenimiento preventivo de red"],
    },
    {
      cliente: "dino", coords: [-6.771, -79.840],
      titulo: "Sede Chiclayo", lugar: "Chiclayo, Lambayeque",
      cat: "Residuos", img: "assets/img/logistica.jpg",
      desc: "Recojo periódico y segregación de residuos sólidos (cartón, plásticos y parihuelas) del almacén.",
      tareas: ["Recolección programada semanal", "Segregación y reciclaje de cartón y plástico", "Reportes de disposición final"],
    },
    {
      cliente: "casagrande", coords: [-7.745, -79.187],
      titulo: "Ingenio Casa Grande", lugar: "Casa Grande, Ascope – La Libertad",
      cat: "Residuos", img: "assets/img/campo.jpg",
      desc: "Limpieza de campo y eliminación de residuos en zonas de cosecha y accesos del ingenio azucarero.",
      tareas: ["Limpieza de canales y accesos", "Eliminación de residuos de campaña", "Apoyo con maquinaria y cuadrillas"],
    },
    {
      cliente: "casagrande", coords: [-7.745, -79.187], offset: [0.06, 0.08],
      titulo: "Oficinas del ingenio", lugar: "Casa Grande, La Libertad",
      cat: "Telecomunicaciones", img: "assets/img/tecnico.jpg",
      desc: "Mantenimiento de red y reubicación de puntos de datos en oficinas de fábrica.",
      tareas: ["Mantenimiento correctivo de red", "Reubicación de puntos de datos", "Etiquetado y documentación"],
    },
    {
      cliente: "aurora", coords: [-4.905, -80.705],
      titulo: "Campos de caña – Valle del Chira", lugar: "Sullana, Piura",
      cat: "Telecomunicaciones", img: "assets/img/cultivo.jpg",
      desc: "Instalación de antenas y enlaces inalámbricos para conectar puntos de control en campo.",
      tareas: ["Instalación de antenas punto a punto", "Enlace entre campo y planta", "Soporte y monitoreo"],
    },
  ];

  const SEDE = { coords: [-12.275, -76.870], titulo: "Sede JCK – Lurín, Lima" };

  // ---------- Mapa ----------
  const map = L.map("clientMap", { zoomControl: true, scrollWheelZoom: false, attributionControl: true })
    .setView([-7.5, -78.5], 6);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18,
  }).addTo(map);

  const pin = (color, active) => L.divIcon({
    className: "",
    html: `<span class="mpin${active ? " is-active" : ""}" style="--c:${color}"><span></span></span>`,
    iconSize: [30, 30], iconAnchor: [15, 15],
  });

  // Sede
  L.marker(SEDE.coords, {
    icon: L.divIcon({ className: "", html: '<span class="mhq">JCK</span>', iconSize: [44, 26], iconAnchor: [22, 13] }),
  }).addTo(map).bindTooltip(SEDE.titulo, { direction: "top", offset: [0, -12] });

  const markers = PUNTOS.map((p, i) => {
    const c = CLIENTES[p.cliente];
    const pos = p.offset ? [p.coords[0] + p.offset[0], p.coords[1] + p.offset[1]] : p.coords;
    p.pos = pos;
    const m = L.marker(pos, { icon: pin(c.color, false) }).addTo(map);
    m.bindTooltip(`<strong>${c.nombre}</strong><br>${p.titulo}`, { direction: "top", offset: [0, -14] });
    m.on("mouseover", () => { stop(); show(i); });
    m.on("click", () => { stop(); show(i, true); });
    // Línea punteada desde la sede
    L.polyline([SEDE.coords, pos], { color: c.color, weight: 1.5, opacity: .35, dashArray: "4 6" }).addTo(map);
    return m;
  });

  // ---------- Chips de clientes ----------
  const chips = document.getElementById("clientChips");
  Object.entries(CLIENTES).forEach(([key, c]) => {
    const b = document.createElement("button");
    b.className = "cchip";
    b.style.setProperty("--c", c.color);
    b.dataset.key = key;
    const n = PUNTOS.filter(p => p.cliente === key).length;
    b.innerHTML = `<span class="cchip__ini">${c.ini}</span>
      <span class="cchip__txt"><strong>${c.nombre}</strong><small>${c.sector} · ${n} ${n > 1 ? "sedes" : "sede"}</small></span>`;
    const first = () => PUNTOS.findIndex(p => p.cliente === key);
    b.addEventListener("mouseenter", () => { stop(); show(first()); });
    b.addEventListener("click", () => { stop(); show(first(), true); });
    chips.appendChild(b);
  });

  // ---------- Puntos de navegación ----------
  const dots = document.getElementById("cDots");
  PUNTOS.forEach((p, i) => {
    const d = document.createElement("button");
    d.className = "cdot";
    d.style.setProperty("--c", CLIENTES[p.cliente].color);
    d.setAttribute("aria-label", p.titulo);
    d.addEventListener("click", () => { stop(); show(i, true); });
    dots.appendChild(d);
  });

  // ---------- Panel ----------
  const $ = id => document.getElementById(id);
  const panel = $("cpanel");
  let current = -1;

  function show(i, zoomIn) {
    if (i < 0) return;
    const p = PUNTOS[i], c = CLIENTES[p.cliente];
    if (i !== current) {
      panel.classList.remove("is-in");
      void panel.offsetWidth; // reinicia animación
      $("cpImg").src = p.img;
      $("cpImg").alt = p.titulo;
      $("cpCat").textContent = p.cat;
      $("cpClient").textContent = c.nombre;
      $("cpClient").style.color = c.color;
      $("cpTitle").textContent = p.titulo;
      $("cpPlace").textContent = "📍 " + p.lugar;
      $("cpDesc").textContent = p.desc;
      $("cpTasks").innerHTML = p.tareas.map(t => `<li>${t}</li>`).join("");
      panel.style.setProperty("--c", c.color);
      panel.classList.add("is-in");

      markers.forEach((m, k) => m.setIcon(pin(CLIENTES[PUNTOS[k].cliente].color, k === i)));
      [...dots.children].forEach((d, k) => d.classList.toggle("is-active", k === i));
      [...chips.children].forEach(ch => ch.classList.toggle("is-active", ch.dataset.key === p.cliente));
      current = i;
    }
    map.flyTo(p.pos, zoomIn ? 11 : 8, { duration: 1.4 });
  }

  // ---------- Recorrido automático ----------
  let timer = null;
  const playBtn = $("cPlay");
  function play() {
    clearInterval(timer);
    timer = setInterval(() => show((current + 1) % PUNTOS.length), 5000);
    playBtn.textContent = "❚❚";
    playBtn.setAttribute("aria-label", "Pausar recorrido");
  }
  function stop() {
    clearInterval(timer); timer = null;
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "Reanudar recorrido");
  }
  playBtn.addEventListener("click", () => (timer ? stop() : play()));
  $("cNext").addEventListener("click", () => { stop(); show((current + 1) % PUNTOS.length, true); });
  $("cPrev").addEventListener("click", () => { stop(); show((current - 1 + PUNTOS.length) % PUNTOS.length, true); });

  // Arranca cuando la sección es visible
  const section = document.getElementById("clientes");
  let started = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !started) {
      started = true;
      map.invalidateSize();
      show(0);
      play();
    }
  }, { threshold: 0.3 }).observe(section);
})();
