from aiogram import Bot
from telegram_bot.utils.logger import setup_logger
from telegram_bot.utils.formatters import format_lead_card
from telegram_bot.keyboards.inline import get_lead_actions_keyboard
from typing import Optional

logger = setup_logger(__name__)

async def send_lead_card(
    bot: Bot,
    admin_chat_id: int,
    lead_data: dict,
    timezone: str = 'UTC',
    sheet_url: Optional[str] = None
):
    """Отправка красиво отформатированной карточки лида"""
    try:
        message = format_lead_card(lead_data, timezone)
        
        keyboard = get_lead_actions_keyboard(
            phone=lead_data.get('contact_phone', ''),
            telegram_username=lead_data.get('tg_username'),
            lead_uid=lead_data.get('lead_uid'),
            sheet_url=sheet_url
        )
        
        await bot.send_message(
            chat_id=admin_chat_id,
            text=message,
            parse_mode='HTML',
            reply_markup=keyboard,
            disable_web_page_preview=True
        )
        
        logger.info(f"Lead card sent: {lead_data.get('lead_uid')}")
        
    except Exception as e:
        logger.error(f"Failed to send lead card: {e}")
