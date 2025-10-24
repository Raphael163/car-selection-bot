from aiogram import Router, F
from aiogram.filters import Command, CommandStart
from aiogram.types import Message
from telegram_bot.keyboards.reply import get_main_keyboard
from telegram_bot.config import BotConfig
from telegram_bot.utils.logger import setup_logger

logger = setup_logger(__name__)

start_router = Router()


@start_router.message(CommandStart())
async def cmd_start(message: Message, config: BotConfig):
    """Обработчик команды /start"""
    user = message.from_user

    logger.info(
        f"User {user.id} (@{user.username}) started the bot"
    )

    welcome_text = (
        f"👋 Привет, {user.first_name}!\n\n"
        "Добро пожаловать в бот по подбору автомобилей! 🚗\n\n"
        "Я помогу вам найти идеальный автомобиль, "
        "который соответствует всем вашим требованиям.\n\n"
        "📝 Нажмите кнопку <b>\"Заполнить анкету\"</b> ниже, "
        "чтобы указать ваши предпочтения."
    )

    await message.answer(
        text=welcome_text,
        reply_markup=get_main_keyboard(config.webapp_url),
        parse_mode='HTML'
    )


@start_router.message(Command("help"))
async def cmd_help(message: Message):
    """Обработчик команды /help"""
    help_text = (
        "ℹ️ <b>Справка по использованию бота</b>\n\n"
        "🚗 <b>Заполнить анкету</b> - открыть форму подбора автомобиля\n"
        "ℹ️ <b>Информация</b> - узнать о нашей компании\n"
        "📞 <b>Поддержка</b> - связаться с менеджером\n\n"
        "<i>Для начала работы используйте /start</i>"
    )

    await message.answer(
        text=help_text,
        parse_mode='HTML'
    )