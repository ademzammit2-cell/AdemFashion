(function () {
  var BAG_KEY = 'shop-bag';
  var userProfile = null;
  var lastOrderId = null;

  var style = document.createElement('style');
  style.textContent =
    '.pay-now-btn{width:100%;margin-top:12px;padding:14px 20px;border:0;background:#151413;color:#fff;font-size:14px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;cursor:pointer;font-family:inherit}' +
    '.pay-now-btn:hover{opacity:.9}' +
    '#mkt-modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2000;display:flex;align-items:center;justify-content:center;padding:16px}' +
    '#mkt-modal-backdrop[hidden]{display:none}' +
    '#mkt-modal{background:#fff;color:#151413;width:100%;max-width:540px;max-height:94vh;overflow:auto;border-radius:6px;padding:24px;box-shadow:0 16px 48px rgba(0,0,0,.25);position:relative;font-family:inherit}' +
    '#mkt-close{position:absolute;top:14px;right:14px;border:0;background:none;font-size:20px;cursor:pointer}' +
    '.mkt-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}' +
    '.mkt-field{display:flex;flex-direction:column;gap:5px;margin-bottom:10px}' +
    '.mkt-field label{font-size:13px;font-weight:600}' +
    '.mkt-field input{height:40px;padding:0 10px;border:1px solid #c8c8c8;border-radius:4px;font-size:14px}' +
    '.mkt-loyalty-box{background:#f7f6f4;border:1px solid #e2dfd9;padding:12px;border-radius:4px;margin:12px 0;font-size:14px}' +
    '.mkt-submit{width:100%;padding:13px;border:0;background:#151413;color:#fff;font-weight:600;text-transform:uppercase;cursor:pointer;border-radius:4px;margin-top:8px}' +
    '.mkt-wheel-wrap{display:flex;flex-direction:column;align-items:center;gap:16px;padding:12px 0;text-align:center}' +
    '.mkt-pointer{width:0;height:0;border-left:14px solid transparent;border-right:14px solid transparent;border-top:26px solid #151413;z-index:2;margin-bottom:-6px}' +
    '.mkt-wheel{width:350px;height:350px;max-width:82vw;max-height:82vw;border-radius:50%;border:7px solid #151413;position:relative;overflow:hidden;transition:transform 4.2s cubic-bezier(.15,.72,.12,.99);background:conic-gradient(from -22.5deg,#f7f6f3 0deg 45deg,#e6e3dc 45deg 90deg,#f7f6f3 90deg 135deg,#e6e3dc 135deg 180deg,#f7f6f3 180deg 225deg,#e6e3dc 225deg 270deg,#f7f6f3 270deg 315deg,#e6e3dc 315deg 360deg)}' +
    '.mkt-slice-holder{position:absolute;inset:0;transform-origin:50% 50%}' +
    '.mkt-slice-lbl{position:absolute;left:50%;top:28px;transform:translateX(-50%);font-weight:800;font-size:16px;color:#151413;white-space:nowrap}';
  document.head.appendChild(style);

  var backdrop = document.createElement('div');
  backdrop.id = 'mkt-modal-backdrop';
  backdrop.hidden = true;
  backdrop.innerHTML = '<div id="mkt-modal" role="dialog" aria-modal="true"><button type="button" id="mkt-close" aria-label="Close">&#10005;</button><div id="mkt-content"></div></div>';
  document.body.appendChild(backdrop);

  var modalContent = backdrop.querySelector('#mkt-content');

  function openModal(html) {
    modalContent.innerHTML = html;
    backdrop.hidden = false;
  }
  function closeModal() {
    backdrop.hidden = true;
  }

  backdrop.querySelector('#mkt-close').addEventListener('click', closeModal);
  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeModal();
  });

  function getBagItems() {
    try {
      var d = JSON.parse(localStorage.getItem(BAG_KEY));
      return Array.isArray(d) ? d : [];
    } catch (e) {
      return [];
    }
  }

  function clearBag() {
    localStorage.removeItem(BAG_KEY);
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = '0';
    });
  }

  async function fetchCurrentUser() {
    try {
      var res = await fetch('me.php', { credentials: 'same-origin' });
      var data = await res.json();
      userProfile = data && data.logged_in ? data.user : null;
    } catch (e) {
      userProfile = null;
    }
  }

  function injectPayNowButton() {
    var foot = document.getElementById('shopbag-foot');
    if (!foot || foot.querySelector('.pay-now-btn')) return;

    var wrap = document.createElement('div');
    wrap.style.width = '100%';
    foot.style.flexWrap = 'wrap';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pay-now-btn';
    btn.textContent = 'Pay Now';
    btn.addEventListener('click', function () {
      if (window.Bag && typeof window.Bag.close === 'function') window.Bag.close();
      openQuickCheckout();
    });

    wrap.appendChild(btn);
    foot.appendChild(wrap);
  }

  async function openQuickCheckout() {
    var bagItems = getBagItems();
    if (!bagItems.length) {
      openModal('<h3>Your bag is empty</h3><p>Add products before paying.</p>');
      return;
    }

    await fetchCurrentUser();

    var subtotal = bagItems.reduce(function (sum, it) {
      return sum + (Number(it.price) || 0) * (Number(it.qty) || 1);
    }, 0);

    var u = userProfile || {};
    var pts = Number(u.loyalty_points || 0);
    var wheelDisc = Number(u.pending_wheel_discount || 0);
    var canUse30 = pts >= 100;

    openModal(
      '<h2>Quick Checkout</h2>' +
      '<p>Subtotal: <strong>' + subtotal.toFixed(2) + ' DT</strong>' +
      (wheelDisc > 0 ? ' | Wheel Reward: <strong>-' + wheelDisc + '%</strong>' : '') + '</p>' +
      '<div class="mkt-loyalty-box">' +
        '<div>Loyalty Points: <strong>' + pts + ' pts</strong> (100 DT = +10 pts)</div>' +
        (canUse30
          ? '<label style="display:flex;align-items:center;gap:8px;margin-top:8px;cursor:pointer">' +
              '<input type="checkbox" id="mkt-use-30" /> Redeem 100 pts for <strong>30% OFF</strong>' +
            '</label>'
          : '<div style="font-size:12px;color:#666;margin-top:4px">Reach 100 points to unlock a 30% reduction.</div>') +
      '</div>' +
      '<form id="mkt-checkout-form">' +
        '<div class="mkt-grid">' +
          '<div class="mkt-field"><label>First name *</label><input name="first_name" value="' + (u.first_name || '') + '" required /></div>' +
          '<div class="mkt-field"><label>Last name *</label><input name="last_name" value="' + (u.last_name || '') + '" required /></div>' +
          '<div class="mkt-field"><label>Email *</label><input type="email" name="email" value="' + (u.email || '') + '" required /></div>' +
          '<div class="mkt-field"><label>Phone *</label><input name="phone" value="' + (u.phone || '') + '" required /></div>' +
          '<div class="mkt-field"><label>Country *</label><input name="country" value="' + (u.country || 'Tunisia') + '" required /></div>' +
          '<div class="mkt-field"><label>Address *</label><input name="address" value="' + (u.address || '') + '" required /></div>' +
        '</div>' +
        '<button type="submit" class="mkt-submit">Confirm & Pay Quickly</button>' +
      '</form>' +
      '<div id="mkt-checkout-err" style="color:#b00020;margin-top:8px;font-size:13px"></div>'
    );

    document.getElementById('mkt-checkout-form').addEventListener('submit', async function (e) {
      e.preventDefault();
      var errBox = document.getElementById('mkt-checkout-err');
      errBox.textContent = '';

      var fd = new FormData(e.target);
      var payload = Object.fromEntries(fd.entries());
      payload.items = bagItems;
      payload.use_loyalty_30 = !!(document.getElementById('mkt-use-30') && document.getElementById('mkt-use-30').checked);

      try {
        var res = await fetch('checkout.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify(payload)
        });
        var rawText = await res.text();
        var data;
        try {
          data = JSON.parse(rawText);
        } catch (parseErr) {
          errBox.textContent = 'Invalid response from server: ' + rawText.slice(0, 180);
          return;
        }

        if (!data.ok) {
          errBox.textContent = data.error || 'Could not complete order.';
          return;
        }

        lastOrderId = data.order_id;
        clearBag();

        openModal(
          '<h2>Order Confirmed (' + data.order_code + ')</h2>' +
          '<p>Total Paid: <strong>' + Number(data.total_paid).toFixed(2) + ' DT</strong></p>' +
          '<p>You earned <strong>+' + data.points_earned + ' loyalty points</strong> (Total: <strong>' + data.loyalty_points + ' pts</strong>).</p>' +
          '<button type="button" id="mkt-open-wheel" class="mkt-submit">Spin Discount Wheel (Up to 15%)</button>'
        );

        document.getElementById('mkt-open-wheel').addEventListener('click', openWheelModal);
      } catch (netErr) {
        errBox.textContent = 'Network error while calling checkout.php';
      }
    });
  }

  function openWheelModal() {
    var labels = ['15%', '10%', '0%', '10%', '0%', '10%', '0%', '10%'];
    var lblHtml = labels.map(function (txt, i) {
      var angle = i * 45;
      return (
        '<div class="mkt-slice-holder" style="transform:rotate(' + angle + 'deg)">' +
          '<span class="mkt-slice-lbl">' + txt + '</span>' +
        '</div>'
      );
    }).join('');

    openModal(
      '<div class="mkt-wheel-wrap">' +
        '<h2>Spin & Win Extra Discount</h2>' +
        '<div class="mkt-pointer"></div>' +
        '<div id="mkt-wheel" class="mkt-wheel">' + lblHtml + '</div>' +
        '<button type="button" id="mkt-spin-btn" class="mkt-submit" style="max-width:240px">Spin Now</button>' +
        '<div id="mkt-wheel-result" style="font-weight:600;font-size:15px"></div>' +
      '</div>'
    );

    document.getElementById('mkt-spin-btn').addEventListener('click', async function (btn) {
      btn.target.disabled = true;
      var resEl = document.getElementById('mkt-wheel-result');
      try {
        var res = await fetch('spin_wheel.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ order_id: lastOrderId })
        });
        var data = await res.json();
        if (!data.ok) {
          resEl.textContent = data.error || 'Cannot spin';
          return;
        }

        var sliceDeg = 360 / data.slices_count;
        var targetDeg = 360 * 6 + ((360 - (data.slice_index * sliceDeg)) % 360);
        var wheelEl = document.getElementById('mkt-wheel');
        wheelEl.style.transform = 'rotate(' + targetDeg + 'deg)';

        setTimeout(function () {
          resEl.textContent =
            data.discount_pct > 0
              ? 'Congrats! You won ' + data.discount_pct + '% discount for your next order!'
              : '0% this time — try again on your next order!';
        }, 4300);
      } catch (e) {
        resEl.textContent = 'Error spinning wheel.';
      }
    });
  }

  var obs = new MutationObserver(injectPayNowButton);
  obs.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('load', function () {
    injectPayNowButton();
    fetchCurrentUser();
  });
})();
