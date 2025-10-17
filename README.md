# Car Selection Bot 🚗

Telegram бот для подбора автомобилей с WebApp интерфейсом.

## 🏗️ Структура проекта
car-selection-bot/
├── backend/ # Django REST API
├── frontend/ # React Telegram WebApp
├── docker-compose.yml
└── .env.example



## 🚀 Быстрый старт

### Backend (Django)


cd backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate  # Windows
pip install -r requirements.txt
python manage.py runserver




cd frontend (React)
cd frontend
npm install
npm run dev

cd frontend:
npx create-vite@latest . --template react-ts
npm install @twa-dev/sdk @telegram-apps/sdk-react
npm install axios react-hook-form @hookform/resolvers zod
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
npm install react-router-dom

cd frontend
npm install
npm run dev

🛠️ Технологии
Backend: Django, Django REST Framework, PostgreSQL

Frontend: React, TypeScript, Vite, Material-UI

Telegram: Telegram Bot API, WebApp SDK



