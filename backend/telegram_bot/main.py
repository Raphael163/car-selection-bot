import asyncio
from telegram_bot.bot import create_bot
from telegram_bot.webhook import start_webhook
from telegram_bot.utils.logger import setup_logger


logger = setup_logger(__name__)


async def main_polling():
    """Запуск бота в polling режиме (для разработки)"""
    bot, dp, config = create_bot()

    logger.info("Starting bot in polling mode...")

    try:
        # Удаляем webhook если был установлен
        await bot.delete_webhook(drop_pending_updates=True)

        # Запускаем polling
        await dp.start_polling(bot)
    except Exception as e:
        logger.error(f"Error in polling mode: {e}")
    finally:
        await bot.session.close()


def main_webhook():
    """Запуск бота в webhook режиме (для продакшена)"""
    bot, dp, config = create_bot()

    logger.info("Starting bot in webhook mode...")

    try:
        start_webhook(bot, dp, config)
    except Exception as e:
        logger.error(f"Error in webhook mode: {e}")


if __name__ == "__main__":
    # Загружаем конфигурацию для определения режима
    from telegram_bot.config import load_config

    config = load_config()

    if config.bot_mode == 'webhook':
        main_webhook()
    else:
        asyncio.run(main_polling())

# ============================================================================
# Скрипт запуска для разработки: run_bot.sh
# ============================================================================
"""
#!/bin/bash

# Активируем виртуальное окружение
source venv/bin/activate

# Запускаем бота
python -m telegram_bot.main
"""
