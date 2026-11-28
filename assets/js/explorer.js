(function () {
  var root = document.getElementById("hr-explorer");
  if (!root) return;
  var es = (document.documentElement.lang || "en").slice(0, 2) === "es";
  var T = es ? {
    orient: "Orientación de las capas respecto a la carga",
    o: ["Paralelas", "En diagonal", "Cruzadas"],
    layer: "Altura de capa", infill: "Relleno",
    m: ["Resistencia a la carga", "Vida a fatiga y fractura", "Acabado de superficie", "Tiempo de impresión"],
    lv: ["Muy baja", "Baja", "Media", "Alta", "Muy alta"],
    lvt: ["Muy corto", "Corto", "Medio", "Largo", "Muy largo"],
    load: "carga",
    notes: {
      o0: "Capas paralelas a la carga: la configuración más resistente. Es la recomendación habitual para dispositivos que soportan carga.",
      o1: "Capas en diagonal: un punto intermedio entre resistencia y facilidad de impresión.",
      o2: "Capas cruzadas a la carga: la unión entre capas trabaja a tracción y es el punto débil (delaminación).",
      l: "Capas finas mejoran el acabado y la resistencia estática, pero multiplican las uniones entre capas y bajan la tenacidad a fractura; capas gruesas imprimen antes.",
      i: "Más relleno aumenta la resistencia y la vida a fatiga, pero alarga la impresión."
    },
    foot: "Es un esquema cualitativo hecho a partir de tendencias de la revisión, no un cálculo ni una predicción para una pieza real. Ejemplos de la literatura (PLA): subir el relleno del 40 al 100 % elevó la resistencia a flexión de 8,9 a 90,5 MPa, y del 25 al 100 % la vida a fatiga pasó de unos 30 000 a más de 1,2 millones de ciclos."
  } : {
    orient: "Layer orientation relative to the load",
    o: ["Parallel", "Diagonal", "Across"],
    layer: "Layer height", infill: "Infill",
    m: ["Load capacity", "Fatigue life and fracture", "Surface finish", "Print time"],
    lv: ["Very low", "Low", "Medium", "High", "Very high"],
    lvt: ["Very short", "Short", "Medium", "Long", "Very long"],
    load: "load",
    notes: {
      o0: "Layers parallel to the load: the strongest configuration. It is the usual recommendation for load-bearing devices.",
      o1: "Diagonal layers: a middle ground between strength and ease of printing.",
      o2: "Layers across the load: the bond between layers is stressed in tension and becomes the weak point (delamination).",
      l: "Thin layers improve finish and static strength, but multiply the layer interfaces and lower fracture toughness; thick layers print faster.",
      i: "More infill raises strength and fatigue life, but lengthens the print."
    },
    foot: "This is a qualitative sketch built from trends in the review, not a calculation or a prediction for a real part. Examples from the literature (PLA): raising infill from 40 to 100% increased flexural strength from 8.9 to 90.5 MPa, and from 25 to 100% fatigue life went from about 30,000 to over 1.2 million cycles."
  };
  var st = { o: 0, h: 0.2, f: 50 };
  root.innerHTML =
    '<div class="hr-ex-ctrl">' +
    '<label>' + T.orient + '<select id="hr-o">' + T.o.map(function (x, i) { return '<option value="' + i + '">' + x + '</option>'; }).join("") + '</select></label>' +
    '<label>' + T.layer + ': <b id="hr-hv"></b> mm<input id="hr-h" type="range" min="0.1" max="0.4" step="0.05" value="0.2"></label>' +
    '<label>' + T.infill + ': <b id="hr-fv"></b> %<input id="hr-f" type="range" min="10" max="100" step="10" value="50"></label>' +
    '</div>' +
    '<svg id="hr-svg" viewBox="0 0 360 170" role="img" aria-label="' + T.orient + '"></svg>' +
    '<div id="hr-meters"></div><p id="hr-note" class="hr-ex-note"></p><p class="hr-ex-foot">' + T.foot + '</p>';
  var svg = root.querySelector("#hr-svg");
  var angles = [0, 45, 90];
  function level(v) { return Math.max(0, Math.min(4, Math.round(v * 4))); }
  function draw() {
    var a = angles[st.o], gap = 4 + (st.h - 0.1) / 0.3 * 12, inf = 44 - st.f * 0.38, s = "";
    var cx = 180, cy = 85;
    s += '<defs><clipPath id="hr-clip"><rect x="40" y="55" width="280" height="60" rx="6"/></clipPath></defs>';
    s += '<rect x="40" y="55" width="280" height="60" rx="6" class="hr-bar"/>';
    s += '<g clip-path="url(#hr-clip)"><g transform="rotate(' + a + ' ' + cx + ' ' + cy + ')">';
    for (var y = -120; y < 320; y += gap) s += '<line x1="-200" x2="560" y1="' + y + '" y2="' + y + '" class="hr-lay"/>';
    s += '</g>';
    for (var x = 52; x < 310; x += inf) s += '<line x1="' + x + '" x2="' + x + '" y1="64" y2="106" class="hr-inf"/>';
    s += '</g><rect x="40" y="55" width="280" height="60" rx="6" class="hr-edge"/>';
    s += '<g class="hr-arrow"><line x1="36" y1="85" x2="18" y2="85"/><polygon points="18,79 6,85 18,91"/><line x1="324" y1="85" x2="342" y2="85"/><polygon points="342,79 354,85 342,91"/></g>';
    s += '<text x="180" y="145" text-anchor="middle" class="hr-lbl">← ' + T.load + ' →</text>';
    svg.innerHTML = s;
    var so = [1, 0.65, 0.3][st.o], fi = st.f / 100;
    var strength = so * (0.25 + 0.75 * fi);
    var lf = (st.h - 0.1) / 0.3;
    var fatigue = so * (0.15 + 0.85 * fi) * (0.8 + 0.2 * lf);
    var finish = 1 - lf;
    var time = ((0.35 + 0.65 * fi) * (0.1 / st.h) - 0.1) / 0.9;
    var vals = [[strength, T.lv], [fatigue, T.lv], [finish, T.lv], [time, T.lvt]];
    root.querySelector("#hr-meters").innerHTML = vals.map(function (v, i) {
      var l = level(v[0]), seg = "";
      for (var k = 0; k < 5; k++) seg += '<i class="' + (k <= l ? "on" : "") + '"></i>';
      return '<div class="hr-m"><span>' + T.m[i] + '</span><div class="hr-seg">' + seg + '</div><em>' + v[1][l] + '</em></div>';
    }).join("");
    root.querySelector("#hr-hv").textContent = st.h.toFixed(2);
    root.querySelector("#hr-fv").textContent = st.f;
    root.querySelector("#hr-note").textContent = T.notes["o" + st.o] + " " + T.notes.l + " " + T.notes.i;
  }
  root.querySelector("#hr-o").addEventListener("change", function (e) { st.o = +e.target.value; draw(); });
  root.querySelector("#hr-h").addEventListener("input", function (e) { st.h = +e.target.value; draw(); });
  root.querySelector("#hr-f").addEventListener("input", function (e) { st.f = +e.target.value; draw(); });
  draw();
})();
