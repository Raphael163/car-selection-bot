//  translations.ts

export const translations = {
  en: {
    step: 'Step',
    of: 'of',
    next: 'Next',
    back: 'Back',
    submit: 'Submit',
    
    step1_title: 'Brand & Model',
    step1_label: 'Enter car brand and model',
    step1_placeholder: 'e.g., Tesla Model 3',
    
    step2_title: 'Exterior Color',
    step2_label: 'Preferred exterior color (optional)',
    step2_placeholder: 'e.g., Midnight Silver',
    
    step3_title: 'Interior',
    step3_label: 'Interior type and color (optional)',
    step3_placeholder: 'e.g., Black Leather',
    
    step4_title: 'Options & Equipment',
    step4_label: 'Select desired options (max 5)',
    step4_options: [
      'Autopilot', 'Premium Audio', 'Panoramic Roof', 'Sport Package',
      'Premium Interior', 'Advanced Safety', 'Navigation System', 'Heated Seats'
    ],
    
    step5_title: 'Budget',
    step5_label: 'Your budget (USD)',
    step5_placeholder: '45000',
    step5_include_label: 'Budget includes',
    step5_include_options: ['Insurance', 'Registration', 'Delivery', 'Warranty'],
    
    step6_title: 'Year Range',
    step6_from: 'From',
    step6_to: 'To',
    
    step7_title: 'Priorities',
    step7_label: 'Select your priorities (max 2)',
    step7_options: ['Best Price', 'Low Mileage', 'Like New', 'Latest Year', 'Full Options', 'Certified Pre-Owned'],
    
    step8_title: 'Additional Notes',
    step8_label: 'Any additional preferences or requirements (optional)',
    step8_placeholder: 'e.g., No accidents, single owner, service history available...',
    
    step9_title: 'Contact Information',
    step9_name_label: 'Your name',
    step9_name_placeholder: 'John Doe',
    step9_phone_label: 'Phone number',
    step9_phone_placeholder: '+1 234 567-8900',
    step9_email_label: 'Email (optional)',
    step9_email_placeholder: 'john@example.com',
    step9_agreement: 'I agree to the processing of personal data',
    
    success_title: '✅ Success!',
    success_message: 'Your request has been submitted successfully.',
    error_title: '❌ Error',
    error_message: 'Failed to submit the request. Please try again.',
    validation_error: 'Please fill in all required fields correctly',
    
    car_brands: [
      'Tesla Model 3', 'Tesla Model S', 'BMW 3 Series', 'BMW X5',
      'Mercedes-Benz C-Class', 'Mercedes-Benz E-Class', 'Audi A4', 'Audi Q5'
    ]
  },
  ru: {
    step: 'Шаг',
    of: 'из',
    next: 'Далее',
    back: 'Назад',
    submit: 'Отправить',
    
    step1_title: 'Марка и модель',
    step1_label: 'Введите марку и модель',
    step1_placeholder: 'например, Tesla Model 3',
    
    step2_title: 'Цвет кузова',
    step2_label: 'Цвет кузова (опционально)',
    step2_placeholder: 'например, Серебристый',
    
    step3_title: 'Салон',
    step3_label: 'Тип салона (опционально)',
    step3_placeholder: 'например, Черная кожа',
    
    step4_title: 'Опции',
    step4_label: 'Выберите опции (макс. 5)',
    step4_options: [
      'Автопилот', 'Премиум аудио', 'Панорамная крыша', 'Спорт-пакет',
      'Премиум салон', 'Безопасность', 'Навигация', 'Подогрев сидений'
    ],
    
    step5_title: 'Бюджет',
    step5_label: 'Ваш бюджет (USD)',
    step5_placeholder: '45000',
    step5_include_label: 'Бюджет включает',
    step5_include_options: ['Страховка', 'Регистрация', 'Доставка', 'Гарантия'],
    
    step6_title: 'Год выпуска',
    step6_from: 'От',
    step6_to: 'До',
    
    step7_title: 'Приоритеты',
    step7_label: 'Выберите приоритеты (макс. 2)',
    step7_options: ['Цена', 'Пробег', 'Состояние', 'Год', 'Опции', 'Сертификат'],
    
    step8_title: 'Пожелания',
    step8_label: 'Дополнительные пожелания',
    step8_placeholder: 'например, без ДТП...',
    
    step9_title: 'Контакты',
    step9_name_label: 'Ваше имя',
    step9_name_placeholder: 'Иван Иванов',
    step9_phone_label: 'Телефон',
    step9_phone_placeholder: '+7 999 123-45-67',
    step9_email_label: 'Email',
    step9_email_placeholder: 'ivan@example.com',
    step9_agreement: 'Согласен на обработку данных',
    
    success_title: '✅ Успешно!',
    success_message: 'Заявка отправлена.',
    error_title: '❌ Ошибка',
    error_message: 'Не удалось отправить.',
    validation_error: 'Заполните все поля',
    
    car_brands: [
      'Tesla Model 3', 'Tesla Model S', 'BMW 3 Series', 'BMW X5',
      'Mercedes-Benz C-Class', 'Audi A4'
    ]
  }
} as const;

export type TranslationKey = keyof typeof translations.en;
export type Language = keyof typeof translations;
