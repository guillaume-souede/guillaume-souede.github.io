(function () {
  var root = document.documentElement, KEY = 'theme';
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function pref() { try { return localStorage.getItem(KEY) || 'system'; } catch (e) { return 'system'; } }
  function apply() {
    var p = pref(), dark = p === 'dark' || (p === 'system' && mq && mq.matches);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
  }
  apply();
  if (mq && mq.addEventListener) mq.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    var open = document.getElementById('theme-open'), dlg = document.getElementById('theme-dlg');
    if (!open || !dlg) return;
    open.addEventListener('click', function () {
      var cur = pref();
      Array.prototype.forEach.call(dlg.querySelectorAll('input[name=theme]'), function (i) { i.checked = i.value === cur; });
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    });
    dlg.addEventListener('change', function (e) {
      if (e.target.name !== 'theme') return;
      try { localStorage.setItem(KEY, e.target.value); } catch (x) {}
      apply();
    });
  });
})();
