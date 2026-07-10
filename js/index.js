
(function(){
  const t={
    en:{aboutNav:'About Us',contactNav:'Contact Us',eyebrow:'Elegantly handcrafted',title:'Bridget Sandals',hero:'Step into refined Jamaican style with sandals designed for comfort, confidence, and timeless everyday elegance.',shop:'Shop Our Collection',best:'Our Best Sellers',heritage:'Our Heritage',aboutTitle:'About Bridget Sandals',aboutText:'Founded in 1981, Bridget Sandals has a rich history in handcrafted footwear. Our Jamaican roots inspire every design, allowing us to blend tradition with modern elegance. Each pair is created with care, comfort and refined island style in mind.',made:'Made for Every Step',madeText:'From effortless flats to refined statement sandals, Bridget Sandals brings together genuine craftsmanship, comfort, and a polished island-inspired finish.',reviewsEye:'What customers are saying',reviews:'Customer Reviews',visit:'Visit Us',contact:'Contact Us',address:'Address',phone:'Phone',hours:'Opening Hours',footer:'© Bridget Sandals · Elegantly handcrafted for everyone',insta:'Instagram'},
    es:{aboutNav:'Sobre Nosotros',contactNav:'Contáctenos',eyebrow:'Elegantemente hecho a mano',title:'Bridget Sandals',hero:'Camina con estilo jamaicano refinado con sandalias diseñadas para comodidad, confianza y elegancia diaria.',shop:'Comprar la Colección',best:'Más Vendidos',heritage:'Nuestra Herencia',aboutTitle:'Sobre Bridget Sandals',aboutText:'Fundada en 1981, Bridget Sandals tiene una rica historia en calzado artesanal. Nuestras raíces jamaicanas inspiran cada diseño, combinando tradición con elegancia moderna. Cada par se crea con cuidado, comodidad y estilo isleño refinado.',made:'Hechas para Cada Paso',madeText:'Desde sandalias planas fáciles de usar hasta piezas elegantes, Bridget Sandals une artesanía genuina, comodidad y un acabado inspirado en la isla.',reviewsEye:'Lo que dicen los clientes',reviews:'Reseñas de Clientes',visit:'Visítenos',contact:'Contáctenos',address:'Dirección',phone:'Teléfono',hours:'Horario',footer:'© Bridget Sandals · Elegantemente hecho a mano para todos',insta:'Instagram'},
    fr:{aboutNav:'À Propos',contactNav:'Contactez-nous',eyebrow:'Élégamment fait main',title:'Bridget Sandals',hero:'Adoptez un style jamaïcain raffiné avec des sandales conçues pour le confort, la confiance et une élégance intemporelle.',shop:'Magasiner la Collection',best:'Nos Meilleures Ventes',heritage:'Notre Héritage',aboutTitle:'À Propos de Bridget Sandals',aboutText:'Fondée en 1981, Bridget Sandals possède une riche histoire dans la chaussure artisanale. Nos racines jamaïcaines inspirent chaque création, alliant tradition et élégance moderne. Chaque paire est conçue avec soin, confort et style insulaire raffiné.',made:'Conçues pour Chaque Pas',madeText:'Des sandales plates faciles aux modèles raffinés, Bridget Sandals réunit savoir-faire, confort et finition inspirée des îles.',reviewsEye:'Ce que disent les clients',reviews:'Avis Clients',visit:'Visitez-nous',contact:'Contactez-nous',address:'Adresse',phone:'Téléphone',hours:'Horaires',footer:'© Bridget Sandals · Élégamment fait main pour tous',insta:'Instagram'},
    de:{aboutNav:'Über Uns',contactNav:'Kontakt',eyebrow:'Elegant handgefertigt',title:'Bridget Sandals',hero:'Erleben Sie raffinierten jamaikanischen Stil mit Sandalen für Komfort, Selbstbewusstsein und zeitlose Eleganz im Alltag.',shop:'Kollektion Kaufen',best:'Unsere Bestseller',heritage:'Unser Erbe',aboutTitle:'Über Bridget Sandals',aboutText:'Seit 1981 steht Bridget Sandals für handgefertigtes Schuhwerk. Unsere jamaikanischen Wurzeln inspirieren jedes Design und verbinden Tradition mit moderner Eleganz. Jedes Paar wird mit Sorgfalt, Komfort und raffiniertem Inselstil gefertigt.',made:'Für Jeden Schritt Gemacht',madeText:'Von leichten Flats bis zu eleganten Statement-Sandalen verbindet Bridget Sandals echte Handwerkskunst, Komfort und ein poliertes, inselinspiriertes Finish.',reviewsEye:'Was Kunden sagen',reviews:'Kundenbewertungen',visit:'Besuchen Sie Uns',contact:'Kontakt',address:'Adresse',phone:'Telefon',hours:'Öffnungszeiten',footer:'© Bridget Sandals · Elegant handgefertigt für alle',insta:'Instagram'},
    it:{aboutNav:'Chi Siamo',contactNav:'Contattaci',eyebrow:'Elegante artigianato',title:'Bridget Sandals',hero:'Entra nello stile giamaicano raffinato con sandali creati per comfort, sicurezza ed eleganza quotidiana.',shop:'Acquista la Collezione',best:'I Nostri Best Seller',heritage:'La Nostra Tradizione',aboutTitle:'Chi è Bridget Sandals',aboutText:'Fondata nel 1981, Bridget Sandals ha una ricca storia nelle calzature artigianali. Le nostre radici giamaicane ispirano ogni design, unendo tradizione ed eleganza moderna. Ogni paio è creato con cura, comfort e stile isolano raffinato.',made:'Creati per Ogni Passo',madeText:'Dai sandali bassi facili da indossare ai modelli raffinati, Bridget Sandals unisce artigianato autentico, comfort e una finitura ispirata all’isola.',reviewsEye:'Cosa dicono i clienti',reviews:'Recensioni dei Clienti',visit:'Visitateci',contact:'Contattaci',address:'Indirizzo',phone:'Telefono',hours:'Orari di Apertura',footer:'© Bridget Sandals · Elegante artigianato per tutti',insta:'Instagram'}
  };
  const sel=document.getElementById('language');
  function apply(lang){
    const x=t[lang]||t.en; document.documentElement.lang=lang; localStorage.setItem('bridgetLang',lang);
    const nav=document.querySelectorAll('.header-links a'); if(nav[0]) nav[0].textContent=x.aboutNav; if(nav[1]) nav[1].textContent=x.contactNav;
    const heroEye=document.querySelector('.hero .eyebrow'); if(heroEye) heroEye.textContent=x.eyebrow;
    const h1=document.querySelector('.hero h1'); if(h1) h1.textContent=x.title;
    const hp=document.querySelector('.hero p'); if(hp) hp.textContent=x.hero;
    const btn=document.querySelector('.hero .btn'); if(btn) btn.textContent=x.shop;
    const best=document.querySelector('#best-sellers h2'); if(best) best.textContent=x.best;
    const aboutEye=document.querySelector('#about .eyebrow'); if(aboutEye) aboutEye.textContent=x.heritage;
    const aboutTitle=document.querySelector('#about h2'); if(aboutTitle) aboutTitle.textContent=x.aboutTitle;
    const aboutP=document.querySelector('#about p'); if(aboutP) aboutP.textContent=x.aboutText;
    const storyH=document.querySelector('.story h2'); if(storyH) storyH.textContent=x.made;
    const storyP=document.querySelector('.story p'); if(storyP) storyP.textContent=x.madeText;
    const reviewEye=document.querySelector('#reviews .eyebrow'); if(reviewEye) reviewEye.textContent=x.reviewsEye;
    const reviewH=document.querySelector('#reviews h2'); if(reviewH) reviewH.textContent=x.reviews;
    const contactEye=document.querySelector('#contact .eyebrow'); if(contactEye) contactEye.textContent=x.visit;
    const contactH=document.querySelector('#contact h2'); if(contactH) contactH.textContent=x.contact;
    const ps=document.querySelectorAll('.contact-card p');
    if(ps[0]) ps[0].innerHTML='<strong>'+x.address+'</strong><br>Bridget Sandals<br>90 Hope Road, Kingston, Jamaica';
    if(ps[1]) ps[1].innerHTML='<strong>'+x.phone+'</strong><br><a href="tel:+18769681913">+1-876-968-1913</a>';
    if(ps[2]) ps[2].innerHTML='<strong>'+x.hours+'</strong><br>Monday – Friday: 9:00 AM – 6:00 PM<br>Saturday: 10:00 AM – 6:00 PM<br>Sunday: Closed';
    const insta=document.querySelector('.instagram-button'); if(insta) insta.lastChild.textContent=' '+x.insta;
    const foot=document.querySelector('footer'); if(foot) foot.textContent=x.footer;
  }
  const saved=localStorage.getItem('bridgetLang')||'en'; if(sel){ sel.value=saved; sel.addEventListener('change',e=>apply(e.target.value)); } apply(saved);
})();



const slides=[...document.querySelectorAll('.hero-slide')];
const dots=[...document.querySelectorAll('.carousel-dots button')];
let current=0;
function showSlide(i){ slides[current].classList.remove('active'); dots[current].classList.remove('active'); current=(i+slides.length)%slides.length; slides[current].classList.add('active'); dots[current].classList.add('active'); }
dots.forEach((dot,i)=>dot.addEventListener('click',()=>showSlide(i)));
setInterval(()=>showSlide(current+1),5000);



(function(){
  const langInfo={
    en:{label:'English',flag:'gb'}, es:{label:'Español',flag:'es'}, fr:{label:'Français',flag:'fr'}, de:{label:'Deutsch',flag:'de'}, it:{label:'Italiano',flag:'it'}
  };
  function buildPicker(select){
    if(!select || select.dataset.customPickerReady) return;
    select.dataset.customPickerReady='true';
    const picker=document.createElement('div');
    picker.className='custom-language-picker';
    const toggle=document.createElement('button');
    toggle.type='button';
    toggle.className='custom-language-toggle';
    const menu=document.createElement('div');
    menu.className='custom-language-menu';
    function labelFor(value){ const info=langInfo[value]||langInfo.en; return `<span class="flag-icon flag-${info.flag}"></span><span>${info.label}</span>`; }
    function setToggle(){ toggle.innerHTML=labelFor(select.value||'en')+' <span aria-hidden="true">▾</span>'; }
    Object.keys(langInfo).forEach(code=>{
      const btn=document.createElement('button');
      btn.type='button';
      btn.className='custom-language-option';
      btn.innerHTML=labelFor(code);
      btn.addEventListener('click',()=>{
        select.value=code;
        select.dispatchEvent(new Event('change',{bubbles:true}));
        setToggle();
        picker.classList.remove('open');
      });
      menu.appendChild(btn);
    });
    toggle.addEventListener('click',(e)=>{e.stopPropagation();picker.classList.toggle('open');});
    document.addEventListener('click',()=>picker.classList.remove('open'));
    picker.appendChild(toggle); picker.appendChild(menu);
    select.parentNode.insertBefore(picker, select.nextSibling);
    select.addEventListener('change', setToggle);
    setToggle();
  }
  document.addEventListener('DOMContentLoaded',()=>buildPicker(document.getElementById('language')));
  if(document.readyState!=='loading') buildPicker(document.getElementById('language'));
})();
