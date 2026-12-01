/* =========================================================
   cookies.js : popup cookies (Let me choose / Reject all / Accept all)
   Fichier independant: il contient son propre CSS.
   A charger avec: <script src="cookies.js" defer></script>
   ========================================================= */
(function () {
  var KEY = 'cookie-consent';
  var SITE = 'Mon Site';                       // <-- baddel esm l site houni

  // 1) Ken l client 9bal ekhtar, ma n3awdouch nwarriw l popup
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}

  // 2) Ken l popup deja mawjoud (copie o5ra fi l page), na9fou
  if (document.querySelector('.cookie-overlay')) return;

  // 3) Design mta3 l popup (yetzed wa7dou fi l <head>)
  var style = document.createElement('style');
  style.textContent =
    '.cookie-overlay{position:fixed;inset:0;z-index:100000;padding:16px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.5);font-family:Inter,Helvetica,Arial,sans-serif}' +
    '.cookie-box{width:100%;max-width:560px;padding:32px;background:#fff;color:#151413;border-radius:6px;box-shadow:0 12px 40px rgba(0,0,0,.25)}' +
    '.cookie-box h2{margin:0 0 14px;font-size:16px;letter-spacing:.04em;text-transform:uppercase}' +
    '.cookie-box p{margin:0 0 20px;font-size:14px;line-height:1.6;color:#444}' +
    '.cookie-box p a{text-decoration:underline;color:inherit}' +
    '.cookie-options{display:grid;gap:12px;margin:0 0 20px}' +
    '.cookie-options[hidden]{display:none}' +
    '.cookie-options label{display:flex;gap:10px;align-items:flex-start;font-size:14px}' +
    '.cookie-actions{display:flex;flex-wrap:wrap;gap:10px}' +
    '.cookie-actions button{flex:1;min-width:120px;padding:14px 12px;cursor:pointer;border:2px solid #151413;font:600 13px Inter,Helvetica,Arial,sans-serif;text-transform:uppercase}' +
    '.cookie-actions button[hidden]{display:none}' +
    '.cookie-choose{background:#fff;color:#151413}' +
    '.cookie-reject,.cookie-accept{background:#151413;color:#fff}' +
    '.cookie-actions button:hover{opacity:.85}' +
    '@media (max-width:749px){.cookie-box{padding:22px}}';
  document.head.appendChild(style);

  // 4) L popup nafsou
  var overlay = document.createElement('div');
  overlay.className = 'cookie-overlay';
  overlay.innerHTML =
    '<div class="cookie-box" role="dialog" aria-modal="true" aria-labelledby="cookie-title">' +
      '<h2 id="cookie-title">How ' + SITE + ' uses cookies</h2>' +
      '<p>We use cookies that help us provide you with the best possible shopping experience. ' +
      'For example, they allow us to display personalised content, as well as analyse and improve ' +
      'the operation of our website. <a href="#privacy">Privacy Policy</a></p>' +
      '<div class="cookie-options" hidden>' +
        '<label><input type="checkbox" checked disabled> Necessary (always on)</label>' +
        '<label><input type="checkbox" id="ck-analytics"> Analytics</label>' +
        '<label><input type="checkbox" id="ck-marketing"> Marketing</label>' +
      '</div>' +
      '<div class="cookie-actions">' +
        '<button type="button" class="cookie-choose" data-act="choose">Let me choose</button>' +
        '<button type="button" class="cookie-reject" data-act="reject">Reject all</button>' +
        '<button type="button" class="cookie-accept" data-act="accept">Accept all</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(overlay);

  // 5) Sajjel l ekhtyar w na7i l popup
  function save(choice) {
    try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch (e) {}
    overlay.remove();
  }

  overlay.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-act]');
    if (!btn) return;
    var act = btn.dataset.act;
    if (act === 'accept') save({ necessary: true, analytics: true, marketing: true });
    if (act === 'reject') save({ necessary: true, analytics: false, marketing: false });
    if (act === 'choose') {
      overlay.querySelector('.cookie-options').hidden = false;
      overlay.querySelector('.cookie-reject').hidden = true;
      btn.textContent = 'Save my choices';
      btn.dataset.act = 'save';
    }
    if (act === 'save') {
      save({
        necessary: true,
        analytics: overlay.querySelector('#ck-analytics').checked,
        marketing: overlay.querySelector('#ck-marketing').checked
      });
    }
  });

  overlay.querySelector('.cookie-accept').focus();
})();
