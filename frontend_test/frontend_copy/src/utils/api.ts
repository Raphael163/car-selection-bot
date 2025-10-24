import axios, { AxiosInstance } from 'axios';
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

export const submitLead = async (data: FormData): Promise<{ success: boolean; data?: ApiResponse; error?: any }> => {
  try {
    const response = await api.post<ApiResponse>('/leads/', data);
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error.response?.data || { message: 'Network error' }
    };
  }
};

export default api;
