/* Mémorise (24 h, dans ce navigateur) que vous avez utilisé l'espace personnel.
   Ce n'est qu'un repère d'affichage : le site public ne peut pas connaître l'état réel
   de la session Cloudflare Access. Clé : localStorage "perso". */
(function () {
  var KEY = 'perso', TTL = 24 * 3600 * 1000;
  var lang = document.documentElement.lang === 'en' ? 'en' : 'fr';
  var LABEL = { fr: 'Mon espace personnel', en: 'My personal area' }[lang];
  function set() { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
  function active() { try { var t = parseInt(localStorage.getItem(KEY) || '0', 10); return t && Date.now() - t < TTL; } catch (e) { return false; } }
  // retour depuis l'espace personnel (liens ?connecte)
  if (/[?&]connecte(&|=|$)/.test(location.search)) {
    set();
    try { history.replaceState(null, '', location.pathname + location.search.replace(/([?&])connecte(=[^&]*)?(&|$)/, function (m, a, b, c) { return c ? a : ''; }).replace(/\?$/, '') + location.hash); } catch (e) {}
  }
  var a = document.querySelector('a.login');
  if (!a) return;
  a.addEventListener('click', set);
  if (active()) {
    a.lastChild.textContent = ' ' + LABEL;
    a.classList.add('is-on');
  }
})();
