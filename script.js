const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const gallery=[
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/248bfc5d-56db-4239-9b8b-55d078c89c70.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/42da50f7-535b-49bc-a72a-0138b2f15755.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7ada20e6-bbc6-453e-b6a4-680482f45f83.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3bf83841-dc08-4ce8-8854-b34e6bbe7dd9.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f5d2e3bf-2320-43f8-94ec-8b451f0537d8.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2a92fa81-1507-4698-b82e-641a8e1ebd54.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/12228a3b-6b4d-4054-87b2-0b7b2e21a464.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/55e16004-e636-4340-8194-9719ea9f0033.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/1185e3d2-9101-42b5-bee0-54c53c1e2c66.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7e8cae29-2041-43ae-ae70-4aa1ca292eba.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/18674b94-060b-4a3b-9fd4-5d25a0951ace.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ef3346bf-f2a4-4657-8941-0b7dbf781c0e.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f43de64a-7d88-4b0b-b9cb-d93ae4378f7d.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/02e9b7cc-3194-4206-b4d5-6280cce7170f.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0fcce704-0219-4d80-876f-fe1effbef7b5.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/78f09194-6f98-4b51-8bf2-555b3d613e5a.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ec416072-5508-4057-81b3-db72b42c510c.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c95010ee-ded7-45ac-82ca-b76f4e742dd7.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c77626df-fc94-46d4-a032-069923d39ef0.webp',
'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5f31a038-b188-4d05-81e9-1427fc36609b.webp'];
function fillTrack(id,items){const el=document.getElementById(id);if(!el)return;for(let repeat=0;repeat<3;repeat++)items.forEach((src)=>{const img=document.createElement('img');img.src=src;img.loading='lazy';img.alt='3D artwork';el.appendChild(img)});}
fillTrack('track-one',gallery.slice(0,11));fillTrack('track-two',gallery.slice(11));
const marquee=document.querySelector('.marquee-section'),track1=document.getElementById('track-one'),track2=document.getElementById('track-two');
let ticking=false;function moveMarquees(){if(!marquee)return;const rect=marquee.getBoundingClientRect(),offset=(window.scrollY+window.innerHeight-(window.scrollY+rect.top))*0.3;track1.style.transform='translate3d('+(-200+offset)+'px,0,0)';track2.style.transform='translate3d('+ (200-offset)+'px,0,0)';ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){window.requestAnimationFrame(moveMarquees);ticking=true;}},{passive:true});moveMarquees();
const magnet=document.querySelector('.portrait-magnet');if(magnet){const strength=3,padding=150;magnet.addEventListener('mousemove',e=>{const r=magnet.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);if(Math.abs(dx)<r.width/2+padding&&Math.abs(dy)<r.height/2+padding){magnet.style.transition='transform .3s ease-out';magnet.style.transform='translate3d('+dx/strength+'px,'+dy/strength+'px,0) translateX(-50%)';}});magnet.addEventListener('mouseleave',()=>{magnet.style.transition='transform .6s ease-in-out';magnet.style.transform='translateX(-50%)';});}
const copy=document.getElementById('about-copy');if(copy){const raw=copy.textContent;copy.textContent='';[...raw].forEach(ch=>{const s=document.createElement('span');s.textContent=ch;s.style.opacity='.2';copy.appendChild(s);});const spans=[...copy.querySelectorAll('span')];function reveal(){const r=copy.getBoundingClientRect(),start=window.innerHeight*.8,end=window.innerHeight*.2,progress=Math.max(0,Math.min(1,(start-r.top)/(r.height+start-end)));spans.forEach((s,i)=>{const p=i/spans.length;s.style.opacity=String(.2+Math.max(0,Math.min(1,(progress-p)*spans.length/24))*.8);});}window.addEventListener('scroll',reveal,{passive:true});reveal();}
const cards=[...document.querySelectorAll('.project-card')];function scaleCards(){cards.forEach((card,i)=>{const r=card.getBoundingClientRect(),progress=Math.max(0,Math.min(1,(window.innerHeight-r.top)/(window.innerHeight*.85)));const target=1-(cards.length-1-i)*.03;card.style.transform='scale('+(1-(1-target)*progress)+')';});}window.addEventListener('scroll',scaleCards,{passive:true});scaleCards();
const fadeTargets=document.querySelectorAll('.top-nav,.hero-title-wrap,.hero-bottom,.portrait-magnet,.about-content,.decor,.service-row,.projects-section>.section-title,.project-card,.contact-section>*');const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target);}}),{threshold:0,rootMargin:'50px'});fadeTargets.forEach(el=>{el.classList.add('fade-in');io.observe(el);});