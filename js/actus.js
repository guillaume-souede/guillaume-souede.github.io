(function () {
  var box = document.getElementById('actus');
  if (!box) return;
  var lang = document.documentElement.lang === 'en' ? 'en' : 'fr';
  var root = box.getAttribute('data-root') || '';
  var limit = parseInt(box.getAttribute('data-limit') || '3', 10);
  var T = { fr: { pub: 'Publié le', feat: 'À la une' }, en: { pub: 'Published on', feat: 'Featured' } }[lang];
  var BOLT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>';

  function pick(v) { return v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] || v.fr || '') : v; }

  function tag(text, cls) {
    var s = document.createElement('span'); s.className = 'tag' + (cls ? ' ' + cls : '');
    if (cls === 'tag-warm') s.innerHTML = BOLT + ' ';
    s.appendChild(document.createTextNode(text)); return s;
  }

  fetch(root + 'data/actus.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (list) {
      list.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
      box.innerHTML = '';
      list.slice(0, limit).forEach(function (n) {
        var url = pick(n.url) || '#';
        var a = document.createElement('a'); a.className = 'tile';
        a.href = /^https?:/.test(url) ? url : root + url;
        if (n.image) {
          var img = document.createElement('div'); img.className = 'tile-img';
          img.style.backgroundImage = 'url(' + root + n.image + ')';
          var tg = document.createElement('p'); tg.className = 'tags';
          if (n.featured) tg.appendChild(tag(T.feat, 'tag-warm'));
          ((n.tags && (n.tags[lang] || n.tags.fr)) || []).forEach(function (t) { tg.appendChild(tag(t)); });
          img.appendChild(tg); a.appendChild(img);
        }
        var body = document.createElement('div'); body.className = 'tile-body';
        var h = document.createElement('h3'); h.textContent = pick(n.title);
        var d = document.createElement('p'); d.textContent = pick(n.description) || '';
        var m = document.createElement('p'); m.className = 'meta';
        m.textContent = T.pub + ' ' + new Date(n.date + 'T12:00:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
        body.appendChild(h); body.appendChild(d); body.appendChild(m); a.appendChild(body);
        box.appendChild(a);
      });
    })
    .catch(function () { box.innerHTML = ''; });
})();
