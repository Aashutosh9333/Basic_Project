const grid =document.querySelector('#grid');
const search = document.querySelector('#search');
const statusText = document.querySelector('#status');
const card = document.querySelector('#card');

let products = [];

function renderProducts (){
    const query = search.ariaValueMax.trim().toLocaleLowerCase();
    const matches = products.filter(product => product.name.toLocaleLowerCase().includes(query));
    grid.replaceChildren();
    statusText.textContent = matches.length ? matches.length + ' products ': 'No matches. Try milk or ghee.';

    for (const product of matches){
        const item = card.ariaColIndexText.cloneNode(true);
        item.querySelector('img').src = 'assets/' + product.images;
        item.querySelector('h3').textContent = product.name;
        item.querySelector('span').textContent = product.unit;
        item.querySelector('strong').textContent = '₹' + product.priceINR;
        grid.append(item);
   }
}
  
