const grid = document.querySelector('#grid');
const search = document.querySelector('#search');
const statusText = document.querySelector('#status');
const card = document.querySelector('#card');
let products = [];

// 2. Make one card for each matching product.
function renderProducts() {
  const query = search.value.trim().toLowerCase();
  const matches = products.filter(product => product.name.toLowerCase().includes(query));
  grid.replaceChildren();
  statusText.textContent = matches.length ? matches.length + ' products' : 'No matches. Try milk or ghee.';
  for (const product of matches) {
    const item = card.content.cloneNode(true);
    item.querySelector('img').src = 'assets/' + product.image;
    item.querySelector('h3').textContent = product.name;
    item.querySelector('span').textContent = product.unit;
    item.querySelector('strong').textContent = '₹' + product.priceINR;
    grid.append(item);
  }
}

async function start() {
  try {
    const response = await fetch('assets/products.json');
    if (!response.ok) throw new Error('Catalogue unavailable');
    const catalogue = await response.json();
    products = catalogue.filter(product => product.stock > 0);
    renderProducts();
    search.addEventListener('input', renderProducts);
  } catch (error) {
    statusText.textContent = 'Could not load products. Open this folder with Live Server.';
    console.error(error);
  }
}
start();