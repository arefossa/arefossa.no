/* Lyst eller mørkt tema. Uten valg følger siden systemet. Knappen i menyen bytter tema, og valget
   huskes i denne nettleseren (localStorage). Det sendes ingen steder.
   Skriptet lastes i <head>, så temaet er satt før siden tegnes og den ikke blinker. Knappen legges
   inn av skriptet, så den som ikke kjører skript, ser ingen knapp som ikke virker. */
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (e) { /* localStorage kan være sperret, da følger siden systemet */ }

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.site-nav');
    if (!nav) return;

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.setAttribute('aria-label', 'Dark mode');
    // En sirkel med venstre halvdel fylt, tegnet med tekstfargen.
    button.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true">' +
      '<circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
      '<path d="M8 1.5a6.5 6.5 0 0 0 0 13z" fill="currentColor"/></svg>';

    function update() {
      var dark = isDark();
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }

    button.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) { /* valget gjelder bare denne siden */ }
      update();
    });
    // Bytter systemet tema mens siden er åpen og ingenting er valgt, følger knappen med.
    if (system.addEventListener) system.addEventListener('change', update);

    update();
    nav.appendChild(button);
  });
})();
