
    const CART_STORAGE_KEY = 'bridgetSandalsCart';
    const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
    const currencySelect = document.getElementById('currency');
    const savedCurrency = localStorage.getItem('bridgetSandalsCartCurrency') || 'USD';
    currencySelect.value = savedCurrency;
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    const deliveryMode = document.getElementById('deliveryMode');
    const addressBox = document.getElementById('addressBox');
    const deliveryAddress = document.getElementById('deliveryAddress');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const errorBox = document.getElementById('errorBox');
    let currentTotal = 0;

    function money(value, currency) {
      const amount = Number(value || 0);
      if (currency === 'JMD') return `JMD$${amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
      return `USD$${amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
    }
    function renderRows(target, includeLabels=true) {
      const currency = currencySelect.value;
      let total = 0;
      const rows = cart.map(item => {
        const price = currency === 'JMD' ? item.jmd : item.usd;
        const line = price * item.qty;
        total += line;
        return `<tr><td data-label="Item"><strong>${item.name}</strong><br><span style="color:var(--muted)">Colour: ${item.colour}<br>Size: ${item.size}</span></td><td class="qty" data-label="Qty">${item.qty}</td><td class="price" data-label="Price">${money(price, currency)}</td><td class="line-total" data-label="Total">${money(line, currency)}</td></tr>`;
      }).join('');
      target.innerHTML = `<table><thead><tr><th>Item</th><th class="qty">Qty</th><th class="price">Price</th><th class="line-total">Total</th></tr></thead><tbody>${rows}</tbody></table>`;
      return total;
    }
    function renderCheckout() {
      const currency = currencySelect.value;
      localStorage.setItem('bridgetSandalsCartCurrency', currency);
      if (!cart.length) {
        checkoutItems.innerHTML = '<div class="empty">Your cart is empty.</div>';
        checkoutTotal.textContent = money(0, currency);
        placeOrderBtn.disabled = true;
        return;
      }
      currentTotal = renderRows(checkoutItems);
      checkoutTotal.textContent = money(currentTotal, currency);
      placeOrderBtn.disabled = false;
    }
    function toggleAddress() {
      const needsAddress = deliveryMode.value === 'Delivery to address';
      addressBox.style.display = needsAddress ? 'block' : 'none';
      deliveryAddress.required = needsAddress;
    }
    function showError(message) {
      errorBox.textContent = message;
      errorBox.style.display = 'block';
    }
    function clearError() { errorBox.style.display = 'none'; errorBox.textContent = ''; }
    function generateReceipt() {
      clearError();
      if (!cart.length) return showError('Your cart is empty.');
      const name = document.getElementById('customerName').value.trim();
      const email = document.getElementById('customerEmail').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      const payment = document.getElementById('paymentMode').value;
      const delivery = deliveryMode.value;
      const address = deliveryAddress.value.trim();
      const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ' .-]{2,}$/;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      const digitsOnly = phone.replace(/\D/g, '');
      const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[\s\-.0-9]{6,}$/;
      if (!nameRegex.test(name) || /\d/.test(name)) return showError('Please enter a valid name without numbers.');
      if (!emailRegex.test(email)) return showError('Please enter a valid email address.');
      if (!phoneRegex.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15) return showError('Please enter a valid phone number.');
      if (delivery === 'Delivery to address' && !address) return showError('Please enter your delivery address.');
      const currency = currencySelect.value;
      const orderNo = 'BS-' + Date.now().toString().slice(-8);
      const now = new Date();
      document.getElementById('receiptMeta').textContent = `Receipt No. ${orderNo} • ${now.toLocaleString()}`;
      document.getElementById('receiptDetails').innerHTML = `
        <div><strong>Customer</strong><br>${name}<br><span style="color:var(--muted)">${email}<br>${phone}</span></div>
        <div><strong>Payment Method</strong><br>${payment}</div>
        <div><strong>Mode of Delivery</strong><br>${delivery}</div>
        <div><strong>Delivery Address</strong><br>${delivery === 'Delivery to address' ? address : 'N/A - In-store pickup'}</div>
      `;
      const receiptTotal = renderRows(document.getElementById('receiptItems'));
      document.getElementById('receiptTotal').textContent = money(receiptTotal, currency);
      document.getElementById('receiptCard').style.display = 'block';
      document.getElementById('receiptCard').scrollIntoView({ behavior:'smooth', block:'start' });
    }
    currencySelect.addEventListener('change', renderCheckout);
    deliveryMode.addEventListener('change', toggleAddress);
    placeOrderBtn.addEventListener('click', generateReceipt);
    toggleAddress();
    renderCheckout();
  


(function(){
 const dict={
  en:{back:'← Back to Our Catalogue',checkout:'Checkout',subtitle:'Review your selected items and complete your order details.',currency:'Currency',total:'Total',name:'Customer Name',email:'Email Address',phone:'Phone Number',delivery:'Mode of Delivery',pickup:'In-store pickup',deliver:'Delivery to address',payment:'Payment Method',credit:'Credit Card',debit:'Debit Card',paypal:'PayPal',hint:'This records the selected payment method. Connect a payment processor when ready.',address:'Delivery Address',continue:'Continue Shopping',place:'Place Order',receipt:'Order Receipt',paid:'Total Paid / Due',thanks:'Thank You For Shopping With Us',print:'Print Receipt',backCat:'Back to Our Catalogue'},
  es:{back:'← Volver a Nuestro Catálogo',checkout:'Pagar',subtitle:'Revise sus artículos seleccionados y complete los detalles de su pedido.',currency:'Moneda',total:'Total',name:'Nombre del Cliente',email:'Correo Electrónico',phone:'Número de Teléfono',delivery:'Modo de Entrega',pickup:'Recogida en tienda',deliver:'Entrega a domicilio',payment:'Método de Pago',credit:'Tarjeta de Crédito',debit:'Tarjeta de Débito',paypal:'PayPal',hint:'Esto registra el método de pago seleccionado. Conecte un procesador de pago cuando esté listo.',address:'Dirección de Entrega',continue:'Seguir Comprando',place:'Realizar Pedido',receipt:'Recibo del Pedido',paid:'Total Pagado / Pendiente',thanks:'Gracias Por Comprar Con Nosotros',print:'Imprimir Recibo',backCat:'Volver al Catálogo'},
  fr:{back:'← Retour à Notre Catalogue',checkout:'Paiement',subtitle:'Vérifiez vos articles sélectionnés et complétez les détails de votre commande.',currency:'Devise',total:'Total',name:'Nom du Client',email:'Adresse E-mail',phone:'Numéro de Téléphone',delivery:'Mode de Livraison',pickup:'Retrait en boutique',deliver:'Livraison à l’adresse',payment:'Méthode de Paiement',credit:'Carte de Crédit',debit:'Carte de Débit',paypal:'PayPal',hint:'Cela enregistre la méthode de paiement choisie. Connectez un processeur de paiement lorsque vous êtes prêt.',address:'Adresse de Livraison',continue:'Continuer les Achats',place:'Passer la Commande',receipt:'Reçu de Commande',paid:'Total Payé / Dû',thanks:'Merci Pour Votre Achat',print:'Imprimer le Reçu',backCat:'Retour au Catalogue'},
  de:{back:'← Zurück zum Katalog',checkout:'Kasse',subtitle:'Prüfen Sie Ihre ausgewählten Artikel und vervollständigen Sie Ihre Bestelldaten.',currency:'Währung',total:'Gesamt',name:'Kundenname',email:'E-Mail-Adresse',phone:'Telefonnummer',delivery:'Lieferart',pickup:'Abholung im Geschäft',deliver:'Lieferung an Adresse',payment:'Zahlungsmethode',credit:'Kreditkarte',debit:'Debitkarte',paypal:'PayPal',hint:'Dies speichert die ausgewählte Zahlungsmethode. Verbinden Sie später einen Zahlungsanbieter.',address:'Lieferadresse',continue:'Weiter Einkaufen',place:'Bestellung Aufgeben',receipt:'Bestellbeleg',paid:'Bezahlt / Fällig Gesamt',thanks:'Danke Für Ihren Einkauf',print:'Beleg Drucken',backCat:'Zurück zum Katalog'},
  it:{back:'← Torna al Catalogo',checkout:'Checkout',subtitle:'Controlla gli articoli selezionati e completa i dettagli dell’ordine.',currency:'Valuta',total:'Totale',name:'Nome Cliente',email:'Indirizzo Email',phone:'Numero di Telefono',delivery:'Metodo di Consegna',pickup:'Ritiro in negozio',deliver:'Consegna all’indirizzo',payment:'Metodo di Pagamento',credit:'Carta di Credito',debit:'Carta di Debito',paypal:'PayPal',hint:'Questo registra il metodo di pagamento selezionato. Collega un processore di pagamento quando sei pronto.',address:'Indirizzo di Consegna',continue:'Continua lo Shopping',place:'Effettua Ordine',receipt:'Ricevuta Ordine',paid:'Totale Pagato / Dovuto',thanks:'Grazie Per Aver Acquistato Da Noi',print:'Stampa Ricevuta',backCat:'Torna al Catalogo'}
 };
 const sel=document.getElementById('language');
 function setText(q,v){const e=document.querySelector(q); if(e)e.textContent=v;}
 function apply(lang){const x=dict[lang]||dict.en; document.documentElement.lang=lang; localStorage.setItem('bridgetLang',lang);
  setText('.back',x.back); setText('#checkoutCard h1',x.checkout); setText('.subtitle',x.subtitle); const cr=document.querySelector('.currency-row'); if(cr&&cr.firstChild)cr.firstChild.textContent=x.currency+' ';
  setText('.total-row span:first-child',x.total); const labels=document.querySelectorAll('.field label');
  if(labels[0])labels[0].textContent=x.name; if(labels[1])labels[1].textContent=x.email; if(labels[2])labels[2].textContent=x.phone; if(labels[3])labels[3].textContent=x.delivery; if(labels[4])labels[4].textContent=x.payment; if(labels[5])labels[5].textContent=x.address;
  const dm=document.querySelector('#deliveryMode'); if(dm){dm.options[0].textContent=x.pickup; dm.options[1].textContent=x.deliver;}
  const pm=document.querySelector('#paymentMode'); if(pm){pm.options[0].textContent=x.credit; pm.options[1].textContent=x.debit; pm.options[2].textContent=x.paypal;}
  setText('.hint',x.hint); const actions=document.querySelectorAll('.checkout-card .button'); if(actions[0])actions[0].textContent=x.continue; if(actions[1])actions[1].textContent=x.place;
  setText('#receiptCard h2',x.receipt); setText('#receiptCard .total-row span:first-child',x.paid); setText('.thank-you',x.thanks); const ra=document.querySelectorAll('.receipt-card .button'); if(ra[0])ra[0].textContent=x.print; if(ra[1])ra[1].textContent=x.backCat;
 }
 const saved=localStorage.getItem('bridgetLang')||'en'; if(sel){sel.value=saved; sel.addEventListener('change',e=>apply(e.target.value));} apply(saved);
})();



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
