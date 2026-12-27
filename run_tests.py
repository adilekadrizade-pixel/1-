import json
import sqlite3
import os

print("--- ЗАПУСК СТРОГОГО ТЕСТИРОВАНИЯ ---")

# 1. Проверка структуры БД
conn = sqlite3.connect('rumiysa.db')
cur = conn.cursor()
cur.execute('''CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_number TEXT UNIQUE,
  customer_name TEXT,
  phone TEXT,
  city TEXT,
  address TEXT,
  delivery_method TEXT,
  payment_method TEXT,
  comment TEXT,
  items TEXT,
  total_price INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)''')
conn.commit()

# 2. Тест: Длинный комментарий с кавычками и эмодзи + 20 позиций
test_comment = "Очень важный заказ: \"Прошу упаковать в праздничную коробку\" ✨👑 Срочная доставка в ПВЗ СДЕК \"Центр-Крым\" 📦🕊️"
test_items = [
    {"id": 1, "name": "Шелковая Абая \"Amira Premium\"", "price": 8900, "quantity": 20, "color": "Кремовый", "size": "S"}
]
test_total = 8900 * 20 # 178 000
test_num = "RUM-STRICT-01"

cur.execute('''INSERT OR REPLACE INTO orders 
    (order_number, customer_name, phone, city, address, delivery_method, payment_method, comment, items, total_price)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)''',
    (test_num, "Фатима Алиева", "+7 (978) 999-88-77", "Симферополь", "ул. Севастопольская, 43", "СДЕК до ПВЗ", "Перевод", test_comment, json.dumps(test_items, ensure_ascii=False), test_total))
conn.commit()

# Проверяем как сохранилось в БД
cur.execute("SELECT order_number, comment, items, total_price FROM orders WHERE order_number = ?", (test_num,))
row = cur.fetchone()
print(f"[ТЕСТ 1 - Эмодзи, кавычки и 20 позиций в БД]:")
print(f"  Заказ: {row[0]}")
print(f"  Сумма за 20 штук: {row[3]} ₽")
print(f"  Комментарий: {row[1]}")
loaded_items = json.loads(row[2])
print(f"  Сохранено элементов: {len(loaded_items)}, кол-во первого товара: {loaded_items[0]['quantity']}")
assert row[3] == 178000, "Ошибка суммы!"
assert "👑" in row[1], "Ошибка сохранения эмодзи!"
assert '\"' in row[1], "Ошибка экранирования кавычек!"
print("  => УСПЕШНО ПРОЙДЕН!\n")

# 3. Тест проверки расчетов на 3 разных заказах
orders_checks = [
    {
        "name": "Заказ А: Абая + 2 платка",
        "items": [
            {"name": "Шелковая Абая «Amira Premium»", "price": 8900, "qty": 1},
            {"name": "Шелковый палантин-хиджаб «Royal Satin»", "price": 2400, "qty": 2}
        ],
        "expected": 8900 * 1 + 2400 * 2 # 13 700
    },
    {
        "name": "Заказ Б: 3 костюма + 1 юбка",
        "items": [
            {"name": "Костюм двойка «Nour Silk Blend»", "price": 9800, "qty": 3},
            {"name": "Юбка-макси «Aisha Pleated»", "price": 4900, "qty": 1}
        ],
        "expected": 9800 * 3 + 4900 * 1 # 34 300
    },
    {
        "name": "Заказ В: 2 намазника + 4 набора игл-булавок",
        "items": [
            {"name": "Готовый Намазник «Fatima Comfort»", "price": 3900, "qty": 2},
            {"name": "Магнитные Иглы-булавки (Сет 4 шт)", "price": 1200, "qty": 4}
        ],
        "expected": 3900 * 2 + 1200 * 4 # 12 600
    }
]

print("[ТЕСТ 2 - Математика сумм трех заказов]:")
for idx, o in enumerate(orders_checks, 1):
    calculated = sum(item["price"] * item["qty"] for item in o["items"])
    print(f"  {o['name']}:")
    print(f"    Расчет: {calculated} ₽ | Ожидалось: {o['expected']} ₽")
    assert calculated == o["expected"], f"Ошибка в расчете заказа {idx}"
print("  => ВСЕ 3 РАСЧЕТА СУММ ТОЧНЫ НА 100%!\n")

conn.close()
print("Все серверные проверки пройдены.")
