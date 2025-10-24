from aiogram import Bot, Dispatcher
from aiogram.client.default import DefaultBotProperties
from aiogram.enums import ParseMode
from telegram_bot.config import load_config, BotConfig
from telegram_bot.handlers.start import start_router
from telegram_bot.handlers.common import common_router
from telegram_bot.utils.logger import setup_logger
from telegram_bot.handlers.callbacks import callbacks_router


logger = setup_logger(__name__)


def create_bot() -> tuple[Bot, Dispatcher, BotConfig]:
    """Создание и настройка бота"""

    # Загрузка конфигурации
    config = load_config()

    if not config.bot_token:
        raise ValueError("BOT_TOKEN not found in environment variables")

    # Инициализация бота
    bot = Bot(
        token=config.bot_token,
        default=DefaultBotProperties(parse_mode=ParseMode.HTML)
    )

    # Инициализация диспетчера
    dp = Dispatcher()

    # Регистрация роутеров
    dp.include_router(start_router)
    dp.include_router(common_router)
    dp.include_router(callbacks_router)

    # Добавляем конфиг в workflow_data для доступа в хендлерах
    dp.workflow_data.update({'config': config})

    logger.info("Bot initialized successfully")

    return bot, dp, config