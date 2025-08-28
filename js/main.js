import { DATA, IMG } from './data.js';
import { cart, money, addToCart, updateBarDOM } from './cart.js';
import { renderSmoothies, renderSimple, renderWithExtras, renderSandwiches } from './ui.js';
import { openCartModal } from './modals.js'; // 👈 solo agregamos esto
import { renderBebidasAgrupadas } from './ui.js';
renderBebidasAgrupadas(DATA.bebidas, document.getElementById('bebidas'), IMG.bebidas);


// puente simple para que UI pueda llamar addToCart sin import circular
window.__addToCartFromUI = (item)=>addToCart(item);

// Render inicial
renderSmoothies(DATA.smoothies, document.getElementById('smoothies'), IMG.smoothies);
renderSimple  (DATA.bebidas,   document.getElementById('bebidas'),    IMG.bebidas);
renderWithExtras(DATA.ensaladas, document.getElementById('ensaladas'), IMG.ensaladas, DATA.ensaladasExtras, "Extras");
renderWithExtras(DATA.focaccias, document.getElementById('focaccias'), IMG.focaccias, DATA.focacciasExtras, "Ingredientes extra");
renderSandwiches(DATA.sandwiches, document.getElementById('sandwiches'), IMG.sandwiches);
renderWithExtras(DATA.pizzapita,  document.getElementById('pizzapita'), IMG.pizzapita, DATA.pizzapitaExtras, "Ingredientes extra");
updateBarDOM();

// Cart bar actions
document.getElementById('btnVerCarrito').addEventListener('click', openCartModal);
document.getElementById('btnPagar').addEventListener('click', ()=>{
  if(!cart.length) return openCartModal();
  location.href='./pago.html';
});
