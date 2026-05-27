const ADMIN_USER = "davi";
const ADMIN_PASS = "123";

let products = JSON.parse(localStorage.getItem("products")) || [
  { id: 1, name: "Perfume 1", price: 120, img: "images/perfume1.jpg" },
  { id: 2, name: "Perfume 2", price: 150, img: "images/perfume2.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function loadProducts() {
  let container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3 contenteditable="true" onblur="editName(${p.id}, this.innerText)">${p.name}</h3>
        <p>R$ ${p.price}</p>
        <button onclick="addCart(${p.id})">Comprar</button>
      </div>
    `;
  });

  updateCartCount();
}

function editName(id, newName) {
  let user = JSON.parse(localStorage.getItem("user"));

  if (user?.user === ADMIN_USER) {
    let product = products.find(p => p.id === id);
    product.name = newName;
    saveProducts();
  } else {
    alert("Apenas admin pode editar!");
  }
}

function addCart(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);
  saveCart();
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

function openCart() {
  let modal = document.getElementById("cart");
  let items = document.getElementById("cart-items");

  items.innerHTML = "";

  let total = 0;

  cart.forEach(p => {
    total += p.price;
    items.innerHTML += `<p>${p.name} - R$${p.price}</p>`;
  });

  document.getElementById("total").innerText = total;

  modal.style.display = "block";
}

function openLogin() {
  document.getElementById("login").style.display = "block";
}

function saveUser() {
  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;
  let address = document.getElementById("address").value;

  localStorage.setItem("user", JSON.stringify({ user, pass, address }));
  alert("Salvo!");
}

function finalizarPedido() {
  let user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Faça login primeiro!");
    return;
  }

  let total = cart.reduce((sum, p) => sum + p.price, 0);

  let mensagem = `Pedido:%0A`;
  cart.forEach(p => {
    mensagem += `- ${p.name} R$${p.price}%0A`;
  });

  mensagem += `Total: R$${total}%0AEndereço: ${user.address}`;

  let numero = "5511999999999"; // +55 11 94821-0662

  document.getElementById("whatsappBtn").href =
    `https://wa.me/${numero}?text=${mensagem}`;

  document.getElementById("payment").style.display = "block";
}

loadProducts();