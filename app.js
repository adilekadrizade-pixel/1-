/**
 * Rumiysa — Главный логический скрипт (app.js)
 * Управление каталогом из 12 товаров, фильтрами, поиском, корзиной и оформлением заказа в Telegram.
 */

// Состояние приложения
let cart = JSON.parse(localStorage.getItem('rumiysa_cart')) || [];
let currentCategory = 'all';
let currentSearchQuery = '';
let currentColorFilter = 'all';
let currentSizeFilter = 'all';
let maxPriceFilter = 15000;
let currentSort = 'default';

let activeModalProduct = null;
let selectedColor = '';
let selectedSize = '';
let modalQuantity = 1;
let lastPreparedTelegramUrl = '';
let lastPreparedOrderText = '';

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
  initCatalogFilters();
  renderNewArrivals();
  renderPopularProducts();
  renderCatalogProducts();
  updateCartBadge();
  initEventListeners();
  initCheckoutCities();
});

// Заполнение выпадающего списка городов
function initCheckoutCities() {
  const citySelect = document.getElementById('orderCity');
  if (!citySelect || typeof CRIMEAN_CITIES === 'undefined') return;
  
  citySelect.innerHTML = '<option value="">Выберите город</option>' + 
    CRIMEAN_CITIES.map(city => `<option value="${city}">${city}</option>`).join('');
}

// Рендер чипсов категорий в каталоге
function initCatalogFilters() {
  const scrollBox = document.getElementById('catalogFilters');
  if (!scrollBox || typeof CATEGORIES === 'undefined') return;

  scrollBox.innerHTML = CATEGORIES.map(cat => `
    <button class="filter-chip ${cat.id === 'all' ? 'active' : ''}" onclick="filterCategory('${cat.id}')">
      ${cat.name}
    </button>
  `).join('');
}

// Фильтрация по категории
function filterCategory(catId) {
  currentCategory = catId;
  
  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(`'${catId}'`)) {
      btn.classList.add('active');
    }
  });

  renderCatalogProducts();

  const catalogSection = document.getElementById('catalog');
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// Рендер Новинок (товары с флагом isNew)
function renderNewArrivals() {
  const grid = document.getElementById('newProductsGrid');
  if (!grid || typeof PRODUCTS === 'undefined') return;

  const news = PRODUCTS.filter(p => p.isNew).slice(0, 4);
  grid.innerHTML = news.map(product => createProductCardHTML(product)).join('');
}

// Рендер Популярных товаров (isPopular)
function renderPopularProducts() {
  const grid = document.getElementById('popularProductsGrid');
  if (!grid || typeof PRODUCTS === 'undefined') return;

  const popular = PRODUCTS.filter(p => p.isPopular).slice(0, 4);
  grid.innerHTML = popular.map(product => createProductCardHTML(product)).join('');
}

// Главная функция рендеринга каталога с учетом всех фильтров
function renderCatalogProducts() {
  const grid = document.getElementById('catalogProductsGrid');
  const noMsg = document.getElementById('noProductsMsg');
  if (!grid || typeof PRODUCTS === 'undefined') return;

  let result = [...PRODUCTS];

  // 1. Категория
  if (currentCategory !== 'all') {
    result = result.filter(p => p.category === currentCategory);
  }

  // 2. Поиск по названию или описанию
  if (currentSearchQuery.trim() !== '') {
    const q = currentSearchQuery.toLowerCase().trim();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) || 
      p.categoryName.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q)
    );
  }

  // 3. Цвет
  if (currentColorFilter !== 'all') {
    result = result.filter(p => 
      p.colors && p.colors.some(c => c.name.toLowerCase().includes(currentColorFilter.toLowerCase()))
    );
  }

  // 4. Размер
  if (currentSizeFilter !== 'all') {
    result = result.filter(p => 
      p.sizes && p.sizes.some(s => s.toLowerCase().includes(currentSizeFilter.toLowerCase()))
    );
  }

  // 5. Диапазон цен (цена до)
  result = result.filter(p => p.price <= maxPriceFilter);

  // 6. Сортировка
  if (currentSort === 'price-asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'new') {
    result.sort((a, b) => (b.isNew === true) - (a.isNew === true));
  }

  if (result.length === 0) {
    grid.innerHTML = '';
    noMsg.classList.remove('hidden');
  } else {
    noMsg.classList.add('hidden');
    grid.innerHTML = result.map(product => createProductCardHTML(product)).join('');
  }
}

// Шаблон карточки товара
function createProductCardHTML(product) {
  return `
    <div class="product-card">
      <div class="product-image-wrap" onclick="openProductModal(${product.id})">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
        <div class="product-badges">
          ${product.isNew ? '<span class="badge badge-new">Новинка</span>' : ''}
          ${product.isPopular ? '<span class="badge badge-popular">Хит</span>' : ''}
        </div>
      </div>
      <div class="product-info">
        <span class="product-category-name">${product.categoryName}</span>
        <h3 class="product-title" onclick="openProductModal(${product.id})">${product.name}</h3>
        <div class="product-footer">
          <div class="product-prices">
            <span class="price">${product.price.toLocaleString()} ₽</span>
            ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toLocaleString()} ₽</span>` : ''}
          </div>
          <button class="add-to-cart-sm" onclick="quickAddToCart(${product.id})" title="Добавить в корзину">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Сброс фильтров
function resetFilters() {
  currentCategory = 'all';
  currentSearchQuery = '';
  currentColorFilter = 'all';
  currentSizeFilter = 'all';
  maxPriceFilter = 15000;
  currentSort = 'default';
  
  const searchInput = document.getElementById('catalogSearchInput');
  if (searchInput) searchInput.value = '';
  
  const colorSel = document.getElementById('colorFilterSelect');
  if (colorSel) colorSel.value = 'all';

  const sizeSel = document.getElementById('sizeFilterSelect');
  if (sizeSel) sizeSel.value = 'all';

  const priceRange = document.getElementById('priceRangeInput');
  if (priceRange) priceRange.value = 15000;
  const priceVal = document.getElementById('priceRangeValue');
  if (priceVal) priceVal.textContent = '15 000 ₽';

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.value = 'default';

  filterCategory('all');
}

// Открытие подробной карточки товара
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  activeModalProduct = product;
  selectedColor = product.colors && product.colors.length > 0 ? product.colors[0].name : 'Стандарт';
  selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Единый';
  modalQuantity = 1;

  const modalBody = document.getElementById('modalBodyContent');
  modalBody.innerHTML = `
    <div class="modal-gallery">
      <div class="modal-main-img">
        <img id="modalMainImage" src="${product.images[0]}" alt="${product.name}">
      </div>
      ${product.images.length > 1 ? `
        <div class="modal-thumbs">
          ${product.images.map((img, idx) => `
            <div class="modal-thumb ${idx === 0 ? 'active' : ''}" onclick="changeModalImage('${img}', this)">
              <img src="${img}" alt="thumb">
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
    <div class="modal-details">
      <span class="modal-product-cat">${product.categoryName}</span>
      <h2 class="modal-product-title">${product.name}</h2>
      <div class="modal-product-price">${product.price.toLocaleString()} ₽</div>
      <p class="modal-product-desc">${product.description}</p>
      
      <div class="modal-option-group">
        <label>Ткань / Материал:</label>
        <p style="font-size: 0.9rem; color: var(--text-main); font-weight: 500;">${product.fabric}</p>
      </div>

      ${product.colors && product.colors.length > 0 ? `
        <div class="modal-option-group">
          <label>Цвет: <span id="selectedColorName">${selectedColor}</span></label>
          <div class="color-options-row">
            ${product.colors.map(col => `
              <button class="color-option-btn ${col.name === selectedColor ? 'active' : ''}" onclick="selectModalColor('${col.name}')">
                ${col.name}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${product.sizes && product.sizes.length > 0 ? `
        <div class="modal-option-group">
          <label>Размер:</label>
          <div class="size-options-row">
            ${product.sizes.map(size => `
              <button class="size-option-btn ${size === selectedSize ? 'active' : ''}" onclick="selectModalSize('${size}', this)">
                ${size}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="quantity-add-row">
        <div class="quantity-selector">
          <button class="qty-btn" onclick="changeModalQty(-1)"><i class="fa-solid fa-minus"></i></button>
          <input type="text" id="modalQtyInput" class="qty-input" value="1" readonly>
          <button class="qty-btn" onclick="changeModalQty(1)"><i class="fa-solid fa-plus"></i></button>
        </div>
        <button class="btn btn-primary" style="flex:1;" onclick="addActiveProductToCart()">
          <i class="fa-solid fa-bag-shopping"></i> Добавить в корзину
        </button>
      </div>
    </div>
  `;

  document.getElementById('productModalOverlay').classList.add('active');
}

function changeModalImage(imgSrc, thumbEl) {
  document.getElementById('modalMainImage').src = imgSrc;
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}

function selectModalColor(colorName) {
  selectedColor = colorName;
  document.getElementById('selectedColorName').textContent = colorName;
  document.querySelectorAll('.color-option-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === colorName);
  });
}

function selectModalSize(sizeName, btnEl) {
  selectedSize = sizeName;
  document.querySelectorAll('.size-option-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
}

function changeModalQty(delta) {
  modalQuantity += delta;
  if (modalQuantity < 1) modalQuantity = 1;
  if (modalQuantity > 20) modalQuantity = 20;
  const input = document.getElementById('modalQtyInput');
  if (input) input.value = modalQuantity;
}

// Добавление товара из модалки
function addActiveProductToCart() {
  if (!activeModalProduct) return;

  addToCart({
    id: activeModalProduct.id,
    name: activeModalProduct.name,
    price: activeModalProduct.price,
    image: activeModalProduct.images[0],
    color: selectedColor,
    size: selectedSize,
    quantity: modalQuantity
  });

  closeAllModals();
  openCartDrawer();
  showToast(`«${activeModalProduct.name}» добавлен в корзину`);
}

// Быстрое добавление с карточки
function quickAddToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  addToCart({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0],
    color: product.colors && product.colors.length > 0 ? product.colors[0].name : 'Стандарт',
    size: product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Единый',
    quantity: 1
  });

  openCartDrawer();
  showToast(`«${product.name}» добавлен в корзину`);
}

// Всплывающее уведомление
function showToast(text) {
  const toast = document.getElementById('toastNotification');
  const toastText = document.getElementById('toastText');
  if (!toast || !toastText) return;

  toastText.textContent = text;
  toast.classList.add('active');
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}

// Логика корзины (разделение позиций с разным размером/цветом)
function addToCart(newItem) {
  const existingIndex = cart.findIndex(i => i.id === newItem.id && i.color === newItem.color && i.size === newItem.size);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += newItem.quantity;
    if (cart[existingIndex].quantity > 20) cart[existingIndex].quantity = 20;
  } else {
    cart.push(newItem);
  }

  saveCart();
  updateCartBadge();
  renderCartDrawer();
}

function updateCartItemQty(index, delta) {
  if (cart[index]) {
    cart[index].quantity += delta;
    if (cart[index].quantity < 1) cart[index].quantity = 1;
    if (cart[index].quantity > 20) cart[index].quantity = 20;
    
    saveCart();
    updateCartBadge();
    renderCartDrawer();
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartBadge();
  renderCartDrawer();
}

function saveCart() {
  localStorage.setItem('rumiysa_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalCount;
}

// Рендер боковой панели корзины
function renderCartDrawer() {
  const body = document.getElementById('cartDrawerBody');
  const footer = document.getElementById('cartDrawerFooter');
  if (!body || !footer) return;

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h3>Ваша корзина пока пуста</h3>
        <p>Выберите изысканные наряды в нашем каталоге</p>
        <button class="btn btn-primary" style="margin-top: 16px;" onclick="closeCartDrawer(); filterCategory('all');">Перейти в каталог</button>
      </div>
    `;
    footer.innerHTML = '';
    return;
  }

  body.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">Цвет: ${item.color} | Размер: ${item.size}</div>
        <div class="cart-item-controls">
          <button class="cart-qty-btn" onclick="updateCartItemQty(${index}, -1)"><i class="fa-solid fa-minus"></i></button>
          <span class="cart-qty-val">${item.quantity}</span>
          <button class="cart-qty-btn" onclick="updateCartItemQty(${index}, 1)"><i class="fa-solid fa-plus"></i></button>
        </div>
        <div class="cart-item-price">${(item.price * item.quantity).toLocaleString()} ₽</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${index})" title="Удалить">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    </div>
  `).join('');

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  footer.innerHTML = `
    <div class="cart-total-row">
      <span>Итого к оплате:</span>
      <strong>${totalPrice.toLocaleString()} ₽</strong>
    </div>
    <button class="btn btn-primary" style="width: 100%; margin-bottom: 10px;" onclick="openCheckoutModal()">
      <i class="fa-solid fa-telegram"></i> Оформить заказ в Telegram
    </button>
    <button class="btn btn-secondary" style="width: 100%;" onclick="closeCartDrawer()">
      Продолжить покупки
    </button>
  `;
}

// Открытие / закрытие корзины
function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cartDrawer').classList.add('active');
  document.getElementById('cartDrawerOverlay').classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('active');
  document.getElementById('cartDrawerOverlay').classList.remove('active');
}

// Открытие модального окна оформления заказа
function openCheckoutModal() {
  if (cart.length === 0) {
    alert('Ваша корзина пуста. Добавьте товары перед оформлением заказа.');
    return;
  }
  closeCartDrawer();

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  document.getElementById('checkoutTotalCount').textContent = `${totalCount} шт.`;
  document.getElementById('checkoutTotalPrice').textContent = `${totalPrice.toLocaleString()} ₽`;

  const previewContainer = document.getElementById('checkoutItemsPreview');
  previewContainer.innerHTML = cart.map(item => `
    <div class="chk-preview-item">
      <div class="chk-preview-img"><img src="${item.image}" alt="${item.name}"></div>
      <div class="chk-preview-info">
        <div class="chk-preview-title">${item.name}</div>
        <div class="chk-preview-meta">Цвет: ${item.color}, Размер: ${item.size} — ${item.quantity} шт.</div>
        <div class="chk-preview-price">${(item.price * item.quantity).toLocaleString()} ₽</div>
      </div>
    </div>
  `).join('');

  document.getElementById('checkoutModalOverlay').classList.add('active');
}

function closeCheckoutModal() {
  document.getElementById('checkoutModalOverlay').classList.remove('active');
}

// Формирование и отправка заказа в Telegram (через encodeURIComponent)
function submitTelegramOrder(event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert('Нельзя оформить заказ с пустой корзиной.');
    return;
  }

  const name = document.getElementById('orderName').value.trim();
  const phone = document.getElementById('orderPhone').value.trim();
  const city = document.getElementById('orderCity').value;
  const address = document.getElementById('orderAddress').value.trim();
  const comment = document.getElementById('orderComment').value.trim();

  // Проверка обязательных данных
  if (!name || !phone || !city || !address) {
    alert('Пожалуйста, заполните все обязательные контактные данные (имя, телефон, город, адрес).');
    return;
  }

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Формируем текст сообщения строго по заданию
  let orderText = `🛍 НОВЫЙ ЗАКАЗ RUMIYSA\n\n`;
  orderText += `👤 Покупатель: ${name}\n`;
  orderText += `📞 Телефон: ${phone}\n`;
  orderText += `🏙 Город: ${city}\n`;
  orderText += `📍 Адрес: ${address}\n`;
  if (comment) {
    orderText += `💬 Комментарий: ${comment}\n`;
  }
  orderText += `\n📦 Список товаров:\n`;

  cart.forEach((item, idx) => {
    orderText += `${idx + 1}. ${item.name} — цвет: ${item.color}, размер: ${item.size} — ${item.quantity} шт. — ${(item.price * item.quantity).toLocaleString()} ₽\n`;
  });

  orderText += `\n💰 Итоговая сумма: ${totalPrice.toLocaleString()} ₽`;

  lastPreparedOrderText = orderText;
  
  // Ник администратора в Telegram (ваш username)
  const tgUsername = "kz_adile"; 
  lastPreparedTelegramUrl = `https://t.me/${tgUsername}?text=${encodeURIComponent(orderText)}`;

  closeCheckoutModal();

  // Открываем Telegram в новом окне
  window.open(lastPreparedTelegramUrl, '_blank');

  // Показываем окно подтверждения
  document.getElementById('telegramNoticeOverlay').classList.add('active');

  // Настраиваем кнопку повторного открытия
  document.getElementById('openTelegramDirectBtn').onclick = () => {
    window.open(lastPreparedTelegramUrl, '_blank');
  };
}

// Кнопка «Скопировать заказ»
function copyOrderTextToClipboard() {
  if (!lastPreparedOrderText) return;
  navigator.clipboard.writeText(lastPreparedOrderText).then(() => {
    alert('Текст заказа успешно скопирован в буфер обмена! Вы можете вставить его в любой мессенджер.');
  }).catch(() => {
    alert('Не удалось скопировать автоматически. Пожалуйста, выделите и скопируйте текст вручную.');
  });
}

function closeNoticeAndReset() {
  document.getElementById('telegramNoticeOverlay').classList.remove('active');
  // Очищаем корзину после отправки заказа по заданию
  cart = [];
  saveCart();
  updateCartBadge();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Квиз / Подбор образа
let quizState = {
  type: 'clothing',
  size: 'S',
  color: 'Кремовый'
};

function nextQuizStep(stepNumber) {
  if (stepNumber === 2) {
    const checkedType = document.querySelector('input[name="q_type"]:checked');
    if (checkedType) quizState.type = checkedType.value;
  } else if (stepNumber === 3) {
    const checkedSize = document.querySelector('input[name="q_size"]:checked');
    if (checkedSize) quizState.size = checkedSize.value;
  }

  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  
  if (stepNumber === 1 || stepNumber === 2 || stepNumber === 3) {
    document.getElementById(`quizStep${stepNumber}`).classList.add('active');
  } else if (stepNumber === 'result') {
    const checkedColor = document.querySelector('input[name="q_color"]:checked');
    if (checkedColor) quizState.color = checkedColor.value;

    document.getElementById('quizResultText').textContent = `Подобрано для вас: категория, размер ${quizState.size}, гамма «${quizState.color}».`;
    document.getElementById('quizResult').classList.add('active');
  }
}

function finishQuiz() {
  nextQuizStep('result');
}

function showQuizFilteredCatalog() {
  filterCategory(quizState.type);
}

// Закрытие всех модалок
function closeAllModals() {
  document.getElementById('productModalOverlay').classList.remove('active');
  document.getElementById('checkoutModalOverlay').classList.remove('active');
  document.getElementById('telegramNoticeOverlay').classList.remove('active');
  closeCartDrawer();
  closeMobileMenu();
}

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('active');
  document.getElementById('mobileMenuOverlay').classList.remove('active');
}

// Инициализация обработчиков событий
function initEventListeners() {
  // Мобильное меню
  const mobBtn = document.getElementById('mobileMenuBtn');
  const mobClose = document.getElementById('mobileMenuClose');
  const mobOverlay = document.getElementById('mobileMenuOverlay');

  if (mobBtn) mobBtn.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.add('active');
    mobOverlay.classList.add('active');
  });

  if (mobClose) mobClose.addEventListener('click', closeMobileMenu);
  if (mobOverlay) mobOverlay.addEventListener('click', closeMobileMenu);

  // Поиск в шапке
  const searchTrigger = document.getElementById('searchTriggerBtn');
  const searchDrop = document.getElementById('headerSearchDropdown');
  const searchClose = document.getElementById('searchCloseBtn');
  const headerSearchInput = document.getElementById('headerSearchInput');

  if (searchTrigger && searchDrop) {
    searchTrigger.addEventListener('click', () => {
      searchDrop.classList.toggle('active');
      if (searchDrop.classList.contains('active') && headerSearchInput) {
        headerSearchInput.focus();
      }
    });
  }

  if (searchClose && searchDrop) {
    searchClose.addEventListener('click', () => {
      searchDrop.classList.remove('active');
    });
  }

  if (headerSearchInput) {
    headerSearchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      renderCatalogProducts();
      const catalogSec = document.getElementById('catalog');
      if (catalogSec) catalogSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Корзина Drawer
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartCloseBtn');
  const cartOverlay = document.getElementById('cartDrawerOverlay');

  if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);
  if (cartClose) cartClose.addEventListener('click', closeCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);

  // Закрытие модалок
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const productModalOverlay = document.getElementById('productModalOverlay');
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeAllModals);
  if (productModalOverlay) {
    productModalOverlay.addEventListener('click', (e) => {
      if (e.target === productModalOverlay) closeAllModals();
    });
  }

  const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');
  const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
  if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
  if (checkoutModalOverlay) {
    checkoutModalOverlay.addEventListener('click', (e) => {
      if (e.target === checkoutModalOverlay) closeCheckoutModal();
    });
  }

  // Поиск в каталоге
  const catalogSearchInput = document.getElementById('catalogSearchInput');
  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      renderCatalogProducts();
    });
  }

  // Фильтр по цвету
  const colorFilterSelect = document.getElementById('colorFilterSelect');
  if (colorFilterSelect) {
    colorFilterSelect.addEventListener('change', (e) => {
      currentColorFilter = e.target.value;
      renderCatalogProducts();
    });
  }

  // Фильтр по размеру
  const sizeFilterSelect = document.getElementById('sizeFilterSelect');
  if (sizeFilterSelect) {
    sizeFilterSelect.addEventListener('change', (e) => {
      currentSizeFilter = e.target.value;
      renderCatalogProducts();
    });
  }

  // Фильтр по цене (диапазон)
  const priceRangeInput = document.getElementById('priceRangeInput');
  const priceRangeValue = document.getElementById('priceRangeValue');
  if (priceRangeInput && priceRangeValue) {
    priceRangeInput.addEventListener('input', (e) => {
      maxPriceFilter = Number(e.target.value);
      priceRangeValue.textContent = `${maxPriceFilter.toLocaleString()} ₽`;
      renderCatalogProducts();
    });
  }

  // Сортировка каталога
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderCatalogProducts();
    });
  }
}

// Управление светлой и темной темой
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
});

function initTheme() {
  const savedTheme = localStorage.getItem('rumiysa_theme');
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');

  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark-theme');
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      localStorage.setItem('rumiysa_theme', isDark ? 'dark' : 'light');
      
      if (themeIcon) {
        if (isDark) {
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun');
        } else {
          themeIcon.classList.remove('fa-sun');
          themeIcon.classList.add('fa-moon');
        }
      }
    });
  }
}
