const PRODUCTS = [

  // ===== COWS =====
  {
    id: 'c1',
    name: 'Nguni Cow',
    emoji: '🐄',
    price: 'R 8,500',
    desc: 'Indigenous South African breed.'
  },

  {
    id: 'c2',
    name: 'Bonsmara',
    emoji: '🐄',
    price: 'R 9,200',
    desc: 'South African composite breed.'
  },

  {
    id: 'c3',
    name: 'Brahman',
    emoji: '🐄',
    price: 'R 11,000',
    desc: 'Heat-tolerant breed.'
  },

  {
    id: 'c4',
    name: 'Holstein Friesian',
    emoji: '🐄',
    price: 'R 12,500',
    desc: 'Premier dairy cow.'
  },

  // ===== CHICKENS =====
  {
    id: 'ch1',
    name: 'Black Australorp',
    emoji: '🐓',
    price: 'R 280',
    desc: 'Excellent egg layer.'
  },

  {
    id: 'ch2',
    name: 'Black Orpington',
    emoji: '🐓',
    price: 'R 320',
    desc: 'Dual-purpose heavy breed.'
  },

  {
    id: 'ch3',
    name: 'Blue Australorp',
    emoji: '🐓',
    price: 'R 310',
    desc: 'Blue-laced variety.'
  },

  {
    id: 'ch4',
    name: 'Silkie Bantam',
    emoji: '🐓',
    price: 'R 420',
    desc: 'Soft fluffy feathers.'
  },

  // ===== DUCKS =====
  {
    id: 'd1',
    name: 'Indian Runner Duck',
    emoji: '🦆',
    price: 'R 220',
    desc: 'Excellent egg layer.'
  },

  {
    id: 'd2',
    name: 'Khaki Campbell',
    emoji: '🦆',
    price: 'R 210',
    desc: 'Top egg-laying duck.'
  },

  {
    id: 'd3',
    name: 'Pekin Duck',
    emoji: '🦆',
    price: 'R 240',
    desc: 'Popular white meat duck.'
  },

  {
    id: 'd4',
    name: 'Muscovy Duck',
    emoji: '🦆',
    price: 'R 230',
    desc: 'Lean meat duck.'
  }

];


// ===== DISPLAY PRODUCTS =====

const grid = document.getElementById("product-grid");

PRODUCTS.forEach(product => {

  grid.innerHTML += `

    <div class="product-card">

      <h1>${product.emoji}</h1>

      <h3>${product.name}</h3>

      <p>${product.desc}</p>

      <h4>${product.price}</h4>

      <button>Add to Cart</button>

    </div>

  `;

});