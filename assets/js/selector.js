(function () {
  var root = document.getElementById("hr-selector");
  if (!root) return;
  var es = (document.documentElement.lang || "en").slice(0, 2) === "es";
  var T = es ? {
    q: [
      { id: "load", t: "¿Qué carga va a soportar el dispositivo?", o: [
        ["low", "Ligera", "cubiertas, prototipos, piezas de demostración"],
        ["mod", "Moderada", "órtesis o encaje de uso regular"],
        ["high", "Alta", "animales pesados o impactos repetidos"]] },
      { id: "skin", t: "¿Toca la piel durante periodos largos?", o: [["yes", "Sí", ""], ["no", "No o muy poco", ""]] },
      { id: "flex", t: "¿Alguna parte debe flexionar o amortiguar?", o: [["yes", "Sí", ""], ["no", "No", ""]] },
      { id: "prn", t: "¿Qué alcanza tu impresora?", o: [
        ["std", "Sobremesa estándar", "boquilla hasta unos 250 °C"],
        ["hot", "Alta temperatura con cámara cerrada", "capaz de PEEK o PEI"]] }
    ],
    h: { main: "Opción principal", alt: "Alternativa", contact: "Zona en contacto con la piel o flexible", print: "Cómo imprimirlo", watch: "Ten en cuenta" },
    m: {
      pla: ["PLA", "Es rígido (módulo de unos 4 GPa y resistencia a tracción de unos 56 MPa en probetas sólidas) y cómodo de imprimir. Es más frágil que el PETG, y su umbral de fatiga es bastante menor que su resistencia estática."],
      petg: ["PETG", "Más dúctil que el PLA (alargamiento a rotura del 6,5 % frente al 4,3 %) y adecuado para cargas moderadas. Su resistencia a tracción varía con la orientación (32,9 a 40,9 MPa en un estudio)."],
      tpu: ["TPU 95A", "Elastómero para interfaces y amortiguación. En el estudio revisado imprimir a 220 °C estabilizó las propiedades frente a 190 °C. Con ISO 10993-5 la viabilidad celular superó el 70 %."],
      pacf: ["PA con fibra de carbono corta (PA-CF)", "Es el material que la revisión recoge para encajes exigentes: en encajes pediátricos transfemorales superó los 3.850 N en ensayos. Exige una ventana térmica estrecha (250–255 °C) y filamento seco, porque la poliamida absorbe humedad."],
      hpp: ["PEEK, PEI o composites de fibra continua", "Son los materiales de mayor resistencia de la revisión (PEEK optimizado: 91 MPa de tracción; fibra continua de carbono: más de 240 MPa en probetas planas). Pero la evidencia clínica es escasa, el PEI llegó a un millón de ciclos solo por debajo de 392 N y pasar de probetas planas a formas anatómicas sigue sin resolverse."]
    },
    contact: "Un forro o capa blanda de TPU reparte la presión y reduce el riesgo de rozaduras. Elige filamento sin pigmentar, de calidad médica y sin aditivos que migren: en la revisión, un TPE pigmentado con negro de carbono redujo la viabilidad celular.",
    tips: [
      "Orienta las capas paralelas a la carga: la unión entre capas es el punto débil (delaminación en el eje Z).",
      "Orienta la pieza para evitar soportes siempre que la forma lo permita.",
      "En estructuras críticas bajo carga, usa relleno del 100 %.",
      "Anota todos los parámetros (temperaturas, velocidad, altura de capa, relleno, orientación): sin ellos nadie puede reproducir tu resultado."
    ],
    watch: [
      "Es una guía cualitativa a partir de la literatura, no un cálculo: no sustituye a ensayar la pieza.",
      "La evidencia a nivel clínico es escasa para todos los materiales y la esterilización apenas está estudiada.",
      "No sirve para implantes."
    ]
  } : {
    q: [
      { id: "load", t: "What load will the device carry?", o: [
        ["low", "Light", "covers, prototypes, demonstration pieces"],
        ["mod", "Moderate", "orthosis or socket in regular use"],
        ["high", "High", "heavy animals or repeated impact"]] },
      { id: "skin", t: "Does it touch the skin for long periods?", o: [["yes", "Yes", ""], ["no", "No, or very little", ""]] },
      { id: "flex", t: "Must any part flex or absorb shock?", o: [["yes", "Yes", ""], ["no", "No", ""]] },
      { id: "prn", t: "What can your printer reach?", o: [
        ["std", "Standard desktop", "nozzle up to about 250 °C"],
        ["hot", "High-temperature, enclosed", "capable of PEEK or PEI"]] }
    ],
    h: { main: "Main option", alt: "Alternative", contact: "Skin-contact or flexible part", print: "How to print it", watch: "Keep in mind" },
    m: {
      pla: ["PLA", "Stiff (modulus of about 4 GPa and tensile strength of about 56 MPa in solid specimens) and easy to print. It is more brittle than PETG, and its fatigue threshold is well below its static strength."],
      petg: ["PETG", "More ductile than PLA (elongation at break of 6.5% versus 4.3%) and suited to moderate loads. Its tensile strength varies with orientation (32.9 to 40.9 MPa in one study)."],
      tpu: ["TPU 95A", "An elastomer for interfaces and shock absorption. In the reviewed study, printing at 220 °C stabilised properties compared with 190 °C. In ISO 10993-5 tests, cell viability stayed above 70%."],
      pacf: ["Short carbon-fibre polyamide (PA-CF)", "The material the review reports for demanding sockets: paediatric transfemoral sockets exceeded 3,850 N in tests. It needs a narrow thermal window (250–255 °C) and dry filament, because polyamide absorbs moisture."],
      hpp: ["PEEK, PEI or continuous-fibre composites", "These are the strongest materials in the review (optimised PEEK: 91 MPa tensile; continuous carbon fibre: over 240 MPa on flat coupons). But clinical evidence is thin, PEI reached a million cycles only below 392 N, and moving from flat coupons to anatomical shapes is still unsolved."]
    },
    contact: "A soft TPU lining or layer spreads pressure and lowers the risk of chafing. Choose unpigmented, medical-grade filament without leachable additives: in the review, a carbon-black-pigmented TPE lowered cell viability.",
    tips: [
      "Orient the layers parallel to the load: the bond between layers is the weak point (Z-axis delamination).",
      "Orient the part to avoid supports whenever the shape allows it.",
      "For critical load-bearing structures, use 100% infill.",
      "Record every parameter (temperatures, speed, layer height, infill, orientation): without them nobody can reproduce your result."
    ],
    watch: [
      "This is a qualitative guide drawn from the literature, not a calculation: it does not replace testing the part.",
      "Clinical-level evidence is thin for every material, and sterilisation is barely studied.",
      "It does not apply to implants."
    ]
  };
  var st = { load: "mod", skin: "no", flex: "no", prn: "std" };
  var form = T.q.map(function (q) {
    return '<fieldset><legend>' + q.t + '</legend>' + q.o.map(function (o) {
      return '<label><input type="radio" name="' + q.id + '" value="' + o[0] + '"' + (st[q.id] === o[0] ? " checked" : "") + '> ' + o[1] + (o[2] ? ' <small>(' + o[2] + ')</small>' : "") + '</label>';
    }).join("") + '</fieldset>';
  }).join("");
  root.innerHTML = '<div class="hr-sel"><form>' + form + '</form><div id="hr-sel-out" aria-live="polite"></div></div>';
  function card(k, key, extra) {
    var m = T.m[key];
    return '<div class="c"><span class="k">' + k + '</span><h3>' + m[0] + '</h3><p>' + m[1] + '</p>' + (extra || "") + '</div>';
  }
  function render() {
    var main, alt;
    if (st.load === "low") { main = "pla"; alt = "petg"; }
    else if (st.load === "mod") { main = "petg"; alt = "pla"; }
    else if (st.prn === "hot") { main = "hpp"; alt = "pacf"; }
    else { main = "pacf"; alt = "petg"; }
    var out = '<div class="hr-res">' + card(T.h.main, main) + card(T.h.alt, alt);
    if (st.skin === "yes" || st.flex === "yes") {
      out += '<div class="c"><span class="k">' + T.h.contact + '</span><h3>' + T.m.tpu[0] + '</h3><p>' + T.m.tpu[1] + '</p><p>' + T.contact + '</p></div>';
    }
    out += '</div><h3>' + T.h.print + '</h3><ul>' + T.tips.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul>';
    out += '<h3>' + T.h.watch + '</h3><ul class="hr-sel-notes">' + T.watch.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul>';
    document.getElementById("hr-sel-out").innerHTML = out;
  }
  root.addEventListener("change", function (e) {
    if (e.target && e.target.name) { st[e.target.name] = e.target.value; render(); }
  });
  render();
})();
