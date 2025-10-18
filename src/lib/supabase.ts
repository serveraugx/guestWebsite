import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Category = {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
};

export type Supplier = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category_id: string | null;
  supplier_id: string | null;
  stock_quantity: number;
  featured: boolean;
  created_at: string;
  categories?: Category;
  suppliers?: Supplier;
};

export type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  payment_method: string;
  total_amount: number;
  status: string;
  estimated_delivery: string | null;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  quantity: number;
  price_at_purchase: number;
  created_at: string;
  products?: Product;
};

export type Banner = {
  id: string;
  title: string;
  image_url: string | null;
  link: string | null;
  active: boolean;
  created_at: string;
};
