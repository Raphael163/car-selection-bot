// index.ts

export interface FormData {
  brand_model: string;
  exterior_color: string;
  interior: string;
  options: string[];
  budget_value: number;
  budget_include: string[];
  year_min: number;
  year_max: number;
  priority: string[];
  notes: string;
  contact_name: string;
  contact_phone: string;
  contact_email: string;
  tg_user_id: number;
  tg_username: string;
}

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  language_code: string;
}

export interface ApiResponse {
  ok: boolean;
  lead_id?: string;
  errors?: Record<string, string[]>;
}
