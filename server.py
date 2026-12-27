import http.server
import socketserver
import json
import sqlite3
import os
import urllib.request
import random

PORT = 3000

# Инициализация SQLite базы данных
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
conn.close()

def load_env():
    env_vars = {}
    if os.path.exists('.env'):
        with open('.env', 'r', encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    k, v = line.split('=', 1)
                    env_vars[k.strip()] = v.strip()
    return env_vars

ENV = load_env()

def send_telegram(order_data):
    token = ENV.get('BOT_TOKEN')
    chat_id = ENV.get('ADMIN_CHAT_ID')
    if not token or not chat_id or token == 'YOUR_BOT_TOKEN_HERE':
        print('[Telegram] Токен или chat_id не настроены в .env. Пропуск отправки.')
        return False

    items_text = ''
    for idx, item in enumerate(order_data['items']):
        items_text += f"{idx + 1}. {item['name']} — цвет: {item.get('color', '')}, размер: {item.get('size', '')} — {item.get('quantity', 1)} шт. — {(item.get('price', 0) * item.get('quantity', 1)):,} ₽\n"

    msg = (
        f"🛍 *НОВЫЙ ЗАКАЗ*\n\n"
        f"📦 *Товары:*\n{items_text}\n"
        f"💰 *Итого:* {order_data['total_price']:,} ₽\n\n"
        f"👤 *Данные покупателя:*\n"
        f"• Имя: {order_data['customer_name']}\n"
        f"• Телефон: {order_data['phone']}\n"
        f"• Город: {order_data['city']}\n"
        f"• Адрес: {order_data['address']}\n\n"
        f"🚚 *Доставка:* {order_data['delivery_method']}\n"
        f"💳 *Оплата:* {order_data['payment_method']}\n"
    )
    if order_data.get('comment'):
        msg += f"💬 *Комментарий:* {order_data['comment']}\n"
    msg += f"\n🆔 *Номер заказа:* {order_data['order_number']}"

    url = f"https://api.telegram.org/bot{token}/sendMessage"
    payload = json.dumps({'chat_id': chat_id, 'text': msg, 'parse_mode': 'Markdown'}).encode('utf-8')
    req = urllib.request.Request(url, data=payload, headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            print('[Telegram] Отправлено успешно:', data.get('ok'))
            return data.get('ok', False)
    except Exception as e:
        print('[Telegram] Ошибка отправки:', e)
        return False

class RumiysaHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_POST(self):
        if self.path == '/api/orders':
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length).decode('utf-8')
            try:
                data = json.loads(body)
                customer_name = str(data.get('customer_name', '')).strip()
                phone = str(data.get('phone', '')).strip()
                city = str(data.get('city', '')).strip()
                address = str(data.get('address', '')).strip()
                items = data.get('items', [])
                total_price = data.get('total_price', 0)
                delivery_method = str(data.get('delivery_method', '')).strip()
                payment_method = str(data.get('payment_method', '')).strip()
                comment = str(data.get('comment', '')).strip()

                # Валидация
                if not customer_name or not phone or not city or not address or not items:
                    self.send_response(400)
                    self.send_header('Content-Type', 'application/json; charset=utf-8')
                    self.end_headers()
                    self.wfile.write(json.dumps({'success': False, 'error': 'Заполните обязательные поля (имя, телефон, город, адрес) и проверьте товары в корзине.'}, ensure_ascii=False).encode('utf-8'))
                    return

                order_number = f"RUM-{random.randint(1000, 9999)}"
                items_json = json.dumps(items, ensure_ascii=False)

                conn = sqlite3.connect('rumiysa.db')
                cur = conn.cursor()
                cur.execute('''INSERT INTO orders 
                    (order_number, customer_name, phone, city, address, delivery_method, payment_method, comment, items, total_price)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)''',
                    (order_number, customer_name, phone, city, address, delivery_method, payment_method, comment, items_json, total_price))
                conn.commit()
                conn.close()

                order_data = {
                    'order_number': order_number,
                    'customer_name': customer_name,
                    'phone': phone,
                    'city': city,
                    'address': address,
                    'delivery_method': delivery_method,
                    'payment_method': payment_method,
                    'comment': comment,
                    'items': items,
                    'total_price': total_price
                }
                send_telegram(order_data)

                self.send_response(201)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.end_headers()
                self.wfile.write(json.dumps({'success': True, 'order_number': order_number, 'message': 'Заказ успешно создан'}, ensure_ascii=False).encode('utf-8'))

            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.end_headers()
                self.wfile.write(json.dumps({'success': False, 'error': str(e)}, ensure_ascii=False).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

if __name__ == '__main__':
    with socketserver.TCPServer(('', PORT), RumiysaHandler) as httpd:
        print(f"Rumiysa Python Server запущен на http://localhost:{PORT}")
        httpd.serve_forever()
