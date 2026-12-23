const STORE_WHATSAPP = ""; // Add your business WhatsApp number with country code, digits only.
const products=[
{id:1,name:"Professional Snake Rescue Hook",category:"Tools",price:null,tag:"RESCUE TOOL",type:"SNAKE HOOKS",desc:"Professional-use rescue hook range. Ask for available lengths, handle options and construction details.",image:"https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=800&q=80"},
{id:2,name:"Snake Handling Tongs",category:"Tools",price:null,tag:"HANDLING TOOL",type:"RESCUE TONGS",desc:"Specialist handling equipment for trained and authorised responders. Specifications confirmed on enquiry.",image:"https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80"},
{id:3,name:"Snake Restraint / Handling Tube",category:"Accessories",price:null,tag:"FIELD EQUIPMENT",type:"HANDLING TUBES",desc:"Professional-use tube equipment. Contact us to discuss available dimensions and suitability.",image:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80"},
{id:4,name:"Snake Transport Bag",category:"Accessories",price:null,tag:"FIELD ACCESSORY",type:"RESCUE BAGS",desc:"Equipment for approved temporary wildlife transport protocols. Ask about sizes and material options.",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"},
{id:5,name:"Rescue Field Kit",category:"Tools",price:null,tag:"KIT ENQUIRY",type:"FIELD KITS",desc:"Build a field equipment list around your team's requirements. Components and availability by enquiry.",image:"https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=800&q=80"},
{id:6,name:"Rescue Equipment Accessories",category:"Accessories",price:null,tag:"ACCESSORIES",type:"SUPPORT GEAR",desc:"Supporting accessories for professional field use. Contact us for the current product range.",image:"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"}
];
let cart=JSON.parse(localStorage.getItem("ss-cart")||"[]");
const $=s=>document.querySelector(s);
function save(){localStorage.setItem("ss-cart",JSON.stringify(cart));renderCart()}
function renderProducts(category="All"){
 const list=category==="All"?products:products.filter(p=>p.category===category);
 $("#products").innerHTML=list.map(p=>'<article class="product-card"><div class="product-photo"><img src="'+p.image+'" alt="Representative equipment category image for '+p.name+'" loading="lazy"><span class="product-tag">'+p.tag+'</span></div><div class="product-info"><div class="product-category">'+p.type+'</div><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="product-meta"><div class="product-price">Request a quote<small>Pricing confirmed on enquiry</small></div><button class="add-button" data-add="'+p.id+'" aria-label="Add '+p.name+' to enquiry list">+</button></div></div></article>').join("")
}
function renderCart(){
 const count=cart.reduce((n,x)=>n+x.qty,0);
 $("#cartCount").textContent=count;$("#drawerCount").textContent="("+count+")";
 $("#cartTotal").textContent="Quote on request";
 $("#cartItems").innerHTML=cart.length?cart.map(x=>'<div class="cart-row"><div><strong>'+x.name+'</strong><small>Pricing and availability on enquiry</small><div class="qty-controls"><button data-qty="'+x.id+'" data-step="-1" aria-label="Decrease quantity">−</button><span>'+x.qty+'</span><button data-qty="'+x.id+'" data-step="1" aria-label="Increase quantity">+</button><button class="remove-item" data-remove="'+x.id+'">Remove</button></div></div><span class="line-price">Quote</span></div>').join(""):'<div class="empty-cart">Your enquiry list is empty.<br>Add equipment to get started.</div>'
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
 const lines=cart.map(x=>x.name+" × "+x.qty).join("\n");
 const msg="SNAKESTICK INDIA — EQUIPMENT ENQUIRY\n\nCustomer: "+d.name+"\nMobile: "+d.phone+"\nPIN: "+d.pin+"\nAddress: "+d.address+"\n\nEquipment required:\n"+lines+"\n\nNote: "+(d.note||"—")+"\n\nPlease share current specifications, availability, delivery charges and quotation. This is an enquiry, not a confirmed order.";
 const url=STORE_WHATSAPP?"https://wa.me/"+STORE_WHATSAPP+"?text="+encodeURIComponent(msg):"https://wa.me/?text="+encodeURIComponent(msg);
 window.open(url,"_blank","noopener");$("#checkoutModal").classList.remove("show")
});
renderProducts();renderCart();
