export interface User {
  id?: number;
  name?: string;
  email?: string;
  phone?: string;
  avatar?: string;
  created_at?: string;
  email_verified_at?: string | null;
  phone_verified_at?: string | null;
  updated_at?: string;
  role?: string;
}


export interface Category {
  id: number;
  name: string;
  created_at: string;
}
export interface Company {
  id: number;
  company_id: number;
  company_name: string;
}