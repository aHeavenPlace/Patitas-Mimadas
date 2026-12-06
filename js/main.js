/* ============================================================
   Patitas Mimadas — Main JavaScript
   Tienda Solidaria + Adopciones + Donaciones + Carrito + WhatsApp
   Ubicación provisional: Bucaramanga, Santander, Colombia
   ============================================================ */

(function () {
  "use strict";

  // ---------- Config ----------
  const WHATSAPP_NUMBER = "573000000000"; // Reemplazar con número real del refugio en Colombia
  const CART_KEY = "patitas_cart_v2";

  const formatCOP = (amount) => `$${Number(amount).toLocaleString("es-CO")}`;

  const products = [
    {
      id: 1,
      name: "Alimento Seco Adultos 2 kg",
      cat: "alimentacion",
      species: "perros",
      price: 38000,
      image: "https://images.pexels.com/photos/8434635/pexels-photo-8434635.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Nutrición completa para perros adultos de todas las razas.",
      impact: "Con esta compra financias 3 raciones diarias para perros rescatados en Bucaramanga."
    },
    {
      id: 2,
      name: "Galletas Naturales de Avena",
      cat: "alimentacion",
      species: "perros",
      price: 14000,
      image: "https://images.pexels.com/photos/12866877/pexels-photo-12866877.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Premios horneados sin conservantes para entrenamiento y paseo.",
      impact: "Apoya la compra de snacks y recompensas para sesiones de socialización."
    },
    {
      id: 3,
      name: "Pelota Mordedora Resistente",
      cat: "juguetes",
      species: "perros",
      price: 18000,
      image: "https://images.pexels.com/photos/32635830/pexels-photo-32635830/free-photo-of-border-collie-catching-tennis-ball-action-shot.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Caucho flexible para perros activos; ayuda a cuidar sus encías.",
      impact: "Financia juguetes de enriquecimiento para los perros en recuperación."
    },
    {
      id: 4,
      name: "Collar Ajustable Reflectivo",
      cat: "accesorios",
      species: "perros",
      price: 26000,
      image: "https://images.pexels.com/photos/16254917/pexels-photo-16254917/free-photo-of-furry-dog-in-side-view.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Cinta suave con costura reflectiva y hebilla segura para paseos nocturnos.",
      impact: "Ayuda a equipar con collares y placas de identificación a nuevos rescatados."
    },
    {
      id: 5,
      name: "Aceite de Omega 3 y 6",
      cat: "cuidado",
      species: "ambos",
      price: 29000,
      image: "https://images.pexels.com/photos/17605540/pexels-photo-17605540.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Suplemento natural para fortalecer el pelaje y la piel de perros y gatos.",
      impact: "Contribuye al tratamiento dermatológico de animales rescatados con desnutrición."
    },
    {
      id: 6,
      name: "Alimento Húmedo Felino Pack x4",
      cat: "alimentacion",
      species: "gatos",
      price: 24000,
      image: "https://plus.unsplash.com/premium_photo-1673967831980-1d377baaded2?auto=format&fit=crop&w=800&q=80",
      desc: "Receta suave rica en proteína e hidratación para gatos de todas las edades.",
      impact: "Aporta alimento húmedo para gatitos recién llegados y gatos senior."
    },
    {
      id: 7,
      name: "Vara con Plumas y Cascabel",
      cat: "juguetes",
      species: "gatos",
      price: 15000,
      image: "https://images.pexels.com/photos/40061529/pexels-photo-40061529/free-photo-of-playful-white-cat-interacting-with-toys-indoors.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Estimula el instinto de juego y ejercicio diario dentro de casa.",
      impact: "Apoya el bienestar y juego diario en nuestra gatera solidaria."
    },
    {
      id: 8,
      name: "Camita Acolchada Lavable",
      cat: "accesorios",
      species: "gatos",
      price: 48000,
      image: "https://images.pexels.com/photos/11060021/pexels-photo-11060021.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Relleno suave con funda desmontable ideal para gatos y perros pequeños.",
      impact: "Financia cobijas y camas limpias para los dormitorios del refugio."
    },
    {
      id: 9,
      name: "Cepillo Deslanador Suave",
      cat: "cuidado",
      species: "ambos",
      price: 22000,
      image: "https://images.pexels.com/photos/19145894/pexels-photo-19145894.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Retira pelo suelto sin maltratar la piel; mango ergonómico.",
      impact: "Apoya las jornadas semanales de baño, cepillado y cuidado del refugio."
    },
    {
      id: 10,
      name: "Arena Sanitaria Aglomerante 5 kg",
      cat: "cuidado",
      species: "gatos",
      price: 32000,
      image: "https://images.pexels.com/photos/13705506/pexels-photo-13705506.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Control de olores natural y bajo polvo para mayor comodidad felina.",
      impact: "Cubre un saco de arena sanitaria para los gatos en hogar de paso."
    },
    {
      id: 11,
      name: "Rascador de Sisal Compacto",
      cat: "accesorios",
      species: "gatos",
      price: 54000,
      image: "https://images.pexels.com/photos/28042328/pexels-photo-28042328/free-photo-of-a-grey-cat-laying-on-top-of-a-scratching-post.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Poste en fibra natural de sisal para proteger tus muebles.",
      impact: "Ayuda a renovar los rascadores de la zona de adaptación felina."
    },
    {
      id: 12,
      name: "Kit Solidario Alimento + Juguete",
      cat: "juguetes",
      species: "ambos",
      price: 42000,
      image: "https://images.pexels.com/photos/30070537/pexels-photo-30070537/free-photo-of-dog-awaiting-tasty-meal-in-kitchen.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Combo para consentir a tu mascota: alimento y juguete en un solo kit.",
      impact: "Financia dos días completos de alimentación y cuidado básico en el refugio."
    }
  ];

  const FEATURED_ADOPCIONES = [
    {
      name: "Luna",
      type: "Perra · 2 años",
      photo: "assets/AboutUS/2.jpg",
      photoAlt: "Luna, perrita rescatada en Patitas Mimadas",
      desc: "Mestiza muy sociable, vacunada y llena de energía. Ideal para familias con niños o paseos diarios.",
      badge: "En adopción"
    },
    {
      name: "Kai",
      type: "Gato · 1 año",
      photo: "assets/AboutUS/1.jpg",
      photoAlt: "Kai, gatito rescatado en Patitas Mimadas",
      desc: "Curioso, tranquilo y cariñoso. Se adapta muy bien a apartamentos y hogares serenos.",
      badge: "En adopción"
    },
    {
      name: "Rocco",
      type: "Perro · 3 años",
      photo: "assets/AboutUS/3.jpg",
      photoAlt: "Rocco, rescatado en Patitas Mimadas",
      desc: "Noble, paciente y protector. Disfruta las caminatas tranquilas y busca una familia definitiva.",
      badge: "En adopción"
    }
  ];

  const catLabels = {
    todo: "Todos",
    perros: "Perros",
    gatos: "Gatos",
    juguetes: "Juguetes",
    alimentacion: "Alimentación",
    accesorios: "Accesorios",
    cuidado: "Cuidado"
  };

  // ---------- Render animales (adopciones) ----------
  const featuredGrid = document.getElementById("featuredGrid");
  const renderFeatured = () => {
    if (!featuredGrid) return;
    const [lead, ...rest] = FEATURED_ADOPCIONES;
    const renderCard = (a, idx, isLead) => `
      <article class="adoption-card ${isLead ? "adoption-card--lead" : "adoption-card--compact"}" style="--stagger: ${idx}">
        <div class="adoption-media">
          <img src="${a.photo}" alt="${a.photoAlt}" loading="lazy">
        </div>
        <div class="adoption-content">
          <div class="adoption-meta">${a.type} · <span>${a.badge}</span></div>
          <h3 class="adoption-name">${a.name}</h3>
          <p class="adoption-desc">${a.desc}</p>
          <div class="adoption-actions">
            <button type="button" class="btn-whatsapp" data-adopt-name="${a.name}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              Adoptar por WhatsApp
            </button>
            <a href="#contacto" class="link-editorial">Consultar</a>
          </div>
        </div>
      </article>
    `;

    featuredGrid.innerHTML = `
      ${lead ? renderCard(lead, 0, true) : ""}
      <div class="adoption-roster">
        ${rest.map((a, i) => renderCard(a, i + 1, false)).join("")}
      </div>
    `;
  };

  // ---------- Render productos ----------
  const productGrid = document.getElementById("productGrid");
  const categoryNav = document.getElementById("catalogCategoryNav");
  const categoryBtns = categoryNav ? categoryNav.querySelectorAll(".catalog-category-btn") : [];
  let currentCategory = "todo";

  const renderProducts = (cat = "todo") => {
    if (!productGrid) return;
    const filtered = products.filter((p) => {
      if (cat === "todo") return true;
      if (cat === "perros" || cat === "gatos") return p.species === cat || p.species === "ambos";
      return p.cat === cat;
    });

    if (filtered.length === 0) {
      productGrid.innerHTML = `<p class="catalog-empty">No hay productos en esta categoría por ahora.</p>`;
      return;
    }

    productGrid.innerHTML = filtered.map((p, idx) => `
      <article class="product-card" data-product-id="${p.id}" style="--stagger: ${idx}">
        <div class="product-media">
          <button type="button" class="product-media-button" data-product-id="${p.id}" aria-label="Ver detalle de ${p.name}">
            <img src="${p.image}" alt="" loading="lazy">
          </button>
        </div>
        <div class="product-body">
          <span class="product-cat">${catLabels[p.cat]}</span>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-footer">
            <div class="product-price">${formatCOP(p.price)} <small>COP</small></div>
            <button type="button" class="btn-add" data-id="${p.id}">
              Agregar
            </button>
          </div>
        </div>
      </article>
    `).join("");
  };

  if (categoryNav) {
    categoryNav.addEventListener("click", (e) => {
      const btn = e.target.closest(".catalog-category-btn");
      if (!btn) return;
      categoryBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      currentCategory = btn.dataset.category;
      renderProducts(currentCategory);
    });
  }

  // ---------- Carrito ----------
  const cartOverlay = document.getElementById("cartOverlay");
  const cartModal = document.getElementById("cartModal");
  const cartList = document.getElementById("cartList");
  const cartCountLabel = document.getElementById("cartCountLabel");
  const cartTotal = document.getElementById("cartTotal");
  const cartConfirm = document.getElementById("cartConfirm");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartCount = document.getElementById("cartCount");
  const cartOpenBtn = document.getElementById("cartOpenBtn");

  let cart = [];

  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_KEY);
      cart = saved ? JSON.parse(saved) : [];
    } catch {
      cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }

  function getCartItem(id) {
    return cart.find((item) => item.id === id);
  }

  function addToCart(product, qty = 1) {
    const existing = getCartItem(product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: product.id, name: product.name, price: product.price, qty });
    }
    saveCart();
    updateCartUI();
  }

  function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== id);
    saveCart();
    updateCartUI();
  }

  function updateCartQty(id, delta) {
    const item = getCartItem(id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(id);
    } else {
      saveCart();
      updateCartUI();
    }
  }

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function updateCartUI() {
    const count = getCartCount();
    const total = getCartTotal();
    if (cartCount) cartCount.textContent = count;
    if (cartCountLabel) cartCountLabel.textContent = `${count} ${count === 1 ? "producto" : "productos"}`;
    if (cartTotal) cartTotal.textContent = `${formatCOP(total)} COP`;

    if (!cartList || !cartConfirm) return;

    if (count === 0) {
      cartList.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos de la tienda solidaria para apoyar al refugio.</p>`;
      cartConfirm.style.display = "none";
    } else {
      cartList.innerHTML = cart.map((item) => `
        <div class="cart-item">
          <div class="cart-item-main">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${formatCOP(item.price)} COP c/u</div>
          </div>
          <div class="cart-item-actions">
            <button type="button" class="qty-btn" data-action="decrease" data-id="${item.id}" aria-label="Disminuir cantidad">−</button>
            <span class="qty-val">${item.qty}</span>
            <button type="button" class="qty-btn" data-action="increase" data-id="${item.id}" aria-label="Aumentar cantidad">+</button>
            <button type="button" class="btn-remove" data-action="remove" data-id="${item.id}" aria-label="Quitar producto">✕</button>
          </div>
        </div>
      `).join("");
      cartConfirm.style.display = "inline-flex";
    }
  }

  let lastFocusedEl = null;

  function openCart() {
    lastFocusedEl = document.activeElement;
    loadCart();
    updateCartUI();
    cartModal.classList.add("show");
    cartOverlay.classList.add("show");
    cartModal.setAttribute("aria-hidden", "false");
    if (cartCloseBtn) requestAnimationFrame(() => cartCloseBtn.focus());
  }

  function closeCart() {
    cartModal.classList.remove("show");
    cartOverlay.classList.remove("show");
    cartModal.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && document.contains(lastFocusedEl)) lastFocusedEl.focus();
  }

  // ---------- Vista rápida de producto ----------
  const productOverlay = document.getElementById("productOverlay");
  const productModal = document.getElementById("productModal");
  const pmCloseBtn = document.getElementById("pmCloseBtn");
  const pmImg = document.getElementById("pmImg");
  const pmBadge = document.getElementById("pmBadge");
  const pmSpecies = document.getElementById("pmSpecies");
  const pmTitle = document.getElementById("pmTitle");
  const pmDesc = document.getElementById("pmDesc");
  const pmImpact = document.getElementById("pmImpact");
  const pmPrice = document.getElementById("pmPrice");
  const pmQtyMinus = document.getElementById("pmQtyMinus");
  const pmQtyPlus = document.getElementById("pmQtyPlus");
  const pmQtyVal = document.getElementById("pmQtyVal");
  const pmAddBtn = document.getElementById("pmAddBtn");

  const speciesLabels = {
    perros: "Para perros",
    gatos: "Para gatos",
    ambos: "Para perros y gatos"
  };

  let activeModalProduct = null;
  let modalQty = 1;

  function openProductModal(productId) {
    const product = products.find((p) => p.id === Number(productId));
    if (!product || !productModal || !productOverlay) return;
    lastFocusedEl = document.activeElement;
    activeModalProduct = product;
    modalQty = 1;

    pmImg.src = product.image;
    pmImg.alt = product.name;
    pmBadge.textContent = catLabels[product.cat] || "";
    pmSpecies.textContent = speciesLabels[product.species] || "";
    pmTitle.textContent = product.name;
    pmDesc.textContent = product.desc;
    pmImpact.textContent = product.impact ? `Tu compra también ayuda: ${product.impact}` : "";
    pmPrice.textContent = `${formatCOP(product.price)} COP`;
    pmQtyVal.textContent = "1";

    productModal.classList.add("show");
    productOverlay.classList.add("show");
    productModal.setAttribute("aria-hidden", "false");
    if (pmCloseBtn) requestAnimationFrame(() => pmCloseBtn.focus());
  }

  function closeProductModal() {
    if (!productModal || !productOverlay) return;
    productModal.classList.remove("show");
    productOverlay.classList.remove("show");
    productModal.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && document.contains(lastFocusedEl)) lastFocusedEl.focus();
  }

  if (pmQtyMinus && pmQtyPlus && pmQtyVal) {
    pmQtyMinus.addEventListener("click", () => {
      if (modalQty > 1) {
        modalQty -= 1;
        pmQtyVal.textContent = String(modalQty);
      }
    });
    pmQtyPlus.addEventListener("click", () => {
      modalQty += 1;
      pmQtyVal.textContent = String(modalQty);
    });
  }

  if (pmAddBtn) {
    pmAddBtn.addEventListener("click", () => {
      if (!activeModalProduct) return;
      addToCart(activeModalProduct, modalQty);
      if (cartCount) {
        cartCount.classList.remove("pop");
        void cartCount.offsetWidth;
        cartCount.classList.add("pop");
      }
      closeProductModal();
    });
  }

  if (productOverlay) productOverlay.addEventListener("click", closeProductModal);
  if (pmCloseBtn) pmCloseBtn.addEventListener("click", closeProductModal);

  // Event delegation: add to cart OR open quick-view modal
  if (productGrid) {
    productGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-add");
      if (btn) {
        const product = products.find((p) => p.id === Number(btn.dataset.id));
        if (!product) return;
        addToCart(product);
        if (cartCount) {
          cartCount.classList.remove("pop");
          void cartCount.offsetWidth;
          cartCount.classList.add("pop");
        }
        const original = btn.textContent;
        btn.textContent = "Agregado";
        btn.classList.add("added");
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove("added");
        }, 900);
        return;
      }

      const card = e.target.closest(".product-card");
      if (card && card.dataset.productId) {
        openProductModal(card.dataset.productId);
      }
    });
  }

  // Event delegation: cart item actions
  if (cartList) {
    cartList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const id = Number(btn.dataset.id);
      const action = btn.dataset.action;
      if (action === "increase") updateCartQty(id, 1);
      else if (action === "decrease") updateCartQty(id, -1);
      else if (action === "remove") removeFromCart(id);
    });
  }

  // Event delegation: adoption WhatsApp
  if (featuredGrid) {
    featuredGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-whatsapp");
      if (!btn) return;
      const name = btn.dataset.adoptName || "un animal del refugio";
      const text = encodeURIComponent(`¡Hola! Quiero iniciar el proceso de adopción de ${name} en Patitas Mimadas (Bucaramanga). ¿Me cuentan los requisitos?`);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
    });
  }

  if (cartOpenBtn) cartOpenBtn.addEventListener("click", openCart);
  if (cartOverlay) cartOverlay.addEventListener("click", closeCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (productModal && productModal.classList.contains("show")) closeProductModal();
      if (cartModal && cartModal.classList.contains("show")) closeCart();
      return;
    }
    if (e.key !== "Tab") return;
    const openModal =
      productModal && productModal.classList.contains("show")
        ? productModal
        : cartModal && cartModal.classList.contains("show")
          ? cartModal
          : null;
    if (!openModal) return;
    const focusables = [...openModal.querySelectorAll("button:not([disabled]), a[href], input, textarea")].filter(
      (el) => el.offsetParent !== null || el === document.activeElement
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  if (cartConfirm) {
    cartConfirm.addEventListener("click", () => {
      const total = getCartTotal();
      const summary = cart.map((i) => `${i.name} x${i.qty}`).join(", ");
      const text = encodeURIComponent(`¡Hola! Quiero hacer un pedido solidario en Patitas Mimadas: ${summary}. Total: ${formatCOP(total)} COP.`);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
      closeCart();
    });
  }

  // ---------- Donaciones ----------
  const donationAmountSelector = document.getElementById("donationAmountSelector");
  const donationBtns = donationAmountSelector ? donationAmountSelector.querySelectorAll(".donate-amount-btn") : [];
  const donationBtn = document.getElementById("donationBtn");
  let selectedAmount = 25000;

  if (donationAmountSelector) {
    donationAmountSelector.addEventListener("click", (e) => {
      const btn = e.target.closest(".donate-amount-btn");
      if (!btn) return;
      donationBtns.forEach((b) => {
        b.classList.remove("selected");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("selected");
      btn.setAttribute("aria-pressed", "true");
      selectedAmount = Number(btn.dataset.amount);
    });
  }

  if (donationBtn) {
    donationBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const text = encodeURIComponent(`¡Hola! Quiero donar ${formatCOP(selectedAmount)} COP a Patitas Mimadas (Bucaramanga). ¿Me comparten los medios de pago?`);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
    });
  }

  // ---------- Contacto ----------
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  if (contactForm && formSuccess) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();

      if (!nombre || !email || !mensaje) {
        formSuccess.textContent = "Por favor completa todos los campos obligatorios.";
        formSuccess.classList.add("visible");
        return;
      }

      const mailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!mailRegex.test(email)) {
        formSuccess.textContent = "Revisa que el correo electrónico sea válido.";
        formSuccess.classList.add("visible");
        return;
      }

      formSuccess.textContent = "¡Mensaje enviado! Te contactaremos muy pronto.";
      formSuccess.classList.add("visible");
      contactForm.reset();
      setTimeout(() => formSuccess.classList.remove("visible"), 6000);
    });
  }

  // ---------- Menú móvil ----------
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.classList.toggle("active", open);
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        navToggle.classList.remove("active");
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---------- Header scroll ----------
  const siteHeader = document.getElementById("siteHeader");
  if (siteHeader) {
    window.addEventListener("scroll", () => {
      siteHeader.classList.toggle("scrolled", window.scrollY > 16);
    }, { passive: true });
  }

  // ---------- Scroll reveal & nav activo ----------
  const sections = document.querySelectorAll("main > section[id]");
  const navAnchors = navLinks ? navLinks.querySelectorAll("a[href^='#']") : [];

  if ("IntersectionObserver" in window && sections.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    sections.forEach((sec) => revealObserver.observe(sec));

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    }, { threshold: 0.35 });

    sections.forEach((sec) => navObserver.observe(sec));
  }

  // ---------- Inicializar ----------
  renderFeatured();
  renderProducts();
  loadCart();
  updateCartUI();
})();
