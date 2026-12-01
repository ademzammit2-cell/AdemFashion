/* ==========================================================
   search.js  -  shared search bar for the WHOLE site
   Add these 2 lines before </body> on every page (home + category):
       <script src="products.js"></script>
       <script src="search.js"></script>
   ========================================================== */
(function () {

  // ----- SETTINGS (change here only) -----
  var CATEGORY_PAGE = 'category.html';   // page that shows all the results
  var PLACEHOLDER   = 'Search a product (example: tshirt blue)';
  var MAX_SUGGESTIONS = 6;               // how many products the home page dropdown shows

  // ----- STEP 1: add the CSS of the search bar -----
  var style = document.createElement('style');
  style.textContent =
    '#search-bar { position:relative; display:flex; align-items:center; gap:10px; max-width:640px; margin:0 auto; padding:16px 20px; }' +
    '#search-bar[hidden] { display:none; }' +
    '#search-input { flex:1; padding:12px 14px; font-size:15px; border:1px solid #151413; background:#fff; color:#151413; }' +
    '#search-close { padding:10px 14px; border:1px solid #151413; background:none; cursor:pointer; }' +
    '#search-suggest { position:absolute; top:100%; left:20px; right:20px; z-index:50; max-height:380px; overflow:auto; background:#fff; border:1px solid #151413; }' +
    '#search-suggest[hidden] { display:none; }' +
    '#search-suggest a { display:flex; align-items:center; gap:12px; padding:8px 12px; color:#151413; text-decoration:none; }' +
    '#search-suggest a:hover { background:#f2f2f2; }' +
    '#search-suggest img, #search-suggest .ph { width:44px; height:48px; object-fit:cover; background:#f2f2f2; flex:none; }' +
    '#search-suggest .nm { flex:1; font-size:14px; }' +
    '#search-suggest .pr { font-size:14px; font-weight:600; }' +
    '#search-suggest .none { padding:14px 12px; font-size:14px; color:#66625c; }';
  document.head.appendChild(style);

  // ----- STEP 2: add the search bar (hidden) just under the header -----
  var bar = document.createElement('form');
  bar.id = 'search-bar';
  bar.hidden = true;
  bar.innerHTML =
    '<input type="search" id="search-input" placeholder="' + PLACEHOLDER + '" aria-label="Search products" autocomplete="off" />' +
    '<button type="button" id="search-close" aria-label="Close search">&#10005;</button>' +
    '<div id="search-suggest" hidden></div>';

  var header = document.querySelector('.site-header');
  if (header) header.insertAdjacentElement('afterend', bar);
  else document.body.insertBefore(bar, document.body.firstChild);

  // ----- STEP 3: find the elements we need -----
  var input   = bar.querySelector('#search-input');
  var close   = bar.querySelector('#search-close');
  var suggest = bar.querySelector('#search-suggest');
  var toggle  = document.querySelector('[aria-label="Search"]');   // the search icon in the header

  // ----- STEP 4: small public API, so a page can react to typing -----
  // A page (like category.html) sets:  SiteSearch.onSearch = function (text) { ... }
  var api = window.SiteSearch = {
    onSearch: null,
    getText: function () { return input.value.trim(); }
  };

  // ----- STEP 5: dropdown of matching products (used on pages WITHOUT their own results) -----
  function showSuggestions() {
    var text = api.getText();
    suggest.innerHTML = '';

    // nothing typed, or products.js not loaded -> hide the dropdown
    if (text === '' || typeof searchProducts !== 'function') {
      suggest.hidden = true;
      return;
    }

    var results = searchProducts(text);
    if (results.length === 0) {
      var none = document.createElement('div');
      none.className = 'none';
      none.textContent = 'No product found.';
      suggest.appendChild(none);
    }

    results.slice(0, MAX_SUGGESTIONS).forEach(function (p) {
      var a = document.createElement('a');
      a.href = CATEGORY_PAGE + '?search=' + encodeURIComponent(p[0]);

      var pic;
      if (p[2]) { pic = document.createElement('img'); pic.src = p[2]; pic.alt = ''; }
      else      { pic = document.createElement('span'); pic.className = 'ph'; }

      var name = document.createElement('span');
      name.className = 'nm';
      name.textContent = p[0];

      var price = document.createElement('span');
      price.className = 'pr';
      price.textContent = '$' + Number(p[1]).toFixed(2);

      a.appendChild(pic); a.appendChild(name); a.appendChild(price);
      suggest.appendChild(a);
    });

    suggest.hidden = false;
  }

  // called every time the text changes
  function notify() {
    if (api.onSearch) api.onSearch(api.getText());   // page with results (category): it filters its own grid
    else showSuggestions();                          // other pages (home): show the dropdown
  }

  function openBar() {
    bar.hidden = false;
    input.focus();
  }

  function closeBar() {
    input.value = '';
    bar.hidden = true;
    notify();                       // tell the page to go back to normal
  }

  // ----- STEP 6: connect the events -----
  if (toggle) {
    toggle.addEventListener('click', function (e) {
      e.preventDefault();           // stop the link from jumping to #search
      if (bar.hidden) openBar(); else closeBar();
    });
  }

  close.addEventListener('click', closeBar);
  input.addEventListener('input', notify);          // react while typing

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeBar();
  });

  // Enter key: on a page WITHOUT its own results (home page) go to the category page
  bar.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = api.getText();
    if (!api.onSearch && text !== '') {
      location.href = CATEGORY_PAGE + '?search=' + encodeURIComponent(text);
    }
  });

  // click outside the bar -> hide the dropdown
  document.addEventListener('click', function (e) {
    if (!bar.contains(e.target) && e.target !== toggle) suggest.hidden = true;
  });

  // ----- STEP 7: if we arrived from the home page with ?search=..., show it in the bar -----
  var fromUrl = new URLSearchParams(location.search).get('search');
  if (fromUrl) {
    input.value = fromUrl;
    bar.hidden = false;
  }

})();
