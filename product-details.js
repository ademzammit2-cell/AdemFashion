/* ==========================================================
   product-details.js  -  popup with the product details
   (category page only). Click on a product -> popup with:
   photo, name, price, size (S M L XL XXL) and ADD TO BAG.
   Needs bag.js on the same page:
       <script src="bag.js"></script>
       <script src="product-details.js"></script>
   ========================================================== */
(function () {

  // ----- SETTINGS (change here only) -----
  var SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

  var grid = document.getElementById('cp-grid');   // the grid of products of the category page
  if (!grid) return;

  // ----- STEP 1: the CSS of the popup -----
  var style = document.createElement('style');
  style.textContent =
    '.p-card { cursor:pointer; }' +
    '#pd-overlay { position:fixed; inset:0; z-index:1100; display:flex; align-items:center; justify-content:center; padding:20px; background:rgba(0,0,0,.5); }' +
    '#pd-overlay[hidden] { display:none !important; }' +
    '#pd-box { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:32px; width:100%; max-width:900px; max-height:92vh; overflow:auto; background:#fff; color:#151413; padding:24px; font-family:inherit; }' +
    '#pd-pic { display:flex; align-items:center; justify-content:center; aspect-ratio:1 / 1.15; background:#f2f2f2; color:#b9b9b9; }' +
    '#pd-pic img { width:100%; height:100%; object-fit:cover; }' +
    '#pd-info { display:flex; flex-direction:column; gap:14px; padding-right:30px; }' +
    '#pd-name { margin:0; font-size:18px; font-weight:400; }' +
    '#pd-price { font-size:22px; font-weight:700; }' +
    '#pd-sizelabel { font-size:14px; }' +
    '#pd-sizelabel b { font-weight:600; }' +
    '#pd-sizes { display:flex; flex-wrap:wrap; gap:10px; }' +
    '.pd-size { min-width:52px; padding:12px 14px; border:1px solid #c8c8c8; background:#fff; color:#151413; font-size:14px; cursor:pointer; font-family:inherit; }' +
    '.pd-size:hover { border-color:#151413; }' +
    '.pd-size.on { background:#151413; color:#fff; border-color:#151413; }' +
    '#pd-error { min-height:18px; margin:0; font-size:13px; color:#b3261e; }' +
    '#pd-add { padding:16px; border:0; background:#454545; color:#fff; font-size:14px; font-weight:600; text-transform:uppercase; letter-spacing:.04em; cursor:pointer; font-family:inherit; }' +
    '#pd-add:hover { background:#151413; }' +
    '#pd-close { position:absolute; top:10px; right:14px; border:0; background:none; font-size:22px; cursor:pointer; color:inherit; }' +
    '#pd-heart { position:absolute; top:44px; right:14px; border:0; background:none; cursor:pointer; padding:4px; }' +
    '#pd-heart svg { fill:none; }' +
    '#pd-heart.on svg { fill:#151413; }' +
    '@media (max-width: 749px) { #pd-box { grid-template-columns:1fr; gap:18px; } #pd-info { padding-right:0; } }';
  document.head.appendChild(style);

  // ----- STEP 2: build the popup (hidden) -----
  var HEART = '<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>';
  var SHIRT = '<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><path d="M8 3 3 6l2 4 2-1v11h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z"/></svg>';

  var overlay = document.createElement('div');
  overlay.id = 'pd-overlay';
  overlay.hidden = true;
  overlay.innerHTML =
    '<div id="pd-box" role="dialog" aria-modal="true" aria-labelledby="pd-name">' +
      '<button type="button" id="pd-close" aria-label="Close">&#10005;</button>' +
      '<button type="button" id="pd-heart" aria-label="Add to favorites">' + HEART + '</button>' +
      '<div id="pd-pic"></div>' +
      '<div id="pd-info">' +
        '<h2 id="pd-name"></h2>' +
        '<div id="pd-price"></div>' +
        '<div id="pd-sizelabel">Size: <b>Select a Size</b></div>' +
        '<div id="pd-sizes"></div>' +
        '<p id="pd-error" role="alert"></p>' +
        '<button type="button" id="pd-add">Add to bag</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(overlay);

  var pic       = overlay.querySelector('#pd-pic');
  var nameEl    = overlay.querySelector('#pd-name');
  var priceEl   = overlay.querySelector('#pd-price');
  var sizeLabel = overlay.querySelector('#pd-sizelabel b');
  var sizesBox  = overlay.querySelector('#pd-sizes');
  var errorEl   = overlay.querySelector('#pd-error');
  var heart     = overlay.querySelector('#pd-heart');

  var product = null;        // the product shown now
  var selectedSize = '';     // the size chosen by the visitor

  // the size buttons are created once
  SIZES.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pd-size';
    b.dataset.size = s;
    b.textContent = s;
    sizesBox.appendChild(b);
  });

  // ----- STEP 3: open / close the popup -----
  function openProduct(p) {
    product = p;
    selectedSize = '';

    // photo (or the t-shirt icon when the product has no photo)
    pic.innerHTML = '';
    if (p.img) {
      var img = document.createElement('img');
      img.src = p.img;
      img.alt = p.name;
      pic.appendChild(img);
    } else {
      pic.innerHTML = SHIRT;
    }

    nameEl.textContent = p.name;
    priceEl.textContent = '$' + Number(p.price).toFixed(2);
    sizeLabel.textContent = 'Select a Size';
    errorEl.textContent = '';
    sizesBox.querySelectorAll('.pd-size').forEach(function (b) { b.classList.remove('on'); });

    heart.hidden = !window.Favorites;       // no heart if favorites.js is not there
    syncHeart();

    overlay.hidden = false;
  }

  function closeProduct() {
    overlay.hidden = true;
  }

  function syncHeart() {
    var on = !!(window.Favorites && product && window.Favorites.has(product.id));
    heart.classList.toggle('on', on);
  }

  // ----- STEP 4: connect the clicks -----
  // click on a product card of the grid (but not on its heart)
  grid.addEventListener('click', function (e) {
    if (e.target.closest('.p-heart')) return;
    var card = e.target.closest('.p-card');
    if (!card) return;
    openProduct({
      id: card.dataset.id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      img: card.dataset.img,
      cat: card.dataset.cat
    });
  });

  // choose a size
  sizesBox.addEventListener('click', function (e) {
    var b = e.target.closest('.pd-size');
    if (!b) return;
    selectedSize = b.dataset.size;
    sizesBox.querySelectorAll('.pd-size').forEach(function (x) {
      x.classList.toggle('on', x === b);
    });
    sizeLabel.textContent = selectedSize;
    errorEl.textContent = '';
  });

  // ADD TO BAG
  overlay.querySelector('#pd-add').addEventListener('click', function () {
    if (!selectedSize) {
      errorEl.textContent = 'Please select a size.';
      return;
    }
    if (!window.Bag) {
      errorEl.textContent = 'The bag is not loaded (add bag.js to this page).';
      return;
    }
    window.Bag.add({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      size: selectedSize
    });
    closeProduct();
    window.Bag.open();       // show the bag with the new product
  });

  // heart (favorites)
  heart.addEventListener('click', function () {
    if (!window.Favorites || !product) return;
    window.Favorites.toggle({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      cat: product.cat
    });
    syncHeart();
  });
  document.addEventListener('favorites:change', syncHeart);

  // close: X button, click outside the box, Escape key
  overlay.querySelector('#pd-close').addEventListener('click', closeProduct);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeProduct();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeProduct();
  });

})();
