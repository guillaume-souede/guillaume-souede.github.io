(function () {
  var box = document.getElementById('repos');
  if (!box) return;
  var limit = parseInt(box.getAttribute('data-limit') || '100', 10);
  var fallback = function () {
    box.innerHTML = '<p>Mes projets sont disponibles sur <a href="https://github.com/guillaume-souede">GitHub</a>.</p>';
  };
  fetch('https://api.github.com/users/guillaume-souede/repos?sort=pushed&per_page=30')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (list) {
      list = list.filter(function (r) { return !r.fork && r.name !== 'guillaume-souede' && r.name !== 'guillaume-souede.github.io'; }).slice(0, limit);
      if (!list.length) return fallback();
      box.innerHTML = '';
      list.forEach(function (r) {
        var a = document.createElement('a'); a.className = 'card-link'; a.href = r.html_url;
        var tags = document.createElement('p'); tags.className = 'tags';
        var pub = document.createElement('span'); pub.className = 'tag tag-green'; pub.textContent = 'Public'; tags.appendChild(pub);
        if (r.language) { var t = document.createElement('span'); t.className = 'tag'; t.textContent = r.language; tags.appendChild(t); }
        var h = document.createElement('h3'); h.textContent = r.name;
        var d = document.createElement('p'); d.textContent = r.description || 'Dépôt GitHub';
        var m = document.createElement('p'); m.className = 'meta';
        m.textContent = 'Mis à jour le ' + new Date(r.pushed_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
        a.appendChild(tags); a.appendChild(h); a.appendChild(d); a.appendChild(m); box.appendChild(a);
      });
    })
    .catch(fallback);
})();
