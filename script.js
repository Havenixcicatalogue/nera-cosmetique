/* ==========================================================================
   AMERICAN'S BEAUTY CENTER — app logic (vanilla JS, no dependencies)
   ========================================================================== */
(function(){
"use strict";

/* ---------------------------------------------------------------------- */
/* DATA — catalogue réel NERA Cosmétique (10 produits)                    */
/*                                                                        */
/* IMAGES : chaque produit pointe vers un fichier dans assets/products/.  */
/* Il suffit de déposer/renommer votre photo avec EXACTEMENT le nom       */
/* indiqué (ex: assets/products/nubiance-gamme-anti-taches.jpg) pour      */
/* qu'elle s'affiche automatiquement partout sur le site — aucune autre   */
/* modification n'est nécessaire. Formats acceptés : .jpg / .png / .webp */
/* (adaptez juste l'extension dans "img" si besoin). Ratio conseillé 1:1. */
/* ---------------------------------------------------------------------- */
const PRODUCTS = [
  { id:"p01", cat:"visage", subcat:"purifiant", subcatLabel:"Peaux grasses / Boutons / Purifiants", name:"Nubiance — Gamme anti-taches et unifiante", price:18000, badge:"new",
    img:"assets/products/nubiance-gamme-anti-taches.jpg",
    desc:"Marque spécialisée dans les soins pour peaux noires, mates et métissées. Propose des soins anti-taches, unifiants et hydratants avec des formules à base d'actifs naturels.",
    conseil:"Idéal si tu as des taches pigmentaires ou un teint irrégulier. La gamme aide à unifier et illuminer le teint tout en respectant les peaux mates et noires." },
  { id:"p03", cat:"visage", subcat:"purifiant", subcatLabel:"Peaux grasses / Boutons / Purifiants", name:"Bioderma — Soins dermatologiques", price:19000,
    img:"assets/products/bioderma-soins-dermatologiques.jpg",
    desc:"Marque dermatologique française qui propose des soins adaptés à chaque type de peau (sensible, sèche, acnéique, etc.). Les produits restaurent la barrière cutanée et préservent la santé de la peau.",
    conseil:"Parfait si tu cherches des soins recommandés par les dermatologues, surtout pour les peaux sensibles ou à problèmes." },
  { id:"p06", cat:"visage", subcat:"purifiant", subcatLabel:"Peaux grasses / Boutons / Purifiants", name:"Cleaskin — Lotion purifiante", price:9000, badge:"best",
    img:"assets/products/cleaskin-lotion-purifiante.jpg",
    desc:"Lotion purifiante à l'acide salicylique pour peaux grasses et à tendance acnéique. Purifie, exfolie doucement, réduit les rougeurs, resserre les pores et prévient les boutons et points noirs.",
    conseil:"À utiliser si tu as la peau grasse, des boutons ou des points noirs. Aide à avoir une peau nette et saine sans l'agresser." },
  { id:"p08", cat:"visage", subcat:"purifiant", subcatLabel:"Peaux grasses / Boutons / Purifiants", name:"La Roche-Posay — Soins dermatologiques", price:9000,
    img:"assets/products/la-roche-posay-soins-dermatologiques.jpg",
    desc:"Marque dermatologique française spécialisée dans les soins pour peaux sensibles. Propose des gammes pour l'acné (Effaclar), l'hydratation (Lipikar), et la protection solaire (UVMune).",
    conseil:"Idéal pour les peaux sensibles, à tendance acnéique ou qui ont besoin d'une protection solaire haute tolérance." },
  { id:"p10", cat:"visage", subcat:"purifiant", subcatLabel:"Peaux grasses / Boutons / Purifiants", name:"Noreva — Soins dermo-cosmétiques", price:12000, badge:"new",
    img:"assets/products/noreva-soins-dermo-cosmetiques.jpg",
    desc:"Laboratoire dermatologique français proposant des soins ciblés : acné (Actipur, Exfoliac), hydratation (Aquareva), rougeurs (Sensidiane), taches (Trio White), et anti-âge (Noveane).",
    conseil:"À choisir selon ton besoin : peau grasse/boutons, peau déshydratée, rougeurs, ou taches pigmentaires." },

  { id:"p02", cat:"visage", subcat:"hydratation", subcatLabel:"Hydratation / Eaux thermales / Peaux sensibles", name:"Uriage — Eau thermale", price:10000,
    img:"assets/products/uriage-eau-thermale.jpg",
    desc:"Eau thermale réparatrice d'Uriage, riche en minéraux et oligo-éléments. Hydrate, apaise et protège toutes les peaux, même les plus sensibles. Renforce la barrière cutanée.",
    conseil:"Parfaite pour apaiser les irritations, hydrater en profondeur et renforcer la peau. Peut servir de brume rafraîchissante ou de soin quotidien." },
  { id:"p04", cat:"visage", subcat:"hydratation", subcatLabel:"Hydratation / Eaux thermales / Peaux sensibles", name:"Mixa Expert Peau Sensible", price:4000, badge:"new",
    img:"assets/products/mixa-expert-peau-sensible.jpg",
    desc:"Gamme conçue pour les peaux sensibles, sèches et réactives. Hydrate intensément, apaise les rougeurs et tiraillements, et renforce la barrière cutanée avec des actifs comme l'acide hyaluronique, l'aloe vera, et les céramides.",
    conseil:"Idéal si ta peau tire, rougit facilement ou est très sèche. Convient aussi aux enfants et peaux fragilisées." },
  { id:"p07", cat:"visage", subcat:"hydratation", subcatLabel:"Hydratation / Eaux thermales / Peaux sensibles", name:"Nuhanciam — Soins naturels pour tous types de peau", price:23000,
    img:"assets/products/nuhanciam-soins-naturels.jpg",
    desc:"Marque de soins naturels enrichis en actifs innovants pour toutes les carnations (noires, mates, métissées, claires). Propose des crèmes, sérums et routines complètes pour l'hydratation, l'éclat et la lutte contre les taches.",
    conseil:"Parfait si tu veux des soins naturels avec des actifs efficaces (acide hyaluronique, aloe vera, etc.) pour hydrater, illuminer et corriger les taches." },

  { id:"p05", cat:"corps", subcat:"huiles", subcatLabel:"Huiles de soin / Éclaircissants", name:"Bio-Oil — Huile de soins", price:18000,
    img:"assets/products/bio-oil-huile-de-soins.jpg",
    desc:"Huile de soin spécialisée pour améliorer l'apparence des cicatrices, vergetures, teint irrégulier et signes de l'âge. Formule légère avec PurCellin Oil™, facilement absorbée. Convient au visage et au corps.",
    conseil:"À utiliser sur les cicatrices, vergetures, ou zones sèches. Aide aussi à unifier le teint et nourrir la peau en profondeur." },
  { id:"p09", cat:"corps", subcat:"huiles", subcatLabel:"Huiles de soin / Éclaircissants", name:"Mela Aura — Soins éclaircissants et unifiants", price:26000, badge:"best",
    img:"assets/products/mela-aura-soins-eclaircissants.jpg",
    desc:"Gamme de soins pour peaux noires et métissées. Corrige et prévient les taches pigmentaires, unifie, clarifie et illumine le teint. Hydrate en profondeur avec une texture non grasse.",
    conseil:"Parfait si tu veux un teint plus uniforme et lumineux, surtout pour corriger les taches brunes sur le corps ou le visage." },
];

/* Espace Conseils — tap a need, read the advice, see the matching products */
const ADVICE = [
  { id:"purifiant", emoji:"💧", label:"Peau grasse & boutons",
    text:"Peau grasse, boutons, excès de sébum, taches ou teint irrégulier ? Nos soins purifiants et dermatologiques (Nubiance, Bioderma, Cleaskin, La Roche-Posay, Noreva) nettoient, resserrent les pores et unifient le teint.",
    productIds:["p01","p03","p06","p08","p10"] },
  { id:"hydratation", emoji:"🤍", label:"Hydratation & peaux sensibles",
    text:"Peau qui tiraille, rougit ou déshydratée ? Nos eaux thermales et soins apaisants (Uriage, Mixa, Nuhanciam) hydratent en profondeur et renforcent la barrière cutanée.",
    productIds:["p02","p04","p07"] },
  { id:"huiles", emoji:"✨", label:"Corps & éclat",
    text:"Cicatrices, vergetures ou taches sur le corps ? Nos huiles et soins éclaircissants (Bio-Oil, Mela Aura) unifient, nourrissent et illuminent la peau en profondeur.",
    productIds:["p05","p09"] },
];

const DELIVERY = [
  { zone:"Marcory",   price:1500 },
  { zone:"Yopougon",  price:1500 },
  { zone:"Plateau",   price:1500 },
  { zone:"Koumassi",  price:1500 },
  { zone:"Cocody",    price:2000 },
  { zone:"Abobo",     price:2000 },
  { zone:"Treichville", price:1500 },
  { zone:"Autres villes de Côte d'Ivoire", price:3000 },
];

const WHATSAPP_NUMBER = "2250789684467";
const CALL_NUMBER = "+2250789684467";
const SITE_URL = "https://neracosmetique.github.io/nera-cosmetique/";

const fmt = (n) => n.toLocaleString("fr-FR").replace(/,/g,"\u202f") + " FCFA";
const BADGE_LABEL = { new:"Nouveau", best:"Meilleure vente" };

/* ---------------------------------------------------------------------- */
/* PERSISTANCE — panier & favoris survivent à une fermeture du site        */
/* ---------------------------------------------------------------------- */
const STORAGE_KEYS = { cart:"abc_cart", favorites:"abc_favorites" };
function loadStorage(key, fallback){
  try{
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch(e){ return fallback; }
}
function saveStorage(key, value){
  try{ localStorage.setItem(key, JSON.stringify(value)); } catch(e){ /* stockage indisponible, on continue sans planter */ }
}

/* ---------------------------------------------------------------------- */
/* STATE                                                                  */
/* ---------------------------------------------------------------------- */
let cart = loadStorage(STORAGE_KEYS.cart, {}); // id -> qty
let favorites = new Set(loadStorage(STORAGE_KEYS.favorites, []));
let currentModalProduct = null;
let modalQty = 1;
let activeCategory = "all";
let activeSort = "default";

function toggleFavorite(id, btnEl){
  if(favorites.has(id)){ favorites.delete(id); }
  else { favorites.add(id); }
  saveStorage(STORAGE_KEYS.favorites, [...favorites]);
  if(btnEl){
    btnEl.classList.toggle("active", favorites.has(id));
    btnEl.classList.remove("pulse");
    void btnEl.offsetWidth;
    btnEl.classList.add("pulse");
  }
  if(activeCategory === "favoris") renderGrid();
}

function favIconSVG(){
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 20.5s-7.5-4.6-10-9.4C.4 7.6 2 4 5.6 4 8 4 10 5.5 12 8c2-2.5 4-4 6.4-4 3.6 0 5.2 3.6 3.6 7.1-2.5 4.8-10 9.4-10 9.4Z"/></svg>`;
}
function badgeHTML(p, cls){
  if(!p.badge) return "";
  return `<span class="${cls} badge-${p.badge}">${BADGE_LABEL[p.badge]}</span>`;
}

/* ---------------------------------------------------------------------- */
/* LAZY LOADING — les images ne se chargent qu'à l'approche de l'écran     */
/* ---------------------------------------------------------------------- */
const lazyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const el = entry.target;
    const url = el.dataset.bg;
    if(url){
      el.style.backgroundImage = `url('${url}')`;
      el.removeAttribute("data-bg");
      requestAnimationFrame(() => el.classList.add("bg-loaded"));
    }
    lazyObserver.unobserve(el);
  });
}, { rootMargin: "220px 0px", threshold: 0.01 });

function lazyBg(el, url){
  el.classList.add("lazy-bg");
  el.dataset.bg = url;
  lazyObserver.observe(el);
}

/* ---------------------------------------------------------------------- */
/* HEADER — sticky, gains a shadow once the page scrolls                  */
/* ---------------------------------------------------------------------- */
const siteHeader = document.getElementById("siteHeader");
function onHeaderScroll(){
  siteHeader.classList.toggle("scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", onHeaderScroll, {passive:true});
onHeaderScroll();

/* ---------------------------------------------------------------------- */
/* HEADER / HAMBURGER DRAWER                                              */
/* ---------------------------------------------------------------------- */
const hamburgerBtn = document.getElementById("hamburgerBtn");
const categoryDrawer = document.getElementById("categoryDrawer");
const drawerScrim = document.getElementById("drawerScrim");
const drawerClose = document.getElementById("drawerClose");

function openDrawer(){
  categoryDrawer.classList.add("open");
  drawerScrim.classList.add("show");
  hamburgerBtn.classList.add("open");
  hamburgerBtn.setAttribute("aria-expanded","true");
}
function closeDrawer(){
  categoryDrawer.classList.remove("open");
  drawerScrim.classList.remove("show");
  hamburgerBtn.classList.remove("open");
  hamburgerBtn.setAttribute("aria-expanded","false");
}
hamburgerBtn.addEventListener("click", () => {
  categoryDrawer.classList.contains("open") ? closeDrawer() : openDrawer();
});
drawerClose.addEventListener("click", closeDrawer);
drawerScrim.addEventListener("click", () => { closeDrawer(); closeCart(); closeModal(); });

document.getElementById("drawerList").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-cat]");
  if(!btn) return;
  setCategory(btn.dataset.cat);
  closeDrawer();
  document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});
});

/* ---------------------------------------------------------------------- */
/* HERO — slide-in carousel (entrées alternées gauche / droite)          */
/*                                                                        */
/* 3 AFFICHES (visuels promo pleine page). Ce sont des images libres,     */
/* indépendantes de la fiche produit — déposez/renommez vos 3 visuels     */
/* exactement sous ces noms dans assets/hero/ et ils s'affichent          */
/* automatiquement, dans cet ordre, sans toucher au code.                 */
/* ---------------------------------------------------------------------- */
const HERO_SLIDES = [
  { img:"assets/hero/affiche-1.jpg" },
  { img:"assets/hero/affiche-2.jpg" },
  { img:"assets/hero/affiche-3.jpg" },
];
const heroStage = document.getElementById("heroStage");
const heroDots = document.getElementById("heroDots");
let heroIndex = 0;
let heroTimer = null;
let heroPaused = false;

HERO_SLIDES.forEach((p, i) => {
  const slide = document.createElement("div");
  slide.className = "hero-slide";
  slide.innerHTML = `<div class="frame" style="background-image:url('${p.img}')"></div>`;
  heroStage.appendChild(slide);

  const dot = document.createElement("span");
  heroDots.appendChild(dot);
});

function showHero(i, animate){
  const slides = heroStage.querySelectorAll(".hero-slide");
  slides.forEach((s, idx) => {
    s.classList.remove("active","exit","enter-left","enter-right");
    if(idx === i){
      s.classList.add("active");
      if(animate) s.classList.add(idx % 2 === 0 ? "enter-left" : "enter-right");
      // restart animation
      const frame = s.querySelector(".frame");
      frame.style.animation = "none";
      void frame.offsetWidth;
      frame.style.animation = "";
    } else {
      s.classList.add("exit");
    }
  });
  [...heroDots.children].forEach((d, idx) => d.classList.toggle("active", idx===i));
  heroIndex = i;
}

function nextHero(){
  showHero((heroIndex + 1) % HERO_SLIDES.length, true);
}

function startHeroAuto(){
  clearInterval(heroTimer);
  heroTimer = setInterval(() => { if(!heroPaused) nextHero(); }, 3000);
}

showHero(0, true);
startHeroAuto();

const heroEl = document.getElementById("hero");
["mouseenter","touchstart"].forEach(ev => heroEl.addEventListener(ev, () => heroPaused = true, {passive:true}));
["mouseleave","touchend"].forEach(ev => heroEl.addEventListener(ev, () => heroPaused = false, {passive:true}));

/* ---------------------------------------------------------------------- */
/* FEATURED — horizontal scroll-snap gallery                              */
/* ---------------------------------------------------------------------- */
/* Produits mis "en vedette" — modifiez cette liste d'ids pour changer la sélection */
const FEATURED_IDS = ["p01","p03","p06","p10","p02","p04","p05","p09"];
const FEATURED_ITEMS = FEATURED_IDS.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
const featuredTrack = document.getElementById("featuredTrack");
const featuredGallery = document.getElementById("featuredGallery");
const featuredPrev = document.getElementById("featuredPrev");
const featuredNext = document.getElementById("featuredNext");

FEATURED_ITEMS.forEach(p => {
  const card = document.createElement("div");
  card.className = "fc-card";
  card.innerHTML = `
    <div class="fc-img">${badgeHTML(p, "fc-badge")}</div>
    <div class="fc-body">
      <span class="fc-name">${p.name}</span>
      <span class="fc-price">${fmt(p.price)}</span>
      <span class="fc-see">Voir <span>→</span></span>
    </div>`;
  lazyBg(card.querySelector(".fc-img"), p.img);
  card.addEventListener("click", () => openModal(p.id));
  featuredTrack.appendChild(card);
});

function scrollGalleryBy(track, dir){
  const card = track.querySelector(".fc-card, .banner-item");
  const step = card ? card.getBoundingClientRect().width + 16 : 220;
  track.scrollBy({ left: dir * step, behavior: "smooth" });
}
featuredPrev.addEventListener("click", () => scrollGalleryBy(featuredTrack, -1));
featuredNext.addEventListener("click", () => scrollGalleryBy(featuredTrack, 1));

/* Horizontal slide-in: the featured gallery glides in from the side the first time it's seen */
featuredGallery.classList.add("hg-entrance", "slide-from-right");
const featuredEntranceObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      featuredGallery.classList.add("in-view");
      featuredEntranceObserver.disconnect();
    }
  });
}, {threshold:0.25});
featuredEntranceObserver.observe(featuredGallery);

/* ---------------------------------------------------------------------- */
/* LOCATION — champion pop-up on scroll                                   */
/* ---------------------------------------------------------------------- */
const locationCard = document.getElementById("locationCard");
const locationObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      locationCard.classList.add("rise");
      locationObserver.disconnect();
    }
  });
}, {threshold:0.35});
locationObserver.observe(locationCard);

/* ---------------------------------------------------------------------- */
/* HORAIRES D'OUVERTURE                                                   */
/* ---------------------------------------------------------------------- */
/* index JS : 0=dimanche, 1=lundi ... 6=samedi. Modifiez les heures ici.  */
const HOURS = [
  { days:[1,2,3,4,5,6], label:"Lundi — Samedi", open:8,  close:20 },
  { days:[0],           label:"Dimanche",       open:10, close:18 },
];

const hoursGrid = document.getElementById("hoursGrid");
const hoursStatusEl = document.getElementById("hoursStatus");

function isOpenNow(){
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  const rule = HOURS.find(r => r.days.includes(day));
  if(!rule || rule.open === null) return false;
  return hour >= rule.open && hour < rule.close;
}

function fmtHour(h){
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return mm === 0 ? `${hh}h` : `${hh}h${String(mm).padStart(2,"0")}`;
}

if(hoursGrid){
  const today = new Date().getDay();
  HOURS.forEach(r => {
    const row = document.createElement("div");
    row.className = "hours-row" + (r.days.includes(today) ? " hours-today" : "");
    const rangeLabel = (r.open === null) ? "Fermé" : `${fmtHour(r.open)} – ${fmtHour(r.close)}`;
    row.innerHTML = `<span class="hours-day">${r.label}</span><span class="hours-range">${rangeLabel}</span>`;
    hoursGrid.appendChild(row);
  });
}

if(hoursStatusEl){
  const open = isOpenNow();
  hoursStatusEl.classList.toggle("is-open", open);
  hoursStatusEl.classList.toggle("is-closed", !open);
  hoursStatusEl.innerHTML = `<span class="hours-dot"></span>${open ? "Ouvert actuellement" : "Fermé actuellement"}`;
}

/* Horaires — déplier / replier (même comportement que "Zones de livraison") */
const hoursCollapse = document.getElementById("hoursCollapse");
const hoursToggle = document.getElementById("hoursToggle");
if(hoursCollapse && hoursToggle){
  let hoursOpenState = false;
  function openHours(){
    hoursOpenState = true;
    hoursCollapse.classList.add("open");
    hoursToggle.setAttribute("aria-expanded","true");
  }
  function closeHours(){
    hoursOpenState = false;
    hoursCollapse.classList.remove("open");
    hoursToggle.setAttribute("aria-expanded","false");
  }
  hoursToggle.addEventListener("click", () => {
    hoursOpenState ? closeHours() : openHours();
  });

  // Auto-fermeture quand la section sort de l'écran
  const hoursSection = document.getElementById("horaires");
  if(hoursSection){
    const hoursAutoCloseObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(!entry.isIntersecting && hoursOpenState){
          closeHours();
        }
      });
    }, {threshold:0});
    hoursAutoCloseObserver.observe(hoursSection);
  }
}

/* ---------------------------------------------------------------------- */
/* DELIVERY ZONES                                                         */
/* ---------------------------------------------------------------------- */
const deliveryGrid = document.getElementById("deliveryGrid");
const deliveryCollapse = document.getElementById("deliveryCollapse");
const deliveryToggle = document.getElementById("deliveryToggle");
const deliverySection = document.getElementById("livraison");

DELIVERY.forEach(d => {
  const row = document.createElement("div");
  row.className = "delivery-row";
  row.innerHTML = `<span class="dr-zone"><span class="tick">✓</span>${d.zone}</span><span class="dr-price">${fmt(d.price)}</span>`;
  deliveryGrid.appendChild(row);
});

let deliveryOpen = false;
function openDelivery(){
  deliveryOpen = true;
  deliveryCollapse.classList.add("open");
  deliveryToggle.setAttribute("aria-expanded","true");
  const rows = [...deliveryGrid.children];
  rows.forEach(r => r.classList.remove("in"));
  rows.forEach((r, idx) => setTimeout(()=> r.classList.add("in"), idx*70));
}
function closeDelivery(){
  deliveryOpen = false;
  deliveryCollapse.classList.remove("open");
  deliveryToggle.setAttribute("aria-expanded","false");
}
deliveryToggle.addEventListener("click", () => {
  deliveryOpen ? closeDelivery() : openDelivery();
});

// Auto-close once the user scrolls the section out of view (scrolling further down the page)
const deliveryAutoCloseObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting && deliveryOpen){
      closeDelivery();
    }
  });
}, {threshold:0});
deliveryAutoCloseObserver.observe(deliverySection);

/* ---------------------------------------------------------------------- */
/* CATALOGUE — new-products gallery (user scrolls/swipes or taps arrows)  */
/* ---------------------------------------------------------------------- */
const bannerTrack = document.getElementById("bannerTrack");
const bannerPrev = document.getElementById("bannerPrev");
const bannerNext = document.getElementById("bannerNext");
const NEW_PRODUCTS = PRODUCTS.filter(p => p.badge === "new"); // nouveautés
NEW_PRODUCTS.forEach(p => {
  const item = document.createElement("div");
  item.className = "banner-item";
  item.innerHTML = `
    <div class="bi-img">${badgeHTML(p, "bi-badge")}</div>
    <div class="bi-body">
      <span class="bi-name">${p.name}</span>
      <span class="bi-see">Voir <span>→</span></span>
    </div>`;
  lazyBg(item.querySelector(".bi-img"), p.img);
  item.addEventListener("click", () => openModal(p.id));
  bannerTrack.appendChild(item);
});
bannerPrev.addEventListener("click", () => scrollGalleryBy(bannerTrack, -1));
bannerNext.addEventListener("click", () => scrollGalleryBy(bannerTrack, 1));

/* ---------------------------------------------------------------------- */
/* CATALOGUE — grid + filters                                             */
/* ---------------------------------------------------------------------- */
const productGrid = document.getElementById("productGrid");
const filterChips = document.getElementById("filterChips");
const catalogueEmpty = document.getElementById("catalogueEmpty");
const sortSelect = document.getElementById("sortSelect");
const favChip = document.getElementById("favChip");

function renderGrid(){
  productGrid.innerHTML = "";
  let list = activeCategory === "favoris"
    ? PRODUCTS.filter(p => favorites.has(p.id))
    : PRODUCTS.filter(p => activeCategory === "all" || p.cat === activeCategory);

  if(activeSort === "asc") list = [...list].sort((a,b) => a.price - b.price);
  else if(activeSort === "desc") list = [...list].sort((a,b) => b.price - a.price);

  catalogueEmpty.classList.toggle("show", activeCategory === "favoris" && list.length === 0);

  list.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "product-card";
    const isFav = favorites.has(p.id);
    card.innerHTML = `
      <div class="pc-img">
        <span class="pc-price">${fmt(p.price)}</span>
        ${badgeHTML(p, "pc-badge")}
        <button class="pc-fav${isFav ? " active" : ""}" aria-label="Ajouter aux favoris">${favIconSVG()}</button>
      </div>
      <div class="pc-body">
        <span class="pc-subcat">${p.subcatLabel || ""}</span>
        <p class="pc-name">${p.name}</p>
        <div class="pc-see">Voir <span>→</span></div>
      </div>`;
    lazyBg(card.querySelector(".pc-img"), p.img);
    card.querySelector(".pc-fav").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(p.id, e.currentTarget);
    });
    card.addEventListener("click", () => openModal(p.id));
    productGrid.appendChild(card);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          setTimeout(()=> card.classList.add("in"), (i%4)*80);
          obs.disconnect();
        }
      });
    }, {threshold:0.15});
    obs.observe(card);
  });
}

function setCategory(cat){
  activeCategory = cat;
  [...filterChips.children].forEach(c => c.classList.toggle("active", c.dataset.cat === cat));
  [...document.getElementById("drawerList").children].forEach(li => {
    const b = li.querySelector("button");
    b.classList.toggle("active", b.dataset.cat === cat);
  });
  renderGrid();
}

filterChips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if(!chip) return;
  setCategory(chip.dataset.cat);
});

sortSelect.addEventListener("change", () => {
  activeSort = sortSelect.value;
  renderGrid();
});

renderGrid();

/* ---------------------------------------------------------------------- */
/* ESPACE CONSEILS                                                        */
/* ---------------------------------------------------------------------- */
const adviceChips = document.getElementById("adviceChips");
const adviceResults = document.getElementById("adviceResults");
const adviceNote = document.getElementById("adviceNote");
const adviceGrid = document.getElementById("adviceGrid");
const advicePlaceholder = document.getElementById("advicePlaceholder");
let activeAdvice = null;

ADVICE.forEach(a => {
  const chip = document.createElement("button");
  chip.className = "advice-chip";
  chip.dataset.id = a.id;
  chip.innerHTML = `<span class="ac-emoji">${a.emoji}</span><span>${a.label}</span>`;
  chip.addEventListener("click", (e) => selectAdvice(a.id, e));
  adviceChips.appendChild(chip);
});

function selectAdvice(id, evt){
  const same = activeAdvice === id;
  activeAdvice = same ? null : id;
  [...adviceChips.children].forEach(c => c.classList.toggle("active", c.dataset.id === activeAdvice));

  if(!activeAdvice){
    adviceResults.classList.remove("open");
    advicePlaceholder.style.display = "block";
    adviceNote.style.display = "none";
    adviceNote.innerHTML = "";
    adviceGrid.innerHTML = "";
    return;
  }

  const advice = ADVICE.find(a => a.id === activeAdvice);
  advicePlaceholder.style.display = "none";

  adviceNote.style.display = "flex";
  adviceNote.innerHTML = `
    <span class="advice-note-emoji">${advice.emoji}</span>
    <div>
      <p class="advice-note-title">${advice.label}</p>
      <p class="advice-note-text">${advice.text}</p>
    </div>`;

  adviceGrid.innerHTML = "";
  advice.productIds.forEach(pid => {
    const p = PRODUCTS.find(x => x.id === pid);
    if(!p) return;
    const card = document.createElement("div");
    card.className = "product-card in";
    const isFav = favorites.has(p.id);
    card.innerHTML = `
      <div class="pc-img">
        <span class="pc-price">${fmt(p.price)}</span>
        ${badgeHTML(p, "pc-badge")}
        <button class="pc-fav${isFav ? " active" : ""}" aria-label="Ajouter aux favoris">${favIconSVG()}</button>
      </div>
      <div class="pc-body">
        <span class="pc-subcat">${p.subcatLabel || ""}</span>
        <p class="pc-name">${p.name}</p>
        <div class="pc-see">Voir <span>→</span></div>
      </div>`;
    lazyBg(card.querySelector(".pc-img"), p.img);
    card.querySelector(".pc-fav").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(p.id, e.currentTarget);
    });
    card.addEventListener("click", () => openModal(p.id));
    adviceGrid.appendChild(card);
  });

  adviceResults.classList.add("open");
  if(evt) burstHearts(evt.clientX, evt.clientY);
}

function burstHearts(x, y){
  const emojis = ["💖","✨","🌸","💫"];
  for(let i = 0; i < 5; i++){
    const el = document.createElement("span");
    el.className = "heart-burst";
    el.textContent = emojis[i % emojis.length];
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--dx", (Math.random()*80 - 40) + "px");
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

/* ---------------------------------------------------------------------- */
/* PRODUCT MODAL                                                          */
/* ---------------------------------------------------------------------- */
const productModal = document.getElementById("productModal");
const productScrim = document.getElementById("productScrim");
const modalImg = document.getElementById("modalImg");
const modalCat = document.getElementById("modalCat");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalTip = document.getElementById("modalTip");
const modalQtyEl = document.getElementById("modalQty");
const modalFav = document.getElementById("modalFav");
const modalBadge = document.getElementById("modalBadge");
const modalShare = document.getElementById("modalShare");
const relatedTrack = document.getElementById("relatedTrack");
const relatedBlock = document.getElementById("relatedBlock");

const CAT_LABEL = { visage:"Soins du visage", corps:"Soins du corps" };

function renderRelated(p){
  const pool = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat);
  const rest = PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat);
  const picks = [...pool, ...rest].slice(0, 4);
  relatedTrack.innerHTML = "";
  picks.forEach(rp => {
    const card = document.createElement("div");
    card.className = "related-card";
    card.innerHTML = `
      <div class="related-img"></div>
      <p class="related-name">${rp.name}</p>
      <p class="related-price">${fmt(rp.price)}</p>`;
    lazyBg(card.querySelector(".related-img"), rp.img);
    card.addEventListener("click", () => openModal(rp.id));
    relatedTrack.appendChild(card);
  });
  relatedBlock.style.display = picks.length ? "block" : "none";
}

function openModal(id){
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  currentModalProduct = p;
  modalQty = 1;
  modalQtyEl.textContent = modalQty;
  modalImg.src = p.img;
  modalImg.alt = p.name;
  modalCat.textContent = p.subcatLabel ? `${CAT_LABEL[p.cat] || ""} · ${p.subcatLabel}` : (CAT_LABEL[p.cat] || "");
  modalName.textContent = p.name;
  modalPrice.textContent = fmt(p.price);
  modalDesc.textContent = p.desc;
  modalTip.innerHTML = p.conseil ? `💡 <strong>Conseil d'usage :</strong> ${p.conseil}` : "";
  modalTip.style.display = p.conseil ? "block" : "none";
  modalFav.classList.toggle("active", favorites.has(p.id));
  modalBadge.textContent = p.badge ? BADGE_LABEL[p.badge] : "";
  modalBadge.className = "modal-badge" + (p.badge ? ` badge-${p.badge}` : "");
  renderRelated(p);
  productModal.classList.add("open");
  productScrim.classList.add("show");
  productModal.scrollTop = 0;
}

modalFav.addEventListener("click", () => {
  if(!currentModalProduct) return;
  toggleFavorite(currentModalProduct.id, modalFav);
});

modalShare.addEventListener("click", () => {
  if(!currentModalProduct) return;
  const p = currentModalProduct;
  const text = `Regarde ce produit chez NERA Cosmétique 💄\n*${p.name}* — ${fmt(p.price)}\n${p.desc}\n${SITE_URL}`;
  if(navigator.share){
    navigator.share({ title: p.name, text, url: SITE_URL }).catch(() => {});
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
});
function closeModal(){
  productModal.classList.remove("open");
  productScrim.classList.remove("show");
}
document.getElementById("productClose").addEventListener("click", closeModal);
productScrim.addEventListener("click", closeModal);
document.getElementById("modalMinus").addEventListener("click", () => {
  modalQty = Math.max(1, modalQty - 1);
  modalQtyEl.textContent = modalQty;
});
document.getElementById("modalPlus").addEventListener("click", () => {
  modalQty += 1;
  modalQtyEl.textContent = modalQty;
});
document.getElementById("modalAdd").addEventListener("click", () => {
  if(!currentModalProduct) return;
  flyToCart(modalImg);
  addToCart(currentModalProduct.id, modalQty);
  closeModal();
  showToast(`${currentModalProduct.name} ajouté au panier`);
});

/* ---------------------------------------------------------------------- */
/* CART                                                                   */
/* ---------------------------------------------------------------------- */
const cartDrawer = document.getElementById("cartDrawer");
const cartScrim = document.getElementById("cartScrim");
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartSummaryEl = document.getElementById("cartSummary");
const cartTotalEl = document.getElementById("cartTotal");
const cartBadge = document.getElementById("cartBadge");
const cartCheckout = document.getElementById("cartCheckout");

let prevCartIds = new Set();
let cartHasRendered = false;

function addToCart(id, qty){
  cart[id] = (cart[id] || 0) + qty;
  saveStorage(STORAGE_KEYS.cart, cart);
  renderCart();
}
function setQty(id, qty, bumpId){
  if(qty <= 0){ delete cart[id]; } else { cart[id] = qty; }
  saveStorage(STORAGE_KEYS.cart, cart);
  renderCart(bumpId);
}
function removeCartLine(id, lineEl){
  lineEl.classList.add("leaving");
  setTimeout(() => setQty(id, 0), 260);
}

/* little clone of the product image drifts from the "Ajouter" button to the cart icon */
function flyToCart(sourceImg){
  const cartIcon = document.querySelector('.nav-btn[data-action="cart"] .nav-icon-badge');
  if(!cartIcon || !sourceImg) return;
  const startRect = sourceImg.getBoundingClientRect();
  const endRect = cartIcon.getBoundingClientRect();
  const size = 50;

  const el = document.createElement("div");
  el.className = "fly-to-cart";
  el.style.backgroundImage = `url('${sourceImg.src}')`;
  el.style.width = size + "px";
  el.style.height = size + "px";
  el.style.left = (startRect.left + startRect.width/2 - size/2) + "px";
  el.style.top = (startRect.top + startRect.height/2 - size/2) + "px";
  el.style.opacity = "1";
  el.style.transform = "translate(0,0) scale(1)";
  document.body.appendChild(el);

  requestAnimationFrame(() => {
    const dx = (endRect.left + endRect.width/2) - (startRect.left + startRect.width/2);
    const dy = (endRect.top + endRect.height/2) - (startRect.top + startRect.height/2);
    el.style.transform = `translate(${dx}px, ${dy}px) scale(.15)`;
    el.style.opacity = "0";
  });

  setTimeout(() => {
    el.remove();
    bumpCartBadge();
  }, 680);
}

function bumpCartBadge(){
  cartBadge.classList.remove("bump");
  void cartBadge.offsetWidth;
  cartBadge.classList.add("bump");
}

function renderCart(bumpId){
  const ids = Object.keys(cart);
  const currentIds = new Set(ids);
  cartItemsEl.innerHTML = "";
  let total = 0;
  let count = 0;

  if(ids.length === 0){
    cartEmptyEl.style.display = "flex";
    cartSummaryEl.style.display = "none";
  } else {
    cartEmptyEl.style.display = "none";
    cartSummaryEl.style.display = "block";
    ids.forEach(id => {
      const p = PRODUCTS.find(x => x.id === id);
      if(!p) return;
      const qty = cart[id];
      total += p.price * qty;
      count += qty;
      const line = document.createElement("div");
      line.className = "cart-line" + (prevCartIds.has(id) ? "" : " enter");
      line.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <div class="cart-line-info">
          <p class="cart-line-name">${p.name}</p>
          <p class="cart-line-price">${fmt(p.price)}</p>
          <div class="cart-line-controls">
            <button class="cl-minus" aria-label="Diminuer">−</button>
            <span class="${bumpId === id ? "bump" : ""}">${qty}</span>
            <button class="cl-plus" aria-label="Augmenter">+</button>
          </div>
        </div>
        <button class="cart-remove" aria-label="Retirer">&times;</button>`;
      line.querySelector(".cl-minus").addEventListener("click", () => {
        if(qty - 1 <= 0){ removeCartLine(id, line); }
        else { setQty(id, qty - 1, id); }
      });
      line.querySelector(".cl-plus").addEventListener("click", () => setQty(id, qty + 1, id));
      line.querySelector(".cart-remove").addEventListener("click", () => removeCartLine(id, line));
      cartItemsEl.appendChild(line);
    });
  }

  prevCartIds = currentIds;

  cartTotalEl.textContent = fmt(total);
  if(cartHasRendered){
    cartTotalEl.classList.remove("bump");
    void cartTotalEl.offsetWidth;
    cartTotalEl.classList.add("bump");
  }

  const prevCount = parseInt(cartBadge.textContent || "0", 10);
  cartBadge.textContent = count;
  cartBadge.style.display = count > 0 ? "flex" : "none";
  if(cartHasRendered && count > prevCount){ bumpCartBadge(); }

  cartHasRendered = true;
}

function openCart(){
  cartDrawer.classList.add("open");
  cartScrim.classList.add("show");
}
function closeCart(){
  cartDrawer.classList.remove("open");
  cartScrim.classList.remove("show");
}
document.getElementById("cartClose").addEventListener("click", closeCart);
cartScrim.addEventListener("click", closeCart);
document.getElementById("cartEmptyBtn").addEventListener("click", closeCart);

renderCart();

/* ---------------------------------------------------------------------- */
/* CHECKOUT FORM — collected before the order goes to WhatsApp            */
/* ---------------------------------------------------------------------- */
const checkoutModal = document.getElementById("checkoutModal");
const checkoutScrim = document.getElementById("checkoutScrim");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutRecap = document.getElementById("checkoutRecap");
const ckName = document.getElementById("ckName");
const ckZone = document.getElementById("ckZone");
const ckAddress = document.getElementById("ckAddress");
const ckPhone = document.getElementById("ckPhone");
const ckPayment = document.getElementById("ckPayment");

DELIVERY.forEach(d => {
  const opt = document.createElement("option");
  opt.value = d.zone;
  opt.textContent = `${d.zone} — ${fmt(d.price)}`;
  ckZone.appendChild(opt);
});

function cartProductsTotal(){
  let total = 0;
  Object.keys(cart).forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if(p) total += p.price * cart[id];
  });
  return total;
}
function deliveryFeeForZone(zoneName){
  const z = DELIVERY.find(d => d.zone === zoneName);
  return z ? z.price : 0;
}

function updateCheckoutRecap(){
  const productsTotal = cartProductsTotal();
  const itemsLabel = Object.keys(cart).map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    return p ? `${p.name} × ${cart[id]}` : "";
  }).filter(Boolean).join(", ");
  const fee = deliveryFeeForZone(ckZone.value);
  const feeLine = ckZone.value
    ? `<div class="checkout-recap-delivery"><span>Livraison — ${ckZone.value}</span><span>${fmt(fee)}</span></div>`
    : `<div class="checkout-recap-delivery"><span>Livraison</span><span>Choisir une zone</span></div>`;
  checkoutRecap.innerHTML = `${itemsLabel}${feeLine}<div class="checkout-recap-total"><span>Total</span><span>${fmt(productsTotal + fee)}</span></div>`;
}
ckZone.addEventListener("change", updateCheckoutRecap);

function openCheckout(){
  if(Object.keys(cart).length === 0) return;
  updateCheckoutRecap();
  closeCart();
  checkoutModal.classList.add("open");
  checkoutScrim.classList.add("show");
}
function closeCheckout(){
  checkoutModal.classList.remove("open");
  checkoutScrim.classList.remove("show");
}
document.getElementById("checkoutClose").addEventListener("click", closeCheckout);
checkoutScrim.addEventListener("click", closeCheckout);
cartCheckout.addEventListener("click", openCheckout);

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;
  [ckName, ckZone, ckAddress, ckPhone].forEach(input => {
    if(!input.value.trim()){
      valid = false;
      input.classList.remove("invalid");
      void input.offsetWidth;
      input.classList.add("invalid");
    } else {
      input.classList.remove("invalid");
    }
  });
  if(!valid) return;

  const orderId = "ABC-" + Date.now().toString().slice(-5);
  const dateStr = new Date().toLocaleDateString("fr-FR");

  let productsTotal = 0;
  const productLines = Object.keys(cart).map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if(!p) return "";
    const qty = cart[id];
    const subtotal = p.price * qty;
    productsTotal += subtotal;
    return `• ${p.name} x${qty} — ${fmt(subtotal)}`;
  }).filter(Boolean).join("\n");

  const fee = deliveryFeeForZone(ckZone.value);
  const grandTotal = productsTotal + fee;

  const message = [
    `🧾 *NOUVELLE COMMANDE — NERA Cosmétique*`,
    `Commande N° ${orderId} — ${dateStr}`,
    ``,
    `👤 *Client*`,
    `Nom : ${ckName.value.trim()}`,
    `Téléphone : ${ckPhone.value.trim()}`,
    `Zone de livraison : ${ckZone.value}`,
    `Quartier / précisions : ${ckAddress.value.trim()}`,
    `Paiement : ${ckPayment.value}`,
    ``,
    `🛍️ *Produits*`,
    productLines,
    ``,
    `Sous-total produits : ${fmt(productsTotal)}`,
    `Frais de livraison (${ckZone.value}) : ${fmt(fee)}`,
    `💰 *Total à payer : ${fmt(grandTotal)}*`,
    ``,
    `Merci de confirmer la disponibilité 🙏`
  ].join("\n");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");

  closeCheckout();
  closeCart();
  cart = {};
  saveStorage(STORAGE_KEYS.cart, cart);
  renderCart();
  checkoutForm.reset();
  showToast("Commande envoyée sur WhatsApp ✅");
});

/* ---------------------------------------------------------------------- */
/* TOAST                                                                  */
/* ---------------------------------------------------------------------- */
const toastEl = document.getElementById("toast");
let toastTimer = null;
function showToast(text){
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toastEl.classList.remove("show"), 2400);
}

/* ---------------------------------------------------------------------- */
/* BOTTOM NAV                                                             */
/* ---------------------------------------------------------------------- */
const navButtons = document.querySelectorAll(".nav-btn");
navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    navButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Restart the bounce effect every time, on every button, so they all "rhyme"
    navButtons.forEach(b => b.classList.remove("tapped"));
    void btn.offsetWidth; // force reflow so the animation can replay
    btn.classList.add("tapped");

    const action = btn.dataset.action;
    if(action === "home"){
      window.scrollTo({top:0, behavior:"smooth"});
    } else if(action === "localisation"){
      document.getElementById("localisation").scrollIntoView({behavior:"smooth"});
    } else if(action === "livraison"){
      document.getElementById("livraison").scrollIntoView({behavior:"smooth"});
    } else if(action === "cart"){
      openCart();
    }
  });
});

/* ---------------------------------------------------------------------- */
/* MISC                                                                   */
/* ---------------------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();
modalImg.loading = "lazy";

/* ---------------------------------------------------------------------- */
/* PWA — service worker + bandeau "Installer l'app"                       */
/* ---------------------------------------------------------------------- */
if("serviceWorker" in navigator){
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => { /* pas grave si indisponible */ });
  });
}

const installBanner = document.getElementById("installBanner");
const installBtn = document.getElementById("installBtn");
const installDismiss = document.getElementById("installDismiss");
let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  if(sessionStorage.getItem("abc_install_dismissed")) return;
  deferredInstallPrompt = e;
  installBanner.classList.add("show");
  requestAnimationFrame(() => installBanner.classList.add("rise"));
});

installBtn.addEventListener("click", async () => {
  if(!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBanner.classList.remove("rise");
  setTimeout(() => installBanner.classList.remove("show"), 400);
});

installDismiss.addEventListener("click", () => {
  sessionStorage.setItem("abc_install_dismissed", "1");
  installBanner.classList.remove("rise");
  setTimeout(() => installBanner.classList.remove("show"), 400);
});

window.addEventListener("appinstalled", () => {
  installBanner.classList.remove("rise");
  setTimeout(() => installBanner.classList.remove("show"), 400);
});

})();
