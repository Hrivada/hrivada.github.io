(function () {
  var sel = document.getElementById("hr-fam");
  if (!sel) return;
  var cards = document.querySelectorAll(".hr-studies .hr-term");
  sel.addEventListener("change", function () {
    var v = sel.value;
    cards.forEach(function (el) {
      var f = " " + el.getAttribute("data-fam") + " ";
      el.style.display = v === "all" || f.indexOf(" " + v + " ") !== -1 ? "" : "none";
    });
  });
})();
