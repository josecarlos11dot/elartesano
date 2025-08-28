export const cartKey = "cart_elartesano";
export const cart = JSON.parse(localStorage.getItem(cartKey) || "[]");

export const money = (n) => new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN'
}).format(n);

// 🔑 Clave única por producto+mods para manipular cantidades
const modsKey = (mods=[]) => JSON.stringify(mods||[]);
const keyOf = (item) => item.id + "|" + modsKey(item.mods);

function persist(){ localStorage.setItem(cartKey, JSON.stringify(cart)); }

export function addToCart(item){
  const k = keyOf(item);
  const ex = cart.find(x => keyOf(x) === k);
  if (ex) ex.cantidad += 1;
  else cart.push({ ...item, cantidad: 1 });
  persist(); updateBarDOM();
}

export function inc(item){ 
  const k = keyOf(item);
  const ex = cart.find(x => keyOf(x) === k);
  if (ex) ex.cantidad += 1;
  persist(); updateBarDOM();
}

export function dec(item){
  const k = keyOf(item);
  const ex = cart.find(x => keyOf(x) === k);
  if (!ex) return;
  ex.cantidad -= 1;
  if (ex.cantidad <= 0) {
    const i = cart.indexOf(ex);
    if (i >= 0) cart.splice(i,1);
  }
  persist(); updateBarDOM();
}

export function removeItem(item){
  const k = keyOf(item);
  const idx = cart.findIndex(x => keyOf(x) === k);
  if (idx >= 0) cart.splice(idx,1);
  persist(); updateBarDOM();
}

export function cartCount(){ return cart.reduce((a,b)=>a+b.cantidad,0); }
export function cartTotal(){ return cart.reduce((a,b)=>a+b.cantidad*b.precio,0); }

export function updateBarDOM(){
  const bar = document.getElementById('cartBar');
  if(!bar) return;
  const count = cartCount();
  const total = cartTotal();
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');
  if(countEl) countEl.textContent = count + (count===1?' artículo':' artículos');
  if(totalEl) totalEl.textContent = money(total);
  bar.style.display = count>0 ? 'flex' : 'none';
}
