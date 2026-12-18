

// Written by Michael Kearns with some input from Google Ai 2026.

let cart = JSON.parse(localStorage.getItem("cart")) || [];   // Google Ai suggested adding the JSON.parse line instead of just []

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

const selectedHobb = document.querySelector("#addHOBB");
const selectedCookies = document.querySelector("#addCookies");
const selectedFBread = document.querySelector("#addFBread");
const selectedClearCart = document.querySelector("#clearCart"); 

let honeyOat = {id: 1, name: "Honey Oat Brown Bread", price: 7.00};
let cookies = {id: 2, name: "Gourmet Cookies", price: 2.00};
let freshBread = {id: 3, name: "Fresh Bread", price: 7.00};

if(selectedHobb) {                          // Google Ai suggested if statements to correct an error
    selectedHobb.addEventListener("click", function() {
        cart.push(honeyOat);
        saveCart();
        console.log(cart);
    });
}

if (selectedCookies) {
    selectedCookies.addEventListener("click", function() {
        cart.push(cookies);
        saveCart();
        console.log(cart);
    });
}

if (selectedFBread) {
    selectedFBread.addEventListener("click", function() {
        cart.push(freshBread);
        saveCart();
        console.log(cart);
    });
}

function clearCart() {
    localStorage.removeItem("cart");
    cart = [];
    window.location.href = "index.html";         // Google Ai suggestion to auto-redirect after clearing cart
}

if (selectedClearCart) {
    selectedClearCart.addEventListener("click", function() {
        clearCart();            
        console.log("Cart is now empty");
        console.log(cart);
    });
}


const header = document.querySelectorAll('.accordion-header');
const items = document.querySelectorAll('.accordion-item');

const header1 = header[0];

const item1 = items[0];

if(header1) {
    header1.addEventListener('click', function() {
        const isActive = item1.classList.contains('active');

        //close all panels
        item1.classList.remove('active');

        //open this panel if it was previously closed
        if (!isActive) {
            item1.classList.add('active');
        }
    });
}

function loadCartData() {
    const savedData = JSON.parse(localStorage.getItem("cart") || []);
    const cartContainer = document.querySelector(".accordion-content");

    cartContainer.innerHTML = ""; 

    for(let i = 0; i < savedData.length; i++) {
        cartContainer.innerHTML += `
        <section class="cart-product">
            <h3>${savedData[i].name}</h3>
            <p class="cart-price">Price: $${savedData[i].price.toFixed(2)}</p>
        </section>
    `
    }
}


loadCartData();

