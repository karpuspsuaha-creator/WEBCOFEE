// DATA PRODUK COFFEE SHOP (Menggunakan Jalur Lokal di Folder yang Sama)
const products = [
    {
        id: 1,
        name: "Premium Iced Latte",
        price: 28000,
        image: "premium-iced-latte.png" // Jalur lokal langsung ke nama file
    },
    {
        id: 2,
        name: "Caramel Macchiato",
        price: 35000,
        image: "caramel-macchiato.png"
    },
    {
        id: 3,
        name: "Americano On The Rocks",
        price: 22000,
        image: "americano-on-the-rocks.png"
    },
    {
        id: 4,
        name: "Velvety Cappuccino",
        price: 30000,
        image: "velvety-cappuccino.png"
    },
    {
        id: 5,
        name: "Authentic Matcha Latte",
        price: 32000,
        image: "authentic-matcha-latte.png"
    },
    {
        id: 6,
        name: "Croissant Butter Classic",
        price: 25000,
        image: "croissant-butter-classic.png"
    }
];

let cart = [];

// RENDER MENU KE HALAMAN WEBSITE
const menuContainer = document.getElementById('menu-container');

function displayMenu() {
    // Pastikan container dibersihkan dulu sebelum render
    if(menuContainer) {
        menuContainer.innerHTML = '';
        
        const loopedProducts = [...products, ...products, ...products];
        
        loopedProducts.forEach(product => {
            const card = document.createElement('div');
            card.classList.add('menu-card');
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="menu-img">
                <div class="menu-info">
                    <h3>${product.name}</h3>
                    <div class="menu-price">Rp ${product.price.toLocaleString('id-ID')}</div>
                    <button class="btn-add" onclick="addToCart(${product.id})">Add To Cart</button>
                </div>
            `;
            menuContainer.appendChild(card);
        });
    }
}

// BUKA & TUTUP SIDEBAR KERANJANG
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('open');
}

// TAMBAH ITEM KE KERANJANG
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

// HAPUS ITEM DARI KERANJANG
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// UPDATE TAMPILAN KERANJANG BELANJA
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-text">Your cart is currently empty.</p>';
        cartCount.innerText = '0';
        cartTotal.innerText = 'Rp 0';
        return;
    }

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

        const itemRow = document.createElement('div');
        itemRow.classList.add('cart-item');
        itemRow.innerHTML = `
            <img src="${item.image}" class="cart-item-img">
            <div class="cart-item-detail">
                <h4>${item.name}</h4>
                <p>Rp ${item.price.toLocaleString('id-ID')}</p>
            </div>
            <div class="cart-item-qty">x${item.quantity}</div>
            <i class="fa-solid fa-trash cart-item-remove" onclick="removeFromCart(${item.id})"></i>
        `;
        cartItemsContainer.appendChild(itemRow);
    });

    cartCount.innerText = totalItems;
    cartTotal.innerText = `Rp ${totalPrice.toLocaleString('id-ID')}`;
}

// INTEGRASI CHECKOUT WHATSAPP
function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    // GANTI NOMOR INI dengan nomor WhatsApp kedai kopimu (Gunakan kode negara, misal +62)
    const nomorWhatsApp = "+6289508520793"; 
    
    let textOrder = "Hello WebCoffee, I would like to order:\n\n";
    let total = 0;

    cart.forEach((item, index) => {
        textOrder += `${index + 1}. ${item.name} (x${item.quantity}) - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`;
        total += item.price * item.quantity;
    });

    textOrder += `\n*Total Payment: Rp ${total.toLocaleString('id-ID')}*`;
    textOrder += `\n\nPlease process my order, thank you!`;

    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${nomorWhatsApp}&text=${encodeURIComponent(textOrder)}`;
    
    window.open(urlWhatsApp, '_blank');
}

// FITUR SCROLL OTOMATIS UNTUK HREF TANPA TANDA PAGAR (home, menu, testimoni)
document.querySelectorAll('.nav-links a, .hero-content .btn').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        // Memastikan targetId sesuai dengan ID section yang dituju (bukan link luar)
        if (targetId === 'home' || targetId === 'menu' || targetId === 'testimoni') {
            e.preventDefault(); 
            
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Kompensasi tinggi melayangnya navbar
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Jalankan fungsi display menu saat halaman dimuat
window.onload = displayMenu;