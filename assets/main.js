/* Guias da Varanda — movimento leve, sem biblioteca.
   Reveal on scroll, parallax sutil do hero, tilt discreto nas fotos,
   progresso de leitura e voltar ao topo. Respeita prefers-reduced-motion. */
(function () {
  "use strict";
  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* reveal on scroll */
  var alvos = document.querySelectorAll(".reveal");
  if (reduzido || !("IntersectionObserver" in window)) {
    alvos.forEach(function (el) { el.classList.add("visivel"); });
  } else {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    alvos.forEach(function (el) { io.observe(el); });
  }

  /* parallax sutil do produto no hero (máx. 14px) */
  var figura = document.querySelector(".hero-figura .arco img");
  if (figura && !reduzido) {
    var tick = false;
    window.addEventListener("scroll", function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 560);
        figura.style.setProperty("--py", (y * 0.025).toFixed(1) + "px");
        tick = false;
      });
    }, { passive: true });
  }

  /* tilt discreto nas fotos dos produtos (só mouse fino) */
  if (!reduzido && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    document.querySelectorAll(".produto .foto").forEach(function (foto) {
      var arco = foto.querySelector(".arco");
      if (!arco) return;
      foto.addEventListener("pointermove", function (ev) {
        var r = foto.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5;
        var y = (ev.clientY - r.top) / r.height - 0.5;
        arco.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
        arco.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
      });
      foto.addEventListener("pointerleave", function () {
        arco.style.setProperty("--rx", "0deg");
        arco.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* progresso de leitura + voltar ao topo */
  var barra = document.querySelector(".progresso");
  var topo = document.querySelector(".ao-topo");
  function aoRolar() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (barra) barra.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    if (topo) topo.classList.toggle("mostra", window.scrollY > 900);
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();
  if (topo) topo.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduzido ? "auto" : "smooth" });
  });

  document.querySelectorAll("[data-ano]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
