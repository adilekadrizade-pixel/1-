/**
 * Rumiysa — База данных товаров
 * Весь ассортимент магазина мусульманской женской одежды
 */

const PRODUCTS = [
  {
    id: 1,
    name: "Шелковая Абая «Amira Premium»",
    category: "abayas",
    categoryName: "Абая",
    price: 8900,
    oldPrice: 10500,
    isNew: true,
    isPopular: true,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Роскошная абая прямого кроя из струящегося дубайского шелка премиум качества. Непревзойденный комфорт, глубина цвета и легкий благородный блеск. В комплекте идет палантин в тон.",
    fabric: "Дубайский шелк (100% натуральный вискозный шелк)",
    colors: [
      { name: "Кремовый", hex: "#F5EFE6" },
      { name: "Шоколадный", hex: "#3C2A21" },
      { name: "Оливковый", hex: "#3E4A3D" }
    ],
    sizes: ["S (160-165 см)", "M (165-170 см)", "L (170-175 см)"],
    inStock: true
  },
  {
    id: 2,
    name: "Платье-макси «Safiya Linen»",
    category: "dresses",
    categoryName: "Платья",
    price: 6400,
    oldPrice: 7200,
    isNew: true,
    isPopular: false,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Лаконичное закрытое платье из умягченного льна. Свободный фасон не сковывает движений, а манжеты на пуговицах додают изящности. Идеально для повседневной носки и прогулок.",
    fabric: "100% Умягченный лен",
    colors: [
      { name: "Песочный", hex: "#D4C5B3" },
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Хаки", hex: "#556B2F" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true
  },
  {
    id: 3,
    name: "Костюм двойка «Nour Silk Blend»",
    category: "suits",
    categoryName: "Костюмы",
    price: 9800,
    oldPrice: null,
    isNew: false,
    isPopular: true,
    rating: 5.0,
    images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Элегантный сет из удлиненной туники и широких брюк «палаццо». Выполнен из плотной костюмной ткани с добавлением шелковых нитей. Держат форму и почти не мнутся.",
    fabric: "Шелковая вискоза 70%, ПЭ 30%",
    colors: [
      { name: "Темно-коричневый", hex: "#2B1B17" },
      { name: "Молочный беж", hex: "#EADCD0" },
      { name: "Глубокий оливковый", hex: "#2D3A2C" }
    ],
    sizes: ["S", "M", "L"],
    inStock: true
  },
  {
    id: 4,
    name: "Шелковый палантин-хиджаб «Royal Satin»",
    category: "scarves",
    categoryName: "Хиджабы и Платки",
    price: 2400,
    oldPrice: 2900,
    isNew: true,
    isPopular: true,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Премиальный матовый сатиновый палантин. Не скользит, красиво драпируется и ложится мягкими складками. Размер 190х75 см.",
    fabric: "Шелковый сатин (premium)",
    colors: [
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Капучино", hex: "#C5A880" },
      { name: "Оливковый", hex: "#3E4A3D" },
      { name: "Шоколад", hex: "#3C2A21" }
    ],
    sizes: ["Единый (190х75 см)"],
    inStock: true
  },
  {
    id: 5,
    name: "Абая-кимоно «Mariam Velvet Touch»",
    category: "abayas",
    categoryName: "Абая",
    price: 11200,
    oldPrice: 13000,
    isNew: false,
    isPopular: true,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Роскошная накидка-абая свободного кроя с вышивкой ручной работы на рукавах. Подходит для праздничных выходов и особенных событий.",
    fabric: "Плотный дубайский бархат и шелк",
    colors: [
      { name: "Шоколадный", hex: "#3C2A21" },
      { name: "Черный оникс", hex: "#1A1918" }
    ],
    sizes: ["S (160-165 см)", "M (165-170 см)", "L (170-175 см)"],
    inStock: true
  },
  {
    id: 6,
    name: "Юбка-макси «Aisha Pleated»",
    category: "skirts",
    categoryName: "Юбки",
    price: 4900,
    oldPrice: null,
    isNew: true,
    isPopular: false,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Стильная плиссированная юбка в пол с эластичным поясом. Не просвечивает, держит идеальные складки даже после стирки.",
    fabric: "Плотный софт-креповый трикотаж",
    colors: [
      { name: "Песочно-бежевый", hex: "#D4C5B3" },
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Темно-оливковый", hex: "#2D3A2C" }
    ],
    sizes: ["S/M ( waist 60-78 см )", "L/XL ( waist 78-95 см )"],
    inStock: true
  },
  {
    id: 7,
    name: "Удлиненная Туника «Layla Minimal»",
    category: "tunics",
    categoryName: "Туники",
    price: 5200,
    oldPrice: 5800,
    isNew: false,
    isPopular: false,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Минималистичная туника ниже колена с боковыми разрезами. Прекрасно сочетается как с широкими брюками, так и с юбками.",
    fabric: "100% Хлопок-сатин высокой плотности",
    colors: [
      { name: "Молочный", hex: "#FDFBF7" },
      { name: "Бежевый", hex: "#E8DED1" }
    ],
    sizes: ["S", "M", "L", "XL"],
    inStock: true
  },
  {
    id: 8,
    name: "Готовый Намазник «Fatima Comfort»",
    category: "namazniki",
    categoryName: "Намазники",
    price: 3900,
    oldPrice: 4500,
    isNew: true,
    isPopular: true,
    rating: 5.0,
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Цельный готовый намазник из дышащей ткани «Калифорния». Вшитый шарф-хиджаб легко фиксируется на голове. Абсолютно не просвечивает.",
    fabric: "Ткань Софт (турецкий трикотаж)",
    colors: [
      { name: "Пыльная роза", hex: "#D8A7B1" },
      { name: "Шоколад", hex: "#3C2A21" },
      { name: "Молочный", hex: "#FDFBF7" }
    ],
    sizes: ["Стандарт (до 175 см)"],
    inStock: true
  },
  {
    id: 9,
    name: "Магнитные Иглы-булавки для хиджаба (Сет 4 шт)",
    category: "accessories",
    categoryName: "Аксессуары",
    price: 1200,
    oldPrice: null,
    isNew: false,
    isPopular: true,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1611591475281-b1c9ad53741c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Сверхмощные неодимовые магниты для фиксации платка и хиджаба без порчи и затяжек на ткани. 4 матовых оттенка в премиальном футляре.",
    fabric: "Нержавеющий сплав с неодимовыми магнитами",
    colors: [
      { name: "Микс нюд", hex: "#C5A880" }
    ],
    sizes: ["Универсальный"],
    inStock: true
  },
  {
    id: 10,
    name: "Шапочка-бони под хиджаб (Микромодал)",
    category: "accessories",
    categoryName: "Аксессуары",
    price: 950,
    oldPrice: 1200,
    isNew: false,
    isPopular: false,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Анатомическая шапочка-бони с регулируемыми завязками. Не сдавливает голову, отлично держит волосы и обеспечивает комфорт на весь день.",
    fabric: "95% Микромодал, 5% Эластан",
    colors: [
      { name: "Черный", hex: "#1A1918" },
      { name: "Бежевый", hex: "#E8DED1" },
      { name: "Белый", hex: "#FFFFFF" }
    ],
    sizes: ["Универсальный"],
    inStock: true
  }
];

// Категории магазина
const CATEGORIES = [
  { id: "all", name: "Все товары", icon: "sparkles" },
  { id: "abayas", name: "Абая", icon: "shirt" },
  { id: "scarves", name: "Хиджабы & Платки", icon: "sparkles" },
  { id: "dresses", name: "Платья", icon: "heart" },
  { id: "suits", name: "Костюмы", icon: "grid" },
  { id: "skirts", name: "Юбки", icon: "layers" },
  { id: "tunics", name: "Туники", icon: "tag" },
  { id: "namazniki", name: "Намазники", icon: "moon" },
  { id: "accessories", name: "Аксессуары", icon: "gift" }
];

// Города Крыма для доставки СДЕК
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
  "Красноперекопск",
  "Армянск",
  "Судак"
];
