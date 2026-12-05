(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const fmt = n => `${n.toLocaleString("tr-TR")} ${STORE.currency}`;
  const byId = id => PRODUCTS.find(p => p.id === id);

  const state = {
    category: "Tümü",
    query: "",
    sort: "popular",
    cart: JSON.parse(localStorage.getItem("cart") || "[]").filter(byId),
    coupon: localStorage.getItem("coupon") || ""
  };

  // ---------- Telefon önizlemesi ----------
  function phoneMarkup(p, count = 16) {
    const icons = Array.from({ length: count }, (_, i) =>
      `<i style="background:${p.colors[i % p.colors.length]}"></i>`).join("");
    const dock = p.colors.map(c => `<i style="background:${c}"></i>`).join("");
    return `<div class="screen" style="background:${p.bg}">
      <div class="screen__time">9:41</div>
      <div class="screen__widget" style="background:${p.colors[0]}33"></div>
      <div class="screen__icons">${icons}</div>
      <div class="screen__dock">${dock}</div>
    </div>`;
  }

  // ---------- Filtreler & ızgara ----------
  function renderFilters() {
    const cats = ["Tümü", ...new Set(PRODUCTS.map(p => p.category))];
    $("#filters").innerHTML = cats.map(c =>
      `<button class="chip ${c === state.category ? "is-active" : ""}" data-cat="${c}">${c}</button>`).join("");
  }

  function visibleProducts() {
    const q = state.query.toLocaleLowerCase("tr");
    const list = PRODUCTS.filter(p =>
      (state.category === "Tümü" || p.category === state.category) &&
      (!q || (p.name + " " + p.desc + " " + p.category).toLocaleLowerCase("tr").includes(q)));
    const sorters = {
      popular: (a, b) => b.popular - a.popular,
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      new: (a, b) => b.date.localeCompare(a.date)
    };
    return list.sort(sorters[state.sort]);
  }

  function renderGrid() {
    const list = visibleProducts();
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map(p => {
      const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
      const isNew = (Date.now() - new Date(p.date)) / 864e5 < 21;
      return `<article class="card" data-id="${p.id}" tabindex="0">
        <div class="card__media">
          <div class="phone phone--sm">${phoneMarkup(p, 12)}</div>
          ${discount ? `<span class="tag tag--sale">-%${discount}</span>` : isNew ? `<span class="tag">Yeni</span>` : ""}
        </div>
        <div class="card__body">
          <span class="muted small">${p.category} · ${p.icons}+ ikon</span>
          <h3>${p.name}</h3>
          <div class="card__foot">
            <div class="price">${fmt(p.price)} ${p.oldPrice ? `<s>${fmt(p.oldPrice)}</s>` : ""}</div>
            <button class="btn btn--primary btn--sm" data-add="${p.id}">Sepete Ekle</button>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  // ---------- Ürün detayı ----------
  function openProduct(id) {
    const p = byId(id);
    $("#pmBody").innerHTML = `
      <div class="pm__media"><div class="phone">${phoneMarkup(p, 20)}</div></div>
      <div class="pm__info">
        <span class="muted small">${p.category}</span>
        <h2 id="pmTitle">${p.name}</h2>
        <div class="price price--lg">${fmt(p.price)} ${p.oldPrice ? `<s>${fmt(p.oldPrice)}</s>` : ""}</div>
        <p>${p.desc}</p>
        <h4>Pakete dahil</h4>
        <ul class="checklist">
          <li>${p.icons}+ ${INCLUDES[0]}</li>
          ${INCLUDES.slice(1).map(i => `<li>${i}</li>`).join("")}
        </ul>
        <button class="btn btn--primary btn--block" data-add="${p.id}">Sepete Ekle · ${fmt(p.price)}</button>
      </div>`;
    $("#productModal").hidden = false;
    document.body.classList.add("no-scroll");
  }
  function closeProduct() {
    $("#productModal").hidden = true;
    document.body.classList.remove("no-scroll");
  }

  // ---------- Sepet ----------
  const save = () => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
    localStorage.setItem("coupon", state.coupon);
  };

  function addToCart(id) {
    if (state.cart.includes(id)) return toast("Bu paket zaten sepetinizde");
    state.cart.push(id);
    save(); renderCart();
    toast(`${byId(id).name} sepete eklendi ✓`);
  }
  function removeFromCart(id) {
    state.cart = state.cart.filter(x => x !== id);
    save(); renderCart();
  }

  function totals() {
    const subtotal = state.cart.reduce((s, id) => s + byId(id).price, 0);
    const rate = STORE.coupons[state.coupon] || 0;
    const discount = Math.round(subtotal * rate);
    return { subtotal, discount, total: subtotal - discount };
  }

  function renderCart() {
    $("#cartCount").textContent = state.cart.length;
    const items = $("#cartItems");
    if (!state.cart.length) {
      items.innerHTML = `<p class="muted center">Sepetiniz boş.</p>`;
    } else {
      items.innerHTML = state.cart.map(id => {
        const p = byId(id);
        return `<div class="ci">
          <div class="ci__thumb" style="background:${p.bg}"></div>
          <div class="ci__info"><strong>${p.name}</strong><span class="muted small">${p.icons}+ ikon</span></div>
          <div class="ci__price">${fmt(p.price)}</div>
          <button class="ci__remove" data-remove="${id}" aria-label="Kaldır">✕</button>
        </div>`;
      }).join("");
    }
    const t = totals();
    $("#totals").innerHTML = `
      <div><span>Ara toplam</span><span>${fmt(t.subtotal)}</span></div>
      ${t.discount ? `<div class="green"><span>İndirim (${state.coupon})</span><span>-${fmt(t.discount)}</span></div>` : ""}
      <div class="total"><span>Toplam</span><span>${fmt(t.total)}</span></div>`;
    $("#checkout").hidden = !state.cart.length;
  }

  function openCart() { $("#cart").hidden = false; document.body.classList.add("no-scroll"); }
  function closeCart() { $("#cart").hidden = true; document.body.classList.remove("no-scroll"); }

  function applyCoupon() {
    const code = $("#coupon").value.trim().toLocaleUpperCase("tr").replace(/İ/g, "I");
    const msg = $("#couponMsg");
    if (STORE.coupons[code]) {
      state.coupon = code;
      msg.textContent = `%${STORE.coupons[code] * 100} indirim uygulandı.`;
      msg.className = "coupon-msg green";
    } else {
      state.coupon = "";
      msg.textContent = "Geçersiz indirim kodu.";
      msg.className = "coupon-msg red";
    }
    save(); renderCart();
  }

  function checkout(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const t = totals();
    const lines = [
      "Merhaba, aşağıdaki tema paketlerini satın almak istiyorum:",
      "",
      ...state.cart.map(id => `• ${byId(id).name} — ${fmt(byId(id).price)}`),
      "",
      t.discount ? `İndirim (${state.coupon}): -${fmt(t.discount)}` : null,
      `Toplam: ${fmt(t.total)}`,
      "",
      `Ad Soyad: ${data.get("name")}`,
      `E-posta: ${data.get("email")}`
    ].filter(l => l !== null);
    window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  }

  // ---------- Bildirim ----------
  let toastTimer;
  function toast(text) {
    const el = $("#toast");
    el.textContent = text;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
  }

  // ---------- Olaylar ----------
  document.addEventListener("click", e => {
    const t = e.target;
    const add = t.closest("[data-add]");
    if (add) { e.stopPropagation(); return addToCart(add.dataset.add); }
    const rem = t.closest("[data-remove]");
    if (rem) return removeFromCart(rem.dataset.remove);
    const chip = t.closest("[data-cat]");
    if (chip) { state.category = chip.dataset.cat; renderFilters(); return renderGrid(); }
    if (t.closest("[data-close]")) return closeProduct();
    if (t.closest("[data-close-cart]")) return closeCart();
    const card = t.closest(".card");
    if (card) return openProduct(card.dataset.id);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeProduct(); closeCart(); }
    if (e.key === "Enter" && e.target.classList?.contains("card")) openProduct(e.target.dataset.id);
  });
  $("#cartOpen").addEventListener("click", openCart);
  $("#search").addEventListener("input", e => { state.query = e.target.value; renderGrid(); });
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });
  $("#applyCoupon").addEventListener("click", applyCoupon);
  $("#checkout").addEventListener("submit", checkout);

  // ---------- Başlangıç ----------
  $("#year").textContent = new Date().getFullYear();
  $("#heroPhone").innerHTML = phoneMarkup(byId("neon-city"), 20);
  if (state.coupon) $("#coupon").value = state.coupon;
  renderFilters();
  renderGrid();
  renderCart();
})();
