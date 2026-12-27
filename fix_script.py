import os

print("Исправляем контрастность темной темы, золотистую кнопку и фото мусульманок...")

# 1. Исправляем style.css: корректируем цвета для dark-theme и золотистую кнопку
with open('style.css', 'r', encoding='utf-8') as f:
    css_content = f.read()

# Добавим или заменим блок dark-theme и стили кнопки
dark_theme_fix = """
/* Тёмная тема — исправленная контрастность и читаемость */
body.dark-theme {
  --bg-primary: #181412;
  --bg-secondary: #241E1A;
  --bg-card: #2B231F;
  --sand: #3D3029;
  --accent: #E5C158;          /* Золотистый акцент */
  --accent-hover: #F2D26E;
  --olive: #8FA89B;
  --text-main: #FDFBF7;       /* Абсолютно белый/молочный для идеальной читаемости */
  --text-muted: #D1C4B8;      /* Светлый приглушенный для описаний */
  --border-color: #3D3029;
}

body.dark-theme .hero-title,
body.dark-theme .hero-subtitle,
body.dark-theme .section-title-wrap h2,
body.dark-theme .categories-section h2,
body.dark-theme .category-card span,
body.dark-theme .product-title,
body.dark-theme .price,
body.dark-theme .constructor-text h2,
body.dark-theme .constructor-text p,
body.dark-theme .constructor-features li,
body.dark-theme .advantage-card h3,
body.dark-theme .advantage-card p,
body.dark-theme .contact-details strong,
body.dark-theme .contact-details span,
body.dark-theme .footer h4,
body.dark-theme .footer p,
body.dark-theme .footer-about,
body.dark-theme .modal-product-title,
body.dark-theme .modal-product-price,
body.dark-theme .cart-item-title,
body.dark-theme .checkout-header h2 {
  color: var(--text-main) !important;
}

body.dark-theme .product-category-name,
body.dark-theme .sub-heading,
body.dark-theme .logo-sub,
body.dark-theme .cart-item-meta {
  color: var(--text-muted) !important;
}

/* Золотистая главная кнопка «Перейти к покупкам» */
.btn-gold-primary, .hero .btn-primary {
  background: linear-gradient(135deg, #D4AF37 0%, #C5A059 100%) !important;
  color: #1A1614 !important;
  font-weight: 600 !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3) !important;
}

.btn-gold-primary:hover, .hero .btn-primary:hover {
  background: linear-gradient(135deg, #E5C158 0%, #D4AF37 100%) !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 6px 20px rgba(212, 175, 55, 0.4) !important;
}
"""

if 'body.dark-theme' in css_content:
    # Удаляем старый блок dark-theme если есть
    parts = css_content.split('/* Тёмная тема')
    css_content = parts[0] + dark_theme_fix
else:
    css_content += dark_theme_fix

with open('style.css', 'w', encoding='utf-8') as f:
    f.write(css_content)
print("[OK] style.css обновлен (контрастность в темной теме + золотистая кнопка).")


# 2. Обновляем products.js на реальные качественные фото мусульманок в абайях и хиджабах
products_js_content = """/**
 * Rumiysa — База данных товаров (products.js)
 * Реальные качественные фотографии мусульманок в элегантных абайях, платьях и хиджабах.
 */

const CATEGORIES = [
  { id: "all", name: "Все товары", icon: "sparkles" },
  { id: "clothing", name: "Женская одежда", icon: "shirt" },
  { id: "headwear", name: "Головные уборы", icon: "star" },
  { id: "accessories", name: "Аксессуары", icon: "bag-shopping" }
];

const PRODUCTS = [
  // --- 1. ЖЕНСКАЯ МУСУЛЬМАНСКАЯ ОДЕЖДА ---
  {
    id: 1,
    name: "Шелковая Абая «Amira Premium»",
    category: "clothing",
    categoryName: "Женская одежда",
    price: 8900,
    oldPrice: 10500,
    isNew: true,
    isPopular: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Роскошная абая прямого кроя из струящегося дубайского шелка премиум качества. Непревзойденный комфорт, легкий благородный блеск. В комплекте идет палантин в тон.",
    fabric: "Дубайский шелк (100% натуральный вискозный шелк)",
    colors: [
      { name: "Кремовый", hex: "#F5EFE6" },
      { name: "Шоколадный", hex: "#3C2A21" },
      { name: "Черный", hex: "#1A1918" }
    ],
    sizes: ["S (160-165 см)", "M (165-170 см)", "L (170-175 см)"]
  },
  {
    id: 2,
    name: "Платье-макси «Safiya Linen»",
    category: "clothing",
    categoryName: "Женская одежда",
    price: 6400,
    oldPrice: 7200,
    isNew: true,
    isPopular: false,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Лаконичное закрытое платье из умягченного льна. Свободный фасон не сковывает движений, а манжеты на пуговицах добавляют изящности.",
    fabric: "100% Умягченный лен",
    colors: [
      { name: "Песочный", hex: "#D4C5B3" },
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Оливковый", hex: "#3E4A3D" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 3,
    name: "Абая-кимоно «Mariam Velvet Touch»",
    category: "clothing",
    categoryName: "Женская одежда",
    price: 11200,
    oldPrice: 13000,
    isNew: false,
    isPopular: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Нарядная абая свободного кроя с изящной отделкой рукавов. Идеальный выбор для праздничных поводов и особых вечеров.",
    fabric: "Плотный дубайский бархат и шелк",
    colors: [
      { name: "Шоколадный", hex: "#3C2A21" },
      { name: "Черный", hex: "#1A1918" }
    ],
    sizes: ["S (160-165 см)", "M (165-170 см)", "L (170-175 см)"]
  },
  {
    id: 4,
    name: "Юбка-макси «Aisha Pleated»",
    category: "clothing",
    categoryName: "Женская одежда",
    price: 4900,
    oldPrice: null,
    isNew: true,
    isPopular: false,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Стильная плиссированная юбка в пол с эластичным мягким поясом. Не просвечивает, держит идеальные складки даже после стирки.",
    fabric: "Плотный софт-креповый трикотаж",
    colors: [
      { name: "Песочный", hex: "#D4C5B3" },
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Шоколадный", hex: "#3C2A21" }
    ],
    sizes: ["S/M (талия 60-75 см)", "L/XL (талия 76-92 см)"]
  },

  // --- 2. ГОЛОВНЫЕ УБОРЫ ---
  {
    id: 5,
    name: "Шелковый палантин-хиджаб «Royal Satin»",
    category: "headwear",
    categoryName: "Головные уборы",
    price: 2400,
    oldPrice: 2900,
    isNew: true,
    isPopular: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Премиальный матовый сатиновый палантин. Не скользит, красиво драпируется и ложится мягкими ровными складками. Размер 190х75 см.",
    fabric: "Шелковый сатин (premium)",
    colors: [
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Песочный", hex: "#D4C5B3" },
      { name: "Шоколадный", hex: "#3C2A21" },
      { name: "Черный", hex: "#1A1918" }
    ],
    sizes: ["Единый (190х75 см)"]
  },
  {
    id: 6,
    name: "Хиджаб из калифорнийского шифона «Medina»",
    category: "headwear",
    categoryName: "Головные уборы",
    price: 1850,
    oldPrice: 2200,
    isNew: false,
    isPopular: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Дышащий, невесомый шифон высшей категории плотности. Не мнется, держит аккуратную форму весь день.",
    fabric: "Калифорнийский шифон",
    colors: [
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Песочный", hex: "#D4C5B3" },
      { name: "Оливковый", hex: "#3E4A3D" }
    ],
    sizes: ["Единый (185х70 см)"]
  },
  {
    id: 7,
    name: "Шапочка-бони под хиджаб (Микромодал)",
    category: "headwear",
    categoryName: "Головные уборы",
    price: 950,
    oldPrice: 1200,
    isNew: false,
    isPopular: false,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Анатомическая шапочка с удобными завязками сзади. Не сдавливает голову, отлично держит волосы под платком.",
    fabric: "95% Микромодал, 5% Эластан",
    colors: [
      { name: "Черный", hex: "#1A1918" },
      { name: "Бежевый", hex: "#E8DED1" },
      { name: "Молочный", hex: "#FDFBF7" }
    ],
    sizes: ["Универсальный"]
  },
  {
    id: 8,
    name: "Готовый платок на завязках «Easy Chic»",
    category: "headwear",
    categoryName: "Головные уборы",
    price: 2100,
    oldPrice: null,
    isNew: true,
    isPopular: false,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Готовый хиджаб на кнопках и эластичной основе: надевается буквально за 10 секунд без булавок.",
    fabric: "Трикотаж масло (Турция)",
    colors: [
      { name: "Шоколадный", hex: "#3C2A21" },
      { name: "Кремовый", hex: "#F5EFE6" }
    ],
    sizes: ["Универсальный"]
  },

  // --- 3. АКСЕССУАРЫ ---
  {
    id: 9,
    name: "Кожаная сумка «Rumiysa Minimal Tote»",
    category: "accessories",
    categoryName: "Аксессуары",
    price: 5900,
    oldPrice: 6800,
    isNew: true,
    isPopular: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Элегантная структурированная сумка из мягкой экокожи с золотистой фурнитурой. Идеально дополняет закрытые образы.",
    fabric: "Премиальная экокожа с золотистым замком",
    colors: [
      { name: "Шоколадный", hex: "#3C2A21" },
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Черный", hex: "#1A1918" }
    ],
    sizes: ["Стандарт (28х22 см)"]
  },
  {
    id: 10,
    name: "Магнитные клипсы-заколки (Сет 4 шт)",
    category: "accessories",
    categoryName: "Аксессуары",
    price: 1200,
    oldPrice: null,
    isNew: false,
    isPopular: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1611591475281-b1c9ad53741c?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Сверхсильные неодимовые магниты для фиксации платков и шарфов без проколов и повреждения деликатных тканей.",
    fabric: "Нержавеющий ювелирный сплав, золотое напыление",
    colors: [
      { name: "Золотистый", hex: "#D4AF37" },
      { name: "Матовый нюд", hex: "#C5A880" }
    ],
    sizes: ["Универсальный"]
  },
  {
    id: 11,
    name: "Набор заколок-крабов «Elegance» (2 шт)",
    category: "accessories",
    categoryName: "Аксессуары",
    price: 850,
    oldPrice: 1100,
    isNew: true,
    isPopular: false,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Гладкие металлические заколки-крабы для бережной и аккуратной фиксации волос под хиджаб.",
    fabric: "Легкий гипоаллергенный сплав",
    colors: [
      { name: "Золотистый", hex: "#D4AF37" },
      { name: "Шоколадный", hex: "#3C2A21" }
    ],
    sizes: ["Стандарт"]
  },
  {
    id: 12,
    name: "Масляные духи «Oud & White Musk» (12 мл)",
    category: "accessories",
    categoryName: "Аксессуары",
    price: 2300,
    oldPrice: 2800,
    isNew: false,
    isPopular: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Бесспиртовой селективный масляный парфюм с нотами белого мускуса, пудровой ванили и благородного уда. Стойкость до 48 часов.",
    fabric: "100% натуральные парфюмерные масла (без спирта)",
    colors: [
      { name: "Золотистый флакон", hex: "#D4AF37" }
    ],
    sizes: ["12 мл"]
  }
];

const CRIMEAN_CITIES = [
  "Симферополь",
  "Севастополь",
  "Ялта",
  "Евпатория",
  "Керчь",
  "Феодосия",
  "Алушта",
  "Бахчисарай",
  "Джанкой",
  "Саки",
  "Судак"
];
"""

with open('products.js', 'w', encoding='utf-8') as f:
    f.write(products_js_content)
print("[OK] products.js обновлен (фотографии мусульманок в абайях и хиджабах).")

print("Все исправления успешно применены!")
