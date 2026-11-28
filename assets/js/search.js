(function () {
  var q = document.getElementById("hr-search-q"), out = document.getElementById("hr-search-out");
  if (!q || !out) return;
  var C = window.HR_SEARCH || { lang: "en", none: "No results.", hint: "" };
  var data = null;
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function load(cb) {
    if (data) return cb();
    fetch("/search.json").then(function (r) { return r.json(); }).then(function (j) {
      data = j.filter(function (p) { return !p.l || p.l === C.lang; }); cb();
    }).catch(function () { out.textContent = C.none; });
  }
  function render() {
    var terms = norm(q.value.trim()).split(/\s+/).filter(Boolean);
    out.innerHTML = "";
    if (!terms.length || norm(q.value.trim()).length < 2) { return; }
    var hits = [];
    data.forEach(function (p) {
      var t = norm(p.t), d = norm(p.d), s = 0, ok = true;
      terms.forEach(function (w) {
        if (t.indexOf(w) !== -1) s += 3; else if (d.indexOf(w) !== -1) s += 1; else ok = false;
      });
      if (ok) hits.push({ p: p, s: s });
    });
    hits.sort(function (a, b) { return b.s - a.s; });
    if (!hits.length) { var li = document.createElement("li"); li.textContent = C.none; out.appendChild(li); return; }
    hits.slice(0, 20).forEach(function (h) {
      var li = document.createElement("li"), a = document.createElement("a"), p = document.createElement("p");
      a.href = h.p.u; a.textContent = h.p.t; p.textContent = h.p.d;
      li.appendChild(a); li.appendChild(p); out.appendChild(li);
    });
  }
  q.addEventListener("input", function () { load(render); });
  var m = location.search.match(/[?&]q=([^&]+)/);
  if (m) { q.value = decodeURIComponent(m[1].replace(/\+/g, " ")); load(render); }
})();
