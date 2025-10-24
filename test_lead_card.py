#!/usr/bin/env python3
"""
Тестовый скрипт для проверки отправки карточек лидов в Telegram
Запуск: python test_lead_card.py
"""

import sys
import asyncio
from pathlib import Path

# Добавляем путь к backend для импорта модулей
backend_path = Path(__file__).parent / 'backend'
sys.path.insert(0, str(backend_path))

from telegram_bot.bot import create_bot
from telegram_bot.utils.notify import send_lead_card


async def test_send_lead_card():
    """Тест отправки карточки лида"""
    
    print("🧪 Инициализация бота...")
    bot, _, config = create_bot()
    
    print(f"✓ Бот инициализирован")
    print(f"✓ Admin Chat ID: {config.admin_chat_id}")
    
    # Тестовые данные лида
    lead_data = {
        'lead_uid': 'LD-20251019-001',
        'brand_model': 'Mercedes-Benz S-Class',
        'exterior_color': 'белый',
        'interior': 'кожа Nappa, бежевый, дерево',
        'options': ['Панорама', 'HUD', 'Burmester'],
        'budget_value': 120000,
        'budget_include': ['логистика', 'растаможка'],
        'year_min': 2022,
        'year_max': 2024,
        'priority': ['как новый', 'лучшая цена'],
        'notes': 'без ДТП, 1 владелец',
        'contact_name': 'Иван Тестов',
        'contact_phone': '+971501234567',
        'tg_username': 'ivan_test',
        'source': 'telegram',
        'created_at': '2025-10-19T14:05:00Z'
    }
    
    print("\n📤 Отправка карточки лида в админ-чат...")
    
    try:
        await send_lead_card(
            bot=bot,
            admin_chat_id=config.admin_chat_id,
            lead_data=lead_data,
            timezone='Asia/Dubai',  # Или 'UTC', 'Europe/Moscow'
            sheet_url=None  # Можно добавить ссылку на Google Sheets
        )
        
        print("✅ Карточка успешно отправлена!")
        print("📱 Проверьте ваш Telegram!")
        
    except Exception as e:
        print(f"❌ Ошибка при отправке: {e}")
        import traceback
        traceback.print_exc()
    
    finally:
        await bot.session.close()
        print("\n🏁 Тест завершен")

if __name__ == "__main__":
    print("=" * 60)
    print("🚀 Тестирование отправки карточек лидов в Telegram")
    print("=" * 60)
    
    asyncio.run(test_send_lead_card())
