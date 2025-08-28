// js/ui.js — COMPLETO

import { money } from './cart.js';
import { IMG } from './data.js';
import { openSmoothieModal, openSandwichModal, openExtrasModal } from './modals.js';

// Tarjeta con 1 o 2 botones (el 2º es opcional)
export function cardHTML(img, title, desc, priceText, primaryText, secondaryText = null){
  return `
    <article class="card">
      <img class="thumb"
           src="${img}"
           alt="${title}"
           loading="lazy"
           onerror="this.src='assets/img/refrescos.jpg'"/>
      <div class="content">
        <div class="title">${title}</div>
        ${desc ? `<div class="meta">${desc}</div>`:''}
        <div class="actions">
          <span class="price">${priceText}</span>
          <div style="display:flex; gap:8px;">
            <button class="primary">${primaryText}</button>
            ${secondaryText ? `<button class="ghost secondary">${secondaryText}</button>` : ''}
          </div>
        </div>
      </div>
    </article>`;
}

// Smoothies → requieren base: 1 botón
export function renderSmoothies(list, mount, smoothieImgs){
  mount.innerHTML = "";
  list.forEach((i, idx)=>{
    const el = document.createElement('div');
    const foto = i.img || smoothieImgs[idx % smoothieImgs.length];
    el.innerHTML = cardHTML(foto, i.nombre, i.desc, `desde ${money(80)}`, "Elegir base");
    el.querySelector('button.primary').addEventListener('click', ()=>openSmoothieModal(i));
    mount.appendChild(el.firstElementChild);
  });
}

// Simples (si se usan) → 1 botón: Agregar
export function renderSimple(list, mount, sharedImg){
  mount.innerHTML = "";
  list.forEach((i)=>{
    const el = document.createElement('div');
    el.innerHTML = cardHTML(
      i.img || sharedImg, i.nombre, i.desc || "",
      i.precio ? money(i.precio) : "—",
      "Agregar"
    );
    const btn = el.querySelector('button.primary');
    btn.addEventListener('click', ()=>{
      if(i.precio) window.__addToCartFromUI?.({ id:i.id, nombre:i.nombre, precio:i.precio, mods:[] });
    });
    mount.appendChild(el.firstElementChild);
  });
}

// Sándwiches → 2 botones: Agregar (defaults) + Personalizar
export function renderSandwiches(list, mount, sandwichesImg){
  mount.innerHTML = "";
  list.forEach((i)=>{
    const el = document.createElement('div');
    el.innerHTML = cardHTML(
      i.img || sandwichesImg,
      i.nombre, i.desc || "",
      money(i.precio),
      "Agregar (Multigrano + Miel–Mostaza)",
      "Personalizar"
    );

    // Agregar rápido con defaults
    el.querySelector('button.primary').addEventListener('click', ()=>{
      const panText = 'Multigrano';
      const adText  = 'Miel–Mostaza';
      window.__addToCartFromUI?.({
        id: `${i.id}_multigrano_mielmostaza`,
        nombre: `${i.nombre} [${panText} · ${adText}]`,
        precio: i.precio,
        mods: [panText, adText]
      });
    });

    // Abrir modal para personalizar
    el.querySelector('button.secondary').addEventListener('click', ()=>openSandwichModal(i));
    mount.appendChild(el.firstElementChild);
  });
}

// Con extras opcionales → 2 botones: Agregar (sin extras) + Personalizar
export function renderWithExtras(list, mount, img, extrasArray, label="Ingredientes extra"){
  mount.innerHTML = "";
  list.forEach((i)=>{
    const el = document.createElement('div');
    el.innerHTML = cardHTML(
      i.img || img,
      i.nombre, i.desc || "",
      money(i.precio),
      "Agregar",
      "Personalizar"
    );

    // Agregar rápido sin extras
    el.querySelector('button.primary').addEventListener('click', ()=>{
      window.__addToCartFromUI?.({ id:i.id, nombre:i.nombre, precio:i.precio, mods:[] });
    });

    // Abrir modal para elegir extras
    el.querySelector('button.secondary').addEventListener('click', ()=>{
      openExtrasModal(i, extrasArray, label);
    });

    mount.appendChild(el.firstElementChild);
  });
}

// Bebidas agrupadas por grupo (Agua, Té, Café, Con gas, Refrescos)
export function renderBebidasAgrupadas(list, mount, sharedImg){
  mount.innerHTML = "";

  // Agrupar por 'grupo'
  const grupos = {};
  list.forEach(i => {
    const g = i.grupo || "Otros";
    (grupos[g] ||= []).push(i);
  });

  // Pintar cada grupo con subtítulo y su grid
  Object.entries(grupos).forEach(([titulo, items])=>{
    const h = document.createElement('h3');
    h.className = 'subsection';
    h.textContent = titulo;
    mount.appendChild(h);

    const grid = document.createElement('div');
    grid.className = 'grid';

    items.forEach(i=>{
      const el = document.createElement('div');
      // Prioridad: img del producto → img del grupo → img genérica de bebidas
      const foto = i.img || (IMG.bebidasGrupo?.[titulo] || sharedImg);

      el.innerHTML = cardHTML(
        foto,
        i.nombre,
        i.desc || "",
        i.precio ? money(i.precio) : "—",
        "Agregar"
      );

      el.querySelector('button.primary').addEventListener('click', ()=>{
        if(i.precio){
          window.__addToCartFromUI?.({
            id: i.id,
            nombre: i.nombre,
            precio: i.precio,
            mods: []
          });
        }
      });

      grid.appendChild(el.firstElementChild);
    });

    mount.appendChild(grid);
  });
}
