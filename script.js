document.addEventListener('DOMContentLoaded',()=>{
const pages=document.querySelectorAll('.page');
window.showPage=function(id){pages.forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active');window.scrollTo(0,0);};

const products=[
{id:1,name:'Apples',price:1.99,img:'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce'},
{id:2,name:'Bananas',price:0.99,img:'https://images.unsplash.com/photo-1574226516831-e1dff420e12c'},
{id:3,name:'Bread',price:2.50,img:'https://images.unsplash.com/photo-1608198093002-de4e4c6b5c56'},
{id:4,name:'Milk',price:1.20,img:'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b'},
{id:5,name:'Orange Juice',price:3.49,img:'https://images.unsplash.com/photo-1582719478173-3c7c4e08f5b6'}
];

function loadProducts(){
const container=document.getElementById('products-container');
container.innerHTML='';
products.forEach(p=>{
const card=document.createElement('div');
card.className='product-card';
card.innerHTML=`<img src="${p.img}" alt="${p.name}"><h3>${p.name}</h3><p>£${p.price.toFixed(2)}</p><button class='btn' onclick='addToCart(${p.id})'>Add to Cart</button>`;
container.appendChild(card);
});}
loadProducts();

function getCart(){return JSON.parse(localStorage.getItem('cart')||'[]');}
function saveCart(c){localStorage.setItem('cart',JSON.stringify(c));updateCartCount();}
window.addToCart=function(id){let cart=getCart();let item=cart.find(i=>i.id===id);if(item){item.qty++;}else{cart.push({id,qty:1});}saveCart(cart);alert('Added to cart!');};
function updateCartCount(){document.getElementById('cart-count').textContent=getCart().reduce((a,b)=>a+b.qty,0);}
updateCartCount();

function renderCart(){
const cartItems=document.getElementById('cart-items');let cart=getCart();cartItems.innerHTML='';
let subtotal=0;
cart.forEach(i=>{
const p=products.find(p=>p.id===i.id);const total=p.price*i.qty;subtotal+=total;
const div=document.createElement('div');div.className='cart-item';div.innerHTML=`<strong>${p.name}</strong> x ${i.qty} = £${total.toFixed(2)}`;
cartItems.appendChild(div);
});
document.getElementById('cart-subtotal').textContent='£'+subtotal.toFixed(2);
document.getElementById('cart-total').textContent='£'+(subtotal+2.99).toFixed(2);
}
window.showPage=function(id){pages.forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active');if(id==='cart')renderCart();window.scrollTo(0,0);};
});