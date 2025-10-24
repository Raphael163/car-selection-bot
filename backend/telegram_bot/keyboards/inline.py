from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton

def get_lead_actions_keyboard(
    phone: str,
    telegram_username: str = None,
    lead_uid: str = None,
    sheet_url: str = None
) -> InlineKeyboardMarkup:
    """Создает inline клавиатуру для действий с лидом"""
    buttons = []
    
    # Кнопка "Написать в Telegram"
    if telegram_username:
        username = telegram_username.lstrip('@')
        buttons.append([
            InlineKeyboardButton(
                text="✉️ Написать в Telegram",
                url=f"https://t.me/{username}"
            )
        ])
    
    # Кнопки действий
    action_buttons = []
    
    if lead_uid:
        action_buttons.append(
            InlineKeyboardButton(
                text="✅ Взять в работу",
                callback_data=f"take_lead:{lead_uid}"
            )
        )
    
    if sheet_url:
        action_buttons.append(
            InlineKeyboardButton(
                text="📊 Открыть в таблице",
                url=sheet_url
            )
        )
    
    if action_buttons:
        buttons.append(action_buttons)
    
    # Дополнительные действия
    if lead_uid:
        buttons.append([
            InlineKeyboardButton(
                text="❌ Отклонить",
                callback_data=f"reject_lead:{lead_uid}"
            ),
            InlineKeyboardButton(
                text="⏰ Напомнить позже",
                callback_data=f"remind_lead:{lead_uid}"
            )
        ])
    
    return InlineKeyboardMarkup(inline_keyboard=buttons)
