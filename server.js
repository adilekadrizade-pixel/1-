const express = require('express');
const cors = require('cors');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Инициализация базы данных SQLite для сохранения заказов
const dbFile = path.join(__dirname, 'rumiysa.db');
const db = new sqlite3.Database(dbFile, (err) => {
  if (err) {
    console.error('Ошибка подключения к SQLite:', err.message);
  } else {
    console.log('Подключено к базе данных SQLite (rumiysa.db)');
  }
});

// Создание таблицы заказов
db.run(`CREATE TABLE IF NOT EXISTS orders (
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
)`, (err) => {
  if (err) {
    console.error('Ошибка создания таблицы orders:', err.message);
  } else {
    console.log('Таблица orders готова.');
  }
});

// Функция отправки заказа в Telegram Бот администратора
async function sendOrderToTelegramBot(orderData) {
  const token = process.env.BOT_TOKEN;
  const chatId = process.env.ADMIN_CHAT_ID;

  if (!token || !chatId || token === 'YOUR_BOT_TOKEN_HERE' || chatId === 'YOUR_ADMIN_CHAT_ID_HERE') {
    console.log('[Telegram Bot] Токен бота или Chat ID не настроены в файле .env. Сохранено в БД, но в Telegram не отправлено.');
    return false;
  }

  let itemsText = '';
  orderData.items.forEach((item, idx) => {
    itemsText += `${idx + 1}. ${item.name}\n   ▫ Цвет: ${item.color} | Размер: ${item.size}\n   ▫ Кол-во: ${item.quantity} шт. — ${(item.price * item.quantity).toLocaleString()} ₽\n\n`;
  });

  const message = `🛍 *НОВЫЙ ЗАКАЗ В ИНТЕРНЕТ-МАГАЗИНЕ*\n\n` +
    `📦 *Состав заказа:*\n${itemsText}` +
    `💰 *Итоговая сумма:* ${orderData.total_price.toLocaleString()} ₽\n\n` +
    `👤 *Данные покупателя:*\n` +
    `• Имя: ${orderData.customer_name}\n` +
    `• Телефон: ${orderData.phone}\n` +
    `• Город: ${orderData.city}\n` +
    `• Адрес / ПВЗ СДЕК: ${orderData.address}\n` +
    `${orderData.comment ? `💬 *Комментарий:* ${orderData.comment}\n` : ''}` +
    `\n🆔 *Номер заказа:* ${orderData.order_number}`;

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    const result = await response.json();
    if (!result.ok) {
      console.error('[Telegram Bot API Error]:', result);
      return false;
    }
    console.log('[Telegram Bot] Заказ успешно доставлен в Telegram-бот администратора!');
    return true;
  } catch (error) {
    console.error('[Telegram Bot Network Error]:', error);
    return false;
  }
}

// API эндпоинт для оформления заказа
app.post('/api/orders', async (req, res) => {
  try {
    const { customer_name, phone, city, address, delivery_method, payment_method, comment, items, total_price } = req.body;

    if (!customer_name || !phone || !city || !address || !items || items.length === 0) {
      return res.status(400).json({ success: false, error: 'Заполнены не все обязательные поля или пустая корзина.' });
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const order_number = `RUM-${randomNum}`;
    const itemsJson = JSON.stringify(items);

    const query = `INSERT INTO orders (order_number, customer_name, phone, city, address, delivery_method, payment_method, comment, items, total_price) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    db.run(query, [order_number, customer_name, phone, city, address, delivery_method || 'СДЕК', payment_method || 'При получении', comment || '', itemsJson, total_price], async function(err) {
      if (err) {
        console.error('Ошибка записи в БД:', err.message);
        return res.status(500).json({ success: false, error: 'Ошибка сохранения заказа в базу данных.' });
      }

      const orderData = {
        order_number,
        customer_name,
        phone,
        city,
        address,
        comment,
        items,
        total_price
      };

      // Отправляем в Telegram Бот
      await sendOrderToTelegramBot(orderData);

      res.status(201).json({
        success: true,
        order_number: order_number,
        message: 'Заказ успешно оформлен!'
      });
    });

  } catch (error) {
    console.error('Ошибка сервера:', error);
    res.status(500).json({ success: false, error: 'Внутренняя ошибка сервера.' });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер интернет-магазина Rumiysa запущен на http://localhost:${PORT}`);
});
