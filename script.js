// Shopping Cart Management
function scrollToModels(){

    document.getElementById("models").scrollIntoView({
        behavior:"smooth"
    });

}

let cart = [];

function addToCart(model,price){

    cart.push({model,price});

    updateCart();

}

function updateCart(){

    const cartItems = document.getElementById("cartItems");

    if(cart.length === 0){

        cartItems.innerHTML = `
        <p class="empty-cart">
            Your cart is empty. Add your dream Tesla now.
        </p>
        `;

    }else{

        cartItems.innerHTML = "";

        cart.forEach(item=>{

            cartItems.innerHTML += `
            <div style="display:flex;justify-content:space-between;margin-bottom:20px;padding-bottom:15px;border-bottom:1px solid #ddd;">
                <strong>${item.model}</strong>
                <span>$${item.price.toLocaleString()}</span>
            </div>
            `;

        });

    }

    let subtotal = cart.reduce((sum,item)=>sum + item.price,0);

    let tax = subtotal * 0.1;

    let total = subtotal + tax;

    document.getElementById("subtotal").innerText =
    `$${subtotal.toLocaleString()}`;

    document.getElementById("tax").innerText =
    `$${tax.toLocaleString()}`;

    document.getElementById("total").innerText =
    `$${total.toLocaleString()}`;

}

function clearCart(){

    cart = [];

    updateCart();

}

function checkout(){

    if(cart.length === 0){

        alert("Your cart is empty.");

    }else{

        alert("Checkout successful!");

    }

}
