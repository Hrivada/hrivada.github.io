(function () {
  var q = document.getElementById("hr-gl-q");
  if (!q) return;
  var items = document.querySelectorAll(".hr-term");
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  q.addEventListener("input", function () {
    var v = norm(q.value.trim());
    items.forEach(function (el) {
      el.style.display = !v || norm(el.textContent).indexOf(v) !== -1 ? "" : "none";
    });
  });
})();
