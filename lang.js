(function () {
  var saved = null;
  try { saved = localStorage.getItem("dorva-lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "").toLowerCase().indexOf("es") === 0 ? "es" : "en");
  apply(lang);

  window.toggleLang = function () {
    apply(document.body.classList.contains("es") ? "en" : "es");
  };

  function apply(l) {
    document.body.classList.toggle("es", l === "es");
    document.documentElement.lang = l;
    try { localStorage.setItem("dorva-lang", l); } catch (e) {}
  }
})();
