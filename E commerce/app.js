let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartDisplay() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('cart-count').textContent = cartCount;
    document.getElementById('cart-total').textContent = cartTotal.toLocaleString();
    
    if (document.getElementById('modal-cart-total')) {
        document.getElementById('modal-cart-total').textContent = cartTotal.toLocaleString();
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
}


function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    
    updateCartDisplay();
    updateCartModal();
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCartDisplay();
    updateCartModal();
}

function updateCartModal() {
    const cartItemsDiv = document.getElementById('cart-items');
    if (!cartItemsDiv) return;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong><br>
                $${item.price.toLocaleString()} x ${item.quantity}
            </div>
            <div>
                <strong>$${(item.price * item.quantity).toLocaleString()}</strong>
                <button onclick="removeFromCart('${item.name}')" class="remove-btn">Remove</button>
            </div>
        </div>
    `).join('');
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (modal.style.display === 'block') {
        modal.style.display = 'none';
    } else {
        modal.style.display = 'block';
        updateCartModal();
    }
}

if (document.getElementById('search')) {
    document.getElementById('search').addEventListener('input', function() {
        const keyword = this.value.toLowerCase().trim();
        const categories = document.querySelectorAll('#product-list > div');
        
        categories.forEach(div => {
            const h2 = div.querySelector('h2');
            if (h2) {
                if (keyword === '' || h2.textContent.toLowerCase().includes(keyword)) {
                    div.style.display = 'block';
                } else {
                    div.style.display = 'none';
                }
            }
        });
    });
}

function setupProductSearch() {
    const searchInput = document.getElementById('search');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const keyword = this.value.toLowerCase().trim();
        const products = document.querySelectorAll('#product-list > div');
        
        products.forEach(div => {
            const h3 = div.querySelector('h3');
            if (h3) {
                if (keyword === '' || h3.textContent.toLowerCase().includes(keyword)) {
                    div.style.display = 'block';
                } else {
                    div.style.display = 'none';
                }
            }
        });
    });
}

window.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    setupProductSearch();
});

window.onclick = function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
