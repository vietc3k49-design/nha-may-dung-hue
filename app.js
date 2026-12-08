const PRODUCTS = [
  {
    id: 1,
    name: "Áo Dài Trắng Lụa Tằm \"Thanh Xuân\"",
    category: "Áo Dài Học Sinh",
    price: 450000,
    badge: "Best Seller",
    sizes: ["S", "M", "L", "May Đo"],
    desc: "Lụa tằm mềm rủ, thoáng mát cả ngày học, đường cắt ôm eo tinh tế cho nữ sinh cấp 3.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Áo Dài Nữ Sinh Cổ Tròn Voan Tơ",
    category: "Áo Dài Học Sinh",
    price: 390000,
    badge: "New",
    sizes: ["S", "M", "L", "May Đo"],
    desc: "Thiết kế cổ tròn trẻ trung, ít nhăn, tặng kèm chỉnh sửa phom miễn phí đầu năm học.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Áo Dài Gấm Thêu Hoa Sen Cao Cấp",
    category: "Áo Dài Phụ Huynh",
    price: 1450000,
    badge: "Limited",
    sizes: ["S", "M", "L", "May Đo"],
    desc: "Chất liệu gấm sang trọng, phom dáng đứng giúp che khuyết điểm, phù hợp lễ cưới hỏi & sự kiện.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Áo Dài Lụa Nhung Dự Tiệc Quý Phái",
    category: "Áo Dài Phụ Huynh",
    price: 1250000,
    badge: "Best Seller",
    sizes: ["S", "M", "L", "May Đo"],
    desc: "Vải lụa nhung cao cấp co giãn nhẹ, may đo riêng từng số đo mang lại vẻ ngoài trang nhã.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Bộ Đồng Phục Sơ Mi & Quần Âu Học Sinh",
    category: "Đồng Phục & Áo Lớp",
    price: 360000,
    badge: "Best Seller",
    sizes: ["S", "M", "L", "XL", "Theo Lớp"],
    desc: "Vải kate cotton thấm hút mồ hôi, đường may chắc chắn, nhận may trọn bộ cho tập thể lớp.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Áo Lớp Polo / Thun Thiết Kế Riêng",
    category: "Đồng Phục & Áo Lớp",
    price: 220000,
    badge: "New",
    sizes: ["S", "M", "L", "XL", "Theo Lớp"],
    desc: "Phối màu & in thêu logo theo yêu cầu riêng của lớp, chiết khấu tốt khi đặt từ 20 áo.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Vest / Blazer May Đo Chuẩn Phom",
    category: "May Đo Riêng",
    price: 1850000,
    badge: "May Đo",
    sizes: ["S", "M", "L", "May Đo"],
    desc: "Dựng phom vai chuẩn mực theo 15 thông số đo riêng, phù hợp công sở, hội nghị và sự kiện.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Quần Âu & Đầm Công Sở May Đo Riêng",
    category: "May Đo Riêng",
    price: 650000,
    badge: "May Đo",
    sizes: ["S", "M", "L", "May Đo"],
    desc: "Cắt may theo mẫu khách mang tới hoặc tư vấn kiểu dáng riêng, bảo hành đường may trọn đời.",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80"
  }
];

const CART_KEY = "dung_hue_cart_v1";
let activeCategory = "Tất Cả";
let searchQuery = "";
let cart = loadCart();

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatVND(n) {
  return Math.round(n).toLocaleString("vi-VN") + "₫";
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const q = searchQuery.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "Tất Cả" || p.category === activeCategory;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:48px 0;">Không tìm thấy mẫu phù hợp.</p>`;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const defaultSize = p.sizes.includes("May Đo") ? "May Đo" : p.sizes[0];
    const badgeHtml = p.badge
      ? `<span class="card-badge ${p.badge === "Limited" || p.badge === "May Đo" ? "gold" : ""}">${p.badge}</span>`
      : "";
    const sizesHtml = p.sizes
      .map((s) => `<button type="button" class="size-btn ${s === defaultSize ? "active" : ""}" data-size="${s}">${s}</button>`)
      .join("");
    return `
      <article class="card" data-id="${p.id}">
        <div class="card-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${badgeHtml}
        </div>
        <div class="card-body">
          <div class="card-cat">${p.category}</div>
          <h3 class="card-title">${p.name}</h3>
          <p class="card-desc">${p.desc}</p>
          <div class="card-price">${formatVND(p.price)}</div>
          <div class="size-row">${sizesHtml}</div>
          <button type="button" class="add-btn" data-id="${p.id}">Thêm Vào Đơn May</button>
        </div>
      </article>
    `;
  }).join("");
  attachReveals();
}

function updateCartUI() {
  const itemsEl = document.getElementById("cart-items");
  const badgeEl = document.getElementById("cart-badge");
  const totalEl = document.getElementById("cart-total");
  const entries = Object.entries(cart);

  let totalQty = 0;
  let totalPrice = 0;
  for (const [, item] of entries) {
    const p = PRODUCTS.find((x) => x.id === item.id);
    if (!p) continue;
    totalQty += item.qty;
    totalPrice += p.price * item.qty;
  }

  badgeEl.textContent = String(totalQty);
  badgeEl.classList.remove("pop");
  void badgeEl.offsetWidth;
  badgeEl.classList.add("pop");
  totalEl.textContent = formatVND(totalPrice);

  if (!entries.length) {
    itemsEl.innerHTML = `<div class="empty-cart">Danh sách đặt may đang trống.<br/>Hãy chọn mẫu áo dài hoặc đồng phục bạn thích nhé!</div>`;
    return;
  }

  itemsEl.innerHTML = entries.map(([key, item]) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    if (!p) return "";
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div class="cart-item-info">
          <div class="cart-item-title">${p.name}</div>
          <div class="cart-item-meta">Tùy chọn: ${item.size} · ${formatVND(p.price)}</div>
          <div class="qty-row">
            <button class="qty-btn" data-action="dec" data-key="${key}">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-action="inc" data-key="${key}">+</button>
            <button class="remove-btn" data-action="rm" data-key="${key}">Xóa</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function addToCart(id, size) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const key = `${id}-${size}`;
  if (cart[key]) cart[key].qty += 1;
  else cart[key] = { id, size, qty: 1 };
  saveCart();
  updateCartUI();
  showToast(`Đã thêm "${p.name}" (${size}) vào đơn may`);
}

function toggleDrawer(open) {
  document.getElementById("cart-drawer").classList.toggle("open", open);
  document.getElementById("cart-backdrop").classList.toggle("open", open);
}

// Event Listeners
document.getElementById("filter-pills").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  document.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.cat;
  renderProducts();
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

const gridEl = document.getElementById("product-grid");
gridEl.addEventListener("click", (e) => {
  const sizeBtn = e.target.closest(".size-btn");
  if (sizeBtn) {
    const row = sizeBtn.closest(".size-row");
    row.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
    sizeBtn.classList.add("active");
    return;
  }
  const addBtn = e.target.closest(".add-btn");
  if (addBtn) {
    const card = addBtn.closest(".card");
    const activeSize = card.querySelector(".size-btn.active")?.dataset.size || "May Đo";
    addToCart(Number(addBtn.dataset.id), activeSize);
  }
});

// 3D Tilt + Cursor Gold Spotlight
gridEl.addEventListener("mousemove", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const r = card.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  const rx = ((y / r.height) - 0.5) * -9;
  const ry = ((x / r.width) - 0.5) * 9;
  card.style.setProperty("--mx", `${x}px`);
  card.style.setProperty("--my", `${y}px`);
  card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
});
gridEl.addEventListener("mouseout", (e) => {
  const card = e.target.closest(".card");
  if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
});

document.getElementById("cart-items").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-key]");
  if (!btn) return;
  const { key, action } = btn.dataset;
  if (!cart[key]) return;
  if (action === "inc") cart[key].qty += 1;
  else if (action === "dec") {
    cart[key].qty -= 1;
    if (cart[key].qty <= 0) delete cart[key];
  } else if (action === "rm") {
    delete cart[key];
  }
  saveCart();
  updateCartUI();
});

document.getElementById("cart-open-btn").addEventListener("click", () => toggleDrawer(true));
document.getElementById("cart-close-btn").addEventListener("click", () => toggleDrawer(false));
document.getElementById("cart-backdrop").addEventListener("click", () => toggleDrawer(false));

document.getElementById("checkout-btn").addEventListener("click", () => {
  const entries = Object.values(cart);
  if (!entries.length) {
    showToast("Danh sách đặt may đang trống!");
    return;
  }
  const total = entries.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  document.getElementById("modal-title").textContent = "Đặt May Thành Công!";
  document.getElementById("checkout-summary").textContent =
    `Đơn đặt may tạm tính ${formatVND(total)} đã được ghi nhận. Nhà May Dũng Huệ sẽ liên hệ xác nhận số đo & chọn vải sớm nhất!`;
  cart = {};
  saveCart();
  updateCartUI();
  toggleDrawer(false);
  document.getElementById("checkout-modal").classList.add("open");
});

document.getElementById("booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("bk-name").value.trim();
  const service = document.getElementById("bk-service").value;
  document.getElementById("modal-title").textContent = "Đã Nhận Lịch May Đo!";
  document.getElementById("checkout-summary").textContent =
    `Cảm ơn ${name}! Nhà May Dũng Huệ đã ghi nhận yêu cầu "${service}" và sẽ liên hệ qua SĐT/Zalo của bạn ngay.`;
  e.target.reset();
  document.getElementById("checkout-modal").classList.add("open");
});

document.getElementById("modal-close-btn").addEventListener("click", () => {
  document.getElementById("checkout-modal").classList.remove("open");
});

// Scroll Progress Bar
window.addEventListener("scroll", () => {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
  const bar = document.getElementById("scroll-progress");
  if (bar) bar.style.width = `${pct}%`;
}, { passive: true });

// Scroll Reveal Observer
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add("in-view");
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.08 });

function attachReveals() {
  document.querySelectorAll(".card, .lookbook-inner, .craft-item, .booking-card").forEach((el, idx) => {
    if (!el.classList.contains("reveal")) {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min((idx % 4) * 70, 210)}ms`;
      io.observe(el);
    }
  });
}

renderProducts();
updateCartUI();
