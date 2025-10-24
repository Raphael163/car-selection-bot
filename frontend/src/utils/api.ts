// api.ts

import axios from 'axios';
import type { AxiosInstance } from 'axios'; // ⬅️ ИСПРАВЬ ИМПОРТ
import telegram from './telegram';
import type { FormData, ApiResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const initData = telegram.getInitData();
  const userData = telegram.getUserData();

  if (initData) {
    config.headers['X-Telegram-Init-Data'] = initData;
  }
  if (userData.id) {
    config.headers['X-Telegram-User-Id'] = userData.id.toString();
  }

  return config;
});

// export const submitLead = async (data: FormData): Promise<{ success: boolean; data?: ApiResponse; error?: any }> => {
//   try {
//     const response = await api.post<ApiResponse>('/leads/', data);
//     return { success: true, data: response.data };
//   } catch (error: any) {
//     console.error('API Error:', error);
//     return {
//       success: false,
//       error: error.response?.data || { message: 'Network error' }
//     };
//   }
// };
export const submitLead = async (data: FormData): Promise<{ success: boolean; data?: ApiResponse; error?: any }> => {
  try {
    // Подготовь данные с гарантированно заполненными обязательными полями
    const requestData = {
      brand_model: data.brand_model || '',
      exterior_color: data.exterior_color || '',
      interior: data.interior || '',
      options: data.options || [],
      budget_value: data.budget_value || 0,
      budget_include: data.budget_include || [],
      year_min: data.year_min || 2020,
      year_max: data.year_max || 2024,
      priority: data.priority || [],
      notes: data.notes || '',
      contact_name: data.contact_name || '',
      contact_phone: data.contact_phone || '',
      contact_email: data.contact_email || '',
      tg_user_id: data.tg_user_id || 0,
      tg_username: data.tg_username || '',
    };

    console.log('📤 Sending data to backend:', requestData);

    const response = await api.post<ApiResponse>('/leads/', requestData);

    console.log('✅ Backend response:', response.data);
    return { success: true, data: response.data };

  } catch (error: any) {
    console.error('❌ API Error:', error);
    console.error('📡 Error response:', error.response?.data);

    return {
      success: false,
      error: error.response?.data || { message: 'Network error' }
    };
  }
};



export default api;