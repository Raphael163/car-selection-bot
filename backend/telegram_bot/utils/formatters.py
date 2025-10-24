from datetime import datetime
from typing import List
import pytz

def format_money(amount: float) -> str:
    """Форматирование суммы с разделителями"""
    return f"{amount:,.0f}".replace(',', ' ')

def format_list(items: List[str], separator: str = ", ") -> str:
    """Форматирование списка в строку"""
    if not items:
        return "—"
    return separator.join(items)

def format_phone_clickable(phone: str) -> str:
    """Делает телефон кликабельным в Telegram"""
    # В Telegram на мобильных номера автоматически становятся кликабельными
    # Убираем все кроме цифр и + для чистоты
    clean_phone = ''.join(c for c in phone if c.isdigit() or c == '+')
    return clean_phone

def format_lead_card(lead_data: dict, timezone: str = 'UTC') -> str:
    """Форматирование данных лида в красивую карточку"""
    
    lead_uid = lead_data.get('lead_uid', 'N/A')
    brand_model = lead_data.get('brand_model', 'Не указано')
    exterior_color = lead_data.get('exterior_color') or '—'
    interior = lead_data.get('interior') or '—'
    options = lead_data.get('options', [])
    budget_value = lead_data.get('budget_value', 0)
    budget_include = lead_data.get('budget_include', [])
    year_min = lead_data.get('year_min', '?')
    year_max = lead_data.get('year_max', '?')
    priority = lead_data.get('priority', [])
    notes = lead_data.get('notes') or '—'
    contact_name = lead_data.get('contact_name', 'Не указано')
    contact_phone = lead_data.get('contact_phone', 'Не указано')
    tg_username = lead_data.get('tg_username')
    source = lead_data.get('source', 'telegram')
    created_at = lead_data.get('created_at', '')
    
    # Форматируем время
    if created_at:
        try:
            dt = datetime.fromisoformat(created_at.replace('Z', '+00:00'))
            tz = pytz.timezone(timezone)
            dt_local = dt.astimezone(tz)
            time_str = dt_local.strftime('%Y-%m-%d %H:%M')
            timezone_name = dt_local.strftime('%Z')
        except:
            time_str = created_at[:19]
            timezone_name = timezone
    else:
        time_str = 'N/A'
        timezone_name = timezone
    
    source_map = {
        'telegram': 'Telegram WebApp',
        'web': 'Web Form',
        'api': 'API'
    }
    source_display = source_map.get(source, source)
    
    # Формируем сообщение
    message = f"🆕 <b>Новая заявка #{lead_uid}</b>\n\n"
    message += f"🚗 <b>Марка/модель:</b> {brand_model}\n"
    message += f"🎨 <b>Экстерьер:</b> {exterior_color}\n"
    message += f"🪑 <b>Интерьер:</b> {interior}\n"
    
    if options:
        options_str = format_list(options)
        message += f"⚙️ <b>Комплектация:</b> {options_str}\n"
    
    budget_str = f"${format_money(budget_value)}"
    if budget_include:
        budget_include_str = format_list(budget_include, ', ')
        budget_str += f" (вкл. {budget_include_str})"
    message += f"💰 <b>Бюджет (USD):</b> {budget_str}\n"
    
    message += f"📅 <b>Годы:</b> {year_min}–{year_max}\n"
    
    if priority:
        priority_str = format_list([f'«{p}»' for p in priority])
        message += f"⭐️ <b>Приоритет:</b> {priority_str}\n"
    
    message += f"📝 <b>Пожелания:</b> {notes}\n"
    
    # Контакты с кликабельным телефоном
    clean_phone = format_phone_clickable(contact_phone)
    message += f"\n👤 <b>Контакт:</b> {contact_name}\n"
    message += f"📞 <b>Телефон:</b> <code>{clean_phone}</code>"
    
    if tg_username:
        message += f"\n✉️ <b>Telegram:</b> @{tg_username}"
    message += "\n"
    
    # Мета-информация
    message += f"\n📍 <b>Источник:</b> {source_display}"
    message += f"\n🕐 <b>Время:</b> {time_str} {timezone_name}"
    
    return message
