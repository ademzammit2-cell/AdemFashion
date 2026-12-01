/* =========================================================
   Try the Look — Runway
   Plain vanilla JS Custom Element + localStorage styling bag
   ========================================================= */

const CATALOG = {
  "source": "",
  "looks": [
    {
      "name": "The City Edit",
      "description": "A charcoal knit and easy denim.",
      "image": "model1.webp",
      "products": [
        "charcoal-knit-sweater",
        "baggy-jeans-mid-blue",
        "grey-retro-runners"
      ]
    },
    {
      "name": "Easy Grey",
      "description": "A heather grey sweatshirt and washed denim.",
      "image": "model2.webp",
      "products": [
        "heather-grey-sweatshirt",
        "washed-baggy-jeans",
        "white-court-sneakers"
      ]
    },
    {
      "name": "Rust Edit",
      "description": "Rust knitwear and washed grey denim.",
      "image": "model3.webp",
      "products": [
        "rust-rib-knit-sweater",
        "washed-grey-wide-jeans",
        "black-chunky-shoes"
      ]
    },
    {
      "name": "Forest Walk",
      "description": "Olive knitwear. A grounded palette.",
      "image": "model4.webp",
      "products": [
        "olive-rib-knit-sweater",
        "brown-corduroy-trousers",
        "tan-hiking-boots"
      ]
    },
    {
      "name": "Clean White",
      "description": "A clean white tee and faded wide-leg denim.",
      "image": "model5.webp",
      "products": [
        "oversized-white-tee",
        "faded-wide-leg-jeans",
        "black-cream-sneakers"
      ]
    },
    {
      "name": "Street Black",
      "description": "Black, white and laid-back denim.",
      "image": "model6.webp",
      "products": [
        "oversized-black-tee",
        "light-blue-baggy-jeans",
        "white-low-sneakers"
      ]
    }
  ],
  "items": [
    {
      "id": "charcoal-knit-sweater",
      "name": "Charcoal Knit Sweater",
      "type": "Adem Fashion",
      "price": 129.0,
      "image": "look1-piece1.webp",
      "sizes": [
        "S",
        "M",
        "L",
        "XL"
      ],
      "variants": [
        {
          "id": 910001,
          "a": true,
          "o": [
            "S"
          ]
        },
        {
          "id": 910002,
          "a": true,
          "o": [
            "M"
          ]
        },
        {
          "id": 910003,
          "a": true,
          "o": [
            "L"
          ]
        },
        {
          "id": 910004,
          "a": true,
          "o": [
            "XL"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "baggy-jeans-mid-blue",
      "name": "Baggy Jeans Mid Blue",
      "type": "Adem Fashion",
      "price": 99.0,
      "image": "look1-piece2.webp",
      "sizes": [
        "30",
        "32",
        "34",
        "36"
      ],
      "variants": [
        {
          "id": 910005,
          "a": true,
          "o": [
            "30"
          ]
        },
        {
          "id": 910006,
          "a": true,
          "o": [
            "32"
          ]
        },
        {
          "id": 910007,
          "a": true,
          "o": [
            "34"
          ]
        },
        {
          "id": 910008,
          "a": true,
          "o": [
            "36"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "grey-retro-runners",
      "name": "Grey Retro Runners",
      "type": "Adem Fashion",
      "price": 139.0,
      "image": "look1-piece3.webp",
      "sizes": [
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46"
      ],
      "variants": [
        {
          "id": 910009,
          "a": true,
          "o": [
            "40"
          ]
        },
        {
          "id": 910010,
          "a": true,
          "o": [
            "41"
          ]
        },
        {
          "id": 910011,
          "a": true,
          "o": [
            "42"
          ]
        },
        {
          "id": 910012,
          "a": true,
          "o": [
            "43"
          ]
        },
        {
          "id": 910013,
          "a": true,
          "o": [
            "44"
          ]
        },
        {
          "id": 910014,
          "a": true,
          "o": [
            "45"
          ]
        },
        {
          "id": 910015,
          "a": true,
          "o": [
            "46"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "heather-grey-sweatshirt",
      "name": "Heather Grey Sweatshirt",
      "type": "Adem Fashion",
      "price": 79.0,
      "image": "look2-piece1.webp",
      "sizes": [
        "S",
        "M",
        "L",
        "XL"
      ],
      "variants": [
        {
          "id": 910016,
          "a": true,
          "o": [
            "S"
          ]
        },
        {
          "id": 910017,
          "a": true,
          "o": [
            "M"
          ]
        },
        {
          "id": 910018,
          "a": true,
          "o": [
            "L"
          ]
        },
        {
          "id": 910019,
          "a": true,
          "o": [
            "XL"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "washed-baggy-jeans",
      "name": "Washed Baggy Jeans",
      "type": "Adem Fashion",
      "price": 95.0,
      "image": "look2-piece2.webp",
      "sizes": [
        "30",
        "32",
        "34",
        "36"
      ],
      "variants": [
        {
          "id": 910020,
          "a": true,
          "o": [
            "30"
          ]
        },
        {
          "id": 910021,
          "a": true,
          "o": [
            "32"
          ]
        },
        {
          "id": 910022,
          "a": true,
          "o": [
            "34"
          ]
        },
        {
          "id": 910023,
          "a": true,
          "o": [
            "36"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "white-court-sneakers",
      "name": "White Court Sneakers",
      "type": "Adem Fashion",
      "price": 109.0,
      "image": "look2-piece3.webp",
      "sizes": [
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46"
      ],
      "variants": [
        {
          "id": 910024,
          "a": true,
          "o": [
            "40"
          ]
        },
        {
          "id": 910025,
          "a": true,
          "o": [
            "41"
          ]
        },
        {
          "id": 910026,
          "a": true,
          "o": [
            "42"
          ]
        },
        {
          "id": 910027,
          "a": true,
          "o": [
            "43"
          ]
        },
        {
          "id": 910028,
          "a": true,
          "o": [
            "44"
          ]
        },
        {
          "id": 910029,
          "a": true,
          "o": [
            "45"
          ]
        },
        {
          "id": 910030,
          "a": true,
          "o": [
            "46"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "rust-rib-knit-sweater",
      "name": "Rust Rib-Knit Sweater",
      "type": "Adem Fashion",
      "price": 119.0,
      "image": "look3-piece1.webp",
      "sizes": [
        "S",
        "M",
        "L",
        "XL"
      ],
      "variants": [
        {
          "id": 910031,
          "a": true,
          "o": [
            "S"
          ]
        },
        {
          "id": 910032,
          "a": true,
          "o": [
            "M"
          ]
        },
        {
          "id": 910033,
          "a": true,
          "o": [
            "L"
          ]
        },
        {
          "id": 910034,
          "a": true,
          "o": [
            "XL"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "washed-grey-wide-jeans",
      "name": "Washed Grey Wide Jeans",
      "type": "Adem Fashion",
      "price": 99.0,
      "image": "look3-piece2.webp",
      "sizes": [
        "30",
        "32",
        "34",
        "36"
      ],
      "variants": [
        {
          "id": 910035,
          "a": true,
          "o": [
            "30"
          ]
        },
        {
          "id": 910036,
          "a": true,
          "o": [
            "32"
          ]
        },
        {
          "id": 910037,
          "a": true,
          "o": [
            "34"
          ]
        },
        {
          "id": 910038,
          "a": true,
          "o": [
            "36"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "black-chunky-shoes",
      "name": "Black Chunky Shoes",
      "type": "Adem Fashion",
      "price": 129.0,
      "image": "look3-piece3.webp",
      "sizes": [
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46"
      ],
      "variants": [
        {
          "id": 910039,
          "a": true,
          "o": [
            "40"
          ]
        },
        {
          "id": 910040,
          "a": true,
          "o": [
            "41"
          ]
        },
        {
          "id": 910041,
          "a": true,
          "o": [
            "42"
          ]
        },
        {
          "id": 910042,
          "a": true,
          "o": [
            "43"
          ]
        },
        {
          "id": 910043,
          "a": true,
          "o": [
            "44"
          ]
        },
        {
          "id": 910044,
          "a": true,
          "o": [
            "45"
          ]
        },
        {
          "id": 910045,
          "a": true,
          "o": [
            "46"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "olive-rib-knit-sweater",
      "name": "Olive Rib-Knit Sweater",
      "type": "Adem Fashion",
      "price": 119.0,
      "image": "look4-piece1.webp",
      "sizes": [
        "S",
        "M",
        "L",
        "XL"
      ],
      "variants": [
        {
          "id": 910046,
          "a": true,
          "o": [
            "S"
          ]
        },
        {
          "id": 910047,
          "a": true,
          "o": [
            "M"
          ]
        },
        {
          "id": 910048,
          "a": true,
          "o": [
            "L"
          ]
        },
        {
          "id": 910049,
          "a": true,
          "o": [
            "XL"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "brown-corduroy-trousers",
      "name": "Brown Corduroy Trousers",
      "type": "Adem Fashion",
      "price": 89.0,
      "image": "look4-piece2.webp",
      "sizes": [
        "30",
        "32",
        "34",
        "36"
      ],
      "variants": [
        {
          "id": 910050,
          "a": true,
          "o": [
            "30"
          ]
        },
        {
          "id": 910051,
          "a": true,
          "o": [
            "32"
          ]
        },
        {
          "id": 910052,
          "a": true,
          "o": [
            "34"
          ]
        },
        {
          "id": 910053,
          "a": true,
          "o": [
            "36"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "tan-hiking-boots",
      "name": "Tan Hiking Boots",
      "type": "Adem Fashion",
      "price": 149.0,
      "image": "look4-piece3.webp",
      "sizes": [
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46"
      ],
      "variants": [
        {
          "id": 910054,
          "a": true,
          "o": [
            "40"
          ]
        },
        {
          "id": 910055,
          "a": true,
          "o": [
            "41"
          ]
        },
        {
          "id": 910056,
          "a": true,
          "o": [
            "42"
          ]
        },
        {
          "id": 910057,
          "a": true,
          "o": [
            "43"
          ]
        },
        {
          "id": 910058,
          "a": true,
          "o": [
            "44"
          ]
        },
        {
          "id": 910059,
          "a": true,
          "o": [
            "45"
          ]
        },
        {
          "id": 910060,
          "a": true,
          "o": [
            "46"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "oversized-white-tee",
      "name": "Oversized White Tee",
      "type": "Adem Fashion",
      "price": 39.0,
      "image": "look5-piece1.webp",
      "sizes": [
        "S",
        "M",
        "L",
        "XL"
      ],
      "variants": [
        {
          "id": 910061,
          "a": true,
          "o": [
            "S"
          ]
        },
        {
          "id": 910062,
          "a": true,
          "o": [
            "M"
          ]
        },
        {
          "id": 910063,
          "a": true,
          "o": [
            "L"
          ]
        },
        {
          "id": 910064,
          "a": true,
          "o": [
            "XL"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "faded-wide-leg-jeans",
      "name": "Faded Wide-Leg Jeans",
      "type": "Adem Fashion",
      "price": 109.0,
      "image": "look5-piece2.webp",
      "sizes": [
        "30",
        "32",
        "34",
        "36"
      ],
      "variants": [
        {
          "id": 910065,
          "a": true,
          "o": [
            "30"
          ]
        },
        {
          "id": 910066,
          "a": true,
          "o": [
            "32"
          ]
        },
        {
          "id": 910067,
          "a": true,
          "o": [
            "34"
          ]
        },
        {
          "id": 910068,
          "a": true,
          "o": [
            "36"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "black-cream-sneakers",
      "name": "Black & Cream Sneakers",
      "type": "Adem Fashion",
      "price": 79.0,
      "image": "look5-piece3.webp",
      "sizes": [
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46"
      ],
      "variants": [
        {
          "id": 910069,
          "a": true,
          "o": [
            "40"
          ]
        },
        {
          "id": 910070,
          "a": true,
          "o": [
            "41"
          ]
        },
        {
          "id": 910071,
          "a": true,
          "o": [
            "42"
          ]
        },
        {
          "id": 910072,
          "a": true,
          "o": [
            "43"
          ]
        },
        {
          "id": 910073,
          "a": true,
          "o": [
            "44"
          ]
        },
        {
          "id": 910074,
          "a": true,
          "o": [
            "45"
          ]
        },
        {
          "id": 910075,
          "a": true,
          "o": [
            "46"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "oversized-black-tee",
      "name": "Oversized Black Tee",
      "type": "Adem Fashion",
      "price": 39.0,
      "image": "look6-piece1.webp",
      "sizes": [
        "S",
        "M",
        "L",
        "XL"
      ],
      "variants": [
        {
          "id": 910076,
          "a": true,
          "o": [
            "S"
          ]
        },
        {
          "id": 910077,
          "a": true,
          "o": [
            "M"
          ]
        },
        {
          "id": 910078,
          "a": true,
          "o": [
            "L"
          ]
        },
        {
          "id": 910079,
          "a": true,
          "o": [
            "XL"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "light-blue-baggy-jeans",
      "name": "Light Blue Baggy Jeans",
      "type": "Adem Fashion",
      "price": 95.0,
      "image": "look6-piece2.webp",
      "sizes": [
        "30",
        "32",
        "34",
        "36"
      ],
      "variants": [
        {
          "id": 910080,
          "a": true,
          "o": [
            "30"
          ]
        },
        {
          "id": 910081,
          "a": true,
          "o": [
            "32"
          ]
        },
        {
          "id": 910082,
          "a": true,
          "o": [
            "34"
          ]
        },
        {
          "id": 910083,
          "a": true,
          "o": [
            "36"
          ]
        }
      ],
      "url": ""
    },
    {
      "id": "white-low-sneakers",
      "name": "White Low Sneakers",
      "type": "Adem Fashion",
      "price": 89.0,
      "image": "look6-piece3.webp",
      "sizes": [
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46"
      ],
      "variants": [
        {
          "id": 910084,
          "a": true,
          "o": [
            "40"
          ]
        },
        {
          "id": 910085,
          "a": true,
          "o": [
            "41"
          ]
        },
        {
          "id": 910086,
          "a": true,
          "o": [
            "42"
          ]
        },
        {
          "id": 910087,
          "a": true,
          "o": [
            "43"
          ]
        },
        {
          "id": 910088,
          "a": true,
          "o": [
            "44"
          ]
        },
        {
          "id": 910089,
          "a": true,
          "o": [
            "45"
          ]
        },
        {
          "id": 910090,
          "a": true,
          "o": [
            "46"
          ]
        }
      ],
      "url": ""
    }
  ]
};

const STORAGE_KEY = 'runway-styling-bag-v4';
const usdFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

/* =========================================================
   Styling Bag
   ========================================================= */

function createStylingBag() {
  if (!CATALOG || !Array.isArray(CATALOG.items)) {
    throw new Error('The product list could not load.');
  }

  const variantMap = new Map();
  for (const item of CATALOG.items) {
    if (
      !item ||
      typeof item.id !== 'string' ||
      typeof item.name !== 'string' ||
      typeof item.price !== 'number' ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      !Array.isArray(item.variants)
    ) {
      throw new Error('The product list is unavailable.');
    }
    for (const v of item.variants) {
      if (
        !v ||
        !Number.isSafeInteger(v.id) ||
        typeof v.a !== 'boolean' ||
        !Array.isArray(v.o) ||
        !v.o.every((x) => typeof x === 'string')
      ) {
        throw new Error('The product list is unavailable.');
      }
      variantMap.set(v.id, { item, variant: v });
    }
  }

  let entries = load();
  let toastTimer = 0;

  const dialog = document.getElementById('bag-dialog');
  const openBtn = document.getElementById('open-bag');
  const closeBtn = document.getElementById('close-bag');
  const itemsEl = document.getElementById('bag-items');
  const totalEl = document.getElementById('bag-total');
  const exportBtn = document.getElementById('export-bag');
  const statusEl = document.getElementById('bag-status');

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const out = [];
      for (const e of parsed) {
        if (
          e &&
          Number.isSafeInteger(e.id) &&
          Number.isSafeInteger(e.quantity) &&
          e.quantity >= 1 &&
          e.quantity <= 20
        ) {
          out.push({ id: e.id, quantity: e.quantity });
          if (out.length >= 50) break;
        }
      }
      return out;
    } catch {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage write errors
    }
  }

  function updateCount() {
    if (window.Bag) return; // bag.js gere le compteur
    const count = entries.reduce((sum, e) => sum + e.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(count);
    });
  }

  function toast(msg) {
    if (!statusEl) return;
    clearTimeout(toastTimer);
    statusEl.textContent = msg;
    statusEl.classList.add('is-on');
    toastTimer = window.setTimeout(() => {
      statusEl.classList.remove('is-on');
    }, 2500);
  }

  function render() {
    if (!itemsEl || !totalEl || !exportBtn) return;
    itemsEl.textContent = '';

    if (entries.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'bag-note';
      empty.textContent = 'Your styling bag is empty. Choose a size beside a piece to save it.';
      itemsEl.appendChild(empty);
      totalEl.textContent = '';
      exportBtn.disabled = true;
      return;
    }

    let subtotal = 0;

    for (const entry of entries) {
      const match = variantMap.get(entry.id);
      if (!match) continue;
      const { item, variant } = match;

      subtotal += item.price * entry.quantity;

      const row = document.createElement('div');
      row.className = 'bag-row';

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name;
      row.appendChild(img);

      const details = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.textContent = item.name;
      details.appendChild(h3);

      const meta = document.createElement('p');
      meta.textContent = `Size ${variant.o.join(' / ')} · Quantity ${entry.quantity} · ${usdFormat.format(item.price)}`;
      details.appendChild(meta);

      if (item.url) {
        const link = document.createElement('a');
        link.href = item.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'View original piece ↗';
        details.appendChild(link);
      }

      row.appendChild(details);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'bag-remove';
      removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
      removeBtn.dataset.bagRemove = String(entry.id);
      removeBtn.textContent = '×';
      row.appendChild(removeBtn);

      itemsEl.appendChild(row);
    }

    totalEl.textContent = `Reference subtotal ${usdFormat.format(subtotal)}`;
    exportBtn.disabled = false;
  }

  function add(items) {
    if (!Array.isArray(items) || items.length === 0) return;
    for (const req of items) {
      const match = variantMap.get(req.id);
      if (!match || !match.variant.a) {
        throw new Error('Please choose an available size.');
      }
    }

    // bag.js est le panier du site : on lui envoie les pieces pour qu'elles apparaissent dans le sac
    if (window.Bag && typeof window.Bag.add === 'function') {
      for (const req of items) {
        const { item, variant } = variantMap.get(req.id);
        const qty = clamp(Number(req.quantity) || 1, 1, 20);
        for (let i = 0; i < qty; i++) {
          window.Bag.add({
            id: variant.id,
            name: item.name,
            price: item.price,
            img: item.image,
            size: variant.o.join(' / '),
          });
        }
      }
      toast(items.length > 1 ? 'Look saved to your bag' : 'Piece saved to your bag');
      return;
    }

    for (const req of items) {
      const qty = clamp(Number(req.quantity) || 1, 1, 20);
      const existing = entries.find((e) => e.id === req.id);
      if (existing) {
        existing.quantity = Math.min(20, existing.quantity + qty);
      } else if (entries.length < 50) {
        entries.push({ id: req.id, quantity: qty });
      }
    }

    save();
    updateCount();
    render();
    toast(items.length > 1 ? 'Look saved to your styling bag' : 'Piece saved to your styling bag');
  }

  if (openBtn && dialog) {
    openBtn.addEventListener('click', () => {
      render();
      if (!dialog.open) dialog.showModal();
    });
  }

  if (closeBtn && dialog) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  if (dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      ) {
        dialog.close();
      }
    });
  }

  if (itemsEl) {
    itemsEl.addEventListener('click', (e) => {
      const btn = e.target instanceof Element ? e.target.closest('[data-bag-remove]') : null;
      if (!btn) return;
      const id = Number(btn.getAttribute('data-bag-remove'));
      entries = entries.filter((item) => item.id !== id);
      save();
      updateCount();
      render();
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      if (entries.length === 0) return;
      const parts = [
        'RUNWAY — STYLING SHORTLIST',
        'Reference prices; no order or payment has been placed.',
        '',
      ];
      for (const entry of entries) {
        const match = variantMap.get(entry.id);
        if (!match) continue;
        parts.push(
          `${match.item.name} · Size ${match.variant.o.join(' / ')} · Quantity ${entry.quantity}\n${match.item.url || ''}`
        );
      }
      const text = parts.join('\n\n');
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'runway-outfit-shortlist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  updateCount();
  return { add };
}

let stylingBag;
try {
  stylingBag = createStylingBag();
} catch (err) {
  console.error(err);
}

/* =========================================================
   <runway-section> Custom Element
   ========================================================= */

const SHEET_TOKENS = [
  '--rw-panel',
  '--rw-text',
  '--rw-muted',
  '--rw-line',
  '--rw-accent',
  '--rw-on-accent',
  '--rw-btn-bg',
  '--rw-btn-fg',
  '--rw-btn-radius',
  '--rw-pill-radius',
  '--rw-bar-r',
  '--rw-thumb-radius',
  '--rw-pt-size',
  '--rw-price',
  '--rw-opt',
  '--rw-ease',
  '--rw-ease-sheet',
  '--rw-ease-spring',
];

class RunwaySection extends HTMLElement {
  connectedCallback() {
    this.classList.add('rw--js');

    this._mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    this._reduced = this._mqReduced.matches;

    this._stage = this.querySelector('[data-rw-stage]');
    this._actorsEl = this.querySelector('[data-rw-actors]');
    this._heroesEl = this.querySelector('[data-rw-heroes]');
    this._cursorEl = this.querySelector('[data-rw-cursor]');
    this._liveEl = this.querySelector('[data-rw-live]');
    this._piecesEl = this.querySelector('[data-rw-pieces]');
    this._panelEl = this.querySelector('.rw__panel');
    this._lb = this.querySelector('[data-rw-lb]');
    this._lbStage = this.querySelector('[data-rw-lb-stage]');
    this._lbKicker = this.querySelector('[data-rw-lb-kicker]');
    this._lbName = this.querySelector('[data-rw-lb-name]');
    this._autoBtn = this.querySelector('[data-rw-auto]');

    this._heroes = [...this.querySelectorAll('[data-rw-hero]')];
    this._ticks = [...this.querySelectorAll('[data-rw-tick]')];
    this._panels = [...this.querySelectorAll('[data-rw-panel]')];

    this._n = this._heroes.length; // 6
    this._N = this._n * Math.ceil(8 / this._n); // 12
    this._K = 95;
    this._C = 2 * Math.sqrt(this._K);

    this._index = 0;
    this._target = 0;
    this._startOff = this._reduced ? 0 : 1.15;
    this._cur = -this._startOff;
    this._vel = 0;
    this._still = false;
    this._mode = window.innerWidth <= 749 ? (this.dataset.mstyle || 'classic') : (this.dataset.style || 'ring');
    this._mobile = window.innerWidth <= 749;

    this._W = 0;
    this._H = 0;
    this._fs = 1.08;
    this._unit = 200;
    this._latchedVh = window.innerHeight;
    this._lastWinW = window.innerWidth;

    this._playing = false;
    this._engaged = false;
    this._visible = true;
    this._dragging = false;
    this._panelHover = false;
    this._zoomed = false;

    this._raf = 0;
    this._lastTime = 0;
    this._autoTimer = 0;
    this._resizeTimer = 0;
    this._lbClearTimer = 0;
    this._wheelLock = 0;
    this._wheelAcc = 0;
    this._suppressClickUntil = 0;
    this._sheetHost = null;
    this._openSheetPicker = null;
    this._cursorRaf = 0;

    this._setupClones();
    this._setupImages();
    this._setupPickers();
    this._setupCursor();
    this._bindEvents();

    this._measure();
    this._setIndex(0, true);
    this._renderAll();
    this._kick();
    this._setupReveal();

    if (
      this.dataset.autoplay === 'true' &&
      !this._reduced &&
      !(window.Shopify && window.Shopify.designMode)
    ) {
      this._play(true);
    }
  }

  disconnectedCallback() {
    cancelAnimationFrame(this._raf);
    cancelAnimationFrame(this._cursorRaf);
    clearTimeout(this._autoTimer);
    clearTimeout(this._resizeTimer);
    clearTimeout(this._lbClearTimer);
    if (this._ioVisible) this._ioVisible.disconnect();
    if (this._ioReveal) this._ioReveal.disconnect();
    if (this._roStage) this._roStage.disconnect();

    window.removeEventListener('resize', this._onWinResize);
    document.removeEventListener('visibilitychange', this._onDocVis);
    document.removeEventListener('keydown', this._onDocKey);
    this._dockAllSheets();
  }

  _setupClones() {
    const originals = [...this._actorsEl.querySelectorAll('[data-rw-model]')];
    for (let a = this._n; a < this._N; a++) {
      const src = originals[a % this._n];
      const clone = src.cloneNode(true);
      clone.setAttribute('data-rw-clone', '');
      clone.dataset.index = String(a);
      const hit = clone.querySelector('[data-rw-go]');
      if (hit) hit.dataset.rwGo = String(a);
      const img = clone.querySelector('[data-model-image]');
      if (img) img.loading = 'lazy';
      this._actorsEl.appendChild(clone);
    }

    this._bodies = [...this._actorsEl.querySelectorAll('[data-rw-model]')].map((el, a) => ({
      a,
      look: a % this._n,
      el,
      hit: el.querySelector('[data-rw-go]'),
      img: el.querySelector('[data-model-image]'),
      w: el.offsetWidth || 300,
      x: a + this._startOff,
      g: a + this._startOff,
      v: 0,
      trip: false,
      from: a + this._startOff,
      prevGoal: a,
      lastBlur: '',
    }));
  }

  _decodeImage(img) {
    if (!img) return;
    const mark = () => img.classList.add('is-decoded');
    const tryDecode = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(mark, () => {
          if (img.naturalWidth) mark();
        });
      } else if (img.naturalWidth) {
        mark();
      }
    };
    if (img.complete) {
      tryDecode();
    } else {
      img.addEventListener('load', tryDecode, { once: true });
    }
  }

  _setupImages() {
    this.querySelectorAll('[data-model-image]').forEach((img) => this._decodeImage(img));

    this._heroes.forEach((hero, lookIdx) => {
      const url = hero.dataset.probe;
      if (!url) return;
      const probe = new Image();
      probe.crossOrigin = 'anonymous';
      probe.onload = () => {
        try {
          const w = 48;
          const h = Math.max(1, Math.round((w * probe.naturalHeight) / probe.naturalWidth));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;
          ctx.drawImage(probe, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h).data;
          let lastRow = h - 1;
          let found = false;
          for (let y = h - 1; y >= 0; y--) {
            for (let x = 0; x < w; x++) {
              if (data[(y * w + x) * 4 + 3] > 40) {
                lastRow = y;
                found = true;
                break;
              }
            }
            if (found) break;
          }
          if (!found) return;
          const foot = clamp((h - 1 - lastRow) / h, 0, 0.4);
          const val = foot.toFixed(4);
          const heroArt = hero.querySelector('.rw__art');
          if (heroArt) heroArt.style.setProperty('--rw-foot', val);
          for (const b of this._bodies) {
            if (b.look === lookIdx) {
              const art = b.el.querySelector('.rw__art');
              if (art) art.style.setProperty('--rw-foot', val);
            }
          }
        } catch {
          // Tainted canvas keeps offset 0
        }
      };
      probe.src = url;
    });
  }

  _setupPickers() {
    this.querySelectorAll('.rw__item').forEach((card) => {
      const picker = card.querySelector('[data-rw-picker]');
      if (!picker) return;
      this._syncPicker(card, picker, true);
    });
  }

  _syncPicker(card, picker, initial = false) {
    const varScript = picker.querySelector('[data-rw-variants]');
    if (!varScript) return;
    let variants = [];
    try {
      variants = JSON.parse(varScript.textContent || '[]');
    } catch {
      variants = [];
    }

    const checked = picker.querySelector('input[data-rw-option]:checked');
    const selectedVal = checked ? checked.value : '';
    const match = variants.find((v) => v.o && v.o[0] === selectedVal && v.a) || null;

    picker.querySelectorAll('.rw__pill').forEach((pill) => {
      const input = pill.querySelector('input');
      const val = input ? input.value : '';
      const avail = variants.some((v) => v.a && v.o && v.o[0] === val);
      pill.classList.toggle('is-unavailable', !avail);
    });

    const confirmBtn = picker.querySelector('[data-rw-confirm]');
    const confirmLabel = picker.querySelector('[data-rw-confirm-label]');
    const anyAvailable = variants.some((v) => v.a);

    if (confirmBtn && confirmLabel) {
      if (match) {
        confirmBtn.disabled = false;
        confirmLabel.textContent = confirmLabel.dataset.add || 'Add to bag';
      } else {
        confirmBtn.disabled = true;
        confirmLabel.textContent = this.dataset.msgSoldout || 'Sold out';
      }
    }

    card.dataset.soldout = anyAvailable ? '' : '1';
    card.dataset.selected = match ? String(match.id) : '';
    if (!initial) {
      card.dataset.touched = '1';
    }
  }

  _setupCursor() {
    if (!this._cursorEl) return;
    const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fineHover) {
      this._cursorEl.remove();
      this._cursorEl = null;
      return;
    }

    this.classList.add('rw--cursor');
    const cursorEl = this._cursorEl;
    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;
    let inside = false;

    const tick = () => {
      const k = this._reduced ? 1 : 0.18;
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        this._cursorRaf = requestAnimationFrame(tick);
      } else {
        cx = tx;
        cy = ty;
        cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
        this._cursorRaf = 0;
      }
    };

    this._stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = this._stage.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;

      if (!inside) {
        inside = true;
        cx = tx;
        cy = ty;
        cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
        cursorEl.classList.add('is-on');
      }

      const target = e.target instanceof Element ? e.target : null;
      const isZoom = !this._dragging && !!(target && target.closest('.rw__hero.is-on .rw__zoom'));
      const isLink = !this._dragging && !!(target && target.closest('.rw__pin, .rw__hit'));

      cursorEl.classList.toggle('is-view', isZoom && !isLink);
      cursorEl.classList.toggle('is-link', isLink);

      if (!this._cursorRaf) {
        this._cursorRaf = requestAnimationFrame(tick);
      }
    });

    this._stage.addEventListener('pointerleave', () => {
      inside = false;
      cursorEl.classList.remove('is-on', 'is-link', 'is-view');
    });
  }

  _bindEvents() {
    this._onWinResize = () => {
      clearTimeout(this._resizeTimer);
      this._resizeTimer = window.setTimeout(() => this._measure(), 120);
    };
    window.addEventListener('resize', this._onWinResize);

    if (typeof ResizeObserver !== 'undefined') {
      this._roStage = new ResizeObserver(() => this._measure());
      this._roStage.observe(this._stage);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this._ioVisible = new IntersectionObserver(
        (entries) => {
          this._visible = entries.some((en) => en.isIntersecting);
          if (this._visible) this._kick();
        },
        { threshold: 0 }
      );
      this._ioVisible.observe(this);
    }

    this._onDocVis = () => {
      if (!document.hidden && this._visible) {
        this._lastTime = 0;
        this._kick();
        if (this._playing) this._restartBar();
      }
    };
    document.addEventListener('visibilitychange', this._onDocVis);

    this._onDocKey = (e) => {
      if (e.key !== 'Escape') return;
      if (this._openSheetPicker) {
        const card = this._openSheetPicker._originCard;
        this._closePicker(card, true);
      } else if (this._zoomed) {
        this._closeZoom();
      }
    };
    document.addEventListener('keydown', this._onDocKey);

    this._stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.prev();
      }
    });

    this._stage.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        const now = performance.now();
        if (now < this._wheelLock) return;
        this._wheelAcc += e.deltaX;
        if (Math.abs(this._wheelAcc) > 45) {
          if (this._wheelAcc > 0) this.next();
          else this.prev();
          this._wheelAcc = 0;
          this._wheelLock = now + 520;
        }
      },
      { passive: false }
    );

    this._bindDrag();

    // Capture click suppressor after drag
    this.addEventListener(
      'click',
      (e) => {
        if (performance.now() < this._suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );

    // Delegated click handler
    this.addEventListener('click', (e) => this._handleClick(e));

    // Panel option changes & engagement & hover pause
    if (this._panelEl) {
      this._panelEl.addEventListener('change', (e) => {
        const target = e.target instanceof Element ? e.target : null;
        if (!target) return;
        this._engage();
        const card = target.closest('.rw__item');
        const picker = target.closest('[data-rw-picker]');
        if (card && picker) this._syncPicker(card, picker, false);
      });

      this._panelEl.addEventListener('click', (e) => {
        const target = e.target instanceof Element ? e.target : null;
        if (target && target.closest('button, a, input, select, label')) {
          this._engage();
        }
      });

      this._panelEl.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') this._panelHover = true;
      });

      this._panelEl.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') {
          this._panelHover = false;
          if (this._playing) this._restartBar();
        }
      });

      this._panelEl.addEventListener('pointerover', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target instanceof Element ? e.target.closest('.rw__item') : null;
        if (card) this._hot(Number(card.dataset.rwCard), false);
      });

      this._panelEl.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target instanceof Element ? e.target.closest('.rw__item') : null;
        if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
          this._clearHot();
        }
      });
    }
  }

  _bindDrag() {
    let down = false;
    let pointerId = -1;
    let startX = 0;
    let startY = 0;
    let startT = 0;
    let abandoned = false;
    let samples = [];

    this._stage.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true;
      abandoned = false;
      this._dragging = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startT = this._target;
      samples = [{ x: e.clientX, time: performance.now() }];
    });

    this._stage.addEventListener('pointermove', (e) => {
      if (!down || abandoned || e.pointerId !== pointerId) return;
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        finish(e);
        return;
      }

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!this._dragging) {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
          abandoned = true;
          down = false;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          this._dragging = true;
          this.classList.add('is-dragging');
          this._setStill(false);
          try {
            this._stage.setPointerCapture(pointerId);
          } catch {
            // Ignore capture errors
          }
        } else {
          return;
        }
      }

      const now = performance.now();
      samples.push({ x: e.clientX, time: now });
      if (samples.length > 6) samples.shift();

      this._target = startT - dx / this._unit;
      if (this._reduced) {
        this._cur = this._target;
      }
      this._kick();
    });

    const finish = (e) => {
      if (!down || e.pointerId !== pointerId) return;
      down = false;
      if (!this._dragging) return;

      this._dragging = false;
      this.classList.remove('is-dragging');
      this._suppressClickUntil = performance.now() + 60;

      try {
        if (this._stage.hasPointerCapture(pointerId)) {
          this._stage.releasePointerCapture(pointerId);
        }
      } catch {
        // Ignore capture release errors
      }

      const dx = e.clientX - startX;
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = last && first ? last.time - first.time : 0;
      const vx = dt > 0 ? (last.x - first.x) / dt : 0;
      const sign = -1;
      const from = Math.round(startT);

      if (this._mobile) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
          this._moveTo(from + sign * (dx > 0 ? 1 : -1));
        } else {
          this._moveTo(from);
        }
      } else {
        let i = Math.round(this._target + (sign * vx * 160) / this._unit);
        if (i === from && Math.abs(vx) > 0.3) {
          i = from + sign * (vx > 0 ? 1 : -1);
        }
        i = clamp(i, from - 2, from + 2);
        this._moveTo(i);
      }
    };

    this._stage.addEventListener('pointerup', finish);
    this._stage.addEventListener('pointercancel', finish);
  }

  _handleClick(e) {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    // 1. pick-close
    if (target.closest('[data-rw-pick-close]')) {
      const picker = target.closest('[data-rw-picker]');
      const card = (picker && picker._originCard) || target.closest('.rw__item');
      if (card) this._closePicker(card, true);
      return;
    }

    // 2. popup close button
    if (target.closest('[data-rw-zoom-close]')) {
      this._closeZoom();
      return;
    }

    // 3. click on popup backdrop or popup stage beside the model
    if (this._zoomed && target.closest('[data-rw-lb]') && !target.closest('.rw__lb-model') && !target.closest('.rw__lb-top')) {
      this._closeZoom();
      return;
    }

    // 4. [data-rw-zoom] opens the popup
    if (target.closest('[data-rw-zoom]')) {
      this._openZoom();
      return;
    }

    // 5. next
    if (target.closest('[data-rw-next]')) {
      this.next();
      return;
    }

    // 6. prev
    if (target.closest('[data-rw-prev]')) {
      this.prev();
      return;
    }

    // 7. tick
    const tickBtn = target.closest('[data-rw-tick]');
    if (tickBtn) {
      this.go(Number(tickBtn.dataset.rwTick));
      return;
    }

    // 8. autoplay toggle
    if (target.closest('[data-rw-auto]')) {
      if (!this._playing) {
        this._engaged = false;
        this._play(true);
      } else {
        this._play(false);
      }
      return;
    }

    // 9. pin
    const pinBtn = target.closest('[data-rw-pin]');
    if (pinBtn) {
      this._engage();
      this._hot(Number(pinBtn.dataset.rwPin), true);
      return;
    }

    // 10. queue body [data-rw-go]
    const goBtn = target.closest('[data-rw-go]');
    if (goBtn) {
      const a = Number(goBtn.dataset.rwGo);
      const base = Math.round(this._target);
      let k = (((a - base) % this._N) + this._N) % this._N;
      if (k > this._N / 2) k -= this._N;
      if (k === 0) {
        this._openZoom();
      } else if (Math.abs(k) < 6) {
        this._moveTo(base + k);
      }
      return;
    }

    // 11. size confirm
    const confirmBtn = target.closest('[data-rw-confirm]');
    if (confirmBtn) {
      const picker = confirmBtn.closest('[data-rw-picker]');
      const card = (picker && picker._originCard) || confirmBtn.closest('.rw__item');
      if (card) this._confirmCard(card);
      return;
    }

    // 12. plus button
    const addBtn = target.closest('[data-rw-add]');
    if (addBtn) {
      const card = addBtn.closest('.rw__item');
      if (!card || card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
      if (card.classList.contains('is-picking')) {
        this._closePicker(card, false);
      } else {
        this._openPicker(card);
      }
      return;
    }

    // 13. add full look
    const allBtn = target.closest('[data-rw-all]');
    if (allBtn) {
      const panel = allBtn.closest('[data-rw-panel]');
      if (panel) this._addAll(panel);
    }
  }

  _setupReveal() {
    if (this._reduced) {
      this.classList.add('is-revealed');
      return;
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this._ioReveal = new IntersectionObserver(
        (entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            this._ioReveal.disconnect();
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                this.classList.add('is-revealed');
              });
            });
          }
        },
        { threshold: 0, rootMargin: '0px 0px -22% 0px' }
      );
      this._ioReveal.observe(this);
    } else {
      this.classList.add('is-revealed');
    }
  }

  _measure() {
    const mobile = window.innerWidth <= 749;
    if (this._mobile && !mobile) {
      this._dockAllSheets();
    }
    this._mobile = mobile;
    this._mode = mobile ? (this.dataset.mstyle || 'classic') : (this.dataset.style || 'ring');

    if (window.innerWidth !== this._lastWinW || Math.abs(window.innerHeight - this._latchedVh) >= 160) {
      this._latchedVh = window.innerHeight;
      this._lastWinW = window.innerWidth;
    }

    let frameH;
    if (mobile) {
      const pct = clamp(Number(this.dataset.mheightVh) || 109, 50, 120);
      frameH = Math.round((this._latchedVh * pct) / 100);
    } else {
      let headerH = 0;
      document
        .querySelectorAll('.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar')
        .forEach((el) => {
          if (!el.contains(this) && el.offsetParent !== null) {
            headerH += el.getBoundingClientRect().height;
          }
        });
      frameH = Math.max(380, window.innerHeight - headerH);
    }
    this.style.setProperty('--rw-frame-h', frameH + 'px');

    const rect = this._stage.getBoundingClientRect();
    this._W = rect.width;
    this._H = rect.height;

    this._fs = this._mode === 'ring' ? 1.08 : 1;
    this.style.setProperty('--rw-fs', String(this._fs));

    let modelH;
    if (this._mode === 'ring') {
      modelH = Math.max(200, Math.round((this._H - 34 - 18) / 1.08));
      this._unit = Math.max(mobile ? 90 : 120, 0.3 * this._W);
    } else {
      modelH = Math.max(200, Math.round(this._H - (mobile ? 24 : 36) - 18));
      this._unit = mobile
        ? Math.max(90, this._W * 0.32 * 1.6)
        : Math.max(120, this._W * 0.125 * 1.6);
    }
    this._stage.style.setProperty('--rw-model-h', modelH + 'px');

    const hx = this._mode === 'ring' ? 0.5 * this._W : mobile ? 0.3 * this._W : 0.4 * this._W;
    const hy = this._mode === 'ring' ? 34 : mobile ? 22 : 36;
    this._stage.style.setProperty('--rw-hx', hx + 'px');
    this._stage.style.setProperty('--rw-hy', hy + 'px');
    this.style.setProperty('--rw-ax', (this._W > 0 ? (hx / this._W) * 100 : 40).toFixed(2) + '%');

    if (this._bodies) {
      for (const s of this._bodies) {
        s.w = s.el.offsetWidth || Math.round(modelH * 0.5625);
      }
    }

    if (this._zoomed && this._lbStage) {
      const wrap = this._lbStage.querySelector('.rw__lb-model');
      if (wrap) {
        const lr = this._lbStage.getBoundingClientRect();
        const lh = Math.max(160, Math.min(lr.height, lr.width / 0.5625));
        wrap.style.setProperty('--rw-model-h', Math.round(lh) + 'px');
        const limg = wrap.querySelector('[data-model-image]');
        if (limg) limg.sizes = Math.round(lh * 0.5625) + 'px';
      }
    }

    this._renderAll();
  }

  _setStill(val) {
    if (this._still === val) return;
    this._still = val;
    this.classList.toggle('rw--still', val);
  }

  _setIndex(i, silent = false) {
    const idx = ((i % this._n) + this._n) % this._n;
    this._index = idx;
    this._kick();

    // Update queue body accessibility
    const base = Math.round(this._target);
    for (const s of this._bodies) {
      let rank = (((s.a - base) % this._N) + this._N) % this._N;
      if (this._mode === 'ring' && rank > this._N / 2) rank -= this._N;
      const reachable =
        this._mode === 'ring' ? rank !== 0 && Math.abs(rank) <= 2 : rank !== 0 && rank <= 3;
      if (reachable) {
        s.el.removeAttribute('aria-hidden');
        if (s.hit) s.hit.tabIndex = 0;
      } else {
        s.el.setAttribute('aria-hidden', 'true');
        if (s.hit) s.hit.tabIndex = -1;
      }
    }

    this.style.setProperty('--rw-progress', ((idx + 1) / this._n).toFixed(3));

    if (silent) return;

    if (this._zoomed) this._closeZoom(true);
    if (this._mobile && this._openSheetPicker) {
      this._closePicker(this._openSheetPicker._originCard, false);
    }

    this._heroes.forEach((hero, j) => {
      const isNew = j === idx;
      const wasOn = hero.classList.contains('is-on');
      hero.classList.toggle('is-on', isNew);
      hero.classList.toggle('was', !isNew && wasOn);
      if (isNew) {
        hero.removeAttribute('aria-hidden');
      } else {
        hero.setAttribute('aria-hidden', 'true');
      }
      const zBtn = hero.querySelector('[data-rw-zoom]');
      if (zBtn) zBtn.tabIndex = isNew ? 0 : -1;
    });

    if (!this._reduced) {
      this._stage.classList.remove('is-sweep');
      void this._stage.offsetWidth;
      this._stage.classList.add('is-sweep');
    }

    const activeHero = this._heroes[idx];
    if (this._liveEl && activeHero) {
      this._liveEl.textContent = activeHero.dataset.label || '';
    }

    this._ticks.forEach((tick, j) => {
      tick.setAttribute('aria-current', j === idx ? 'true' : 'false');
      tick.classList.toggle('is-past', j < idx);
    });

    this._panels.forEach((panel, j) => {
      panel.hidden = j !== idx;
      panel.classList.remove('is-in');
    });
    const activePanel = this._panels[idx];
    if (activePanel) {
      void activePanel.offsetWidth;
      activePanel.classList.add('is-in');
      const tpl = activePanel.querySelector('template[data-rw-pieces-text]');
      if (this._piecesEl && tpl) {
        this._piecesEl.textContent = tpl.content.textContent || tpl.innerHTML;
        this._piecesEl.classList.remove('is-swap');
        void this._piecesEl.offsetWidth;
        this._piecesEl.classList.add('is-swap');
      }
    }

    this._clearHot();
    if (this._playing) this._restartBar();
  }

  next() {
    this._moveTo(Math.round(this._target) + 1);
  }

  prev() {
    this._moveTo(Math.round(this._target) - 1);
  }

  go(i) {
    let d = (((i - this._index) % this._n) + this._n) % this._n;
    if (d > this._n / 2) d -= this._n;
    this._moveTo(Math.round(this._target) + d);
  }

  _moveTo(T) {
    this._target = T;
    if (this._reduced) {
      this._cur = T;
      this._vel = 0;
    } else {
      this._setStill(false);
    }
    this._setIndex(T, false);
    this._kick();
  }

  _play(on) {
    this._playing = on;
    this.classList.toggle('is-playing', on);
    if (this._autoBtn) {
      this._autoBtn.classList.toggle('is-playing', on);
      this._autoBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    this._restartBar();
  }

  _restartBar() {
    clearTimeout(this._autoTimer);
    this._ticks.forEach((t) => t.classList.remove('is-run'));
    if (!this._playing) return;
    void this.offsetWidth;
    const currentTick = this._ticks[this._index];
    if (currentTick) currentTick.classList.add('is-run');
    const speed = Number(this.dataset.speed) || 5000;
    this._autoTimer = window.setTimeout(() => {
      if (
        this._playing &&
        this._visible &&
        !this._dragging &&
        !document.hidden &&
        !this._panelHover &&
        !this._zoomed &&
        !this._engaged
      ) {
        this.next();
      } else {
        this._restartBar();
      }
    }, speed);
  }

  _engage() {
    this._engaged = true;
    this._play(false);
  }

  _kick() {
    if (!this._visible || document.hidden || this._raf) return;
    this._lastTime = 0;
    this._raf = requestAnimationFrame((now) => this._step(now));
  }

  _step(now) {
    this._raf = 0;
    if (!this._visible || document.hidden) return;

    const dt = this._lastTime ? Math.min(0.034, (now - this._lastTime) / 1000) : 1 / 60;
    this._lastTime = now;

    let settled = true;

    if (this._mode === 'ring') {
      if (this._reduced) {
        this._cur = this._target;
        this._vel = 0;
      } else {
        const h = dt / 3;
        for (let step = 0; step < 3; step++) {
          const acc = -this._K * (this._cur - this._target) - this._C * this._vel;
          this._vel += acc * h;
          this._cur += this._vel * h;
        }
        if (Math.abs(this._cur - this._target) <= 0.0005 && Math.abs(this._vel) <= 0.0005) {
          this._cur = this._target;
          this._vel = 0;
        } else {
          settled = false;
        }
      }
    } else {
      for (const s of this._bodies) {
        const goal = (((s.a - this._target) % this._N) + this._N) % this._N;
        if (this._reduced) {
          s.x = goal;
          s.g = goal;
          s.v = 0;
          s.trip = false;
          s.prevGoal = goal;
        } else {
          if (Math.abs(goal - s.prevGoal) > this._N / 2) {
            s.trip = true;
            s.from = s.x;
          }
          s.prevGoal = goal;

          const tau = this._dragging ? 0.016 : s.trip ? 0.1 : 0.03 + 0.04 * Math.min(goal, 4);
          s.g += (goal - s.g) * (1 - Math.exp(-dt / tau));

          const h = dt / 3;
          for (let step = 0; step < 3; step++) {
            const acc = -this._K * (s.x - s.g) - this._C * s.v;
            s.v += acc * h;
            s.x += s.v * h;
          }

          if (s.trip && Math.abs(s.x - goal) < 0.02) {
            s.trip = false;
          }

          if (
            Math.abs(s.x - goal) <= 0.0006 &&
            Math.abs(s.v) <= 0.0006 &&
            Math.abs(s.g - goal) <= 0.0006
          ) {
            s.x = goal;
            s.g = goal;
            s.v = 0;
            s.trip = false;
          } else {
            settled = false;
          }
        }
      }
    }

    if (settled && !this._dragging) {
      this._setStill(true);
      this._renderAll();
    } else {
      this._setStill(false);
      this._renderAll();
      this._raf = requestAnimationFrame((t) => this._step(t));
    }
  }

  _put(s, x, bottom, scale, opacity, blur, z) {
    const halfW = (s.w * scale) / 2;
    if (x + halfW < -4 || x - halfW > this._W + 4) {
      opacity = 0;
    }
    s.el.style.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
    s.el.style.opacity = opacity.toFixed(3);
    s.el.style.zIndex = String(z);
    s.el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
    s.el.style.pointerEvents = opacity < 0.5 ? 'none' : '';
    const b = Math.round(blur * 10) / 10;
    const bStr = b > 0.05 ? `blur(${b}px)` : '';
    if (bStr !== s.lastBlur) {
      s.lastBlur = bStr;
      s.el.style.filter = bStr;
    }
  }

  _renderAll() {
    if (!this._bodies || this._W <= 0 || this._H <= 0) return;
    const blurEnabled = this.dataset.blur !== 'false';
    const W = this._W;
    const H = this._H;

    if (this._mode === 'ring') {
      const cx = 0.5 * W;
      const R = (this._mobile ? 0.72 : 0.62) * W;
      const P = (this._mobile ? 1.9 : 1.65) * W;
      const floor = H - 34;
      const horizon = 0.36 * H;
      const step = (2 * Math.PI) / this._N;

      for (const s of this._bodies) {
        let phi = ((s.a - this._cur) * step) % (Math.PI * 2);
        if (phi <= -Math.PI) phi += Math.PI * 2;
        if (phi > Math.PI) phi -= Math.PI * 2;

        const zDepth = R * (1 - Math.cos(phi));
        const persp = P / (P + zDepth);
        const sl = Math.abs(phi) / step;
        const scale = persp * (1 + (this._fs - 1) * clamp(1 - sl, 0, 1));
        const x = cx + R * Math.sin(phi) * persp;
        const feet = horizon + (floor - horizon) * persp;
        const bottom = H - feet;
        const blur = blurEnabled ? (sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5)) : 0;
        let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
        if (this._still && sl < 0.02) opacity = 0;
        const z = Math.round(scale * 1000);
        this._put(s, x, bottom, scale, opacity, blur, z);
      }
    } else {
      const ax = this._mobile ? 0.3 : 0.4;
      const ay = this._mobile ? 22 : 36;
      const sx = this._mobile ? 0.32 : 0.125;
      const sy = this._mobile ? 22 : 58;
      const sr = 0.76;
      const ex = this._mobile ? 0.55 : 0.38;
      const d = this._mobile ? 4 : 5;

      for (const s of this._bodies) {
        const goal = (((s.a - this._target) % this._N) + this._N) % this._N;
        let k = s.x;
        let e = -1;

        if (s.trip) {
          const denom = Math.abs(goal - s.from);
          const u = denom > 1e-6 ? Math.abs(s.x - s.from) / denom : 1;
          if (goal > s.from) {
            if (u < 0.5) e = 2 * u * 1.4;
            else k = goal + 2 * (1 - u);
          } else {
            if (u < 0.5) k = s.from + 2 * u;
            else e = 2 * (1 - u) * 1.4;
          }
        } else if (k < 0) {
          e = Math.min(-k, 1.4);
        }

        if (e >= 0) {
          const x = W * (ax - ex * e);
          const bottom = ay - 22 * e;
          const scale = 1 + 0.14 * e;
          const opacity = Math.max(0, 1 - 1.05 * e);
          const blur = blurEnabled ? 4 * Math.min(e, 1) : 0;
          this._put(s, x, bottom, scale, opacity, blur, 1100);
        } else {
          const x = W * (ax + sx * k);
          const bottom = ay + sy * k;
          const scale = Math.pow(sr, k);
          let opacity =
            k <= d - 1 ? 1 - 0.13 * k : Math.max(0, (1 - 0.13 * (d - 1)) * (d - k));
          if (this._still && Math.abs(k) < 0.02) opacity = 0;
          const blur = blurEnabled ? Math.min(0.9 * k, 3.2) : 0;
          const z = 1000 - Math.round(10 * k);
          this._put(s, x, bottom, scale, opacity, blur, z);
        }
      }
    }
  }

  /* =========================================================
     Pins & Hot Linking
     ========================================================= */

  _clearHot() {
    this.querySelectorAll('.rw__pin.is-hot, .rw__item.is-hot').forEach((el) => {
      el.classList.remove('is-hot');
    });
  }

  _hot(n, scroll = false) {
    this._clearHot();
    const scope = this._zoomed ? this._lb : this._heroes[this._index];
    if (scope) {
      const pin = scope.querySelector(`[data-rw-pin="${n}"]`);
      if (pin) pin.classList.add('is-hot');
    }
    const panel = this._panels[this._index];
    const card = panel ? panel.querySelector(`[data-rw-card="${n}"]`) : null;
    if (!card) return;
    card.classList.add('is-hot');

    if (!scroll) return;
    const list = card.closest('.rw__items');
    if (!list) return;
    const behavior = this._reduced ? 'auto' : 'smooth';

    if (list.scrollWidth > list.clientWidth + 2) {
      const left =
        list.scrollLeft + card.getBoundingClientRect().left - list.getBoundingClientRect().left - 20;
      list.scrollTo({ left, behavior });
    } else if (list.scrollHeight > list.clientHeight + 2) {
      list.scrollTo({ top: card.offsetTop - list.offsetTop - 12, behavior });
    } else {
      const r = card.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight - 140) {
        window.scrollBy({ top: r.top - 0.3 * window.innerHeight, behavior });
      }
    }
  }

  /* =========================================================
     View Look Lightbox Popup
     ========================================================= */

  _openZoom() {
    if (this._zoomed || !this._lb || !this._lbStage) return;
    const hero = this._heroes[this._index];
    if (!hero) return;

    this._engage();
    this._clearHot();
    clearTimeout(this._lbClearTimer);

    const srcFig = hero.querySelector('.rw__figure');
    const srcShadow = hero.querySelector('.rw__shadow');
    const aRect = srcFig ? srcFig.getBoundingClientRect() : null;

    const wrap = document.createElement('div');
    wrap.className = 'rw__lb-model';
    if (srcShadow) wrap.appendChild(srcShadow.cloneNode(true));
    if (srcFig) {
      const figClone = srcFig.cloneNode(true);
      const zoomBtn = figClone.querySelector('[data-rw-zoom]');
      if (zoomBtn) zoomBtn.remove();
      figClone.querySelectorAll('.rw__pin').forEach((p) => {
        p.tabIndex = 0;
      });
      const img = figClone.querySelector('[data-model-image]');
      if (img) {
        img.loading = 'eager';
        img.decoding = 'async';
        this._decodeImage(img);
      }
      wrap.appendChild(figClone);
    }

    this._lbStage.textContent = '';
    this._lbStage.appendChild(wrap);

    const lr = this._lbStage.getBoundingClientRect();
    const h = Math.max(160, Math.min(lr.height, lr.width / 0.5625));
    wrap.style.setProperty('--rw-model-h', Math.round(h) + 'px');
    const lbImg = wrap.querySelector('[data-model-image]');
    if (lbImg) lbImg.sizes = Math.round(h * 0.5625) + 'px';

    if (this._lbKicker) {
      const word = this._lb.dataset.word || 'Look';
      this._lbKicker.textContent = `${word} ${String(this._index + 1).padStart(2, '0')}`;
    }
    if (this._lbName) {
      this._lbName.textContent = hero.dataset.name || '';
    }

    if (!this._reduced && aRect && aRect.height > 0) {
      const lbFig = wrap.querySelector('.rw__figure');
      const bRect = lbFig ? lbFig.getBoundingClientRect() : null;
      if (bRect && bRect.height > 0) {
        wrap.style.transition = 'none';
        wrap.style.transformOrigin = '0 100%';
        wrap.style.transform = `translate3d(${aRect.left - bRect.left}px, ${aRect.bottom - bRect.bottom}px, 0) scale(${aRect.height / bRect.height})`;
        void wrap.offsetWidth;
        wrap.style.transition = '';
        wrap.style.transform = '';
      }
    }

    this._zoomed = true;
    this.classList.add('rw--zoom');
    this._lb.setAttribute('aria-hidden', 'false');

    const closeBtn = this._lb.querySelector('[data-rw-zoom-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  _closeZoom(instant = false) {
    if (!this._zoomed || !this._lb || !this._lbStage) return;
    this._zoomed = false;

    const wrap = this._lbStage.querySelector('.rw__lb-model');
    const hero = this._heroes[this._index];

    if (!this._reduced && !instant && wrap && hero) {
      const srcFig = hero.querySelector('.rw__figure');
      const lbFig = wrap.querySelector('.rw__figure');
      if (srcFig && lbFig) {
        const aRect = srcFig.getBoundingClientRect();
        const bRect = lbFig.getBoundingClientRect();
        if (bRect.height > 0) {
          wrap.style.transformOrigin = '0 100%';
          wrap.style.transform = `translate3d(${aRect.left - bRect.left}px, ${aRect.bottom - bRect.bottom}px, 0) scale(${aRect.height / bRect.height})`;
        }
      }
    }

    const hadFocus = this._lb.contains(document.activeElement);
    this.classList.remove('rw--zoom');
    this._lb.setAttribute('aria-hidden', 'true');
    if (hadFocus && this._stage) this._stage.focus({ preventScroll: true });

    clearTimeout(this._lbClearTimer);
    if (this._reduced || instant) {
      this._lbStage.textContent = '';
    } else {
      this._lbClearTimer = window.setTimeout(() => {
        if (!this._zoomed && this._lbStage) {
          this._lbStage.textContent = '';
        }
      }, 950);
    }
  }

  /* =========================================================
     Pickers, Mobile Size Sheet & Bag Actions
     ========================================================= */

  _openPicker(card) {
    const picker = card.querySelector('[data-rw-picker]');
    const addBtn = card.querySelector('[data-rw-add]');
    if (!picker || !addBtn) return;

    if (this._mobile) {
      if (this._openSheetPicker && this._openSheetPicker !== picker) {
        this._closePicker(this._openSheetPicker._originCard, false);
      }

      const host = document.createElement('div');
      host.className = 'rw-sheet-host';
      const cs = getComputedStyle(this);
      for (const tok of SHEET_TOKENS) {
        const val = cs.getPropertyValue(tok);
        if (val) host.style.setProperty(tok, val);
      }
      host.style.fontFamily = cs.fontFamily;
      host.style.color = cs.color;

      const scrim = document.createElement('button');
      scrim.type = 'button';
      scrim.className = 'rw__pick-scrim';
      scrim.setAttribute('data-rw-pick-close', '');
      scrim.tabIndex = -1;
      scrim.setAttribute('aria-hidden', 'true');
      host.appendChild(scrim);

      picker._originCard = card;
      picker.hidden = false;
      host.appendChild(picker);
      document.body.appendChild(host);

      host.addEventListener('click', (e) => {
        const t = e.target instanceof Element ? e.target : null;
        if (!t) return;
        if (t.closest('[data-rw-pick-close]')) {
          this._closePicker(card, true);
          return;
        }
        if (t.closest('[data-rw-confirm]')) {
          this._engage();
          this._confirmCard(card);
        }
      });

      host.addEventListener('change', () => {
        this._engage();
        this._syncPicker(card, picker, false);
      });

      host.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          this._closePicker(card, true);
        }
      });

      this._sheetHost = host;
      this._openSheetPicker = picker;
      card.classList.add('is-picking');
      addBtn.setAttribute('aria-expanded', 'true');
      this.classList.add('rw--picking');

      void host.offsetWidth;
      host.classList.add('is-open');

      const checked = picker.querySelector('input[data-rw-option]:checked');
      if (checked) checked.focus({ preventScroll: true });
    } else {
      picker.hidden = false;
      card.classList.add('is-picking');
      addBtn.setAttribute('aria-expanded', 'true');
      card.scrollIntoView({
        behavior: this._reduced ? 'auto' : 'smooth',
        block: 'nearest',
      });
      const checked = picker.querySelector('input[data-rw-option]:checked');
      if (checked) checked.focus({ preventScroll: true });
    }
  }

  _closePicker(card, restoreFocus = false) {
    if (!card) return;
    const picker =
      card.querySelector('[data-rw-picker]') ||
      (this._openSheetPicker && this._openSheetPicker._originCard === card
        ? this._openSheetPicker
        : null);
    const addBtn = card.querySelector('[data-rw-add]');

    if (picker && this._openSheetPicker === picker) {
      picker.hidden = true;
      card.appendChild(picker);
      delete picker._originCard;
      if (this._sheetHost) {
        this._sheetHost.remove();
        this._sheetHost = null;
      }
      this._openSheetPicker = null;
      this.classList.remove('rw--picking');
    } else if (picker) {
      picker.hidden = true;
    }

    card.classList.remove('is-picking');
    if (addBtn && !card.classList.contains('is-added')) {
      addBtn.setAttribute('aria-expanded', 'false');
    }
    if (restoreFocus && addBtn) {
      addBtn.focus({ preventScroll: true });
    }
  }

  _dockAllSheets() {
    if (this._openSheetPicker && this._openSheetPicker._originCard) {
      this._closePicker(this._openSheetPicker._originCard, false);
    }
    if (this._sheetHost) {
      this._sheetHost.remove();
      this._sheetHost = null;
    }
    this._openSheetPicker = null;
    this.classList.remove('rw--picking');
  }

  _setMsg(panel, text) {
    const msgEl = panel ? panel.querySelector('[data-rw-msg]') : null;
    if (!msgEl) return;
    msgEl.hidden = true;
    msgEl.textContent = text;
    if (text) {
      void msgEl.offsetWidth;
      msgEl.hidden = false;
    }
  }

  _markAdded(card) {
    card.classList.remove('is-loading');
    card.classList.add('is-added');
    this._closePicker(card, false);
    const addBtn = card.querySelector('[data-rw-add]');
    if (addBtn) {
      if (addBtn.dataset.addedLabel) {
        addBtn.setAttribute('aria-label', addBtn.dataset.addedLabel);
      }
      addBtn.removeAttribute('aria-expanded');
    }
  }

  _checkComplete(panel) {
    const all = [...panel.querySelectorAll('.rw__item')];
    if (all.length >= 2 && all.every((c) => c.classList.contains('is-added'))) {
      panel.classList.add('is-complete');
      this._setMsg(panel, '');
    }
  }

  _confirmCard(card) {
    if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
    const panel = card.closest('[data-rw-panel]');
    this._setMsg(panel, '');
    card.dataset.touched = '1';

    const id = Number(card.dataset.selected);
    card.classList.add('is-loading');

    try {
      if (!stylingBag) throw new Error('Bag unavailable');
      stylingBag.add([{ id, quantity: 1 }]);
      this._markAdded(card);
      if (this._mobile && navigator.vibrate && !this._reduced) {
        try {
          navigator.vibrate(12);
        } catch {
          // Ignore vibrate failure
        }
      }
      if (panel) this._checkComplete(panel);
    } catch {
      card.classList.remove('is-loading');
      this._setMsg(panel, this.dataset.msgError || 'Couldn’t add to bag. Please try again.');
    }
  }

  _addAll(panel) {
    const cta = panel.querySelector('[data-rw-all]');
    if (panel.classList.contains('is-complete') || (cta && cta.classList.contains('is-loading'))) {
      return;
    }

    this._setMsg(panel, '');

    const candidates = [...panel.querySelectorAll('.rw__item')].filter(
      (c) => !c.classList.contains('is-added') && c.dataset.soldout !== '1'
    );
    const ready = [];
    const pending = [];

    for (const c of candidates) {
      if (c.dataset.variantId || (c.dataset.touched === '1' && c.dataset.selected)) {
        ready.push(c);
      } else {
        pending.push(c);
      }
    }

    if (ready.length > 0) {
      if (cta) cta.classList.add('is-loading');
      ready.forEach((c) => c.classList.add('is-loading'));

      try {
        if (!stylingBag) throw new Error('Bag unavailable');
        const payload = ready.map((c) => ({
          id: Number(c.dataset.variantId || c.dataset.selected),
          quantity: 1,
        }));
        stylingBag.add(payload);
        ready.forEach((c) => this._markAdded(c));
        if (this._mobile && navigator.vibrate && !this._reduced) {
          try {
            navigator.vibrate(12);
          } catch {
            // Ignore vibrate failure
          }
        }
      } catch {
        ready.forEach((c) => c.classList.remove('is-loading'));
        this._setMsg(panel, this.dataset.msgError || 'Couldn’t add to bag. Please try again.');
        if (cta) cta.classList.remove('is-loading');
        return;
      }

      if (cta) cta.classList.remove('is-loading');
      this._checkComplete(panel);
    }

    if (pending.length > 0) {
      if (this._mobile) {
        this._openPicker(pending[0]);
      } else {
        pending.forEach((c) => this._openPicker(c));
      }
      pending[0].scrollIntoView({
        behavior: this._reduced ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'nearest',
      });
      const names = pending.map((c) => c.dataset.title || '').join(', ');
      const tpl = this.dataset.msgChoose || 'Pick a size for: [items]';
      this._setMsg(panel, tpl.replace('[items]', names));
    }
  }
}

if (!customElements.get('runway-section')) {
  customElements.define('runway-section', RunwaySection);
}
