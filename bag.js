/* ==========================================================
   bag.js  -  the shopping bag (panier) for the WHOLE site
   It uses the bag button of your header (id="open-bag") and the
   counter (data-cart-count).
   ========================================================== */
(function () {

  // ----- SETTINGS (change here only) -----
  var HOME_PAGE   = 'index.html';   // where "Browse the shop" goes
  var STORAGE_KEY = 'shop-bag';     // name used to save the bag in the browser
  var CURRENCY    = '';       // pas de signe $ (comme dans la liste)

  // ----- STEP 1: the items of the bag -----
  // Each item = { id, name, price, img, size, qty }
  // They are saved in the browser (localStorage), so every page shows the same bag.
  var items = [];
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) items = saved;
  } catch (e) {}

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) {}
  }

  function money(n) {
    return CURRENCY + Number(n).toFixed(2);
  }

  // ----- STEP 2: the CSS of the bag panel -----
  var style = document.createElement('style');
  style.textContent =
    '#shopbag-overlay, #shopbag-panel { position:fixed; z-index:1000; }' +
    '#shopbag-overlay[hidden], #shopbag-panel[hidden] { display:none !important; }' +
    '#shopbag-overlay { inset:0; background:rgba(0,0,0,.4); }' +
    '#shopbag-panel { top:0; right:0; bottom:0; width:420px; max-width:100%; background:#fff; color:#151413; display:flex; flex-direction:column; font-family:inherit; box-shadow:-4px 0 24px rgba(0,0,0,.15); }' +
    '.shopbag-head { display:flex; align-items:center; justify-content:space-between; padding:18px 20px; border-bottom:1px solid #e5e5e5; }' +
    '.shopbag-head h2 { margin:0; font-size:16px; font-weight:600; text-transform:uppercase; letter-spacing:.06em; }' +
    '#shopbag-close { border:0; background:none; font-size:20px; cursor:pointer; color:inherit; }' +
    '#shopbag-body { flex:1; overflow:auto; padding:8px 20px; }' +
    '.shopbag-empty { display:flex; flex-direction:column; align-items:center; gap:22px; padding:70px 0; text-align:center; }' +
    '.shopbag-empty p { margin:0; font-size:18px; font-weight:600; }' +
    '.shopbag-btn { padding:14px 28px; border:0; background:#454545; color:#fff; font-size:14px; font-weight:600; text-transform:uppercase; letter-spacing:.04em; cursor:pointer; font-family:inherit; }' +
    '.shopbag-btn:hover { background:#151413; }' +
    '.shopbag-row { display:flex; gap:14px; padding:16px 0; border-bottom:1px solid #eee; }' +
    '.shopbag-row .pic { width:84px; height:96px; object-fit:cover; background:#f2f2f2; flex:none; display:flex; align-items:center; justify-content:center; color:#b9b9b9; }' +
    '.shopbag-row .info { flex:1; font-size:14px; }' +
    '.shopbag-row .info p { margin:0 0 4px; }' +
    '.shopbag-row .nm { font-weight:600; }' +
    '.shopbag-row .meta { color:#66625c; }' +
    '.shopbag-qty { display:flex; align-items:center; gap:10px; margin-top:8px; }' +
    '.shopbag-qty button { width:28px; height:28px; border:1px solid #c8c8c8; background:#fff; cursor:pointer; font-size:16px; line-height:1; }' +
    '.shopbag-row .rm { border:0; background:none; padding:0; margin-left:auto; font-size:12px; text-decoration:underline; cursor:pointer; color:#66625c; }' +
    '#shopbag-foot { display:flex; justify-content:space-between; padding:18px 20px; border-top:1px solid #e5e5e5; font-size:16px; }' +
    '#shopbag-foot[hidden] { display:none; }';
  document.head.appendChild(style);

  // ----- STEP 3: add the bag panel (hidden) to the page -----
  var overlay = document.createElement('div');
  overlay.id = 'shopbag-overlay';
  overlay.hidden = true;

  var panel = document.createElement('aside');
  panel.id = 'shopbag-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Your bag');
  panel.innerHTML =
    '<div class="shopbag-head"><h2>Your bag</h2>' +
    '<button type="button" id="shopbag-close" aria-label="Close bag">&#10005;</button></div>' +
    '<div id="shopbag-body"></div>' +
    '<div id="shopbag-foot" hidden></div>';

  document.body.appendChild(overlay);
  document.body.appendChild(panel);

  var body = panel.querySelector('#shopbag-body');
  var foot = panel.querySelector('#shopbag-foot');

  var BAG_ICON =
    '<svg width="40" height="44" viewBox="0 0 24 26" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">' +
    '<path d="M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2" /></svg>';

  // ----- STEP 4: draw the bag (empty message OR the list of products) -----
  function emptyView() {
    var box = document.createElement('div');
    box.className = 'shopbag-empty';
    box.innerHTML =
      BAG_ICON +
      '<p>Your bag is empty</p>' +
      '<button type="button" class="shopbag-btn" data-act="browse">Browse the shop</button>';
    return box;
  }

  function rowView(it, index) {
    var row = document.createElement('div');
    row.className = 'shopbag-row';

    var pic;
    if (it.img) { pic = document.createElement('img'); pic.src = it.img; pic.alt = ''; }
    else        { pic = document.createElement('span'); }
    pic.className = 'pic';

    var info = document.createElement('div');
    info.className = 'info';

    var name = document.createElement('p');
    name.className = 'nm';
    name.textContent = it.name;

    var size = document.createElement('p');
    size.className = 'meta';
    size.textContent = 'Size: ' + it.size;

    var price = document.createElement('p');
    price.textContent = money(it.price * it.qty);

    var qty = document.createElement('div');
    qty.className = 'shopbag-qty';
    qty.innerHTML =
      '<button type="button" data-act="dec" data-index="' + index + '" aria-label="Less">&minus;</button>' +
      '<span>' + it.qty + '</span>' +
      '<button type="button" data-act="inc" data-index="' + index + '" aria-label="More">+</button>' +
      '<button type="button" class="rm" data-act="remove" data-index="' + index + '">Remove</button>';

    info.appendChild(name);
    info.appendChild(size);
    info.appendChild(price);
    info.appendChild(qty);
    row.appendChild(pic);
    row.appendChild(info);
    return row;
  }

  function render() {
    var totalQty = 0, totalPrice = 0;
    items.forEach(function (it) {
      totalQty += it.qty;
      totalPrice += it.price * it.qty;
    });

    // the little number on the bag icon of the header
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = totalQty;
    });

    body.innerHTML = '';
    if (items.length === 0) {
      body.appendChild(emptyView());
      foot.hidden = true;
      return;
    }

    items.forEach(function (it, index) { body.appendChild(rowView(it, index)); });
    foot.hidden = false;
    foot.innerHTML = '<span>Total</span><strong>' + money(totalPrice) + '</strong>';
  }

  // ----- STEP 5: open / close / add -----
  function open() {
    overlay.hidden = false;
    panel.hidden = false;
  }

  function close() {
    overlay.hidden = true;
    panel.hidden = true;
  }

  // "Browse the shop": go to the home page (if we are already there, just close the bag)
  function goHome() {
    var onHome = /\/$/.test(location.pathname) || /\/index\.html$/.test(location.pathname);
    if (onHome) close(); else location.href = HOME_PAGE;
  }

  // same product + same size -> quantity + 1, otherwise a new line
  function add(product) {
    var found = items.find(function (it) {
      return it.id === product.id && it.size === product.size;
    });
    if (found) {
      found.qty += 1;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        img: product.img || '',
        size: product.size,
        qty: 1
      });
    }
    save();
    render();
  }

  // other scripts (like product-details.js) use this:  Bag.add({...})  Bag.open()
  window.Bag = { add: add, open: open, close: close };

  // ----- STEP 6: connect the clicks -----
  // click on the bag icon of the header -> open our panel
  // (capture mode = we run first, so an old bag script cannot open another panel)
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#open-bag')) return;
    e.preventDefault();
    e.stopPropagation();
    open();
  }, true);

  overlay.addEventListener('click', close);
  panel.querySelector('#shopbag-close').addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  // buttons inside the bag: browse / less / more / remove
  body.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-act]');
    if (!btn) return;
    var act = btn.dataset.act;
    var i = Number(btn.dataset.index);

    if (act === 'browse') { goHome(); return; }
    if (act === 'inc')    items[i].qty += 1;
    if (act === 'dec')    items[i].qty = Math.max(1, items[i].qty - 1);
    if (act === 'remove') items.splice(i, 1);
    save();
    render();
  });

  // ----- STEP 7: first display (and again when the page is fully loaded) -----
  render();
  window.addEventListener('load', render);

})();
