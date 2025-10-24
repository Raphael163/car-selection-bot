from aiogram import Router, F
from aiogram.types import Message
from telegram_bot.keyboards.reply import get_main_keyboard
from telegram_bot.config import BotConfig
from telegram_bot.utils.logger import setup_logger

logger = setup_logger(__name__)

common_router = Router()


@common_router.message(F.text == "ℹ️ Информация")
async def info_handler(message: Message):
    """Обработчик кнопки Информация"""
    info_text = (
        "ℹ️ <b>О нас</b>\n\n"
        "Мы специализируемся на подборе автомобилей с пробегом "
        "и помогаем нашим клиентам найти идеальный вариант.\n\n"
        "🎯 <b>Наши преимущества:</b>\n"
        "• Экспертная оценка автомобилей\n"
        "• Проверка юридической чистоты\n"
        "• Помощь в оформлении документов\n"
        "• Гарантия на все подобранные автомобили\n\n"
        "📱 Свяжитесь с нами для консультации!"
    )

    await message.answer(
        text=info_text,
        parse_mode='HTML'
    )


@common_router.message(F.text == "📞 Поддержка")
async def support_handler(message: Message):
    """Обработчик кнопки Поддержка"""
    support_text = (
        "📞 <b>Служба поддержки</b>\n\n"
        "Вы можете связаться с нами:\n\n"
        "📧 Email: support@example.com\n"
        "📱 Телефон: +7 (999) 123-45-67\n"
        "⏰ Режим работы: Пн-Пт 9:00-18:00\n\n"
        "Наши менеджеры ответят вам в ближайшее время!"
    )

    await message.answer(
        text=support_text,
        parse_mode='HTML'
    )


@common_router.message(F.text)
async def text_handler(message: Message, config: BotConfig):
    """Обработчик текстовых сообщений"""
    logger.info(
        f"User {message.from_user.id} sent text: {message.text[:50]}"
    )

    hint_text = (
        "💡 Пожалуйста, используйте кнопку "
        "<b>\"🚗 Заполнить анкету\"</b> для подбора автомобиля.\n\n"
        "Если у вас есть вопросы, нажмите кнопку <b>\"📞 Поддержка\"</b>"
    )

    await message.answer(
        text=hint_text,
        reply_markup=get_main_keyboard(config.webapp_url),
        parse_mode='HTML'
    )