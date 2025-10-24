declare global {
  interface Window {
    Telegram?: {
      WebApp: any;
    };
  }
}

interface TelegramUser {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  language_code: string;
}

class TelegramService {
  private tg: any;

  constructor() {
    this.tg = window.Telegram?.WebApp;
    this.init();
  }

  private init(): void {
    if (!this.tg) {
      console.warn('Telegram WebApp SDK not found');
      return;
    }
    this.tg.ready();
    this.tg.expand();
  }

  // Добавь эти методы:
  showMainButton(text: string, onClick: () => void): void {
    if (!this.tg?.MainButton) return;
    this.tg.MainButton.setText(text);
    this.tg.MainButton.show();
    this.tg.MainButton.onClick(onClick);
  }

  hideMainButton(): void {
    if (!this.tg?.MainButton) return;
    this.tg.MainButton.hide();
    this.tg.MainButton.offClick();
  }

  showBackButton(onClick: () => void): void {
    if (!this.tg?.BackButton) return;
    this.tg.BackButton.show();
    this.tg.BackButton.onClick(onClick);
  }

  hideBackButton(): void {
    if (!this.tg?.BackButton) return;
    this.tg.BackButton.hide();
  }

  showAlert(message: string, callback?: () => void): void {
    if (!this.tg) {
      alert(message);
      callback?.();
      return;
    }
    this.tg.showAlert(message, callback);
  }

  showProgress(): void {
    if (!this.tg?.MainButton) return;
    this.tg.MainButton.showProgress();
  }

  hideProgress(): void {
    if (!this.tg?.MainButton) return;
    this.tg.MainButton.hideProgress();
  }

  close(): void {
    if (!this.tg) return;
    this.tg.close();
  }

  getUserData(): TelegramUser {
    // Заглушка для разработки
    return {
      id: 12345,
      first_name: 'Test',
      last_name: 'User',
      username: 'test_user',
      language_code: 'en',
    };
  }

  // Добавь этот метод для api.ts
  getInitData(): string {
    return this.tg?.initData || '';
  }

  isSupported(): boolean {
    return !!this.tg;
  }
}

export default new TelegramService();