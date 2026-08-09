/**
 * Código na Prática Store - Main App JS
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSearch();
  initCopyCoupon();
  initContactForm();
  renderHomeSections();
  highlightCurrentNav();
});

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Close on link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

function initSearch() {
  const input = document.getElementById('searchInput');
  const btn = document.getElementById('searchBtn');
  if (!input) return;

  const doSearch = () => {
    const q = input.value.trim();
    if (q) {
      window.location.href = `produtos.html?q=${encodeURIComponent(q)}`;
    }
  };

  if (btn) btn.addEventListener('click', doSearch);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') doSearch();
  });
}

function initCopyCoupon() {
  const btn = document.getElementById('copyCoupon');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('CODIGO10');
      btn.textContent = 'Copiado!';
      setTimeout(() => { btn.textContent = 'Copiar cupom'; }, 2000);
    } catch {
      alert('Cupom: CODIGO10');
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // CONFIG: Integrar com backend ou serviço de e-mail (Formspree, etc.)
    alert('Mensagem enviada! Em breve entraremos em contato.\n\n(Configure o endpoint de envio no código)');
    form.reset();
  });
}

function highlightCurrentNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ========== PRODUCT CARD RENDERER ========== */
function createProductCard(product) {
  const price = product.promoPrice ?? product.price;
  const hasPromo = product.promoPrice != null && product.promoPrice < product.price;

  let badgeHtml = '';
  if (product.badge === 'mais-vendido') badgeHtml = '<span class="product-badge badge-mais-vendido">Mais vendido</span>';
  else if (product.badge === 'novo') badgeHtml = '<span class="product-badge badge-novo">Novo</span>';
  else if (product.badge === 'oferta') badgeHtml = '<span class="product-badge badge-oferta">Oferta</span>';

  const levelClass = 'level-' + product.level.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-cover">
        <div class="placeholder-cover">${product.emoji || '📦'}</div>
        ${badgeHtml}
      </div>
      <div class="product-body">
        <h3>${product.name}</h3>
        <p class="product-desc">${product.shortDesc}</p>
        <div class="product-meta">
          ${product.technologies.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('')}
          <span class="tag ${levelClass}">${product.level}</span>
        </div>
        <div class="product-price">
          ${hasPromo ? `<span class="price-old">${formatPrice(product.price)}</span>` : ''}
          <span class="price-current">${formatPrice(price)}</span>
        </div>
        <div class="product-actions">
          <a href="produto.html?id=${product.id}" class="btn btn-outline">Ver detalhes</a>
          <button class="btn btn-primary" onclick="handleAddToCart(${product.id})">Comprar</button>
        </div>
      </div>
    </article>
  `;
}

function handleAddToCart(id) {
  if (addToCart(id)) {
    // Feedback visual
    const btn = event?.target;
    if (btn) {
      const original = btn.textContent;
      btn.textContent = '✓ Adicionado';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 1500);
    }
  }
}

function renderHomeSections() {
  const catGrid = document.getElementById('categoriesGrid');
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map(c => `
      <a href="produtos.html?categoria=${c.id}" class="category-card">
        <span class="icon">${c.icon}</span>
        <h3>${c.name}</h3>
      </a>
    `).join('');
  }

  const featured = document.getElementById('featuredProducts');
  if (featured) {
    featured.innerHTML = getFeaturedProducts().slice(0, 4).map(createProductCard).join('');
  }

  const best = document.getElementById('bestsellerProducts');
  if (best) {
    best.innerHTML = getBestsellerProducts().slice(0, 4).map(createProductCard).join('');
  }

  const news = document.getElementById('newProducts');
  if (news) {
    news.innerHTML = getNewProducts().slice(0, 4).map(createProductCard).join('');
  }
}

/* ========== PRODUCTS PAGE ========== */
function renderProductsPage() {
  const grid = document.getElementById('productsGrid');
  const titleEl = document.getElementById('pageTitle');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  const cat = params.get('categoria');
  const destaque = params.get('destaque');
  const maisvendidos = params.get('maisvendidos');
  const novo = params.get('novo');

  let products = [...PRODUCTS];
  let title = 'Todos os produtos';

  if (q) {
    products = searchProducts(q);
    title = `Resultados para "${q}"`;
  } else if (cat) {
    products = getProductsByCategory(cat);
    title = getCategoryName(cat);
  } else if (destaque) {
    products = getFeaturedProducts();
    title = 'Produtos em destaque';
  } else if (maisvendidos) {
    products = getBestsellerProducts();
    title = 'Mais vendidos';
  } else if (novo) {
    products = getNewProducts();
    title = 'Novidades';
  }

  // Filters from UI
  const levelFilter = document.getElementById('filterLevel')?.value;
  const sortFilter = document.getElementById('filterSort')?.value;

  if (levelFilter) {
    products = products.filter(p => p.level === levelFilter);
  }

  if (sortFilter === 'price-asc') {
    products.sort((a, b) => (a.promoPrice ?? a.price) - (b.promoPrice ?? b.price));
  } else if (sortFilter === 'price-desc') {
    products.sort((a, b) => (b.promoPrice ?? b.price) - (a.promoPrice ?? a.price));
  } else if (sortFilter === 'name') {
    products.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (titleEl) titleEl.textContent = title;

  const countEl = document.getElementById('productCount');
  if (countEl) countEl.textContent = `${products.length} produto${products.length !== 1 ? 's' : ''}`;

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-cart" style="grid-column:1/-1">
        <div class="icon">🔍</div>
        <h3>Nenhum produto encontrado</h3>
        <p>Tente outro filtro ou termo de busca.</p>
        <a href="produtos.html" class="btn btn-primary mt-20">Ver todos</a>
      </div>
    `;
  } else {
    grid.innerHTML = products.map(createProductCard).join('');
  }
}

function setupProductFilters() {
  const level = document.getElementById('filterLevel');
  const sort = document.getElementById('filterSort');
  if (level) level.addEventListener('change', renderProductsPage);
  if (sort) sort.addEventListener('change', renderProductsPage);
}

/* ========== PRODUCT DETAIL ========== */
function renderProductDetail() {
  const container = document.getElementById('productDetail');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = getProductById(id);

  if (!product) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="icon">😕</div>
        <h2>Produto não encontrado</h2>
        <a href="produtos.html" class="btn btn-primary mt-20">Voltar aos produtos</a>
      </div>
    `;
    return;
  }

  // SEO
  document.title = `${product.name} | Código na Prática Store`;

  const price = product.promoPrice ?? product.price;
  const hasPromo = product.promoPrice != null;

  container.innerHTML = `
    <div class="product-detail-grid">
      <div class="product-gallery">
        <div class="main-image" id="mainImage">${product.emoji}</div>
        <div class="thumbnails">
          ${(product.gallery || [product.emoji]).map((g, i) => `
            <div class="thumb ${i === 0 ? 'active' : ''}" onclick="document.getElementById('mainImage').textContent='${g}'; this.parentElement.querySelectorAll('.thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active');">${g}</div>
          `).join('')}
        </div>
      </div>
      <div class="product-info">
        <div class="meta-row">
          <span class="tag">${getCategoryName(product.category)}</span>
          <span class="tag level-${product.level.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}">${product.level}</span>
          ${product.badge === 'mais-vendido' ? '<span class="product-badge badge-mais-vendido">Mais vendido</span>' : ''}
          ${product.badge === 'novo' ? '<span class="product-badge badge-novo">Novo</span>' : ''}
          ${product.badge === 'oferta' ? '<span class="product-badge badge-oferta">Oferta</span>' : ''}
        </div>
        <h1>${product.name}</h1>
        <p style="color:var(--text-muted);margin-bottom:16px">${product.shortDesc}</p>
        <div class="product-meta" style="margin-bottom:20px">
          ${product.technologies.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="price-box">
          ${hasPromo ? `<span class="price-old">${formatPrice(product.price)}</span>` : ''}
          <span class="price-current">${formatPrice(price)}</span>
        </div>
        <button class="btn btn-primary btn-lg btn-block" onclick="handleBuyNow(${product.id})">
          COMPRAR AGORA
        </button>
        <button class="btn btn-outline btn-block mt-20" onclick="handleAddToCart(${product.id}); this.textContent='✓ Adicionado ao carrinho';">
          Adicionar ao carrinho
        </button>

        <div class="what-you-get">
          <h3>O que você recebe?</h3>
          <ul>
            ${product.resources.map(r => `<li>${r}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>

    <div class="detail-sections">
      <div class="detail-section">
        <h2>Descrição completa</h2>
        <p>${product.description}</p>
      </div>
      <div class="detail-section">
        <h2>Tecnologias utilizadas</h2>
        <div class="product-meta">
          ${product.technologies.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="detail-section">
        <h2>Estrutura dos arquivos</h2>
        <pre style="font-family:var(--mono);font-size:0.85rem;color:var(--text-muted);white-space:pre-wrap;background:var(--bg-secondary);padding:16px;border-radius:10px;overflow-x:auto">${product.fileStructure}</pre>
      </div>
      <div class="detail-section">
        <h2>Requisitos</h2>
        <p>${product.requirements}</p>
      </div>
      <div class="detail-section">
        <h2>Licença</h2>
        <p>${product.license}</p>
      </div>
    </div>
  `;
}

function handleBuyNow(id) {
  addToCart(id);
  window.location.href = 'carrinho.html';
}

/* ========== CART PAGE ========== */
function renderCartPage() {
  const itemsContainer = document.getElementById('cartItems');
  const summaryContainer = document.getElementById('cartSummary');
  if (!itemsContainer) return;

  const cart = getCart();

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart">
        <div class="icon">🛒</div>
        <h2>Seu carrinho está vazio</h2>
        <p>Explore nossos projetos e adicione ao carrinho.</p>
        <a href="produtos.html" class="btn btn-primary mt-20">Ver produtos</a>
      </div>
    `;
    if (summaryContainer) summaryContainer.classList.add('hidden');
    return;
  }

  if (summaryContainer) summaryContainer.classList.remove('hidden');

  itemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-cover">${item.emoji || '📦'}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="price">${formatPrice(item.price)}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1}); renderCartPage();">−</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1}); renderCartPage();">+</button>
      </div>
      <button class="btn btn-outline btn-sm" onclick="removeFromCart(${item.id}); renderCartPage();" style="color:var(--danger)">Remover</button>
    </div>
  `).join('');

  // Summary
  const subtotal = getCartSubtotal();
  const discount = getDiscountAmount();
  const total = getCartTotal();
  const coupon = getAppliedCoupon();

  const summaryEl = document.getElementById('summaryContent');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="summary-row">
        <span>Subtotal</span>
        <span>${formatPrice(subtotal)}</span>
      </div>
      ${discount > 0 ? `
        <div class="summary-row" style="color:var(--success)">
          <span>Desconto (${coupon.code})</span>
          <span>-${formatPrice(discount)}</span>
        </div>
      ` : ''}
      <div class="summary-row total">
        <span>Total</span>
        <span>${formatPrice(total)}</span>
      </div>
    `;
  }
}

function setupCartCoupon() {
  const btn = document.getElementById('applyCouponBtn');
  const input = document.getElementById('couponCode');
  if (!btn || !input) return;

  btn.addEventListener('click', () => {
    const result = applyCoupon(input.value);
    const msg = document.getElementById('couponMsg');
    if (msg) {
      msg.textContent = result.message;
      msg.style.color = result.success ? 'var(--success)' : 'var(--danger)';
    }
    if (result.success) {
      renderCartPage();
    }
  });
}

/* ========== CHECKOUT ========== */
function renderCheckout() {
  const form = document.getElementById('checkoutForm');
  if (!form) return;

  const cart = getCart();
  if (cart.length === 0) {
    window.location.href = 'carrinho.html';
    return;
  }

  const totalEl = document.getElementById('checkoutTotal');
  if (totalEl) totalEl.textContent = formatPrice(getCartTotal());

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // CONFIG: Aqui deve integrar com Mercado Pago / Stripe
    // Fluxo real: criar preferência de pagamento → redirecionar → webhook confirma → libera download
    alert(
      'Simulação de pagamento!\n\n' +
      'Em produção, este formulário enviaria os dados para o gateway de pagamento (Mercado Pago / Stripe).\n' +
      'Após aprovação, o sistema liberaria o download dos arquivos.\n\n' +
      'Total: ' + formatPrice(getCartTotal())
    );
    // Simula sucesso
    clearCart();
    window.location.href = 'sucesso.html';
  });
}
