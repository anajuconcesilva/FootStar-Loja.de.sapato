let cart = [];
 
//adicionar produto ao carrinho
 function addToCart(product) {
   cart.push(product);
   updateCart();
 }
 //atualizar o carrinho
 function updateCart() {
   let cartList = document.getElementById('cart-list');
   cartList.innerHTML = '';
   let total = 0;


   cart.forEach(product => {
     let item = document.createElement('li');
 item.textContent = `${product.name} - R$ ${product.price}`;
     cartList.appendChild(item);
     total += product.price;
   });
   document.getElementById('cart-total').textContent = `Total: R$ ${total.toFixed(2)}`;
 }

  //finalizar a compra
 function checkout() {
   alert('Compra finalizada com sucesso!');
 }
  //quando o botão é clicado é passado para a função do carrinho
 document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
   btn.addEventListener('click', e => {
     let product = {
       name: e.target.parentNode.querySelector('h3').textContent,
       price: parseFloat(e.target.parentNode.querySelector('p').textContent.replace('R$ ', ''))
     };
     addToCart(product);
   });
 });
  //quando o botão é clicado a função de finalizar a compra é executada
 document.getElementById('checkout-btn').addEventListener('click', checkout);