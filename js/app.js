const PRODUCTS = [
  {
    id: 1,
    title: "Pudra Pembe Kadife Gül Buketi",
    category: "Gül Buketleri",
    price: 1190,
    oldPrice: 1450,
    badge: "Çok Satan",
    image: "images/cat-gul.jpg",
    desc: "19 adet kadife dokulu pudra pembe gül ve özel mat pembe ambalaj tasarımı."
  },
  {
    id: 2,
    title: "Siyah Silindir Kutuda Bordo Güller",
    category: "Premium Kutular",
    price: 1650,
    oldPrice: 1950,
    badge: "Premium Seri",
    image: "images/cat-kutu.jpg",
    desc: "Bubble Bloom özel logolu kadife dokulu kutuda 21 adet koyu bordo gül."
  },
  {
    id: 3,
    title: "Pembe Ortanca & Saten Kurdele Aranjmanı",
    category: "Özel Tasarım Buketler",
    price: 1390,
    oldPrice: 1600,
    badge: "El Yapımı",
    image: "images/cat-ozel.jpg",
    desc: "Dolgun pembe ortanca çiçekleri ve siyah saten fiyonk detaylı butik kutu."
  },
  {
    id: 4,
    title: "Pastel Lavanta & Krem Gül Buketi",
    category: "Romantik Buketler",
    price: 1290,
    oldPrice: 1490,
    badge: "Yeni Sezon",
    image: "images/cat-romantik.jpg",
    desc: "Krem, lila ve gül kurusu tonlarının cipsolar ile romantik uyumu."
  },
  {
    id: 5,
    title: "Kır Çiçeği & Cipsolu Bahar Buketi",
    category: "Diğer Tasarımlar",
    price: 980,
    oldPrice: 1150,
    badge: "Hediye Seçimi",
    image: "images/cat-diger.jpg",
    desc: "Doğal kır çiçekleri, cipsolar ve pembe güllerden oluşan zarif kompozisyon."
  },
  {
    id: 6,
    title: "İmza Koleksiyon: Bordo & Pudra Buket",
    category: "Özel Tasarım Buketler",
    price: 1540,
    oldPrice: 1850,
    badge: "İmza Tasarım",
    image: "images/hero-bouquet.jpg",
    desc: "Bubble Bloom mühürlü kartı ve siyah kurdelesiyle imza gül buketimiz."
  },
  {
    id: 7,
    title: "Kraliyet Bordo 25'li Gül Buketi",
    category: "Gül Buketleri",
    price: 1480,
    oldPrice: 1720,
    badge: "Özel Gün",
    image: "images/cat-gul.jpg",
    desc: "Yoğun kadife dokulu güllerle hazırlanan gösterişli el buketi."
  },
  {
    id: 8,
    title: "Romantik Gül & Cipsolu Kutu",
    category: "Romantik Buketler",
    price: 1340,
    oldPrice: 1580,
    badge: "Sınırlı Stok",
    image: "images/cat-romantik.jpg",
    desc: "Yıldönümü ve özel kutlamalar için tasarlanan romantik aranjman."
  }
];

let cart = [];

function navigateTo(pageId) {
  document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  document.getElementById("navMenu").classList.remove("mobile-open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "products") {
    renderCatalog("all");
  }
}

function selectCategory(categoryName) {
  navigateTo("products");
  renderCatalog(categoryName);
}

function scrollToShop() {
  const el = document.getElementById("homeShopSection");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function createProductCardHTML(product) {
  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <span class="product-badge">${product.badge}</span>
        <img src="${product.image}" alt="${product.title}" loading="lazy" />
      </div>
      <div class="product-body">
        <span class="product-cat-label">${product.category}</span>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <div class="product-price">
            ${product.price.toLocaleString("tr-TR")} TL
            ${product.oldPrice ? `<small>${product.oldPrice.toLocaleString("tr-TR")} TL</small>` : ""}
          </div>
          <button class="btn-add-cart" onclick="addToCart(${product.id})">
            + Sepete Ekle
          </button>
        </div>
      </div>
    </article>
  `;
}

function filterHomeProducts(category, btnEl) {
  if (btnEl) {
    document.querySelectorAll("#homeFilterPills .filter-pill").forEach(p => p.classList.remove("active"));
    btnEl.classList.add("active");
  }
  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
  document.getElementById("homeProductsGrid").innerHTML = filtered.map(createProductCardHTML).join("");
}

function renderCatalog(category) {
  const titleEl = document.getElementById("productsPageTitle");
  const subEl = document.getElementById("productsPageSubtitle");

  titleEl.textContent = category === "all" ? "Tüm Koleksiyonumuz" : category;
  subEl.textContent = category === "all"
    ? "El yapımı kadife dokulu solmayan çiçek tasarımlarımızı keşfedin."
    : `${category} kategorisindeki özel el yapımı tasarımlarımız.`;

  document.querySelectorAll("#catalogFilterPills .filter-pill").forEach(pill => {
    pill.classList.toggle("active", pill.dataset.cat === category);
  });

  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
  document.getElementById("catalogProductsGrid").innerHTML = filtered.map(createProductCardHTML).join("");
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`"${product.title}" sepete eklendi!`);
}

function changeQty(productId, delta) {
  const idx = cart.findIndex(item => item.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cartBadge").textContent = totalCount;
  document.getElementById("cartTotalAmount").textContent = `${totalPrice.toLocaleString("tr-TR")} TL`;

  const shippingBar = document.getElementById("shippingBarText");
  if (totalPrice >= 1000) {
    shippingBar.innerHTML = `Tebrikler! Siparişiniz <strong>Ücretsiz Kargo</strong> hakkı kazandı.`;
  } else {
    const diff = 1000 - totalPrice;
    shippingBar.innerHTML = `Ücretsiz kargo için sepetinize <strong>${diff.toLocaleString("tr-TR")} TL</strong> daha ekleyin.`;
  }

  const container = document.getElementById("cartItemsContainer");
  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#6c585c; margin-top:40px;">Sepetinizde henüz ürün bulunmuyor.</p>`;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" />
      <div class="cart-item-info">
        <h4>${item.title}</h4>
        <p>${(item.price * item.qty).toLocaleString("tr-TR")} TL</p>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("backdrop").classList.toggle("open", open);
}

function completeCheckout() {
  if (cart.length === 0) {
    showToast("Sepetiniz boş. Lütfen önce ürün ekleyin.");
    return;
  }
  cart = [];
  updateCartUI();
  toggleCart(false);
  showToast("Siparişiniz alındı! Teşekkür ederiz.");
}

function openSearchModal() {
  closeAllOverlays();
  document.getElementById("searchModal").classList.add("open");
  document.getElementById("backdrop").classList.add("open");
  handleSearch("");
}

function handleSearch(query) {
  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter(p =>
    p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );
  document.getElementById("searchResults").innerHTML = matches.map(p => `
    <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid #f2e2e1;">
      <div style="display:flex; align-items:center; gap:10px;">
        <img src="${p.image}" style="width:44px; height:44px; border-radius:8px; object-fit:cover;" />
        <div>
          <div style="font-size:13.5px; font-weight:600;">${p.title}</div>
          <div style="font-size:12px; color:#c86d80;">${p.price.toLocaleString("tr-TR")} TL</div>
        </div>
      </div>
      <button class="btn-add-cart" onclick="addToCart(${p.id}); closeAllOverlays();">Ekle</button>
    </div>
  `).join("");
}

function openAccountModal() {
  closeAllOverlays();
  document.getElementById("accountModal").classList.add("open");
  document.getElementById("backdrop").classList.add("open");
}

function closeAllOverlays() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("searchModal").classList.remove("open");
  document.getElementById("accountModal").classList.remove("open");
  document.getElementById("backdrop").classList.remove("open");
}

function toggleFaq(btn) {
  btn.parentElement.classList.toggle("open");
}

function handleContactSubmit(e) {
  e.preventDefault();
  e.target.reset();
  showToast("Mesajınız başarıyla iletildi! En kısa sürede dönüş yapacağız.");
}

function toggleMobileMenu() {
  document.getElementById("navMenu").classList.toggle("mobile-open");
}

function showToast(msg) {
  const toast = document.getElementById("toastBox");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

document.addEventListener("DOMContentLoaded", () => {
  filterHomeProducts("all");
  updateCartUI();
});
