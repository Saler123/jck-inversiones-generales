// ===== Clientes principales: mapa del Perú interactivo =====
(function () {
  if (typeof L === "undefined" || !window.PERU_GEO) return;

  const COLOR = { Telecomunicaciones: "#2e86c1", Residuos: "#3db27a" };

  // ---------- Empresas (datos referenciales de ejemplo) ----------
  const EMPRESAS = {
    pacasmayo:  { ini: "CP", nombre: "Cementos Pacasmayo", sector: "Industria cementera" },
    dino:       { ini: "DN", nombre: "DINO", sector: "Distribución de materiales" },
    casagrande: { ini: "CG", nombre: "Casa Grande", sector: "Agroindustria azucarera" },
    aurora:     { ini: "AA", nombre: "AgroAurora", sector: "Azúcar y etanol" },
    andes:      { ini: "MA", nombre: "Minera Andes del Sur", sector: "Minería" },
    valle:      { ini: "VV", nombre: "Agroexportadora Valle Verde", sector: "Agroexportación" },
    costa:      { ini: "PC", nombre: "Pesquera Costa Azul", sector: "Industria pesquera" },
    pacifico:   { ini: "TP", nombre: "Terminal Logístico Pacífico", sector: "Logística portuaria" },
    jahuay:     { ini: "CJ", nombre: "Condominio Playa Jahuay", sector: "Inmobiliario" },
    mirador:    { ini: "HM", nombre: "Hotel Mirador Imperial", sector: "Hotelería" },
    amazonica:  { ini: "PA", nombre: "Palmicultora Amazónica", sector: "Agroindustria" },
    olmos:      { ini: "ON", nombre: "Agroindustrial Olmos Norte", sector: "Agroexportación" },
    altiplano:  { ini: "CA", nombre: "Constructora Altiplano", sector: "Construcción" },
    selva:      { ini: "DS", nombre: "Distribuidora Selva Norte", sector: "Comercio y distribución" },
  };

  const P = [
    { e: "pacasmayo", ll: [-7.401, -79.571], dep: "La Libertad", lugar: "Pacasmayo, La Libertad", titulo: "Planta Pacasmayo",
      cat: "Residuos", img: "seguridad", anio: 2024, dur: "4 meses", team: "14 personas",
      desc: "Eliminación de desmonte y residuos industriales durante la parada de mantenimiento de horno.",
      tareas: ["Retiro de 1 200 m³ de escombros", "Transporte a botadero autorizado", "Personal con EPP y protocolos de planta"] },
    { e: "pacasmayo", ll: [-5.235, -80.632], dep: "Piura", lugar: "Piura", titulo: "Planta Piura",
      cat: "Telecomunicaciones", img: "tel_patch", anio: 2025, dur: "6 semanas", team: "6 técnicos",
      desc: "Cableado estructurado y red de datos para oficinas administrativas y sala de control.",
      tareas: ["180 puntos Cat. 6 certificados", "Ordenamiento de gabinetes", "Documentación y etiquetado"] },
    { e: "pacasmayo", ll: [-6.062, -77.168], dep: "San Martin", lugar: "Rioja, San Martín", titulo: "Planta Rioja",
      cat: "Telecomunicaciones", img: "tel_switch", anio: 2025, dur: "3 semanas", team: "4 técnicos",
      desc: "Radioenlace entre la planta y la cantera para transmisión de datos y videovigilancia.",
      tareas: ["Instalación de torre y antenas", "Enlace punto a punto de 12 km", "Pruebas de estabilidad"] },
    { e: "pacasmayo", ll: [-7.243, -79.133], dep: "Cajamarca", lugar: "Tembladera, Cajamarca", titulo: "Cantera Tembladera",
      cat: "Residuos", img: "obra1", anio: 2024, dur: "3 meses", team: "12 operarios",
      desc: "Limpieza de accesos y eliminación de material de descarte en la zona de cantera.",
      tareas: ["Limpieza de vías de acceso", "Retiro de material de descarte", "Control de polvo y señalización"] },
    { e: "pacasmayo", ll: [-5.268, -80.680], dep: "Piura", lugar: "Catacaos, Piura", titulo: "Almacén de productos terminados",
      cat: "Telecomunicaciones", img: "almacen", anio: 2025, dur: "1 mes", team: "5 técnicos",
      desc: "Red wifi industrial y cámaras para el control de despacho del almacén.",
      tareas: ["Wifi industrial en todo el almacén", "Cámaras en zona de carga", "Integración con red de planta"] },
    { e: "pacasmayo", ll: [-12.106, -76.983], dep: "Lima", lugar: "Santiago de Surco, Lima", titulo: "Oficina corporativa Lima",
      cat: "Telecomunicaciones", img: "analisis", anio: 2024, dur: "2 semanas", team: "4 técnicos",
      desc: "Reordenamiento de cableado y mantenimiento del cuarto de comunicaciones.",
      tareas: ["Peinado y etiquetado de cableado", "Mantenimiento de racks", "Pruebas de red"] },
    { e: "dino", ll: [-8.112, -79.029], dep: "La Libertad", lugar: "Trujillo, La Libertad", titulo: "Centro de distribución Trujillo",
      cat: "Telecomunicaciones", img: "almacen", anio: 2024, dur: "2 meses", team: "8 técnicos",
      desc: "Tendido de fibra óptica entre naves y cobertura wifi para la zona de despacho.",
      tareas: ["Backbone de fibra entre 3 naves", "24 access points industriales", "Mantenimiento trimestral"] },
    { e: "dino", ll: [-6.771, -79.840], dep: "Lambayeque", lugar: "Chiclayo, Lambayeque", titulo: "Sede Chiclayo",
      cat: "Residuos", img: "logistica", anio: 2025, dur: "Servicio continuo", team: "5 operarios",
      desc: "Recojo semanal y segregación de cartón, plástico y parihuelas del almacén.",
      tareas: ["Recolección programada", "Reciclaje de cartón y plástico", "Reporte mensual de disposición"] },
    { e: "dino", ll: [-7.164, -78.510], dep: "Cajamarca", lugar: "Cajamarca", titulo: "Tienda Cajamarca",
      cat: "Telecomunicaciones", img: "tecnico", anio: 2023, dur: "3 semanas", team: "4 técnicos",
      desc: "Implementación de red de datos y telefonía IP para tienda y oficinas.",
      tareas: ["Red de datos para 40 usuarios", "Telefonía IP", "Capacitación al personal"] },
    { e: "casagrande", ll: [-7.745, -79.187], dep: "La Libertad", lugar: "Casa Grande, Ascope – La Libertad", titulo: "Ingenio Casa Grande",
      cat: "Residuos", img: "campo", anio: 2025, dur: "Campaña de zafra", team: "20 operarios",
      desc: "Limpieza de campo y eliminación de residuos en zonas de cosecha, canales y accesos.",
      tareas: ["Limpieza de canales y accesos", "Eliminación de residuos de campaña", "Maquinaria y cuadrillas propias"] },
    { e: "aurora", ll: [-4.905, -80.705], dep: "Piura", lugar: "Sullana, Piura", titulo: "Campos de caña – Valle del Chira",
      cat: "Telecomunicaciones", img: "cultivo", anio: 2025, dur: "2 meses", team: "6 técnicos",
      desc: "Antenas y enlaces inalámbricos para conectar puntos de control de riego en campo.",
      tareas: ["8 radioenlaces en campo", "Conexión con planta de etanol", "Monitoreo remoto"] },
    { e: "andes", ll: [-16.409, -71.537], dep: "Arequipa", lugar: "Arequipa", titulo: "Campamento minero",
      cat: "Telecomunicaciones", img: "tel_fibra", anio: 2024, dur: "3 meses", team: "10 técnicos",
      desc: "Red de comunicaciones para campamento: fibra, wifi en módulos y enlace de respaldo.",
      tareas: ["Fibra óptica entre módulos", "Wifi para 300 trabajadores", "Enlace de respaldo"] },
    { e: "valle", ll: [-14.068, -75.729], dep: "Ica", lugar: "Ica", titulo: "Fundo agroexportador",
      cat: "Residuos", img: "segregacion", anio: 2024, dur: "Servicio continuo", team: "8 operarios",
      desc: "Gestión de residuos agrícolas y plásticos de packing con segregación en origen.",
      tareas: ["Contenedores por tipo de residuo", "Recojo de plásticos de packing", "Capacitación en segregación"] },
    { e: "costa", ll: [-9.075, -78.594], dep: "Ancash", lugar: "Chimbote, Áncash", titulo: "Planta pesquera",
      cat: "Residuos", img: "reciclaje", anio: 2023, dur: "5 meses", team: "12 operarios",
      desc: "Eliminación de residuos sólidos y limpieza de áreas externas de planta.",
      tareas: ["Recojo diario de residuos", "Limpieza de zona de desembarque", "Disposición final autorizada"] },
    { e: "pacifico", ll: [-12.052, -77.142], dep: "Callao", lugar: "Callao", titulo: "Terminal logístico",
      cat: "Telecomunicaciones", img: "hero", anio: 2025, dur: "2 meses", team: "7 técnicos",
      desc: "Mantenimiento de sala técnica y ampliación de red para el control de contenedores.",
      tareas: ["Mantenimiento de racks", "Ampliación de 60 puntos de red", "Ordenamiento de cableado"] },
    { e: "jahuay", ll: [-12.330, -76.790], dep: "Lima", lugar: "Lurín, Lima", titulo: "Condominio de playa",
      cat: "Telecomunicaciones", img: "tel_patch", anio: 2025, dur: "6 semanas", team: "5 técnicos",
      desc: "Red de fibra óptica hasta cada casa del condominio y cámaras en accesos.",
      tareas: ["FTTH para 120 viviendas", "Cámaras en accesos", "Soporte post-instalación"] },
    { e: "mirador", ll: [-13.532, -71.967], dep: "Cusco", lugar: "Cusco", titulo: "Hotel en centro histórico",
      cat: "Telecomunicaciones", img: "tel_switch", anio: 2024, dur: "1 mes", team: "4 técnicos",
      desc: "Cableado discreto y wifi en todas las habitaciones respetando la arquitectura colonial.",
      tareas: ["Wifi en 45 habitaciones", "Cableado oculto", "Red separada para huéspedes"] },
    { e: "amazonica", ll: [-8.379, -74.554], dep: "Ucayali", lugar: "Pucallpa, Ucayali", titulo: "Planta extractora",
      cat: "Residuos", img: "contenedores", anio: 2024, dur: "4 meses", team: "9 operarios",
      desc: "Manejo y transporte de residuos sólidos de planta y campamentos.",
      tareas: ["Recolección en planta y campamentos", "Segregación de reciclables", "Transporte fluvial y terrestre"] },
    { e: "olmos", ll: [-5.985, -79.746], dep: "Lambayeque", lugar: "Olmos, Lambayeque", titulo: "Proyecto agrícola",
      cat: "Residuos", img: "obra1", anio: 2023, dur: "3 meses", team: "15 operarios",
      desc: "Eliminación de desmonte y limpieza de terreno para nuevas áreas de cultivo.",
      tareas: ["Retiro de desmonte", "Nivelación y limpieza", "Transporte con volquetes"] },
    { e: "altiplano", ll: [-15.840, -70.022], dep: "Puno", lugar: "Puno", titulo: "Obra de edificación",
      cat: "Residuos", img: "ingeniero", anio: 2025, dur: "2 meses", team: "10 operarios",
      desc: "Eliminación de escombros y limpieza final de obra para entrega al cliente.",
      tareas: ["Retiro de escombros", "Limpieza final de obra", "Certificado de disposición"] },
    { e: "selva", ll: [-3.749, -73.253], dep: "Loreto", lugar: "Iquitos, Loreto", titulo: "Almacén central",
      cat: "Telecomunicaciones", img: "analisis", anio: 2024, dur: "5 semanas", team: "5 técnicos",
      desc: "Red de datos y enlace de internet dedicado para almacén y puntos de venta.",
      tareas: ["Red de datos de almacén", "Enlace dedicado", "Soporte remoto"] },
  ];

  const DEP_NAME = { "Ancash": "Áncash", "Apurimac": "Apurímac", "Huanuco": "Huánuco", "Junin": "Junín", "San Martin": "San Martín", "Madre De Dios": "Madre de Dios" };
  const depLabel = n => DEP_NAME[n] || n;

  const ICON = {
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
  };

  // ---------- Mapa real: calles y satélite ----------
  const bounds = L.geoJSON(window.PERU_GEO).getBounds();
  const map = L.map("clientMap", {
    zoomControl: true, scrollWheelZoom: false,
    minZoom: 5, maxZoom: 17, zoomSnap: 0.5, zoomDelta: 1,
    maxBounds: bounds.pad(0.5), maxBoundsViscosity: 0.8,
  });
  map.attributionControl.setPrefix(false);
  const fitPeru = () => map.fitBounds(bounds, { padding: [10, 10] });
  fitPeru();
  map.on("click", () => map.scrollWheelZoom.enable());
  map.getContainer().addEventListener("mouseleave", () => map.scrollWheelZoom.disable());

  const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/";
  const capas = {
    "Mapa": L.tileLayer(ESRI + "World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 17, attribution: "Tiles &copy; Esri" }),
    "Satélite": L.layerGroup([
      L.tileLayer(ESRI + "World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 17, attribution: "Imagery &copy; Esri" }),
      L.tileLayer(ESRI + "Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", { maxZoom: 17 }),
    ]),
  };
  capas["Mapa"].addTo(map);
  L.control.layers(capas, null, { position: "topright", collapsed: false }).addTo(map);

  const activeDeps = new Set(P.map(p => p.dep));
  // Contorno del Perú
  L.geoJSON(window.PERU_GEO, { style: { color: "#1fa2a6", weight: 1, fill: false, opacity: .45 }, interactive: false }).addTo(map);

  // ---------- Sede JCK ----------
  const SEDE = [-12.275, -76.870];
  L.marker(SEDE, {
    icon: L.divIcon({ className: "", html: '<span class="mhq">JCK</span>', iconSize: [44, 26], iconAnchor: [22, 13] }),
    zIndexOffset: 1000,
  }).addTo(map).bindTooltip("Sede JCK · Lurín, Lima", { direction: "top", offset: [0, -14] });

  // ---------- Marcadores ----------
  const pinIcon = (p, active) => L.divIcon({
    className: "",
    html: `<span class="gpin${active ? " is-active" : ""}" style="--c:${COLOR[p.cat]}">
      <svg viewBox="0 0 32 44"><path d="M16 1C7.7 1 1 7.6 1 15.8 1 27 16 43 16 43s15-16 15-27.2C31 7.6 24.3 1 16 1z"/>
      <circle cx="16" cy="16" r="10.5" fill="#fff"/>
      <text x="16" y="19.6" text-anchor="middle">${EMPRESAS[p.e].ini}</text></svg></span>`,
    iconSize: [32, 44], iconAnchor: [16, 43], tooltipAnchor: [0, -38],
  });

  const hoverCard = p => {
    const e = EMPRESAS[p.e];
    return `<div class="hcard" style="--c:${COLOR[p.cat]}">
      <img src="assets/img/${p.img}.jpg" alt="">
      <div class="hcard__b">
        <span class="hcard__cat">${p.cat === "Residuos" ? "Eliminación de desperdicios" : p.cat}</span>
        <strong>${e.nombre}</strong>
        <em>${p.titulo} · ${p.lugar}</em>
        <p>${p.desc}</p>
      </div></div>`;
  };

  const lines = [];
  const markers = P.map((p, i) => {
    const m = L.marker(p.ll, { icon: pinIcon(p, false), riseOnHover: true }).addTo(map);
    m.bindTooltip(hoverCard(p), { direction: "top", offset: [0, 0], className: "hcard-tip", opacity: 1 });
    m.on("mouseover", () => { stop(); show(i, false, true); });
    m.on("click", () => { stop(); show(i, true); });
    lines.push(L.polyline([SEDE, p.ll], { color: COLOR[p.cat], weight: 1.5, opacity: .35, dashArray: "4 7", interactive: false }).addTo(map));
    m._label = L.tooltip({ permanent: true, direction: "right", offset: [14, -22], className: "mlabel", interactive: false })
      .setLatLng(p.ll).setContent(EMPRESAS[p.e].nombre);
    m._visible = true;
    return m;
  });

  // Al acercar el mapa aparecen los nombres de las empresas
  const hint = document.getElementById("mapHint");
  const updateLabels = () => {
    const near = map.getZoom() >= 7.5;
    markers.forEach(m => { if (near && m._visible) m._label.addTo(map); else m._label.remove(); });
    hint.classList.toggle("is-hidden", near);
  };
  map.on("zoomend", updateLabels);

  // ---------- Lista lateral ----------
  const list = document.getElementById("clItems");
  P.forEach((p, i) => {
    const e = EMPRESAS[p.e];
    const li = document.createElement("li");
    li.className = "citem";
    li.style.setProperty("--c", COLOR[p.cat]);
    li.innerHTML = `<span class="citem__ini">${e.ini}</span>
      <span class="citem__txt"><strong>${e.nombre}</strong><small>${p.titulo} · ${depLabel(p.dep)}</small></span>`;
    li.addEventListener("click", () => { stop(); show(i, true); });
    list.appendChild(li);
  });

  document.querySelectorAll(".clf").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".clf").forEach(x => x.classList.remove("is-active"));
    b.classList.add("is-active");
    const f = b.dataset.f;
    P.forEach((p, i) => {
      const ok = f === "all" || p.cat === f || f === "e:" + p.e;
      list.children[i].hidden = !ok;
      markers[i]._visible = ok;
      if (ok) { markers[i].addTo(map); lines[i].addTo(map); }
      else { markers[i].remove(); lines[i].remove(); markers[i]._label.remove(); }
    });
    stop(); fitPeru();
    const v = visibles();
    if (v.length && !v.includes(current)) show(v[0], false, true);
  }));

  // ---------- Estadísticas ----------
  const count = (el, n) => {
    const t0 = performance.now();
    const step = now => {
      const k = Math.min((now - t0) / 1200, 1);
      el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // ---------- Ficha del proyecto ----------
  const $ = id => document.getElementById(id);
  const panel = $("cpanel");
  let current = -1;
  const visibles = () => P.map((_, i) => i).filter(i => markers[i]._visible);

  function show(i, zoomIn, noFly) {
    const p = P[i], e = EMPRESAS[p.e], c = COLOR[p.cat];
    if (i !== current) {
      panel.classList.remove("is-in"); void panel.offsetWidth;
      $("cpImg").src = `assets/img/${p.img}.jpg`;
      $("cpImg").alt = p.titulo;
      $("cpCat").textContent = p.cat === "Residuos" ? "Eliminación de desperdicios" : p.cat;
      $("cpLogo").textContent = e.ini;
      $("cpClient").textContent = e.nombre;
      $("cpSector").textContent = e.sector;
      $("cpTitle").textContent = p.titulo;
      $("cpPlace").textContent = p.lugar;
      $("cpDesc").textContent = p.desc;
      $("cpTasks").innerHTML = p.tareas.map(t => `<li>${ICON.check}<span>${t}</span></li>`).join("");
      $("cpYear").textContent = p.anio;
      $("cpDur").textContent = p.dur;
      $("cpTeam").textContent = p.team;
      panel.style.setProperty("--c", c);
      panel.classList.add("is-in");

      markers.forEach((m, k) => m.setIcon(pinIcon(P[k], k === i)));
      [...list.children].forEach((li, k) => li.classList.toggle("is-active", k === i));
      const li = list.children[i];
      list.scrollTo({ top: li.offsetTop - list.offsetTop - 40, behavior: "smooth" });
      current = i;
    }
    if (!noFly) map.flyTo(p.ll, zoomIn ? 13 : 9, { duration: 1.6 });
    $("cpGmaps").href = `https://www.google.com/maps/search/?api=1&query=${p.ll[0]},${p.ll[1]}`;
  }

  // ---------- Recorrido automático ----------
  let timer = null;
  const playIcon = $("cPlayIcon");
  const step = dir => {
    const v = visibles();
    return v[(v.indexOf(current) + dir + v.length) % v.length];
  };
  function play() {
    clearInterval(timer);
    timer = setInterval(() => show(step(1)), 4500);
    playIcon.innerHTML = ICON.pause;
    $("cPlay").setAttribute("aria-label", "Pausar recorrido");
  }
  function stop() {
    if (!timer) return;
    clearInterval(timer); timer = null;
    playIcon.innerHTML = ICON.play;
    $("cPlay").setAttribute("aria-label", "Reanudar recorrido");
  }
  $("cPlay").addEventListener("click", () => (timer ? stop() : play()));
  $("cNext").addEventListener("click", () => { stop(); show(step(1), true); });
  $("cPrev").addEventListener("click", () => { stop(); show(step(-1), true); });
  $("cHome").addEventListener("click", () => { stop(); fitPeru(); });
  // Pausa el recorrido mientras el usuario explora el mapa
  map.getContainer().addEventListener("mouseenter", stop);

  let started = false;
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !started) {
      started = true;
      map.invalidateSize(); fitPeru();
      count($("stClientes"), Object.keys(EMPRESAS).length);
      count($("stProyectos"), P.length);
      count($("stDeps"), activeDeps.size);
      setTimeout(() => { show(0); play(); }, 1000);
    }
  }, { threshold: 0.25 }).observe(document.getElementById("clientes"));
})();
