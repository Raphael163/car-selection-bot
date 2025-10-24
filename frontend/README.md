# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
frontend/
├── src/
│   ├── components/          # React компоненты
│   │   ├── FormSteps/       # Шаги формы
│   │   ├── ProgressBar.tsx  # Прогресс бар
│   │   └── NavigationButtons.tsx # Кнопки навигации
│   ├── utils/               # Вспомогательные функции
│   │   ├── telegram.ts      # Работа с Telegram API
│   │   ├── api.ts           # HTTP запросы к бэкенду
│   │   └── validation.ts    # Валидация форм
│   ├── types/               # TypeScript типы
│   │   └── index.ts         # Все интерфейсы
│   ├── i18n/                # Локализация
│   │   ├── translations.ts  # Тексты
│   │   └── useTranslation.ts # Хук для переводов
│   ├── App.tsx              # Главный компонент
│   ├── main.tsx             # Точка входа
│   └── index.css            # Стили
├── package.json             # Зависимости и скрипты
└── vite.config.ts           # Конфигурация сборщика

cd frontend
npm run dev                    # Запуск фронтенда


ssh -R 80:localhost:5173 localhost.run  # Туннель для Telegram   ( тестирование )
Что происходит:
Создается публичный URL типа: https://abc123.lhr.life
Весь трафик с этого URL перенаправляется на твой localhost:5173
Работает через SSH, поэтому обходит блокировки





npm install имя-пакета        # Обычная зависимость
npm install -D имя-пакета     # Dev зависимость (типы, инструменты)

{
  "react": "UI библиотека",
  "typescript": "Типизированный JavaScript", 
  "@mui/material": "UI компоненты",
  "axios": "HTTP клиент",
  "react-hook-form": "Управление формами",
  "zod": "Валидация данных",
  "tailwindcss": "CSS фреймворк"
}


🎯 React + TypeScript основы

1. Создание компонента:
// components/MyComponent.tsx
import React from 'react';

// 1. Определи пропсы (props)
interface MyComponentProps {
  title: string;
  count: number;
  onButtonClick: () => void;
}

// 2. Создай компонент
const MyComponent: React.FC<MyComponentProps> = ({ 
  title, 
  count, 
  onButtonClick 
}) => {
  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
      <button onClick={onButtonClick}>Click me</button>
    </div>
  );
};

export default MyComponent;




2. Хуки (Hooks) - состояние и эффекты:
import React, { useState, useEffect } from 'react';

function MyComponent() {
  // useState - хук состояния
  const [name, setName] = useState<string>('');
  const [items, setItems] = useState<string[]>([]);
  
  // useEffect - хук побочных эффектов
  useEffect(() => {
    // Выполнится при монтировании компонента
    console.log('Component mounted');
    
    // Очистка при размонтировании
    return () => {
      console.log('Component unmounted');
    };
  }, []); // Пустой массив = выполнится 1 раз

  useEffect(() => {
    // Выполнится при изменении name
    console.log('Name changed:', name);
  }, [name]); // Зависимость от name

  return (
    <input 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
    />
  );
}


3. Работа с формами:

const [formData, setFormData] = useState({
  email: '',
  password: ''
});

// Обновление поля
const handleChange = (field: string, value: string) => {
  setFormData(prev => ({
    ...prev,
    [field]: value
  }));
};

// В JSX
<input
  value={formData.email}
  onChange={(e) => handleChange('email', e.target.value)}
/>




🔧 Твоя архитектура проекта
1. Типы (TypeScript):
// types/index.ts
export interface FormData {
  brand_model: string;
  exterior_color: string;
  // ... остальные поля
}

export interface ApiResponse {
  ok: boolean;
  lead_id?: string;
}


2. API слой:
// utils/api.ts
export const submitLead = async (data: FormData) => {
  try {
    const response = await api.post('/leads/', data);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error };
  }
};


3. Валидация:
// utils/validation.ts
export const formSchema = z.object({
  brand_model: z.string().min(2),
  budget_value: z.number().min(10000)
});


4. Telegram интеграция:
// utils/telegram.ts
class TelegramService {
  getUserData() { /* данные пользователя */ }
  showAlert() { /* показать alert */ }
  close() { /* закрыть WebApp */ }
}


🎨 Стилизация
Tailwind CSS:
<div className="bg-white rounded-lg shadow-lg p-6">
  <h1 className="text-2xl font-bold text-blue-600">
    Заголовок
  </h1>
</div>


🎨 Material-UI:
import { Button, TextField } from '@mui/material';

<Button variant="contained" color="primary">
  Кнопка
</Button>
<TextField label="Имя" variant="outlined" />



🚀 Workflow разработки
1. Создание нового компонента:
# 1. Создай файл в components/
touch src/components/NewComponent.tsx

# 2. Напиши компонент (шаблон выше)

# 3. Импортируй в App.tsx
import NewComponent from './components/NewComponent';

# 4. Используй в JSX
<NewComponent title="Тест" count={5} />


2. Добавление нового шага формы:
// 1. Создай Step10NewStep.tsx в components/FormSteps/
// 2. Добавь в App.tsx:
case 10:
  return <Step10NewStep ...props />;
// 3. Обнови TOTAL_STEPS = 10

3. Добавление перевода:
// i18n/translations.ts
export const translations = {
  en: {
    new_key: 'New text',
    // ...
  },
  ru: {
    new_key: 'Новый текст', 
    // ...
  }
};




🔍 Отладка
npm run dev          # Запуск разработки
npm run build        # Сборка проекта
npm run preview      # Просмотр сборки

DevTools:
F12 → Console - ошибки JavaScript

F12 → Network - HTTP запросы

F12 → Elements - HTML структура

F12 → React DevTools - отладка React





