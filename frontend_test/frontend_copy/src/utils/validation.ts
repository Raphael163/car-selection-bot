import { z } from 'zod';

export const formSchema = z.object({
  brand_model: z.string()
    .min(2, 'Brand and model must be at least 2 characters')
    .max(80, 'Brand and model cannot exceed 80 characters'),

  exterior_color: z.string().max(50).optional().or(z.literal('')),
  interior: z.string().max(50).optional().or(z.literal('')),
  
  options: z.array(z.string()).max(5, 'Maximum 5 options allowed').default([]),
  
  budget_value: z.number()
    .min(10000, 'Budget must be at least $10,000')
    .max(500000, 'Budget cannot exceed $500,000'),
  budget_include: z.array(z.string()).default([]),
  
  year_min: z.number()
    .min(2015, 'Minimum year is 2015')
    .max(2024, 'Maximum year is 2024'),
  year_max: z.number()
    .min(2015, 'Minimum year is 2015')
    .max(2024, 'Maximum year is 2024'),
  
  priority: z.array(z.string()).max(2, 'Maximum 2 priorities allowed').default([]),
  
  notes: z.string().max(500, 'Notes cannot exceed 500 characters').optional().or(z.literal('')),
  
  contact_name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name cannot exceed 60 characters'),
  contact_phone: z.string()
    .min(10, 'Phone number must be at least 10 digits')
    .regex(/^[\d\s\+\-\(\)]+$/, 'Invalid phone number format'),
  contact_email: z.string().email('Invalid email format').optional().or(z.literal('')),
  
  tg_user_id: z.number(),
  tg_username: z.string().optional(),
}).refine((data) => data.year_min <= data.year_max, {
  message: "Minimum year cannot be greater than maximum year",
  path: ["year_max"],
});

export type FormSchemaType = z.infer<typeof formSchema>;
