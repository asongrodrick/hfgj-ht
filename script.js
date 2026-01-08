
// script.js - product rendering and category filtering
async function fetchProducts(){
  try{
    const res = await fetch('/api/products');
    if(!res.ok) throw new Error('Failed to load products');
    return await res.json();
  }catch(e){
    console.warn('Falling back to embedded products');
    return window._embeddedProducts || [];
  }
}

function getQueryParam(name){
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function formatCurrency(n){ return '$' + Number(n).toFixed(2); }

async function renderHome(){
  const container = document.getElementById('product-grid');
  const cats = document.getElementById('categories-row');
  const products = await fetchProducts();
  const selectedCat = getQueryParam('category');
  // build categories from products
  const categories = Array.from(new Set(products.map(p=>p.category))).filter(Boolean);
  // render categories
  cats.innerHTML = categories.map(c=>`
    <a class="cat-card" href="home.html?category=${encodeURIComponent(c)}">
      <img alt="${c}" src="${products.find(p=>p.category===c)?.img||'https://picsum.photos/seed/'+encodeURIComponent(c)+'/800/600'}">
      <strong>${c}</strong>
    </a>`).join('');
  // filter products
  const list = selectedCat ? products.filter(p=>p.category===selectedCat) : products;
  container.innerHTML = list.map(p=>`
    <div class="card">
      <img src="${p.img}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>${p.description || ''}</p>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div class="price">${formatCurrency(p.price)}</div>
        <a href="#" onclick="addToCart(${p.id});return false" style="text-decoration:none;padding:8px 10px;border-radius:8px;background:#0b6efd;color:#fff">Add</a>
      </div>
    </div>`).join('');
}

function addToCart(id){
  alert('Added product '+id+' to cart (demo)');
}

// initial render
document.addEventListener('DOMContentLoaded', ()=>{
  renderHome();
  // wire search
  const sbtn = document.getElementById('search-btn');
  if(sbtn){
    sbtn.addEventListener('click', ()=>{
      const q = document.getElementById('search-input').value.toLowerCase();
      const cards = document.querySelectorAll('#product-grid .card');
      cards.forEach(c=>{
        const title = c.querySelector('h3').innerText.toLowerCase();
        c.style.display = title.includes(q) ? '' : 'none';
      });
    });
  }
});
