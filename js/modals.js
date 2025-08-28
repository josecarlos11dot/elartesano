// Un solo import para todo lo que usa este módulo
import { addToCart, money, cart, inc, dec, removeItem, cartTotal } from './cart.js';

const $ov      = document.getElementById('overlay');
const $title   = document.getElementById('modTitle');
const $desc    = document.getElementById('modDesc');
const $content = document.getElementById('modContent');

const addBtn    = document.getElementById('modAdd');
const cancelBtn = document.getElementById('modCancel');

// Estado actual del modal
let pending = null;

// ——— Utilidades ——————————————————————————————————————————————
function setAddMode() {
  addBtn.textContent = 'Agregar';
  addBtn.onclick = confirmModal;   // clave: .onclick (no addEventListener)
  cancelBtn.textContent = 'Cancelar';
}
function setPayMode() {
  addBtn.textContent = 'Pagar ahora';
  addBtn.onclick = () => { if (!cart.length) return; location.href = './pago.html'; };
  cancelBtn.textContent = 'Cerrar';
}

export function closeModal() {
  pending = null;
  setAddMode();                    // reset a modo “Agregar” por defecto
  $ov.classList.remove('show');
  $content.innerHTML = '';
}

export function confirmModal() {
  if (!pending || typeof pending.getResult !== 'function') return;
  const result = pending.getResult();
  if (!result) return;             // si faltan selecciones (ej. base), no hace nada
  addToCart(result);
  closeModal();
}

// Cerrar al pulsar fuera
$ov.addEventListener('click', (e) => { if (e.target === $ov) closeModal(); });
// Botones por defecto en “Agregar”
cancelBtn.onclick = closeModal;
addBtn.onclick    = confirmModal;

// ——— Modales de personalización ——————————————————————————————
export function openSmoothieModal(item) {
  setAddMode();                    // ✅ asegura que “Agregar” funcione
  pending = {
    type: 'smoothie', item,
    getResult() {
      const base = document.querySelector('input[name="base"]:checked')?.value;
      if (!base) { alert('Elige una base'); return null; }
      const map = { agua: { p: 80, t: 'Agua' }, leche: { p: 85, t: 'Leche' }, kefir: { p: 120, t: 'Kéfir' } };
      const opt = map[base];
      return { id: item.id + '_' + base, nombre: `${item.nombre} (${opt.t})`, precio: opt.p, mods: [opt.t] };
    }
  };

  $title.textContent = item.nombre;
  $desc.textContent  = item.desc || 'Elige la base';
  $content.innerHTML = `
    <div class="opt-group">
      <div class="opt-title">Base</div>
      <div class="opt"><input type="radio" id="b1" name="base" value="agua"><label for="b1">Agua <small>${money(80)}</small></label></div>
      <div class="opt"><input type="radio" id="b2" name="base" value="leche"><label for="b2">Leche entera / deslactosada <small>${money(85)}</small></label></div>
      <div class="opt"><input type="radio" id="b3" name="base" value="kefir"><label for="b3">Kéfir <small>${money(120)}</small></label></div>
    </div>`;
  $ov.classList.add('show');
}

export function openSandwichModal(item) {
  setAddMode();                    // ✅ asegura que “Agregar” funcione
  pending = {
    type: 'sandwich', item,
    getResult() {
      const pan = document.querySelector('input[name="pan"]:checked')?.value;
      const ad  = document.querySelector('input[name="aderezo"]:checked')?.value;
      if (!pan || !ad) { alert('Elige pan y aderezo'); return null; }
      const panMap = { multigrano: { p: 0, t: 'Multigrano' }, sourdough: { p: 0, t: 'Sourdough' }, bagel: { p: 10, t: 'Bagel +$10' } };
      const extra   = panMap[pan].p;
      const panText = panMap[pan].t;
      const adText  = (ad === 'ajocilantro') ? 'Ajo–Cilantro' : 'Miel–Mostaza';
      return { id: `${item.id}_${pan}_${ad}`, nombre: `${item.nombre} [${panText} · ${adText}]`, precio: item.precio + extra, mods: [panText, adText] };
    }
  };

  $title.textContent = item.nombre;
  $desc.textContent  = item.desc || 'Personaliza tu sándwich';
  $content.innerHTML = `
    <div class="opt-group">
      <div class="opt-title">Pan</div>
      <div class="opt"><input type="radio" id="p1" name="pan" value="multigrano"><label for="p1">Multigrano</label></div>
      <div class="opt"><input type="radio" id="p2" name="pan" value="sourdough"><label for="p2">Sourdough (natural)</label></div>
      <div class="opt"><input type="radio" id="p3" name="pan" value="bagel"><label for="p3">Bagel <small>+${money(10)}</small></label></div>
    </div>
    <div class="opt-group">
      <div class="opt-title">Aderezo</div>
      <div class="opt"><input type="radio" id="a1" name="aderezo" value="mielmostaza"><label for="a1">Miel–Mostaza</label></div>
      <div class="opt"><input type="radio" id="a2" name="aderezo" value="ajocilantro"><label for="a2">Ajo–Cilantro</label></div>
    </div>`;
  $ov.classList.add('show');
}

export function openExtrasModal(item, extrasArray, label = "Ingredientes extra") {
  setAddMode();                    // ✅ asegura que “Agregar” funcione
  pending = {
    type: 'extras', item,
    getResult() {
      const checks = [...document.querySelectorAll('input[name="mods"]:checked')];
      const sel = checks.map(ch => {
        const [id, nombre, precio] = ch.value.split('|');
        return { id, nombre, precio: Number(precio) };
      });
      const extrasSum = sel.reduce((a, b) => a + b.precio, 0);
      const mods = sel.map(x => x.nombre);
      return {
        id: item.id + (sel.length ? '_ex' : ''),
        nombre: item.nombre + (mods.length ? ` (${mods.join(', ')})` : ''),
        precio: item.precio + extrasSum,
        mods
      };
    }
  };

  const list = extrasArray.map(ex => `
    <div class="opt">
      <input type="checkbox" id="${ex.id}" name="mods" value="${ex.id}|${ex.nombre}|${ex.precio}">
      <label for="${ex.id}">${ex.nombre} <small>+${money(ex.precio)}</small></label>
    </div>`).join("");

  $title.textContent = item.nombre;
  $desc.textContent  = item.desc || `Elige ${label.toLowerCase()} opcionales`;
  $content.innerHTML = `
    <div class="opt-group">
      <div class="opt-title">${label}</div>
      ${list}
      <div style="margin-top:8px; display:flex; justify-content:space-between; font-weight:800;">
        <span>Total</span>
        <span id="extrasTotal">${money(item.precio)}</span>
      </div>
    </div>`;

  $content.addEventListener('change', (e) => {
    if (e.target.name !== "mods") return;
    const checks = [...$content.querySelectorAll('input[name="mods"]:checked')];
    const extrasSum = checks.reduce((a, ch) => a + Number(ch.value.split('|')[2]), 0);
    const totalEl = document.getElementById('extrasTotal');
    if (totalEl) totalEl.textContent = money(item.precio + extrasSum);
  });

  $ov.classList.add('show');
}

// ——— Carrito ————————————————————————————————————————————————
export function openCartModal() {
  pending = null;
  $title.textContent = 'Tu pedido';
  $desc.textContent  = cart.length ? 'Revisa y ajusta tus artículos' : 'Tu carrito está vacío';
  $content.innerHTML = cart.length ? renderCartTable() : '';
  setPayMode();

  // Delegación de eventos +/-/eliminar
  $content.onclick = (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    const idx = Number(btn.closest('[data-idx]')?.dataset.idx ?? -1);
    if (idx < 0) return;

    const item = cart[idx];
    if (act === 'inc') inc(item);
    if (act === 'dec') dec(item);
    if (act === 'del') removeItem(item);

    $content.innerHTML = cart.length ? renderCartTable() : '';
    $desc.textContent  = cart.length ? 'Revisa y ajusta tus artículos' : 'Tu carrito está vacío';
    addBtn.disabled    = !cart.length;
  };

  $ov.classList.add('show');
}

function renderCartTable() {
  const rows = cart.map((x, i) => `
    <div class="row" data-idx="${i}" style="display:grid; grid-template-columns:1fr auto auto auto; gap:10px; align-items:center; padding:8px 0; border-bottom:1px solid var(--line);">
      <div>
        <div style="font-weight:700">${x.nombre}</div>
        ${x.mods?.length ? `<div style="color:#7a6a62; font-size:13px">${x.mods.join(', ')}</div>` : ''}
      </div>
      <div style="display:flex; align-items:center; gap:6px;">
        <button class="x" data-act="dec" title="Menos">−</button>
        <strong>${x.cantidad}</strong>
        <button class="x" data-act="inc" title="Más">+</button>
      </div>
      <div><strong>${money(x.cantidad * x.precio)}</strong></div>
      <button class="x" data-act="del" title="Eliminar">✕</button>
    </div>
  `).join('');

  return `
    <div class="opt-group" style="border-top:0; padding-top:0;">
      ${rows || '<div style="padding:8px 0;">(Vacío)</div>'}
      <div style="display:flex; justify-content:space-between; padding-top:10px; font-weight:800;">
        <span>Total</span>
        <span>${money(cartTotal())}</span>
      </div>
    </div>
  `;
}
