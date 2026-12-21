/**
 * PUTAR — Shared & Page-Specific JavaScript
 * Pure Vanilla JS (No Framework, No Backend)
 */

document.addEventListener('DOMContentLoaded', () => {
  const CART_KEY = 'putar_cart';

  /* ------------------------------------------------------------------------
     1. Safe localStorage Cart Helpers (wrapped in try/catch)
     ------------------------------------------------------------------------ */
  function getCart() {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
      // Storage unavailable (private mode or disabled)
    }
    updateCartBadge();
  }

  function formatRupiah(amount, placeholderText) {
    if (!amount || amount <= 0) {
      return placeholderText || 'Rp 000.000';
    }
    return 'Rp ' + amount.toLocaleString('id-ID');
  }

  function findProductById(id) {
    if (typeof PUTAR_PRODUCTS === 'undefined') return null;
    return PUTAR_PRODUCTS.find((p) => p.id === id) || null;
  }

  function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const cart = getCart();
    const totalQty = cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    badges.forEach((badge) => {
      badge.textContent = totalQty;
    });
  }

  function showToast(message) {
    let toast = document.getElementById('putarToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'putarToast';
      toast.className = 'toast-notice';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2400);
  }

  function addToCart(productId, qty = 1) {
    const product = findProductById(productId);
    if (!product) return;

    const cart = getCart();
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty: qty });
    }
    saveCart(cart);
    showToast(`${product.name} ditambahkan ke keranjang`);
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Mobile Hamburger & Active Nav Highlight
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');

  function toggleMobileMenu(forceClose = false) {
    if (!hamburgerBtn || !navMenu) return;
    const isOpen = hamburgerBtn.classList.contains('open');
    const shouldOpen = forceClose ? false : !isOpen;
    hamburgerBtn.classList.toggle('open', shouldOpen);
    navMenu.classList.toggle('open', shouldOpen);
    hamburgerBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
  }

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        toggleMobileMenu(true);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        toggleMobileMenu(true);
      }
    });
  }

  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 16);
    }, { passive: true });
  }

  // Highlight active page in nav
  const pathParts = window.location.pathname.split('/');
  let currentFile = pathParts[pathParts.length - 1] || 'index.html';
  if (currentFile === 'produk-detail.html') currentFile = 'produk.html';

  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href === currentFile) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  updateCartBadge();

  /* ------------------------------------------------------------------------
     3. Fade-Up Scroll Animation & Stat Counter (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const fadeEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    fadeEls.forEach((el) => fadeObserver.observe(el));
  } else {
    fadeEls.forEach((el) => el.classList.add('visible'));
  }

  // Animated Stat Counters on Home
  const statCounters = document.querySelectorAll('[data-counter]');
  if (statCounters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.counter);
        const suffix = el.dataset.suffix || '';
        const duration = 900;
        const startTime = performance.now();

        function tick(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = (target * eased).toFixed(2).replace('.', ',');
          el.textContent = current + suffix;
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target.toFixed(2).replace('.', ',') + suffix;
          }
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    }, { threshold: 0.4 });

    statCounters.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Home: Video Teaser Placeholder Handler
     ------------------------------------------------------------------------ */
  const teaserPlayTrigger = document.getElementById('teaserPlayTrigger');
  const teaserVideo = document.getElementById('teaserVideo');
  const teaserNote = document.getElementById('teaserPlaceholderNote');

  if (teaserPlayTrigger && teaserVideo) {
    teaserPlayTrigger.addEventListener('click', () => {
      // Load teaser.mp4 only when user clicks play so page load stays error-free
      teaserVideo.src = 'assets/teaser.mp4';
      const playPromise = teaserVideo.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          teaserPlayTrigger.classList.add('hidden');
        }).catch(() => {
          teaserVideo.removeAttribute('src');
          teaserVideo.load();
          if (teaserNote) {
            teaserNote.textContent = 'File video assets/teaser.mp4 belum tersedia. Unggah video teaser untuk memutarnya.';
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Produk Page (produk.html): Render, Category Filter & Real-Time Search
     ------------------------------------------------------------------------ */
  const productGrid = document.getElementById('productGrid');
  const productSearch = document.getElementById('productSearch');
  const emptySearchState = document.getElementById('emptySearchState');
  const categoryButtons = document.querySelectorAll('.cat-pill');
  let activeCategory = 'Semua';

  function renderProducts(filterQuery = '', category = 'Semua') {
    if (!productGrid || typeof PUTAR_PRODUCTS === 'undefined') return;
    const query = filterQuery.trim().toLowerCase();
    const filtered = PUTAR_PRODUCTS.filter((p) => {
      const matchesName = p.name.toLowerCase().includes(query);
      const matchesCat = category === 'Semua' || p.category === category;
      return matchesName && matchesCat;
    });

    productGrid.innerHTML = '';

    if (filtered.length === 0) {
      if (emptySearchState) emptySearchState.hidden = false;
      return;
    }

    if (emptySearchState) emptySearchState.hidden = true;

    filtered.forEach((product) => {
      const card = document.createElement('article');
      card.className = 'product-card';

      const detailUrl = `produk-detail.html?id=${encodeURIComponent(product.id)}`;
      const priceText = formatRupiah(product.price);

      card.innerHTML = `
        <a href="${detailUrl}" class="product-thumb-link" aria-label="Lihat detail ${product.name}">
          <img src="${product.image}" alt="${product.alt}" class="product-thumb" loading="lazy">
        </a>
        <div class="product-card-body">
          <span class="product-cat-tag">${product.category}</span>
          <a href="${detailUrl}" class="product-title-link">${product.name}</a>
          <p class="product-price">${priceText}</p>
          <div class="product-card-actions">
            <button type="button" class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      `;
      productGrid.appendChild(card);
    });

    productGrid.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.id, 1);
      });
    });
  }

  if (productGrid) {
    renderProducts('', activeCategory);
    if (productSearch) {
      productSearch.addEventListener('input', (e) => {
        renderProducts(e.target.value, activeCategory);
      });
    }
    categoryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        categoryButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.category || 'Semua';
        renderProducts(productSearch ? productSearch.value : '', activeCategory);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Product Detail Page (produk-detail.html): Load by ?id= & Gallery
     ------------------------------------------------------------------------ */
  const detailContainer = document.getElementById('productDetailContent');
  if (detailContainer && typeof PUTAR_PRODUCTS !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const product = findProductById(idParam) || PUTAR_PRODUCTS[0];

    if (product) {
      document.title = `${product.name} — PUTAR Produk Daur Ulang`;
      const priceText = formatRupiah(product.price);

      const elImg = document.getElementById('detailImg');
      const elThumbs = document.getElementById('detailThumbs');
      const elCategory = document.getElementById('detailCategory');
      const elName = document.getElementById('detailName');
      const elBreadcrumbName = document.getElementById('breadcrumbProductName');
      const elPrice = document.getElementById('detailPrice');
      const elStory = document.getElementById('detailStoryText');
      const elSpecsBody = document.getElementById('detailSpecsBody');
      const elAddBtn = document.getElementById('detailAddToCartBtn');

      if (elImg) {
        elImg.src = product.image;
        elImg.alt = product.alt;
      }
      if (elCategory) elCategory.textContent = product.category.toUpperCase();
      if (elName) elName.textContent = product.name;
      if (elBreadcrumbName) elBreadcrumbName.textContent = product.name;
      if (elPrice) elPrice.textContent = priceText;
      if (elStory) elStory.textContent = product.story;

      // Render gallery thumbnails
      if (elThumbs && Array.isArray(product.gallery) && product.gallery.length > 1) {
        elThumbs.innerHTML = '';
        elThumbs.hidden = false;
        product.gallery.forEach((imgSrc, index) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'detail-thumb-btn' + (index === 0 ? ' active' : '');
          btn.setAttribute('aria-label', `Lihat foto ${index + 1} ${product.name}`);
          btn.innerHTML = `<img src="${imgSrc}" alt="${product.name} tampilan ${index + 1}" class="detail-thumb-img" loading="lazy">`;
          btn.addEventListener('click', () => {
            if (elImg) {
              elImg.src = imgSrc;
              elImg.alt = `${product.name} tampilan ${index + 1}`;
            }
            elThumbs.querySelectorAll('.detail-thumb-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
          });
          elThumbs.appendChild(btn);
        });
      } else if (elThumbs) {
        elThumbs.hidden = true;
      }

      // Render dynamic specs table + Harga
      if (elSpecsBody && Array.isArray(product.specs)) {
        elSpecsBody.innerHTML = '';
        product.specs.forEach((row) => {
          const tr = document.createElement('tr');
          tr.innerHTML = `<th scope="row">${row.label}</th><td>${row.value}</td>`;
          elSpecsBody.appendChild(tr);
        });
        const priceRow = document.createElement('tr');
        priceRow.innerHTML = `<th scope="row">Harga</th><td>${priceText}</td>`;
        elSpecsBody.appendChild(priceRow);
      }

      if (elAddBtn) {
        elAddBtn.addEventListener('click', () => {
          addToCart(product.id, 1);
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     7. Keranjang Page (keranjang.html)
     ------------------------------------------------------------------------ */
  const cartItemsList = document.getElementById('cartItemsList');
  const cartEmptyBox = document.getElementById('cartEmptyBox');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function renderCart() {
    if (!cartItemsList) return;
    const cart = getCart();
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
      if (cartEmptyBox) cartEmptyBox.hidden = false;
      cartItemsList.hidden = true;
      if (cartTotalEl) cartTotalEl.textContent = 'Rp 0';
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    if (cartEmptyBox) cartEmptyBox.hidden = true;
    cartItemsList.hidden = false;
    if (checkoutBtn) checkoutBtn.disabled = false;

    let totalAmount = 0;

    cart.forEach((entry) => {
      const product = findProductById(entry.id);
      if (!product) return;

      const subtotal = product.price * entry.qty;
      totalAmount += subtotal;

      const unitPriceText = formatRupiah(product.price);
      const subtotalText = formatRupiah(subtotal);

      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item-card';
      itemEl.innerHTML = `
        <img src="${product.image}" alt="${product.alt}" class="cart-item-img" loading="lazy">
        <div class="cart-item-info">
          <a href="produk-detail.html?id=${encodeURIComponent(product.id)}" class="cart-item-name">${product.name}</a>
          <div class="cart-item-price">${unitPriceText} &times; ${entry.qty} = <strong>${subtotalText}</strong></div>
        </div>
        <div class="cart-qty-controls">
          <button type="button" class="qty-btn qty-minus" data-id="${product.id}" aria-label="Kurangi jumlah ${product.name}">-</button>
          <span class="qty-value">${entry.qty}</span>
          <button type="button" class="qty-btn qty-plus" data-id="${product.id}" aria-label="Tambah jumlah ${product.name}">+</button>
        </div>
        <button type="button" class="remove-item-btn" data-id="${product.id}" aria-label="Hapus ${product.name} dari keranjang">Hapus</button>
      `;
      cartItemsList.appendChild(itemEl);
    });

    if (cartTotalEl) {
      cartTotalEl.textContent = formatRupiah(totalAmount);
    }

    cartItemsList.querySelectorAll('.qty-minus').forEach((btn) => {
      btn.addEventListener('click', () => {
        const currentCart = getCart();
        const item = currentCart.find((i) => i.id === btn.dataset.id);
        if (!item) return;
        if (item.qty > 1) {
          item.qty -= 1;
          saveCart(currentCart);
        } else {
          saveCart(currentCart.filter((i) => i.id !== btn.dataset.id));
        }
        renderCart();
      });
    });

    cartItemsList.querySelectorAll('.qty-plus').forEach((btn) => {
      btn.addEventListener('click', () => {
        const currentCart = getCart();
        const item = currentCart.find((i) => i.id === btn.dataset.id);
        if (!item) return;
        item.qty += 1;
        saveCart(currentCart);
        renderCart();
      });
    });

    cartItemsList.querySelectorAll('.remove-item-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCart = getCart().filter((i) => i.id !== btn.dataset.id);
        saveCart(nextCart);
        renderCart();
      });
    });
  }

  if (cartItemsList) {
    renderCart();
  }

  if (checkoutBtn && checkoutModal) {
    checkoutBtn.addEventListener('click', () => {
      if (getCart().length === 0) return;
      checkoutModal.classList.add('open');
      checkoutModal.setAttribute('aria-hidden', 'false');
    });
  }

  if (closeModalBtn && checkoutModal) {
    closeModalBtn.addEventListener('click', () => {
      checkoutModal.classList.remove('open');
      checkoutModal.setAttribute('aria-hidden', 'true');
    });

    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) {
        checkoutModal.classList.remove('open');
        checkoutModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Akun Page (akun.html): Login / Register Toggle & Client Validation
     ------------------------------------------------------------------------ */
  const authForm = document.getElementById('authForm');
  const authTitle = document.getElementById('authTitle');
  const authNameGroup = document.getElementById('authNameGroup');
  const authNameInput = document.getElementById('authName');
  const authEmailInput = document.getElementById('authEmail');
  const authPassInput = document.getElementById('authPassword');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const authTogglePrompt = document.getElementById('authTogglePrompt');
  const authToggleBtn = document.getElementById('authToggleBtn');
  const authFeedback = document.getElementById('authFeedback');

  let isRegisterMode = false;

  function clearAuthErrors() {
    document.querySelectorAll('.form-error').forEach((el) => {
      el.classList.remove('visible');
      el.textContent = '';
    });
    if (authFeedback) authFeedback.classList.remove('visible');
  }

  function showFieldError(errorId, message) {
    const el = document.getElementById(errorId);
    if (el) {
      el.textContent = message;
      el.classList.add('visible');
    }
  }

  if (authToggleBtn && authForm) {
    authToggleBtn.addEventListener('click', () => {
      isRegisterMode = !isRegisterMode;
      clearAuthErrors();
      if (authPassInput) authPassInput.value = '';

      if (isRegisterMode) {
        if (authTitle) authTitle.textContent = 'Daftar Akun PUTAR';
        if (authNameGroup) authNameGroup.hidden = false;
        if (authSubmitBtn) authSubmitBtn.textContent = 'Daftar';
        if (authTogglePrompt) authTogglePrompt.textContent = 'Sudah punya akun?';
        authToggleBtn.textContent = 'Masuk di sini';
      } else {
        if (authTitle) authTitle.textContent = 'Masuk ke Akun PUTAR';
        if (authNameGroup) authNameGroup.hidden = true;
        if (authSubmitBtn) authSubmitBtn.textContent = 'Masuk';
        if (authTogglePrompt) authTogglePrompt.textContent = 'Belum punya akun?';
        authToggleBtn.textContent = 'Daftar sekarang';
      }
    });

    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearAuthErrors();

      let valid = true;
      const emailVal = authEmailInput ? authEmailInput.value.trim() : '';
      const passVal = authPassInput ? authPassInput.value : '';
      const nameVal = authNameInput ? authNameInput.value.trim() : '';

      if (isRegisterMode && nameVal.length < 2) {
        showFieldError('authNameError', 'Nama lengkap minimal 2 karakter.');
        valid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        showFieldError('authEmailError', 'Masukkan format email yang valid.');
        valid = false;
      }

      if (passVal.length < 6) {
        showFieldError('authPasswordError', 'Kata sandi minimal 6 karakter.');
        valid = false;
      }

      if (valid && authFeedback) {
        // Never store password anywhere
        if (authPassInput) authPassInput.value = '';
        authFeedback.textContent = 'Fitur akun akan segera hadir';
        authFeedback.classList.add('visible');
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. ABOUT US Dropdown Toggle (Mobile & Keyboard) + Active Subpage Highlight
     ------------------------------------------------------------------------ */
  const dropdowns = document.querySelectorAll('.nav-dropdown');
  dropdowns.forEach((dd) => {
    const toggleBtn = dd.querySelector('.nav-dropdown-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        if (window.innerWidth <= 820) {
          e.preventDefault();
          e.stopPropagation();
          const isOpen = dd.classList.toggle('open');
          toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
      });
    }
  });

  const aboutSubpages = ['about.html', 'artikel.html', 'artikel-produk-1.html', 'artikel-produk-2.html', 'artikel-feature.html', 'faq.html', 'news-release.html'];
  const rawFile = window.location.pathname.split('/').pop() || 'index.html';
  if (aboutSubpages.includes(rawFile)) {
    const aboutToggle = document.querySelector('.nav-dropdown-toggle');
    if (aboutToggle) aboutToggle.classList.add('active');
    document.querySelectorAll('.nav-dropdown-link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href === rawFile || (rawFile.startsWith('artikel-') && href === 'artikel.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. FAQ Accordion & Real-Time Search (faq.html)
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  const faqSearch = document.getElementById('faqSearch');
  const faqEmptyState = document.getElementById('faqEmptyState');

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }
  });

  if (faqSearch && faqItems.length > 0) {
    faqSearch.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      let visibleCount = 0;
      faqItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const match = text.includes(q);
        item.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });
      if (faqEmptyState) faqEmptyState.hidden = visibleCount > 0;
    });
  }

  /* ------------------------------------------------------------------------
     11. Lightbox Modal for News Release & Infografis (news-release.html)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxTriggers = document.querySelectorAll('[data-lightbox-src]');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  if (lightbox && lightboxImg && lightboxTriggers.length > 0) {
    lightboxTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        lightboxImg.src = trigger.dataset.lightboxSrc;
        lightboxImg.alt = trigger.dataset.lightboxAlt || 'Pratinjau Gambar';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }
});
