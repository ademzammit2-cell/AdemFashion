/* ==========================================================
   products.js  -  ALL products + the search function.
   Shared by every page: add it BEFORE search.js
       <script src="products.js"></script>
       <script src="search.js"></script>
   ========================================================== */

// ===== PRODUCTS DATA: ['name', price, 'image path (optional)'] =====
var DATA = {
  women: {
    name: 'Women',
    desc: 'Dresses, tops and everyday essentials.',
    items: [
      ['Satin Slip Dress', 79,'wpic1.jpg'], ['Oversized Blazer', 119,'wpic2.jpg'], ['Ribbed Knit Top', 39,'wpic3.jpg'], ['High-Waist Trousers', 69,'wpic4.jpg'],
      ['Wrap Midi Skirt', 59,'wpic5.jpg'], ['Cropped Cardigan', 54,'wpic6.jpg'], ['Linen Shirt Dress', 89,'wpic7.jpg'], ['Leather Ankle Boots', 139,'wpic8.jpg']
    ]
  },
  men: {
    name: 'Men',
    desc: 'Shirts, polos, pants and outerwear.',
    items: [
      ['Cotton Piqué Polo Shirt', 49,'mpic1.jpg'], ['Linen Blend Shirt', 59,'mpic2.jpg'], ['Tailored Fit Chinos', 69,'mpic3.jpg'], ['Textured Knit Polo', 49,'mpic4.jpg'],
      ['Minimal Leather Sneakers', 129,'mpic5.jpg'], ['Classic Leather Watch', 149,'mpic6.jpg'], ['Suede Bomber Jacket', 189,'mpic7.jpg'], ['Slim Denim Jeans', 79,'mpic8.jpg']
    ]
  },
  girls: {
    name: 'Girls',
    desc: 'Colourful, comfy outfits for every day.',
    items: [
      ['Flower Print Dress', 35,'gpic1.jpg'], ['Soft Knit Sweater', 29,'gpic2.jpg'], ['Pleated Skirt', 25,'gpic3.jpg'], ['Denim Jacket', 45,'gpic4.jpg'],
      ['Cotton Leggings', 19,'gpic5.jpg'], ['Hooded Sweatshirt', 33,'gpic6.jpg'], ['Canvas Sneakers', 39,'gpic7.jpg'], ['Striped T-Shirt', 15,'gpic8.jpg']
    ]
  },
  boys: {
    name: 'Boys',
    desc: 'Tough, comfy pieces made for playing.',
    items: [
      ['Graphic T-Shirt', 17,'bpic1.jpg'], ['Zip-Up Hoodie', 35,'bpic2.jpg'], ['Cargo Shorts', 27,'bpic3.jpg'], ['Slim Fit Jeans', 39,'bpic4.jpg'],
      ['Puffer Vest', 49,'bpic5.jpg'], ['Jogger Pants', 29,'bpic6.jpg'], ['Running Sneakers', 45,'bpic7.jpg'], ['Polo Shirt', 21,'bpic8.jpg']
    ]
  }
};

// ===== TAGS: extra words used ONLY by the search (colors, material, style...) =====
// Write them between the quotes, separated by spaces. Example:
//   'Graphic T-Shirt': 'blue cotton',
// Then searching "tshirt blue" will show only the blue t-shirt.
var TAGS = {
  'Satin Slip Dress': '',
  'Oversized Blazer': '',
  'Ribbed Knit Top': '',
  'High-Waist Trousers': '',
  'Wrap Midi Skirt': '',
  'Cropped Cardigan': '',
  'Linen Shirt Dress': '',
  'Leather Ankle Boots': '',
  'Cotton Piqué Polo Shirt': '',
  'Linen Blend Shirt': '',
  'Tailored Fit Chinos': '',
  'Textured Knit Polo': '',
  'Minimal Leather Sneakers': '',
  'Classic Leather Watch': '',
  'Suede Bomber Jacket': '',
  'Slim Denim Jeans': '',
  'Flower Print Dress': '',
  'Soft Knit Sweater': '',
  'Pleated Skirt': '',
  'Denim Jacket': '',
  'Cotton Leggings': '',
  'Hooded Sweatshirt': '',
  'Canvas Sneakers': '',
  'Striped T-Shirt': '',
  'Graphic T-Shirt': '',
  'Zip-Up Hoodie': '',
  'Cargo Shorts': '',
  'Slim Fit Jeans': '',
  'Puffer Vest': '',
  'Jogger Pants': '',
  'Running Sneakers': '',
  'Polo Shirt': '',
};

// ===== Make a text easy to compare: lowercase, no accents, no hyphens =====
// "T-Shirt" -> "tshirt"      "Piqué" -> "pique"
function normalize(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')   // remove accents
    .replace(/[-'\u2019]/g, '');                         // remove hyphens and apostrophes
}

// ===== SEARCH: returns the products that match ALL the typed words =====
// "tshirt"       -> every t-shirt
// "tshirt blue"  -> only the t-shirts that also have "blue" in their name or TAGS
// A typed word must be the START of a word of the product ("shirt" finds "Polo Shirt",
// but "tshirt" does not find "Sweatshirt").
// Each result = [name, price, image, category key]
function searchProducts(text) {
  // 1. cut the text into words, and ignore a final "s" ("tshirts" works like "tshirt")
  var words = normalize(text).split(/\s+/).filter(Boolean).map(function (w) {
    return (w.length > 3 && w.slice(-1) === 's') ? w.slice(0, -1) : w;
  });
  if (words.length === 0) return [];
  var joined = words.join('');          // "t shirt" -> "tshirt" (so "t shirt" finds "T-Shirt")

  // does one of the product words start with this text?
  function startsSome(productWords, start) {
    return productWords.some(function (pw) { return pw.indexOf(start) === 0; });
  }

  var result = [];
  Object.keys(DATA).forEach(function (k) {
    DATA[k].items.forEach(function (it) {
      // 2. the words we search in = product name + its TAGS
      var productWords = normalize(it[0] + ' ' + (TAGS[it[0]] || '')).split(/\s+/);

      // 3. keep the product if EVERY typed word starts a product word
      var matchesAll = words.every(function (w) { return startsSome(productWords, w); });
      var matchesJoined = words.length > 1 && startsSome(productWords, joined);

      if (matchesAll || matchesJoined) result.push([it[0], it[1], it[2] || '', k]);
    });
  });
  return result;
}
