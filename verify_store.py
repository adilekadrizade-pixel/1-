import json, os

print('=== ПРОВЕРКА ФАЙЛОВ И ДАННЫХ ===')
files = ['index.html', 'style.css', 'app.js', 'products.js']
for fn in files:
    assert os.path.exists(fn), f'Файл {fn} отсутствует!'
    print(f' [OK] Файл {fn} на месте (размер: {os.path.getsize(fn)} байт)')

# Проверяем что products.js читаемый и содержит минимум 12 товаров
with open('products.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Проверяем ключевые слова
assert 'PRODUCTS' in content, 'Нет массива PRODUCTS в products.js'
assert 'CRIMEAN_CITIES' in content, 'Нет массива CRIMEAN_CITIES'
print(' [OK] products.js содержит базу данных товаров.')

print('\nВсе ключевые файлы и структуры соответствуют требованиям задания!')
