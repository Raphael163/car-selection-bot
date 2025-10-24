import type { TelegramUser } from '../types';

declare global {
  interface Window {
    Telegram?: {
      WebApp: any;
    };
  }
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
    this.tg.enableClosingConfirmation();
    this.applyTheme();
  }

  private applyTheme(): void {
    if (!this.tg) return;

    const themeParams = this.tg.themeParams;
    const mappings: Record<string, string> = {
      bg_color: '--tg-theme-bg-color',
      text_color: '--tg-theme-text-color',
      hint_color: '--tg-theme-hint-color',
      link_color: '--tg-theme-link-color',
      button_color: '--tg-theme-button-color',
      button_text_color: '--tg-theme-button-text-color',
    };

    Object.entries(mappings).forEach(([param, cssVar]) => {
      if (themeParams[param]) {
        document.documentElement.style.setProperty(cssVar, themeParams[param]);
      }
    });
  }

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
    this.tg.BackButton.offClick();
  }

  showAlert(message: string, callback?: () => void): void {
    if (!this.tg) {
      alert(message);
      callback?.();
      return;
    }
    this.tg.showAlert(message, callback);
  }

  showConfirm(message: string, callback?: (result: boolean) => void): void {
    if (!this.tg) {
      const result = confirm(message);
      callback?.(result);
      return;
    }
    this.tg.showConfirm(message, callback);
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
    const user = this.tg?.initDataUnsafe?.user;
    
    return {
      id: user?.id || 0,
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      username: user?.username || '',
      language_code: user?.language_code || 'en',
    };
  }

  getInitData(): string {
    return this.tg?.initData || '';
  }

  isSupported(): boolean {
    return !!this.tg;
  }
}

export default new TelegramService();
