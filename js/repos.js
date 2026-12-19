(function () {
  var box = document.getElementById('repos');
  if (!box) return;
  var USER = 'guillaume-souede';
  var limit = parseInt(box.getAttribute('data-limit') || '100', 10);
  var API = 'https://api.github.com';
  var en = document.documentElement.lang === 'en';
  var TX = en
    ? { updated: 'Updated on', latest: 'Latest project', pub: 'Public', inLang: function (l) { return 'Project written in ' + l + '.'; }, generic: 'Project published on GitHub.', fb: 'My projects are available on ', loc: 'en-GB' }
    : { updated: 'Mis à jour le', latest: 'Dernier projet', pub: 'Public', inLang: function (l) { return 'Projet réalisé en ' + l + '.'; }, generic: 'Projet publié sur GitHub.', fb: 'Mes projets sont disponibles sur ', loc: 'fr-FR' };

  function fallback() {
    box.innerHTML = '<p>' + TX.fb + '<a href="https://github.com/' + USER + '">GitHub</a>.</p>';
  }

  // Première phrase utile d'un README (texte brut, sans titres ni images).
  function firstSentence(md) {
    var lines = md.split(/\r?\n/), buf = [], inCode = false, i, l;
    for (i = 0; i < lines.length; i++) {
      l = lines[i].trim();
      if (l.indexOf('```') === 0) { inCode = !inCode; continue; }
      if (inCode) continue;
      if (!l) { if (buf.length) break; continue; }
      if (/^(#|!\[|\[!\[|<|\||>|---|===|\*\*\*|- \[|\* \[)/.test(l)) { if (buf.length) break; continue; }
      buf.push(l);
    }
    var t = buf.join(' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[`*_]/g, '')
      .replace(/\s+/g, ' ').trim();
    if (t.length < 15) return '';
    if (t.length > 150) t = t.slice(0, 147).replace(/\s+\S*$/, '') + '…';
    return t;
  }

  function describe(r) {
    if (r.description) return Promise.resolve(r.description);
    return fetch(API + '/repos/' + r.full_name + '/readme', { headers: { Accept: 'application/vnd.github.raw' } })
      .then(function (x) { if (!x.ok) throw new Error(x.status); return x.text(); })
      .then(function (md) { return firstSentence(md); })
      .catch(function () { return ''; })
      .then(function (s) { return s || (r.language ? TX.inLang(r.language) : TX.generic); });
  }

  function tag(cls, text) {
    var s = document.createElement('span'); s.className = 'tag' + (cls ? ' ' + cls : ''); s.textContent = text; return s;
  }

  function card(r, desc, latest) {
    var a = document.createElement('a'); a.className = 'card-link'; a.href = r.html_url;
    var tags = document.createElement('p'); tags.className = 'tags';
    if (latest) tags.appendChild(tag('tag-warm', TX.latest));
    tags.appendChild(tag('tag-green', TX.pub));
    if (r.language) tags.appendChild(tag('', r.language));
    var h = document.createElement('h3'); h.textContent = r.name;
    var d = document.createElement('p'); d.textContent = desc;
    var m = document.createElement('p'); m.className = 'meta';
    m.textContent = TX.updated + ' ' + new Date(r.pushed_at).toLocaleDateString(TX.loc, { day: 'numeric', month: 'long', year: 'numeric' });
    a.appendChild(tags); a.appendChild(h); a.appendChild(d); a.appendChild(m);
    return a;
  }

  fetch(API + '/users/' + USER + '/repos?sort=pushed&per_page=50&type=owner')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (list) {
      list = list.filter(function (r) {
        return !r.fork && !r.private && r.name !== USER && r.name !== USER + '.github.io';
      }).slice(0, limit);
      if (!list.length) return fallback();
      return Promise.all(list.map(describe)).then(function (descs) {
        box.innerHTML = '';
        list.forEach(function (r, i) { box.appendChild(card(r, descs[i], i === 0)); });
      });
    })
    .catch(fallback);
})();
