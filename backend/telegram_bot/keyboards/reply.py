from aiogram.types import ReplyKeyboardMarkup, KeyboardButton, WebAppInfo

def get_main_keyboard(webapp_url: str) -> ReplyKeyboardMarkup:
    """Главная клавиатура с кнопкой WebApp"""
    keyboard = ReplyKeyboardMarkup(
        keyboard=[
            [
                KeyboardButton(
                    text="🚗 Заполнить анкету",
                    web_app=WebAppInfo(url=webapp_url)
                )
            ],
            [
                KeyboardButton(text="ℹ️ Информация"),
                KeyboardButton(text="📞 Поддержка")
            ]
        ],
        resize_keyboard=True,
        input_field_placeholder="Выберите действие..."
    )
    return keyboard

def get_cancel_keyboard() -> ReplyKeyboardMarkup:
    """Клавиатура с кнопкой отмены"""
    keyboard = ReplyKeyboardMarkup(
        keyboard=[
            [KeyboardButton(text="❌ Отмена")]
        ],
        resize_keyboard=True
    )
    return keyboard