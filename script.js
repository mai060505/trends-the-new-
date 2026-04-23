let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

function addToCart(name, price) {
  cart.push({name, price});
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  let list = document.getElementById("cart-items");
  let count = document.getElementById("cart-count");
  let totalBox = document.getElementById("total");

  list.innerHTML = "";
  total = 0;

  cart.forEach(item => {
    let li = document.createElement("li");
    li.innerText = item.name + " - ₹" + item.price;
    list.appendChild(li);
    total += item.price;
  });

  count.innerText = cart.length;
  totalBox.innerText = total;
}

updateCart();