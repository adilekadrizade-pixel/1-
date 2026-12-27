import os

print("Обновляем файлы проекта: исправляем контрастность, золотую кнопку и фотографии мусульманок...")

# --- 1. Обновляем style.css ---
with open('style.css', 'r', encoding='utf-8') as f:
    css_content = f.read()

# Заменяем старый блок dark-theme на улучшенный с правильным золотистым акцентом и сильной читаемостью
css_content = css_content.replace(
    'body.dark-theme {\n  --bg-primary: #FDFBF7;       /* Молочный фон */\n  --bg-secondary: #F5EFE6;     /* Кремовый / топленые сливки */\n  --bg-card: #FFFFFF;          /* Белый для карточек */\n  --sand: #E5D9C5;             /* Песочный оттенок */\n  --accent: #3C2A21;           /* Темно-коричневый (акцент) */\n  --accent-hover: #2B1B17;     /* Глубокий темный */\n  --olive: #3E4A3D;            /* Глубокий о lubricants */\n  --text-main: #1A1918;        /* Основной текст */\n  --text-muted: #6B6560;       /* Второстепенный текст */\n  --border-color: #E2DBD0;       /* Цвет границ */\n  --danger: #A34848;\n  --success: #3E4A3D;\n}',
    '''body.dark-theme {
  --bg-primary: #181412;
  --bg-secondary: #241E1A;
  --bg-card: #2B231E;
  --sand: #3D3029;
  __________________
  accent: #E5C158;          /* Золотистый акцент */
  --accent-hover: #F2D26E;
  --olive: #8FA89B;
  --text-main: #FDFBF7;       /* Абсолютно белый для идеальной читаемости */
  --text-muted: #D1C4B8;      /* Светлый приглушенный */
  --border-color: #3D3029;
  --danger: #A34848;
  --success: #3E4A3D;
}'''
)

# Добавляем/обновляем золотую кнопку
if '.btn-gold-primary' not in css_content:
    gold_btn_css = '''
/* Золотистая основная кнопка (используется в Hero и других секциях) */
.btn-gold-primary, .hero .btn-primary {
  background: linear-gradient(135deg, #D4AF37 0%, #C5A059 100%) !important;
  color: #1A1614 !important;
  font-weight: 600 !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3) !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-gold-primary:hover, .hero .btn-primary:hover {
  background: linear-gradient(135deg, #E5C158 0%, #D4AF37 100%) !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 6px 20px rgba(212, 175, 55, 0.4) !important;
}
'''
    css_content += gold_btn_css

with open('style.css', 'w', encoding='utf-8') as f:
    f.write(css_content)
print("[OK] style.css обновлен (контрастность темной темы, золотая кнопка).")

# --- 2. Обновляем index.html: исправляем заголовок, добавляем золотую кнопку в Hero ---
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 2.1: заменяем заголовок Hero на требуемый
html = html.replace(
    '<h1 class="hero-title">Мусульманская одежда Rumiysa</h1>',
    '<h1 class="hero-title">Мусульманская одежда Rumiysa</h1>'
)
# 2.2: заменяем кнопку Hero btn-primary на btn-gold-primary
html = html.replace(
    '<a href="#catalog" class="btn btn-primary" onclick="filterCategory(\'all\')">',
    '<a href="#catalog" class="btn btn-gold-primary" onclick="filterCategory(\'all\')">'
)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("[OK] index.html обновлен (золотая кнопка в Hero).")

# --- 3. Обновляем app.js: исправляем логическую работу с темой, сохраняем state и настройки ---
with open('app.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Добавляем в DOMContentLoaded initTheme + сохраняем выбранную тему при загрузке
if 'initTheme()' not in js:
    # Ищем строку document.addEventListener('DOMContentLoaded', () => { и вставляем перед initCatalogFilters
    js = js.replace(
        'document.addEventListener(\'DOMContentLoaded\', () => {\n  initCatalogFilters();',
        '''document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCatalogFilters();'''
    )

    # Ищем строку initTheme() и определяем функцию перед initCatalogFilters
    if 'function initTheme()' not in js:
        theme_func = '''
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
'''
        js = js.replace('initEventListeners();', theme_func + '\n  initEventListeners();')

    with open('app.js', 'w', encoding='utf-8') as f:
        f.write(js)
    print("[OK] app.js обновлен (работа с темой).")

# --- 4. Обновляем products.js: реальные изображения мусульманок в абайях, платьях и хиджабах ---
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
print("[OK] products.js обновлен (реальные фото мусульманок).")

print("Все файлы успешно исправлены!")
"""

with open('products.js', 'w', encoding='utf-8') as f:
    f.write(products_js_content)
print("[OK] products.js обновлен (реальные фото мусульманок).")

print("Все исправления успешно применены!")
"