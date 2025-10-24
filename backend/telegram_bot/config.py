import os
from dotenv import load_dotenv
from dataclasses import dataclass
from pathlib import Path

# Загружаем .env.bot из корня проекта
env_path = Path(__file__).parent.parent / '.env.bot'
load_dotenv(env_path)

@dataclass
class BotConfig:
    """Конфигурация бота"""
    bot_token: str
    webapp_url: str
    admin_chat_id: int
    
    # Webhook settings
    webhook_host: str
    webhook_path: str
    webhook_url: str
    
    # Server settings
    webapp_host: str
    webapp_port: int
    
    # Mode
    bot_mode: str
    
    # API settings
    api_url: str

def load_config() -> BotConfig:
    """Загрузка конфигурации из переменных окружения"""
    
    # Получаем значения с безопасным преобразованием
    admin_chat_id_str = os.getenv('ADMIN_CHAT_ID', '0')
    try:
        admin_chat_id = int(admin_chat_id_str) if admin_chat_id_str else 0
    except ValueError:
        print(f"Warning: Invalid ADMIN_CHAT_ID value: {admin_chat_id_str}, using 0")
        admin_chat_id = 0
    
    webapp_port_str = os.getenv('WEBAPP_PORT', '8080')
    try:
        webapp_port = int(webapp_port_str) if webapp_port_str else 8080
    except ValueError:
        print(f"Warning: Invalid WEBAPP_PORT value: {webapp_port_str}, using 8080")
        webapp_port = 8080
    
    return BotConfig(
        bot_token=os.getenv('BOT_TOKEN', ''),
        webapp_url=os.getenv('WEBAPP_URL', 'https://example.com'),
        admin_chat_id=admin_chat_id,
        
        webhook_host=os.getenv('WEBHOOK_HOST', ''),
        webhook_path=os.getenv('WEBHOOK_PATH', '/webhook/bot'),
        webhook_url=os.getenv('WEBHOOK_URL', ''),
        
        webapp_host=os.getenv('WEBAPP_HOST', '0.0.0.0'),
        webapp_port=webapp_port,
        
        bot_mode=os.getenv('BOT_MODE', 'polling'),
        
        api_url=os.getenv('API_URL', 'http://localhost:8000/api/v1'),
    )
