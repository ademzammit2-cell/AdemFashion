/* =========================================================
   favorites.js : favoris (coeur sur les produits + boite dans le header)
   Independant: il contient son propre CSS.
   A charger sur CHAQUE page avec: <script src="favorites.js" defer></script>
   ========================================================= */
(function () {
  var KEY = 'favorites';
  var memory = [];   // si localStorage est bloque, on garde en memoire

  // ---------- lire / ecrire la liste ----------
  function all() {
    try {
      var a = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(a) ? a : [];
    } catch (e) { return memory; }
  }
  function save(list) {
    memory = list;
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  function has(id) {
    return all().some(function (f) { return f.id === id; });
  }
  function toggle(item) {
    var list = all();
    var i = list.findIndex(function (f) { return f.id === item.id; });
    if (i >= 0) list.splice(i, 1); else list.push(item);
    save(list);
    changed();
  }
  function remove(id) {
    save(all().filter(function (f) { return f.id !== id; }));
    changed();
  }

  // API utilisable par les autres pages: Favorites.toggle(...), Favorites.has(...)
  window.Favorites = { all: all, has: has, toggle: toggle, remove: remove };

  // ---------- design (injecte dans le <head>) ----------
  var style = document.createElement('style');
  style.textContent =
    '[aria-label="Favorites"]{position:relative}' +
    '.fav-badge{position:absolute;top:4px;right:2px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#151413;color:#fff;font:600 10px/16px Inter,Helvetica,Arial,sans-serif;text-align:center}' +
    '.fav-badge[hidden]{display:none}' +
    '.fav-panel{position:fixed;z-index:2000;width:340px;max-width:calc(100vw - 16px);max-height:70vh;overflow:auto;background:#fff;color:#151413;border:1px solid #e4e4e4;box-shadow:0 12px 32px rgba(0,0,0,.14);font-family:Inter,Helvetica,Arial,sans-serif}' +
    '.fav-panel[hidden]{display:none}' +
    '.fav-head{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid #eee;font-size:14px;font-weight:600}' +
    '.fav-count{color:#66625c;font-size:12px;font-weight:400}' +
    '.fav-list{list-style:none;margin:0;padding:0}' +
    '.fav-item{display:flex;gap:12px;align-items:center;padding:12px 16px;border-bottom:1px solid #f1f1f1}' +
    '.fav-thumb{flex:none;width:56px;height:64px;background:#f2f2f2 center/cover no-repeat}' +
    '.fav-info{flex:1;min-width:0}' +
    '.fav-name{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.fav-name:hover{text-decoration:underline}' +
    '.fav-price{margin-top:2px;font-size:13px;font-weight:600}' +
    '.fav-remove{flex:none;padding:4px 6px;border:0;background:none;cursor:pointer;font-size:22px;line-height:1;color:#66625c}' +
    '.fav-remove:hover{color:#151413}' +
    '.fav-empty{margin:0;padding:24px 16px;font-size:14px;text-align:center;color:#66625c}';
  document.head.appendChild(style);

  // ---------- la boite (panel) ----------
  var panel = document.createElement('div');
  panel.className = 'fav-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Your favorites');
  panel.hidden = true;
  panel.innerHTML =
    '<div class="fav-head"><span>Favorites</span><span class="fav-count"></span></div>' +
    '<ul class="fav-list"></ul>' +
    '<p class="fav-empty">No favorites yet. Tap the heart on a product to save it here.</p>';
  document.body.appendChild(panel);

  var listEl = panel.querySelector('.fav-list');
  var emptyEl = panel.querySelector('.fav-empty');
  var countEl = panel.querySelector('.fav-count');

  // ---------- le coeur du header + le petit badge ----------
  var btn = document.querySelector('[aria-label="Favorites"]');
  var badge = document.createElement('span');
  badge.className = 'fav-badge';
  badge.hidden = true;
  if (btn) btn.appendChild(badge);

  function render() {
    var list = all();
    listEl.innerHTML = '';
    list.forEach(function (f) {
      var li = document.createElement('li');
      li.className = 'fav-item';

      var thumb = document.createElement('div');
      thumb.className = 'fav-thumb';
      if (f.img) thumb.style.backgroundImage = 'url("' + String(f.img).replace(/"/g, '%22') + '")';

      var info = document.createElement('div');
      info.className = 'fav-info';
      var name = document.createElement('a');
      name.className = 'fav-name';
      name.href = 'category.html?cat=' + encodeURIComponent(f.cat || 'women');
      name.textContent = f.name;
      var price = document.createElement('div');
      price.className = 'fav-price';
      var n = Number(f.price);
      price.textContent = n % 1 ? n.toFixed(2) : String(n);
      info.appendChild(name);
      info.appendChild(price);

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'fav-remove';
      del.setAttribute('aria-label', 'Remove ' + f.name + ' from favorites');
      del.textContent = '×';
      del.addEventListener('click', function (e) { e.stopPropagation(); remove(f.id); });

      li.appendChild(thumb);
      li.appendChild(info);
      li.appendChild(del);
      listEl.appendChild(li);
    });
    emptyEl.hidden = list.length > 0;
    countEl.textContent = list.length + (list.length === 1 ? ' item' : ' items');
    badge.textContent = list.length;
    badge.hidden = list.length === 0;
  }

  function changed() {
    render();
    document.dispatchEvent(new CustomEvent('favorites:change'));
  }

  // ---------- ouvrir / fermer ----------
  function place() {
    if (!btn) return;
    var r = btn.getBoundingClientRect();
    panel.style.top = (r.bottom + 8) + 'px';
    panel.style.right = Math.max(8, window.innerWidth - r.right) + 'px';
  }
  function open() {
    render();
    panel.hidden = false;
    place();
  }
  function close() { panel.hidden = true; }

  if (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (panel.hidden) open(); else close();
    });
  }
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !panel.contains(e.target) && !(btn && btn.contains(e.target))) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
  window.addEventListener('resize', function () { if (!panel.hidden) place(); });
  window.addEventListener('scroll', function () { if (!panel.hidden) place(); }, true);

  // si on change les favoris dans un autre onglet
  window.addEventListener('storage', function (e) { if (e.key === KEY) changed(); });

  render();
  // dit aux pages (category.html) que les favoris sont prets, pour colorer les coeurs
  document.dispatchEvent(new CustomEvent('favorites:change'));
})();
