let cart = JSON.parse(localStorage.getItem("cart")) || [];
const buttons = document.querySelectorAll(".add-to-cart");

buttons.forEach(button=> {
  button.addEventListener("click", () => {
    const name = button.getAttribute("data-name");
    const price = parseFloat(button.getAttribute("data-price"));
   cart.push({ name, price });
   localStorage.setItem("cart", JSON.stringify(cart));
   alert(name + "added to cart!");
 });
});


// CART PAGE DISPLAY
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");

if (cartItems) {
  let total = 0;

  cart.forEach(item => {
    const div = document.createElement("div");
    div.textContent = item.name + " - $" + item.price;
    cartItems.appendChild(div);

    total += item.price;
  });

  totalDisplay.textContent = "Total: $" + total.toFixed(2);
}