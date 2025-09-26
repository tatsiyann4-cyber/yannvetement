// 20 articles de vêtements
const products = [
    { id: 1, name: "T-shirt classique", price: 15, image: "tshirt1.png" },
    { id: 2, name: "Jean slim bleu", price: 35, image: "jean1.png" },
    { id: 3, name: "Robe d'été fleuri", price: 29, image: "robe1.png" },
    { id: 4, name: "Veste en cuir noir", price: 60, image: "veste1.png" },
    { id: 5, name: "Pull col rond", price: 25, image: "pull1.png" },
    { id: 6, name: "Chemise blanche", price: 22, image: "chemise1.png" },
    { id: 7, name: "Short en jean", price: 18, image: "short1.png" },
    { id: 8, name: "Jupe plissée", price: 21, image: "jupe1.png" },
    { id: 9, name: "Sweat à capuche", price: 28, image: "sweat1.png" },
    { id: 10, name: "Blazer élégant", price: 40, image: "blazer1.png" },
    { id: 11, name: "Pantalon chino", price: 30, image: "pantalon1.png" },
    { id: 12, name: "Débardeur basique", price: 13, image: "debardeur1.png" },
    { id: 13, name: "Manteau long", price: 75, image: "manteau1.png" },
    { id: 14, name: "Cardigan tricoté", price: 27, image: "cardigan1.png" },
    { id: 15, name: "T-shirt imprimé", price: 17, image: "tshirt2.png" },
    { id: 16, name: "Jean déchiré", price: 38, image: "jean2.png" },
    { id: 17, name: "Robe de soirée", price: 55, image: "robe2.png" },
    { id: 18, name: "Veste en jean", price: 42, image: "veste2.png" },
    { id: 19, name: "Sweat oversize", price: 34, image: "sweat2.png" },
    { id: 20, name: "Pantalon de jogging", price: 26, image: "jogging.png" }
];

// Affichage des produits
const productsSection = document.getElementById('products');
products.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
        <img src="${prod.image}" alt="${prod.name}">
        <h3>${prod.name}</h3>
        <p>${prod.price} €</p>
        <button class="add-cart-btn" data-id="${prod.id}">Ajouter au panier</button>
    `;
    productsSection.appendChild(div);
});

// Panier
let cart = [];

// Message de confirmation
function showMessage(msg) {
    let msgDiv = document.createElement('div');
    msgDiv.innerText = msg;
    msgDiv.style.position = "fixed";
    msgDiv.style.top = "20px";
    msgDiv.style.left = "50%";
    msgDiv.style.transform = "translateX(-50%)";
    msgDiv.style.background = "#44b215b5";
    msgDiv.style.color = "#fff";
    msgDiv.style.padding = "1em 2em";
    msgDiv.style.borderRadius = "8px";
    msgDiv.style.zIndex = 9999;
    msgDiv.style.fontSize = "1.1em";
    msgDiv.style.boxShadow = "0 2px 8px rgba(44,178,21,0.14)";
    document.body.appendChild(msgDiv);
    setTimeout(() => {
        msgDiv.remove();
    }, 1200);
}

function animateAddToCart(btn) {
    btn.style.transform = "scale(1.12)";
    btn.style.background = "#44b215b5";
    setTimeout(() => {
        btn.style.transform = "";
        btn.style.background = "";
    }, 350);
}

// Gestion des boutons "Ajouter au panier"
document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = parseInt(btn.getAttribute('data-id'));
        addToCart(id, btn);
    });
});

// Ajout au panier avec animation
function addToCart(id, btn=null) {
    const prod = products.find(p => p.id === id);
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += 1;
    } else {
        cart.push({ ...prod, qty: 1 });
    }
    updateCartCount();
    showMessage(`${prod.name} ajouté au panier !`);
    if (btn) animateAddToCart(btn);

    // Sur mobile, scroll vers le panier
    if (window.innerWidth < 600) {
        showCart();
        setTimeout(() => {
            document.getElementById('cart').scrollIntoView({ behavior: "smooth" });
        }, 300);
    }
}

// Affichage du nombre d'articles dans le panier
function updateCartCount() {
    document.getElementById('cart-count').innerText = cart.reduce((acc, item) => acc + item.qty, 0);
}

// Affichage du panier
function showCart() {
    document.getElementById('cart').classList.remove('hidden');
    const items = document.getElementById('cart-items');
    items.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        items.innerHTML += `<li>${item.name} x ${item.qty} (${item.price * item.qty} €)</li>`;
        total += item.price * item.qty;
    });
    document.getElementById('cart-total').innerText = total;
}

// Cacher le panier
function hideCart() {
    document.getElementById('cart').classList.add('hidden');
}