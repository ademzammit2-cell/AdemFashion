/* =========================================================
   account-menu.js : boite du compte (icone bonhomme du header)
   Sign in / Create account / My Account / Order History
   Independant: il contient son propre CSS.
   A charger sur CHAQUE page avec: <script src="account-menu.js" defer></script>
   ========================================================= */
(function () {
  var btn = document.querySelector('[aria-label="Account"]');
  if (!btn) return;

  // ---------- design (injecte dans le <head>) ----------
  var style = document.createElement('style');
  style.textContent =
    '.acc-panel{position:fixed;z-index:2000;width:320px;max-width:calc(100vw - 16px);padding:24px;background:#fff;color:#151413;border:1px solid #e4e4e4;box-shadow:0 12px 32px rgba(0,0,0,.14);font-family:Inter,Helvetica,Arial,sans-serif}' +
    '.acc-panel[hidden]{display:none}' +
    '.acc-btn{display:block;padding:14px 12px;border:1px solid #151413;text-align:center;font-size:14px;font-weight:600;text-transform:uppercase;letter-spacing:.02em}' +
    '.acc-btn+.acc-btn{margin-top:10px}' +
    '.acc-btn--dark{background:#151413;color:#fff}' +
    '.acc-btn--light{background:#fff;color:#151413}' +
    '.acc-btn:hover{opacity:.85}' +
    '.acc-list{list-style:none;margin:20px 0 0;padding:0}' +
    '.acc-list li+li{border-top:1px solid #ececec}' +
    '.acc-list a{display:flex;align-items:center;gap:16px;padding:14px 4px;font-size:15px;color:#3a3835}' +
    '.acc-list a:hover{color:#151413;text-decoration:underline;text-underline-offset:4px}' +
    '.acc-list svg{flex:none}';
  document.head.appendChild(style);

  // ---------- la boite ----------
  var ICON_ACCOUNT = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>';
  var ICON_ORDERS  = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg>';

  var panel = document.createElement('div');
  panel.className = 'acc-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Account menu');
  panel.hidden = true;
  panel.innerHTML =
    '<a class="acc-btn acc-btn--dark" href="login.php">Sign in</a>' +
    '<a class="acc-btn acc-btn--light" href="register.php">Create account</a>' +
    '<ul class="acc-list">' +
      '<li><a href="account.php">' + ICON_ACCOUNT + '<span>My Account</span></a></li>' +
      '<li><a href="orders.php">' + ICON_ORDERS + '<span>Order History</span></a></li>' +
    '</ul>';
  document.body.appendChild(panel);

  // ---------- ouvrir / fermer ----------
  function place() {
    var r = btn.getBoundingClientRect();
    panel.style.top = (r.bottom + 8) + 'px';
    panel.style.right = Math.max(8, window.innerWidth - r.right) + 'px';
  }
  function open()  { panel.hidden = false; place(); }
  function close() { panel.hidden = true; }

  btn.addEventListener('click', function (e) {
    e.preventDefault();
    if (panel.hidden) open(); else close();
  });
   document.addEventListener('click', function (e) {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) close();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
  window.addEventListener('resize', function () { if (!panel.hidden) place(); });
  window.addEventListener('scroll', function () { if (!panel.hidden) place(); }, true);
})();
