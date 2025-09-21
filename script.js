// Add item to cart
function addToCart(item, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: item, price: price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${item} added to cart!`);
}

// Load cart items
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartList = document.getElementById("cart-list");
  const totalPrice = document.getElementById("total-price");
  if (!cartList) return;

  cartList.innerHTML = "";
  let total = 0;

  if (cart.length > 0) {
    cart.forEach((item, index) => {
      let li = document.createElement("li");
      li.innerHTML = `<i class="fa-solid fa-mug-saucer"></i> ${item.name} - ₹${item.price} 
        <button onclick="removeItem(${index})">❌</button>`;
      cartList.appendChild(li);
      total += item.price;
    });
    totalPrice.textContent = "Total: ₹" + total;
  } else {
    cartList.innerHTML = "<li>No items in your cart yet.</li>";
    totalPrice.textContent = "";
  }
}

// Remove item from cart
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

// Clear cart
function clearCart() {
  localStorage.removeItem("cart");
  loadCart();
  updateCartCount();
}

// Proceed to checkout
function proceedCheckout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty! Add items before checkout.");
    return;
  }

  localStorage.removeItem("cart");
  updateCartCount();
  window.location.href = "checkout.html";
}

// Update cart count badge
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = document.getElementById("cart-count");
  if (count) {
    count.textContent = cart.length;
    if (cart.length > 0) {
      count.classList.add("animate");
      setTimeout(() => count.classList.remove("animate"), 300);
    }
  }
}

// Initialize on page load
window.onload = function() {
  loadCart();
  updateCartCount();
};
// Add item to cart
// Add item to cart
function addToCart(item, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name: item, price: price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${item} added to cart!`);
}

// Load cart count
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = document.getElementById("cart-count");
    if(count){
        count.textContent = cart.length;
        if(cart.length > 0){
            count.classList.add("animate");
            setTimeout(() => count.classList.remove("animate"), 300);
        }
    }
}

// Contact form submission
document.getElementById('contact-form').addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('form-response').textContent = "Thank you! We will contact you soon ☕";
    this.reset();
});

// Initialize cart count on page load
window.onload = function() {
    updateCartCount();
};
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) backToTop.style.display = 'block';
  else backToTop.style.display = 'none';
});

backToTop.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
// Menu Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.filter;

        menuCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
const offerEnd = new Date();
offerEnd.setHours(offerEnd.getHours() + 24); // 24-hour countdown

function updateCountdown() {
    const now = new Date();
    const diff = offerEnd - now;
    if (diff <= 0) return document.getElementById("countdown").innerText = "Offer Expired";

    const hours = Math.floor(diff / 1000 / 60 / 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    document.getElementById("countdown").innerText = `${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updateCountdown, 1000);
updateCountdown();
function flyToCart(imgSrc, startX, startY) {
    const flyingImg = document.createElement("img");
    flyingImg.src = imgSrc;
    flyingImg.className = "flying-item";
    flyingImg.style.left = startX + "px";
    flyingImg.style.top = startY + "px";
    document.body.appendChild(flyingImg);

    const cartIcon = document.querySelector("#cart-count");
    const rect = cartIcon.getBoundingClientRect();
    setTimeout(() => {
        flyingImg.style.transform = `translate(${rect.left - startX}px, ${rect.top - startY}px) scale(0.1)`;
        flyingImg.style.opacity = 0;
    }, 50);

    setTimeout(() => flyingImg.remove(), 900);
}

// Example usage inside addToCart():
// flyToCart(itemImageSrc, clickEvent.clientX, clickEvent.clientY);
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) current = section.getAttribute('id');
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});
const lightboxLinks = document.querySelectorAll('.lightbox');
const overlay = document.createElement('div');
overlay.id = 'lightbox-overlay';
document.body.appendChild(overlay);

lightboxLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const img = document.createElement('img');
        img.src = link.href;
        overlay.innerHTML = '';
        overlay.appendChild(img);
        overlay.classList.add('active');
    });
});

overlay.addEventListener('click', () => {
    overlay.classList.remove('active');
});
const popup = document.getElementById('newsletter-popup');
const closeBtn = document.querySelector('.close-popup');

// Show popup after 5 seconds
window.addEventListener('load', () => {
    setTimeout(() => popup.classList.add('active'), 5000);
});

closeBtn.addEventListener('click', () => {
    popup.classList.remove('active');
});
const faqButtons = document.querySelectorAll('.faq-question');

faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const answer = btn.nextElementSibling;
        if(answer.style.maxHeight){
            answer.style.maxHeight = null;
        } else {
            document.querySelectorAll('.faq-answer').forEach(a => a.style.maxHeight = null);
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});
function addToCart(item, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ item, price });
  localStorage.setItem("cart", JSON.stringify(cart));

  document.getElementById('cart-count').textContent = cart.length;

  const response = document.getElementById('cart-response');
  response.textContent = `${item} added to cart ✅`;
  response.style.display = 'block';
  setTimeout(() => { response.style.display = 'none'; }, 2000);
}
document.getElementById('cart-count')
document.getElementById('cart-response')
// Initialize cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count in header
function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    if(countEl) countEl.textContent = cart.length;
}

// Add item to cart
function addToCart(itemName, price){
    cart.push({item: itemName, price: price});
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    // Optional notification
    const response = document.getElementById('cart-response');
    if(response){
        response.textContent = `${itemName} added to cart ✅`;
        response.style.display = 'block';
        setTimeout(() => response.style.display = 'none', 2000);
    }
}

// Display cart (cart.html & checkout.html)
function displayCartItems(listEl, totalEl){
    listEl.innerHTML = "";
    let total = 0;

    if(cart.length === 0){
        listEl.innerHTML = "<li>Your cart is empty 🛒</li>";
        totalEl.textContent = "Total: ₹0";
        return;
    }

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.item} - ₹${item.price}`;
        listEl.appendChild(li);
        total += item.price;
    });

    totalEl.textContent = "Total: ₹" + total;
}

// Clear cart
function clearCart(){
    cart = [];
    localStorage.removeItem("cart");
    const cartList = document.getElementById("cart-list");
    const totalEl = document.getElementById("total-price");
    if(cartList && totalEl) displayCartItems(cartList, totalEl);
    updateCartCount();
}

// Checkout flow
function proceedCheckout(){
    if(cart.length === 0){
        alert("⚠️ Your cart is empty!");
        return;
    }
    window.location.href = "checkout.html";
}

// For checkout.html order processing
function startOrderProcess(orderMessageEl, checkoutItemsEl, totalEl){
    // Clear cart display
    checkoutItemsEl.innerHTML = "";
    totalEl.textContent = "";
    cart = [];
    localStorage.removeItem("cart");
    updateCartCount();

    orderMessageEl.style.display = "block";
    orderMessageEl.style.color = "#c78b5f";
    orderMessageEl.textContent = "✅ Order Placed!";

    // Step 1: Preparing
    setTimeout(() => {
        orderMessageEl.textContent = "☕ Your order is being prepared!";
    }, 3000);

    // Step 2: On the Way
    setTimeout(() => {
        orderMessageEl.textContent = "🚚 Your order is on the way!";
    }, 8000);

    // Step 3: Delivered
    setTimeout(() => {
        orderMessageEl.style.color = "green";
        orderMessageEl.textContent = "🎉 Order Delivered! Enjoy your coffee!";
    }, 13000);
}

// Initialize cart count on all pages
document.addEventListener("DOMContentLoaded", updateCartCount);

function updateCartPrice(item, price) {
    if (item === 'Croissants') {
        document.getElementById('croissant-price').textContent = '₹' + price;
    } else if (item === 'Muffins') {
        document.getElementById('muffin-price').textContent = '₹' + price;
    } else if (item === 'Bagels') {
        document.getElementById('bagel-price').textContent = '₹' + price;
    }
}




