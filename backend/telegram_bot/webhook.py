from aiohttp import web
from aiogram import Bot, Dispatcher
from aiogram.webhook.aiohttp_server import SimpleRequestHandler, setup_application
from telegram_bot.config import BotConfig
from telegram_bot.utils.logger import setup_logger

logger = setup_logger(__name__)


async def on_startup(bot: Bot, config: BotConfig):
    """Действия при запуске бота в webhook режиме"""
    webhook_url = config.webhook_url

    # Удаляем старый webhook
    await bot.delete_webhook(drop_pending_updates=True)

    # Устанавливаем новый webhook
    await bot.set_webhook(
        url=webhook_url,
        drop_pending_updates=True
    )

    logger.info(f"Webhook set to: {webhook_url}")


async def on_shutdown(bot: Bot):
    """Действия при остановке бота"""
    await bot.delete_webhook()
    logger.info("Webhook deleted")


def start_webhook(bot: Bot, dp: Dispatcher, config: BotConfig):
    """Запуск бота в webhook режиме"""

    # Создаем web приложение
    app = web.Application()

    # Регистрируем startup и shutdown
    app.on_startup.append(lambda _: on_startup(bot, config))
    app.on_shutdown.append(lambda _: on_shutdown(bot))

    # Настраиваем webhook handler
    webhook_requests_handler = SimpleRequestHandler(
        dispatcher=dp,
        bot=bot
    )
    webhook_requests_handler.register(app, path=config.webhook_path)

    # Настраиваем приложение
    setup_application(app, dp, bot=bot)

    # Запускаем web сервер
    logger.info(
        f"Starting webhook server on {config.webapp_host}:{config.webapp_port}"
    )

    web.run_app(
        app,
        host=config.webapp_host,
        port=config.webapp_port
    )
