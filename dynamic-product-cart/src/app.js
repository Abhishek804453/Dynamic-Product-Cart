
const products = [
  { id:1,name:'Laptop',category:'Electronics',price:1200,img:'../laptop.png'},
  { id:2,name:'T-Shirt',category:'Clothing',price:25,img:'../tshirt.png'},
  { id:3,name:'The Great Gatsby',category:'Books',price:15,img:'../gatsby.png'},
  { id:4,name:'Smartphone',category:'Electronics',price:800,img:'../smartphone.png'},
  { id:5,name:'Jeans',category:'Clothing',price:50,img:'../jeans.png'},
  { id:6,name:'Sapiens',category:'Books',price:20,img:'../sapiens.png'}
];

let currentFilter = 'All';
let cart = [];

function render(){
  document.getElementById('app').innerHTML = `
    <h1>Dynamic Product Filter & Cart</h1>
    <div class="container">
      <div class="products card">
        <h3>Product List</h3>
        <div class="filter-btns">
          ${['All','Electronics','Books','Clothing'].map(c=>`
            <button class="${currentFilter===c?'active':''}" onclick="filterCategory('${c}')">${c}</button>
          `).join('')}
        </div>
        <div class="product-grid">
          ${products.filter(p=>currentFilter==='All'||p.category===currentFilter)
            .map(p=>`
              <div class="product-item card">
                <img src="${p.img}">
                <h4>${p.name}</h4>
                <p>$${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
              </div>
          `).join('')}
        </div>
      </div>
      <div class="cart card">
        <h3>Shopping Cart</h3>
        ${cart.map(c=>`
          <div>
            ${c.name} (x${c.qty}) - $${c.price*c.qty}
            <button onclick="removeItem(${c.id})">Remove</button>
          </div>
        `).join('')}
        <h3>Total: $${cart.reduce((a,b)=>a+b.price*b.qty,0)}</h3>
      </div>
    </div>
  `;
}

function filterCategory(c){currentFilter=c;render();}
function addToCart(id){
  let p=products.find(x=>x.id===id);
  let c=cart.find(x=>x.id===id);
  if(c) c.qty++; else cart.push({...p,qty:1});
  render();
}
function removeItem(id){
  cart=cart.filter(c=>c.id!==id);
  render();
}

render();
