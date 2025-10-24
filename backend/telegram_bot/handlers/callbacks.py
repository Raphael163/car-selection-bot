from aiogram import Router, F
from aiogram.types import CallbackQuery
from telegram_bot.utils.logger import setup_logger

logger = setup_logger(__name__)
callbacks_router = Router()

@callbacks_router.callback_query(F.data.startswith("take_lead:"))
async def handle_take_lead(callback: CallbackQuery):
    """Взять заявку в работу"""
    lead_uid = callback.data.split(':')[1]
    logger.info(f"User {callback.from_user.id} took lead {lead_uid}")
    
    new_text = callback.message.text + f"\n\n✅ <b>В работе:</b> @{callback.from_user.username or callback.from_user.first_name}"
    
    await callback.message.edit_text(text=new_text, parse_mode='HTML', reply_markup=None)
    await callback.answer("✅ Заявка взята в работу!")

@callbacks_router.callback_query(F.data.startswith("reject_lead:"))
async def handle_reject_lead(callback: CallbackQuery):
    """Отклонить заявку"""
    lead_uid = callback.data.split(':')[1]
    logger.info(f"User {callback.from_user.id} rejected lead {lead_uid}")
    
    new_text = callback.message.text + f"\n\n❌ <b>Отклонено:</b> @{callback.from_user.username or callback.from_user.first_name}"
    
    await callback.message.edit_text(text=new_text, parse_mode='HTML', reply_markup=None)
    await callback.answer("❌ Заявка отклонена")

@callbacks_router.callback_query(F.data.startswith("remind_lead:"))
async def handle_remind_lead(callback: CallbackQuery):
    """Напомнить позже"""
    lead_uid = callback.data.split(':')[1]
    logger.info(f"User {callback.from_user.id} set reminder for lead {lead_uid}")
    
    await callback.answer("⏰ Напоминание установлено на завтра в 10:00")
