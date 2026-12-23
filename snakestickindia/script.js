const STORE_WHATSAPP = ""; // Add your business WhatsApp number with country code, digits only.
const products=[
{id:1,name:"Snake Catcher - Telescopic Length - Orange",category:"Tools",price:3500,tag:"TELESCOPIC CATCHER",type:"SNAKE CATCHERS",desc:"5.2 ft long-reach telescopic catcher with aluminium-alloy shaft, non-slip grip and locking mechanism. Confirm current stock and suitability before purchase.",image:"https://sharpex.com/cdn/shop/files/picker-stick-telescopic-orange.jpg?v=1753447908&width=1100",source:"https://sharpex.com/products/snk001-1-picker-stick-telescopic-orange-snk001-1",availability:"Listed as available on collection page"},
{id:2,name:"Snake Catcher - Fix Length",category:"Tools",price:2950,tag:"FIXED-LENGTH CATCHER",type:"SNAKE CATCHERS",desc:"Fixed-length 4.4 ft / 110 cm catcher, approx. 830 g, with aluminium-alloy shaft, wide jaw and locking handle. Confirm current stock and suitability before purchase.",image:"https://sharpex.com/cdn/shop/files/img_0719.jpg?v=1733834332&width=1500",source:"https://sharpex.com/products/snk004-catcher-fix-length-green-snk004",availability:"Listed as available on collection page"},
{id:3,name:"Snake Catcher - Extra Long Length",category:"Tools",price:3950,tag:"EXTRA-LONG CATCHER",type:"SNAKE CATCHERS",desc:"6 ft long-reach telescopic catcher with stainless-steel and aluminium-alloy construction, wide jaw and locking mechanism. Sharpex currently marks this item sold out.",image:"https://sharpex.com/cdn/shop/files/extra_long.jpg?v=1733834153",source:"https://sharpex.com/products/sct-el-picker-stick-telescopic-extra-long-sct-el",availability:"Sold out at Sharpex when checked"},
{id:4,name:"Snake Bag",category:"Accessories",price:1259,tag:"REPTILE TRANSPORT BAG",type:"SNAKE BAGS",desc:"Heavy-duty cotton snake and reptile bag, 80 × 44 cm, with drawstring closure, handle and reinforced stitched corners. Use only under approved wildlife-handling protocols.",image:"https://sharpex.com/cdn/shop/files/Snake-Bag-New-12.jpg?v=1751095473&width=1100",source:"https://sharpex.com/products/sharpex-heavy-duty-snake-reptile-bag-with-drawstring-and-handle",availability:"Listed as available on collection page"},
{id:5,name:"Snake Bite Leg Guard",category:"Accessories",price:1800,tag:"LEG PROTECTION",type:"PROTECTIVE GEAR",desc:"Adjustable lower-leg gaiters with fastening straps; marketed as lightweight, waterproof and wear-resistant. This is protective gear, not a guarantee against snakebite.",image:"https://sharpex.com/cdn/shop/files/1_36_1.jpg?v=1733833935",source:"https://sharpex.com/products/snake-gaiters-durable-snake-leg-guards",availability:"Listed as available on collection page"},
{id:6,name:"Long Snake Hook Catcher Stick",category:"Tools",price:1299,tag:"SNAKE HOOK",type:"SNAKE HOOKS",desc:"Long-reach stainless-steel hook with ergonomic handle; listed as retracting to a compact 42-inch length. For trained and authorised responders only.",image:"https://sharpex.com/cdn/shop/files/1_35_2.jpg?v=1733833925&width=1600",source:"https://sharpex.com/products/long-snake-hook-catcher-stick",availability:"Listed as available on collection page"},
{id:7,name:"Animal Snare Pole",category:"Tools",price:11000,tag:"ANIMAL CONTROL TOOL",type:"ANIMAL RESCUE TOOLS",desc:"Pole-style animal control tool with loop and grip. Specialist equipment for trained, authorised animal-rescue professionals; follow applicable welfare and wildlife rules.",image:"https://sharpex.com/cdn/shop/files/1_18_1.jpg?v=1733833890&width=1100",source:"https://sharpex.com/products/acp-hunter-stick-sliver-acp",availability:"Listed as available on collection page"}
];
let cart=JSON.parse(localStorage.getItem("ss-cart")||"[]");
const $=s=>document.querySelector(s);
function save(){localStorage.setItem("ss-cart",JSON.stringify(cart));renderCart()}
function money(value){return "₹"+Number(value).toLocaleString("en-IN")}
function renderProducts(category="All"){
 const list=category==="All"?products:products.filter(p=>p.category===category);
 $("#products").innerHTML=list.map(p=>'<article class="product-card"><div class="product-photo"><img src="'+p.image+'" alt="'+p.name+' product image, source: Sharpex India" loading="lazy"><span class="product-tag">'+p.tag+'</span></div><div class="product-info"><div class="product-category">'+p.type+'</div><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="product-price">'+money(p.price)+' <small>Sharpex listed reference price · verify before order</small></div><p class="product-availability">'+p.availability+'</p><div class="product-meta"><a class="source-link" href="'+p.source+'" target="_blank" rel="noopener noreferrer">View source listing ↗</a><button class="add-button" data-add="'+p.id+'" aria-label="Add '+p.name+' to enquiry list">+</button></div></div></article>').join("")
}
function renderCart(){
 const count=cart.reduce((n,x)=>n+x.qty,0);
 $("#cartCount").textContent=count;$("#drawerCount").textContent="("+count+")";
 $("#cartTotal").textContent="Quotation on request";
 $("#cartItems").innerHTML=cart.length?cart.map(x=>'<div class="cart-row"><div><strong>'+x.name+'</strong><small>Final price and availability to be confirmed</small><div class="qty-controls"><button data-qty="'+x.id+'" data-step="-1" aria-label="Decrease quantity">−</button><span>'+x.qty+'</span><button data-qty="'+x.id+'" data-step="1" aria-label="Increase quantity">+</button><button class="remove-item" data-remove="'+x.id+'">Remove</button></div></div><span class="line-price">Quote</span></div>').join(""):'<div class="empty-cart">Your enquiry list is empty.<br>Add equipment to get started.</div>'
}
function openCart(){$("#cart").classList.add("open");$("#scrim").classList.add("show")}
function closeCart(){$("#cart").classList.remove("open");$("#scrim").classList.remove("show")}
document.addEventListener("click",e=>{
 const a=e.target.closest("[data-add]");
 if(a){const p=products.find(x=>x.id===Number(a.dataset.add)),old=cart.find(x=>x.id===p.id);old?old.qty++:cart.push({...p,qty:1});save();a.textContent="✓";setTimeout(()=>a.textContent="+",900)}
 const q=e.target.closest("[data-qty]");if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.step);if(item.qty<1)cart=cart.filter(x=>x.id!==item.id);save()}
 const r=e.target.closest("[data-remove]");if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));save()}
});
$("#categoryTabs").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll("[data-category]").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.category)});
$("#cartOpen").onclick=openCart;$("#cartClose").onclick=closeCart;$("#scrim").onclick=closeCart;$("#continueShopping").onclick=closeCart;
$("#checkoutOpen").onclick=()=>{if(!cart.length){alert("Please add equipment to your enquiry list.");return}closeCart();$("#checkoutModal").classList.add("show")};
$("#checkoutClose").onclick=()=>$("#checkoutModal").classList.remove("show");
$("#checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")$("#checkoutModal").classList.remove("show")});
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length)return;
 const d=Object.fromEntries(new FormData(e.currentTarget).entries());
 const lines=cart.map(x=>x.name+" × "+x.qty+" (Sharpex reference: "+money(x.price)+")").join("\n");
 const msg="SNAKESTICK INDIA — EQUIPMENT ENQUIRY\n\nCustomer: "+d.name+"\nMobile: "+d.phone+"\nPIN: "+d.pin+"\nAddress: "+d.address+"\n\nEquipment required:\n"+lines+"\n\nNote: "+(d.note||"—")+"\n\nPlease confirm final selling price, specifications, availability, supplier authorisation and delivery details. Reference prices are copied from linked Sharpex listings and are not a SnakeStick India price promise. This is an enquiry, not a confirmed order.";
 const url=STORE_WHATSAPP?"https://wa.me/"+STORE_WHATSAPP+"?text="+encodeURIComponent(msg):"https://wa.me/?text="+encodeURIComponent(msg);
 window.open(url,"_blank","noopener");$("#checkoutModal").classList.remove("show")
});
renderProducts();renderCart();
