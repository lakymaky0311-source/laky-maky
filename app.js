'use strict';

/* =========================================
   1. PROIZVODI
   ========================================= */

const DEFAULT_PRODUCTS = [
    { id: 'p1', name: 'Božićni anđeli - 3D ukras za drvce', category: 'Božićni program', price: 1, description: 'Božićni anđeo - prodaja po komadu.', image: 'images/1.jpg' },
    { id: 'p2', name: 'Božićni kolačići za drvce', category: 'Božićni program', price: 5, description: 'Set od pet ukrasa.', image: 'images/2.jpg' },
    { id: 'p3', name: 'Božićni anđeo', category: 'Božićni program', price: 1, description: 'Plosnati anđeo za bor. Moguće više boja', image: 'images/andeo1.jpeg' },
    { id: 'p4', name: 'Božićni anđeo', category: 'Božićni program', price: 1, description: 'Plosnati anđeo za bor. Moguće više boja', image: 'images/andeo2.jpeg' },
    { id: 'p5', name: 'Božićni anđeo', category: 'Božićni program', price: 1, description: 'Plosnati anđeo za bor. Moguće više boja', image: 'images/andeo3.jpeg' },
    { id: 'p6', name: 'Božićna spiralna kuglica', category: 'Božićni program', price: 1, description: 'Moderna božićna spiralna kuglica. Moguće više boja.', image: 'images/kuglica1.jpeg' },
    { id: 'p7', name: 'Božićna spiralna kuglica', category: 'Božićni program', price: 1, description: 'Moderna božićna spiralna kuglica. Moguće više boja.', image: 'images/kuglica2.jpeg' },
    { id: 'p8', name: 'Božićna spiralna kuglica', category: 'Božićni program', price: 1, description: 'Moderna božićna spiralna kuglica. Moguće više boja.', image: 'images/kuglica3.jpeg' },
    { id: 'p9', name: 'Kuglica s motivom jelena', category: 'Božićni program', price: 1.50, description: 'Kuglica s motivom jelena', image: 'images/3.jpg' },
    { id: 'p10', name: 'Držači salveta pribora za jelo', category: 'Božićni program', price: 3, description: 'Set od 6 držača salveta pribora za jelo.', image: 'images/4.jpg' },
    { id: 'p11', name: 'Stitch kugla', category: 'Božićni program', price: 2, description: 'Popularni Stitch u obliku kuglice za bor.', image: 'images/5.jpg' },
    { id: 'p12', name: 'Mini pahuljice za drvce - prodaja po komadu', category: 'Božićni program', price: 0.50, description: 'Mini pahuljice za božićno drvce. Moguća prodaja u obliku seta.', image: 'images/6.jpg' },
    { id: 'p13', name: 'Kuglica sa Djedom Božićnjakom', category: 'Božićni program', price: 1, description: 'Prigodna dekoracija za vaš dom.', image: 'images/7.jpg' },
    { id: 'p14', name: 'Kuglica sa saonicama', category: 'Božićni program', price: 1.50, description: 'Prigodna dekoracija za vaš dom.', image: 'images/8.jpg' },
    { id: 'p15', name: 'Personalizirane kuglice s imenima', category: 'Božićni program s imenom', price: 1.50, description: 'Prigodna dekoracija za vaš dom.', image: 'images/9.jpg' },
    { id: 'p16', name: 'Božićna kuglica s mačkom', category: 'Božićni program', price: 1, description: 'Prigodna dekoracija za vaš dom.', image: 'images/10.jpg' },
    { id: 'p17', name: 'Moderna kuglica za drvce', category: 'Božićni program', price: 1, description: 'Prigodna dekoracija za vaš dom.', image: 'images/11.jpg' },
    { id: 'p18', name: 'Božićni Ginger Bread', category: 'Božićni program', price: 1, description: 'Prigodna dekoracija za vaš dom.', image: 'images/12.jpg' },
    { id: 'p19', name: 'Božićne kuglice s raznim motivima - prodaja po komadu', category: 'Božićni program', price: 0.70, description: 'Prigodna dekoracija za vaš dom.', image: 'images/13.jpg' },
    { id: 'p20', name: 'Božićni jelen za bor', category: 'Božićni program', price: 2, description: 'Prigodna dekoracija za vaš dom.', image: 'images/14.jpg' },
    { id: 'p21', name: 'Božićni borić s zvijezdom', category: 'Božićni program', price: 4.50, description: 'Prigodna dekoracija za vaš dom.', image: 'images/15.jpg' },
    { id: 'p22', name: 'Božićni borić s zvijezdom', category: 'Božićni program', price: 4.50, description: 'Prigodna dekoracija za vaš dom.', image: 'images/16.jpg' },
    { id: 'p23', name: 'Božićni borić s lučicom', category: 'Božićni program', price: 3, description: 'Prigodna dekoracija za vaš dom.', image: 'images/17.jpg' },
    { id: 'p24', name: 'Božićni borić', category: 'Božićni program', price: 4, description: 'Prigodna dekoracija za vaš dom.', image: 'images/18.jpg' },
    { id: 'p25', name: 'Božićna zvijezda s led lučicom', category: 'Božićni program', price: 4, description: 'Prigodna dekoracija za vaš dom.', image: 'images/19.jpg' },
    { id: 'p26', name: 'Bor s motivima božićnog sela s led lučicom', category: 'Božićni program', price: 7, description: 'Prigodna dekoracija za vaš dom.', image: 'images/20.jpg' },
    { id: 'p27', name: 'Božićni mjesec s led lučicom', category: 'Božićni program', price: 6, description: 'Prigodna dekoracija za vaš dom.', image: 'images/21.jpg' },
    { id: 'p28', name: 'Božićni spiralni bor', category: 'Božićni program', price: 4, description: 'Prigodna dekoracija za vaš dom.', image: 'images/22.jpg' },
    { id: 'p29', name: 'Božićni anđeo', category: 'Božićni program', price: 3.50, description: 'Prigodna dekoracija za vaš dom.', image: 'images/23.jpg' },
    { id: 'p30', name: 'Božićni bor s visećom kuglicom', category: 'Božićni program', price: 3, description: 'Prigodna dekoracija za vaš dom.', image: 'images/24.jpg' }
];

/* =========================================
   2. BOJE I POMOĆNE FUNKCIJE
   ========================================= */

const AVAILABLE_COLORS = [
    { name: 'Crvena', hex: '#e53935' },
    { name: 'Žuta', hex: '#fdd835' },
    { name: 'Svijetlo plava', hex: '#81d4fa' },
    { name: 'Tamno plava', hex: '#174ea6' },
    { name: 'Bijela', hex: '#ffffff' },
    { name: 'Crna', hex: '#252525' },
    { name: 'Zlatna 18k', hex: '#d4af37' },
    { name: 'Tamno zlatna', hex: '#9a7028' },
    { name: 'Smeđa', hex: '#795548' },
    { name: 'Svijetlo zelena', hex: '#a5d66a' },
    { name: 'Tamno zelena', hex: '#216e39' },
    { name: 'Siva', hex: '#9e9e9e' },
    { name: 'Maslinasto zelena', hex: '#808000' },
    { name: 'Transparentno crvena', hex: 'rgba(229,57,53,0.55)' },
    { name: 'Roza', hex: '#f48fb1' },
    { name: 'Ljubičasta', hex: '#9c27b0' }
];

const money = (amount) => Number(amount).toLocaleString('hr-HR', {
    style: 'currency',
    currency: 'EUR'
});

const $ = (selector) => document.querySelector(selector);

const on = (selector, event, callback) => {
    const element = $(selector);
    if (element) element.addEventListener(event, callback);
    return element;
};

const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
})[character]);

const getColor = (name) => AVAILABLE_COLORS.find((color) => color.name === name);

const products = DEFAULT_PRODUCTS;
let cart = [];
let selectedProductForColor = null;
let selectedColor = '';

try {
    const savedCart = JSON.parse(localStorage.getItem('lakyMakyCart') || '[]');

    if (Array.isArray(savedCart)) {
        cart = savedCart
            .filter((item) =>
                products.some((product) => product.id === item.id) &&
                Number.isInteger(item.qty) &&
                item.qty > 0
            )
            .map((item) => {
                const product = products.find((product) => product.id === item.id);
                const color = getColor(item.color) ? item.color : '';
                return {
                    ...product,
                    cartItemId: item.cartItemId || `${item.id}-${color || 'bez-boje'}-${Math.random().toString(36).slice(2, 9)}`,
                    color,
                    qty: Math.min(item.qty, 99)
                };
            });
    }
} catch (error) {
    cart = [];
}

function saveCart() {
    try {
        localStorage.setItem('lakyMakyCart', JSON.stringify(
            cart.map(({ id, qty, color, cartItemId }) => ({
                id, qty, color, cartItemId
            }))
        ));
    } catch (error) {
        // Košarica radi i bez lokalne pohrane.
    }
}

/* =========================================
   4. KARTICE PROIZVODA I KATALOG
   ========================================= */

const ANCHOR_DATE = '10.9.2026.';

function productCards(selectedProducts) {
    if (!selectedProducts.length) {
        return '<p>Nema proizvoda za odabrani filter.</p>';
    }

    return selectedProducts.map((product) => `
        <article class="product">
            <div class="product-image">
                ${product.image
                    ? `<img src="${safe(product.image)}" alt="${safe(product.name)}" loading="lazy">`
                    : `<div class="placeholder"><img src="images/logo-mark.png" alt="">Laky & Maky</div>`
                }
            </div>
            <div class="product-info">
                <small>${safe(product.category)}</small>
                <h3>${safe(product.name)}</h3>
                <p>${safe(product.description)}</p>
                <div class="product-bottom">
                    <div class="product-price">
                        <strong>${money(product.price)}</strong>
                        <span class="anchor-price">Cijena na dan ${ANCHOR_DATE}: ${money(product.anchorPrice ?? product.price)}</span>
                    </div>
                    <button type="button" data-add="${safe(product.id)}">+ U košaricu</button>
                </div>
            </div>
        </article>
    `).join('');
}

function renderProducts() {
    const searchInput = $('#search');
    const categorySelect = $('#category');
    const productsContainer = $('#products');

    if (!searchInput || !categorySelect || !productsContainer) return;

    const query = searchInput.value.toLocaleLowerCase('hr');
    const category = categorySelect.value;

    const filteredProducts = products.filter((product) => {
        const matchesCategory = !category || product.category === category;
        const searchableText = `${product.name} ${product.description} ${product.category}`.toLocaleLowerCase('hr');
        return matchesCategory && searchableText.includes(query);
    });

    productsContainer.innerHTML = productCards(filteredProducts);
}

function initCatalog() {
    const categorySelect = $('#category');
    if (!$('#products') || !$('#search') || !categorySelect) return;

    const categories = [...new Set(products.map((product) => product.category))];
    categorySelect.innerHTML = '<option value="">Sve kategorije</option>' + categories
        .map((category) => `<option value="${safe(category)}">${safe(category)}</option>`)
        .join('');

    on('#search', 'input', renderProducts);
    on('#category', 'change', renderProducts);

    on('#products', 'click', (event) => {
        const button = event.target.closest('[data-add]');
        if (button) addProduct(button.dataset.add);
    });

    renderProducts();
}

function initFeaturedProducts() {
    const container = $('#featuredProducts');
    if (!container) return;

    container.innerHTML = productCards(products.slice(0, 3));
    container.addEventListener('click', (event) => {
        const button = event.target.closest('[data-add]');
        if (button) addProduct(button.dataset.add);
    });
}

/* =========================================
   5. ODABIR BOJE
   ========================================= */

function openColorModal(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    const modal = $('#colorModal');
    const options = $('#colorOptions');
    const productName = $('#colorProductName');
    const error = $('#colorError');

    if (!modal || !options || !productName) {
        alert('Nedostaje HTML prozor za odabir boje. Provjerite index.html i katalog.html.');
        return;
    }

    selectedProductForColor = product;
    selectedColor = '';
    productName.textContent = product.name;
    error.textContent = '';

    options.innerHTML = AVAILABLE_COLORS.map((color, index) => `
        <button
            type="button"
            class="color-option"
            data-color="${safe(color.name)}"
            aria-label="${safe(color.name)}"
            aria-pressed="false"
            title="${safe(color.name)}"
        >
            <span class="color-swatch ${index === 4 ? 'swatch-light' : ''}"
                  style="--swatch-color:${color.hex}"></span>
            <span class="color-option-name">${safe(color.name)}</span>
        </button>
    `).join('');

    updateSelectedColorLabel();
    modal.classList.remove('hidden');
    $('#confirmColor')?.focus();
}

function updateSelectedColorLabel() {
    const label = $('#selectedColorLabel');
    if (!label) return;

    label.innerHTML = `Odabrana boja: <strong>${safe(selectedColor || 'Nije odabrana')}</strong>`;
}

function closeColorModal() {
    $('#colorModal')?.classList.add('hidden');
    selectedProductForColor = null;
    selectedColor = '';
}

on('#colorOptions', 'click', (event) => {
    const button = event.target.closest('[data-color]');
    if (!button) return;

    selectedColor = button.dataset.color;

    $('#colorOptions')?.querySelectorAll('[data-color]').forEach((option) => {
        const active = option.dataset.color === selectedColor;
        option.classList.toggle('selected', active);
        option.setAttribute('aria-pressed', String(active));
    });

    $('#colorError').textContent = '';
    updateSelectedColorLabel();
});

on('#confirmColor', 'click', () => {
    if (!selectedProductForColor) return;

    if (!getColor(selectedColor)) {
        $('#colorError').textContent = 'Molimo odaberite boju prije dodavanja u košaricu.';
        return;
    }

    const product = selectedProductForColor;
    const existingItem = cart.find((item) =>
        item.id === product.id && item.color === selectedColor
    );

    if (existingItem) {
        existingItem.qty = Math.min(existingItem.qty + 1, 99);
    } else {
        cart.push({
            ...product,
            color: selectedColor,
            cartItemId: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            qty: 1
        });
    }

    closeColorModal();
    renderCart();
    toggleCart(true);
});

on('#closeColorModal', 'click', closeColorModal);
on('#colorModal', 'click', (event) => {
    if (event.target.id === 'colorModal') closeColorModal();
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('#colorModal')?.classList.contains('hidden')) {
        closeColorModal();
    }
});

/* =========================================
   6. KOŠARICA
   ========================================= */

function addProduct(productId) {
    openColorModal(productId);
}

function renderCart() {
    const cartCount = $('#cartCount');
    const cartItems = $('#cartItems');
    const totalElement = $('#total');

    saveCart();
    if (!cartCount || !cartItems || !totalElement) return;

    const totalQuantity = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

    cartCount.textContent = totalQuantity;

    if (cart.length) {
        cartItems.innerHTML = cart.map((item) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <strong>${safe(item.name)}</strong>
                    <br><span class="cart-color">Boja: ${safe(item.color || 'Nije odabrana')}</span>
                    <br><span>${money(item.price)} × ${item.qty}</span>
                    <br><span class="anchor-price">Cijena na dan ${ANCHOR_DATE}: ${money(item.anchorPrice ?? item.price)}</span>
                    <br><strong class="cart-item-subtotal">${money(item.price * item.qty)}</strong>
                </div>
                <div class="cart-quantity">
                    <button type="button" data-minus="${safe(item.cartItemId)}" aria-label="Smanji količinu">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-plus="${safe(item.cartItemId)}" aria-label="Povećaj količinu">+</button>
                    <button type="button" class="remove-item" data-remove="${safe(item.cartItemId)}" aria-label="Ukloni proizvod">×</button>
                </div>
            </div>
        `).join('');
    } else {
        cartItems.innerHTML = '<p>Vaša košarica je prazna.</p>';
    }

    totalElement.textContent = money(totalPrice);
}

function toggleCart(show) {
    const drawer = $('#drawer');
    const overlay = $('#overlay');
    if (!drawer || !overlay) return;

    drawer.classList.toggle('hidden', !show);
    overlay.classList.toggle('hidden', !show);
}

function changeQuantity(cartItemId, change) {
    const item = cart.find((product) => product.cartItemId === cartItemId);
    if (!item) return;

    item.qty = Math.max(0, Math.min(item.qty + change, 99));
    cart = cart.filter((product) => product.qty > 0);
    renderCart();
}

on('#cartItems', 'click', (event) => {
    const button = event.target.closest('[data-plus], [data-minus], [data-remove]');
    if (!button) return;

    if (button.dataset.plus) changeQuantity(button.dataset.plus, 1);
    if (button.dataset.minus) changeQuantity(button.dataset.minus, -1);
    if (button.dataset.remove) {
        cart = cart.filter((item) => item.cartItemId !== button.dataset.remove);
        renderCart();
    }
});

on('#cartBtn', 'click', () => toggleCart(true));
on('#closeCart', 'click', () => toggleCart(false));
on('#overlay', 'click', () => toggleCart(false));

/* =========================================
   7. NAVIGACIJA I PODNOŽJE
   ========================================= */

on('#menuBtn', 'click', () => $('#nav')?.classList.toggle('open'));
on('#nav', 'click', (event) => {
    if (event.target.closest('a')) $('#nav')?.classList.remove('open');
});

const yearElement = $('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

/* =========================================
   8. DOSTAVA
   ========================================= */

const SHIPPING_OPTION = 'Dostava na adresu (besplatno do 20 km)';
const BOXNOW_OPTION = 'BOX NOW paketomat';

function syncDelivery() {
    const delivery = $('#delivery');
    const shippingFields = $('#shipFields');
    const boxFields = $('#boxFields');
    const phone = $('#phone');
    const phoneLabel = $('#phoneLabel');

    if (!delivery || !shippingFields || !phone || !phoneLabel) return;

    const shipping = delivery.value === SHIPPING_OPTION;
    const boxnow = delivery.value === BOXNOW_OPTION;

    shippingFields.classList.toggle('hidden', !shipping);
    shippingFields.disabled = !shipping;

    if (boxFields) {
        boxFields.classList.toggle('hidden', !boxnow);
        boxFields.disabled = !boxnow;
    }

    // Za dostavu i BOX NOW mobitel je obavezan (obavijest o pošiljci)
    phone.required = shipping || boxnow;
    phoneLabel.textContent = (shipping || boxnow) ? 'Broj mobitela *' : 'Telefon';
}

on('#delivery', 'change', syncDelivery);
on('#orderForm', 'reset', () => setTimeout(syncDelivery, 0));

/* =========================================
   9. SLANJE UPITA ZA NARUDŽBU (Web3Forms + EmailJS)
   ========================================= */

async function sendCustomerConfirmation(data) {
    const cfg = window.LAKY_CONFIG || {};

    console.log('[EmailJS] Funkcija je pokrenuta.');
    console.log('[EmailJS] Konfiguracija postoji:', {
        serviceId: Boolean(cfg.emailjsServiceId),
        templateId: Boolean(cfg.emailjsTemplateId),
        publicKey: Boolean(cfg.emailjsPublicKey)
    });

    if (
        !cfg.emailjsServiceId ||
        !cfg.emailjsTemplateId ||
        !cfg.emailjsPublicKey
    ) {
        console.error('[EmailJS] Nedostaje konfiguracija.');
        return false;
    }

    try {
        const response = await fetch(
            'https://api.emailjs.com/api/v1.0/email/send',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    service_id: cfg.emailjsServiceId,
                    template_id: cfg.emailjsTemplateId,
                    user_id: cfg.emailjsPublicKey,
                    template_params: {
                        to_name: data.name,
                        to_email: data.email,
                        order_details: safe(data.items).replace(/\n/g, '<br>'),
                        total: data.total,
                        delivery: data.delivery,
                        address: data.address,
                        note: data.note
                    }
                })
            }
        );

        const responseText = await response.text();

        console.log('[EmailJS] HTTP status:', response.status);
        console.log('[EmailJS] Odgovor servera:', responseText);

        if (!response.ok) {
            return false;
        }

        console.log('[EmailJS] Zahtjev je uspješno prihvaćen.');
        return true;

    } catch (error) {
        console.error('[EmailJS] Greška pri slanju:', error);
        return false;
    }
}


on('#orderForm', 'submit', async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const status = $('#formStatus');
    const button = form.querySelector('[type="submit"]');

    if (!cart.length) {
        status.textContent = 'Dodajte proizvod u košaricu.';
        return;
    }

    const accessKey = window.LAKY_CONFIG?.web3formsKey;
    if (!accessKey) {
        status.textContent = 'Slanje trenutno nije dostupno. Molimo pišite nam na lakymaky0311@gmail.com.';
        return;
    }

    const formData = Object.fromEntries(new FormData(form));
    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const shipping = formData.delivery === SHIPPING_OPTION;
    const boxnow = formData.delivery === BOXNOW_OPTION;
    const address = shipping
        ? `${formData.street} ${formData.houseNumber}, ${formData.postalCode} ${formData.city}`
        : boxnow
            ? `BOX NOW paketomat: ${formData.boxnowLocker}`
            : '-';

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const itemsText = cart.map((item) =>
        `• ${item.name}\n   Boja: ${item.color || 'Nije odabrana'} | Količina: ${item.qty} | Cijena: ${money(item.price * item.qty)}`
    ).join('\n');

    const message = `
NOVI UPIT ZA NARUDŽBU

${itemsText}

UKUPNO: ${money(total)}

KUPAC
Ime i prezime: ${fullName}
E-mail: ${formData.email}
Telefon: ${formData.phone || '-'}
Preuzimanje: ${formData.delivery}
Adresa: ${address}

NAPOMENE I PERSONALIZACIJA
${formData.note || '-'}
    `.trim();

    button.disabled = true;
    status.textContent = 'Šaljemo upit...';

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                access_key: accessKey,
                subject: `Nova narudžba – ${fullName}`,
                from_name: 'Laky & Maky web',
                name: fullName,
                email: formData.email,
                replyto: formData.email,
                message,
                botcheck: ''
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Slanje nije uspjelo.');
        }

        const confirmed = await sendCustomerConfirmation({
            name: fullName,
            email: formData.email,
            items: itemsText,
            total: money(total),
            delivery: formData.delivery,
            address,
            note: formData.note || '-'
        });

        cart = [];
        renderCart();
        form.reset();
        status.textContent = confirmed
            ? 'Hvala! Vaš upit je poslan. Potvrdu primitka poslali smo vam na e-mail (provjerite i neželjenu poštu).'
            : 'Hvala! Vaš upit je poslan. Javit ćemo vam se uskoro.';
    } catch (error) {
        status.textContent = 'Slanje nije uspjelo. Pokušajte ponovno ili nam pišite izravno na e-mail.';
    } finally {
        button.disabled = false;
    }
});


/* =========================================
   9b. GALERIJA RADOVA
   ========================================= */

// Ovdje dodaj/ukloni slike. 'title' je opis koji se vidi u povećanom prikazu.
const WORKS = Array.from({ length: 52 }, (_, i) => ({
    src: `radovi/${i + 1}.jpg`,
    title: 'Personalizirani 3D print'
}));

let lightboxList = [];
let lightboxIndex = 0;

function galleryItems(list) {
    return list.map((work, index) => `
        <button type="button" class="gallery-item" data-work="${index}" aria-label="Povećaj sliku: ${safe(work.title)}">
            <img src="${safe(work.src)}" alt="${safe(work.title)}" loading="lazy">
        </button>
    `).join('');
}

function ensureLightbox() {
    if ($('#lightbox')) return;

    const box = document.createElement('div');
    box.id = 'lightbox';
    box.className = 'lightbox hidden';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = `
        <button type="button" class="lb-close" aria-label="Zatvori">×</button>
        <button type="button" class="lb-nav lb-prev" aria-label="Prethodna slika">‹</button>
        <figure>
            <img src="" alt="">
            <figcaption></figcaption>
        </figure>
        <button type="button" class="lb-nav lb-next" aria-label="Sljedeća slika">›</button>
    `;
    document.body.appendChild(box);

    box.addEventListener('click', (event) => {
        if (event.target === box || event.target.closest('.lb-close')) closeLightbox();
        else if (event.target.closest('.lb-prev')) stepLightbox(-1);
        else if (event.target.closest('.lb-next')) stepLightbox(1);
    });

    let touchStartX = 0;
    box.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    box.addEventListener('touchend', (event) => {
        const diff = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 50) stepLightbox(diff > 0 ? -1 : 1);
    }, { passive: true });
}

function showLightboxImage() {
    const work = lightboxList[lightboxIndex];
    const box = $('#lightbox');
    if (!work || !box) return;

    const image = box.querySelector('img');
    image.src = work.src;
    image.alt = work.title;
    box.querySelector('figcaption').textContent = `${work.title}  (${lightboxIndex + 1}/${lightboxList.length})`;
}

function openLightbox(list, index) {
    ensureLightbox();
    lightboxList = list;
    lightboxIndex = index;
    showLightboxImage();
    $('#lightbox').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    $('#lightbox')?.classList.add('hidden');
    document.body.style.overflow = '';
}

function stepLightbox(change) {
    if (!lightboxList.length) return;
    lightboxIndex = (lightboxIndex + change + lightboxList.length) % lightboxList.length;
    showLightboxImage();
}

document.addEventListener('keydown', (event) => {
    const box = $('#lightbox');
    if (!box || box.classList.contains('hidden')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') stepLightbox(-1);
    if (event.key === 'ArrowRight') stepLightbox(1);
});

function initGallery() {
    const targets = [
        { selector: '#worksGallery', list: WORKS }
    ];

    targets.forEach(({ selector, list }) => {
        const container = $(selector);
        if (!container) return;

        container.innerHTML = galleryItems(list);
        container.addEventListener('click', (event) => {
            const item = event.target.closest('[data-work]');
            if (item) openLightbox(list, Number(item.dataset.work));
        });
    });
}

function initSlider() {
    const slider = $('#worksSlider');
    const track = $('#sliderTrack');
    const dots = $('#sliderDots');
    if (!slider || !track || !dots) return;

    // Na početnoj prikazujemo samo prvih 10 slika (promijeni broj po želji)
    // Upiši brojeve slika koje želiš na početnoj (1 = radovi/1.jpg, 52 = radovi/52.jpg)
    const SLIDES = [47, 46, 43, 41, 38, 21, 5, 4].map((n) => WORKS[n - 1]);
    if (!SLIDES.length) return;

    let current = 0;
    let timer = null;

    track.innerHTML = SLIDES.map((work, index) => `
        <div class="slide">
            <button type="button" class="slide-btn" data-slide="${index}" aria-label="Povećaj sliku: ${safe(work.title)}">
                <img src="${safe(work.src)}" alt="${safe(work.title)}" ${index === 0 ? '' : 'loading="lazy"'}>
            </button>
        </div>
    `).join('');

    dots.innerHTML = SLIDES.map((work, index) =>
        `<button type="button" data-dot="${index}" aria-label="Slika ${index + 1}"></button>`
    ).join('');

    function go(index) {
        current = (index + SLIDES.length) % SLIDES.length;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.querySelectorAll('button').forEach((dot, n) => {
            dot.classList.toggle('active', n === current);
        });
    }

    function stop() {
        clearInterval(timer);
        timer = null;
    }

    function start() {
        stop();
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        timer = setInterval(() => go(current + 1), 4500);
    }

    slider.querySelector('.slider-prev').addEventListener('click', () => { go(current - 1); start(); });
    slider.querySelector('.slider-next').addEventListener('click', () => { go(current + 1); start(); });

    dots.addEventListener('click', (event) => {
        const dot = event.target.closest('[data-dot]');
        if (dot) { go(Number(dot.dataset.dot)); start(); }
    });

    track.addEventListener('click', (event) => {
        const slide = event.target.closest('[data-slide]');
        if (slide) openLightbox(SLIDES, Number(slide.dataset.slide));
    });

    // Pauza kad je miš iznad slidera
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);

    // Listanje prstom
    let touchStartX = 0;
    slider.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].clientX;
        stop();
    }, { passive: true });
    slider.addEventListener('touchend', (event) => {
        const diff = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 40) go(diff > 0 ? current - 1 : current + 1);
        start();
    }, { passive: true });

    go(0);
    start();
}

/* =========================================
   9c. BOŽIĆNA ANIMACIJA NA POČETNOJ
   ========================================= */

function initXmas() {
    const greeting = $('#xmasGreeting');
    const snow = $('#snow');
    const lights = $('#xmasLights');
    if (!greeting || !snow || !lights) return;

    // Animacija se prikazuje do 10. siječnja 2027., poslije se sama ukloni
    if (new Date() > new Date('2027-01-10T23:59:59')) {
        [greeting, snow, lights].forEach((element) => element.remove());
        return;
    }

    const colors = ['#e53935', '#fdd835', '#43a047', '#29b6f6', '#f48fb1'];
    lights.innerHTML = Array.from({ length: 16 }, (_, i) =>
        `<span style="--c:${colors[i % colors.length]};animation-delay:${(i % 5) * 0.35}s"></span>`
    ).join('');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    snow.innerHTML = Array.from({ length: 40 }, () => {
        const size = 2 + Math.random() * 4;
        return `<i style="left:${Math.random() * 100}%;width:${size}px;height:${size}px;opacity:${0.4 + Math.random() * 0.6};animation-duration:${6 + Math.random() * 8}s;animation-delay:-${Math.random() * 12}s"></i>`;
    }).join('');
}

/* =========================================
   10. POKRETANJE APLIKACIJE
   ========================================= */

initCatalog();
initFeaturedProducts();
renderCart();
initGallery(); 
syncDelivery();
initSlider();
initXmas(); 
