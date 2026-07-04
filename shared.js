// ─── ITEM DATA ───────────────────────────────────────────────────────────────
const ITEMS = {
  baby: [
    { id: "baby-bicycle",  name: "Bicycle",        price: 18, per: "week",  image: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=600&q=80", desc: "Safe, age-appropriate bicycle ideal for toddlers and young children. Includes stabilisers." },
    { id: "baby-cot",      name: "Cot",            price: 25, per: "week",  image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80", desc: "Sturdy wooden cot with adjustable base height. Mattress included, freshly laundered." },
    { id: "baby-carseat",  name: "Car Seat",       price: 20, per: "week",  image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80", desc: "Group 0+/1 car seat, suitable from birth to 18kg. Thoroughly safety-checked before every rental." },
    { id: "baby-highchair",name: "Highchair",      price: 15, per: "week",  image: "https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?w=600&q=80", desc: "Adjustable highchair with removable tray and easy-clean seat. Suitable from 6 months." },
    { id: "baby-monitor",  name: "Baby Monitor",   price: 12, per: "week",  image: "https://images.unsplash.com/photo-1581579438747-104c53d7fbc5?w=600&q=80", desc: "Video and audio monitor with night vision, temperature display, and 300m range." },
    { id: "baby-pram",     name: "Pram",           price: 30, per: "week",  image: "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?w=600&q=80", desc: "Lightweight, foldable pram suitable from birth. Large storage basket and adjustable handlebar." },
  ],
  photography: [
    { id: "photo-backdrop",      name: "Backdrop",          price: 10, per: "day",  image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80", desc: "Seamless paper backdrop in white, grey, and black. 2.7m wide, suitable for portraits and product shots." },
    { id: "photo-lightkit",      name: "Light Kit",         price: 35, per: "day",  image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&q=80", desc: "Two-point softbox lighting kit with stands and diffusers. 800W equivalent output." },
    { id: "photo-ringlight",     name: "Ring Light",        price: 20, per: "day",  image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80", desc: "18-inch LED ring light with phone holder, adjustable colour temperature 3000K–6000K." },
    { id: "photo-reflector",     name: "Reflector",         price: 8,  per: "day",  image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=600&q=80", desc: "5-in-1 collapsible reflector (gold, silver, white, black, translucent). 110cm diameter." },
    { id: "photo-backdropstand", name: "Backdrop Stand",    price: 12, per: "day",  image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80", desc: "Heavy-duty adjustable backdrop stand system. Supports backdrops up to 3m wide." },
    { id: "photo-tripod",        name: "Lighting Tripod",   price: 10, per: "day",  image: "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?w=600&q=80", desc: "Air-cushioned light stand with adjustable height up to 2.8m. Fits all standard mounts." },
  ],
  party: [
    { id: "party-chairs",       name: "Chairs (×10)",          price: 40, per: "day",  image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80", desc: "Set of 10 elegant folding chairs. Lightweight, stackable, and suitable for indoor or outdoor use." },
    { id: "party-backdrop",     name: "Party Backdrop",        price: 15, per: "day",  image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600&q=80", desc: "Decorative party backdrop with stand included. Available in gold/black colour scheme." },
    { id: "party-tables",       name: "Tables (×4)",           price: 50, per: "day",  image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80", desc: "Four round banquet tables, 152cm diameter each. Seats 8–10 guests per table comfortably." },
    { id: "party-chafing",      name: "Chafing Dish Set",      price: 30, per: "day",  image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80", desc: "Set of 4 stainless steel chafing dishes with fuel holders and lids. Ideal for buffet service." },
    { id: "party-chaircovers",  name: "Chair Covers (×20)",    price: 25, per: "day",  image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600&q=80", desc: "20 white spandex chair covers. Stretch fit, suits most standard folding and banquet chairs." },
    { id: "party-tabledecor",   name: "Table Decor Bundle",    price: 35, per: "day",  image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80", desc: "Complete table decoration set: centrepieces, candle holders, table runners, and scatter gems for 4 tables." },
  ]
};

// ─── BASKET ──────────────────────────────────────────────────────────────────
function getBasket() {
  try { return JSON.parse(localStorage.getItem('rentease_basket') || '[]'); } catch { return []; }
}

function saveBasket(basket) {
  localStorage.setItem('rentease_basket', JSON.stringify(basket));
  updateBasketUI();
}

function addToBasket(itemId) {
  const basket = getBasket();
  if (!basket.find(i => i.id === itemId)) {
    const item = findItem(itemId);
    if (item) basket.push({ id: itemId, name: item.name, price: item.price, per: item.per });
  }
  saveBasket(basket);
  showToast(`${findItem(itemId).name} added to basket`);
  updateItemButton(itemId);
}

function removeFromBasket(itemId) {
  const basket = getBasket().filter(i => i.id !== itemId);
  saveBasket(basket);
  updateItemButton(itemId);
}

function isInBasket(itemId) {
  return getBasket().some(i => i.id === itemId);
}

function findItem(id) {
  for (const cat of Object.values(ITEMS)) {
    const found = cat.find(i => i.id === id);
    if (found) return found;
  }
  return null;
}

function updateBasketUI() {
  const count = getBasket().length;
  document.querySelectorAll('.basket-count').forEach(el => el.textContent = count);
}

function updateItemButton(itemId) {
  const btn = document.querySelector(`[data-item-id="${itemId}"]`);
  if (!btn) return;
  if (isInBasket(itemId)) {
    btn.textContent = 'Remove from basket';
    btn.classList.add('in-basket');
  } else {
    btn.textContent = 'Add to basket';
    btn.classList.remove('in-basket');
  }
}

function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `position:fixed;bottom:2rem;left:50%;transform:translateX(-50%) translateY(20px);background:#C1613D;color:#FAF3E8;font-family:'Inter',sans-serif;font-size:0.8rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;padding:0.75rem 1.75rem;z-index:999;opacity:0;transition:opacity 0.25s,transform 0.25s;pointer-events:none;box-shadow:0 4px 14px rgba(58,42,31,0.25);`;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2200);
}

// ─── NAV / SCROLL ─────────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (!nav) return;
  nav.style.background = window.scrollY > 60 ? 'rgba(250,243,232,0.97)' : 'rgba(250,243,232,0.85)';
});

document.addEventListener('DOMContentLoaded', () => {
  updateBasketUI();
  // sync all item buttons on page load
  document.querySelectorAll('[data-item-id]').forEach(btn => {
    updateItemButton(btn.dataset.itemId);
  });
});
