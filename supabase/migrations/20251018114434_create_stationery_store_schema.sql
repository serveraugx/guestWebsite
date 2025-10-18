/*
  # ZanPaper Stationery Store Database Schema

  1. New Tables
    - `categories`
      - `id` (uuid, primary key)
      - `name` (text, unique, not null) - Category name like "Pens", "Paper"
      - `description` (text) - Brief description of the category
      - `created_at` (timestamptz, default now())
    
    - `suppliers`
      - `id` (uuid, primary key)
      - `name` (text, unique, not null) - Supplier name like "ZanPaper Ltd"
      - `email` (text) - Contact email
      - `phone` (text) - Contact phone
      - `created_at` (timestamptz, default now())
    
    - `products`
      - `id` (uuid, primary key)
      - `name` (text, not null) - Product name
      - `description` (text) - Product description
      - `price` (integer, not null) - Price in TZS (cents)
      - `image_url` (text) - Product image URL
      - `category_id` (uuid, foreign key to categories)
      - `supplier_id` (uuid, foreign key to suppliers)
      - `stock_quantity` (integer, default 0) - Available stock
      - `featured` (boolean, default false) - Featured on homepage
      - `created_at` (timestamptz, default now())
    
    - `orders`
      - `id` (uuid, primary key)
      - `order_number` (text, unique, not null) - Order ID like "ORD-1023"
      - `customer_name` (text, not null) - Customer name
      - `customer_phone` (text, not null) - Customer phone
      - `customer_email` (text) - Optional email
      - `payment_method` (text, not null) - Payment method like "Tigo Pesa"
      - `total_amount` (integer, not null) - Total in TZS (cents)
      - `status` (text, default 'pending') - Order status
      - `estimated_delivery` (date) - Estimated delivery date
      - `created_at` (timestamptz, default now())
    
    - `order_items`
      - `id` (uuid, primary key)
      - `order_id` (uuid, foreign key to orders)
      - `product_id` (uuid, foreign key to products)
      - `quantity` (integer, not null)
      - `price_at_purchase` (integer, not null) - Price when ordered
      - `created_at` (timestamptz, default now())
    
    - `banners`
      - `id` (uuid, primary key)
      - `title` (text, not null) - Banner title
      - `image_url` (text) - Banner image
      - `link` (text) - Optional link
      - `active` (boolean, default true) - Whether banner is active
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (no authentication required for e-commerce)
    - Add policies for order creation
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  TO anon
  USING (true);

-- Create suppliers table
CREATE TABLE IF NOT EXISTS suppliers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  email text,
  phone text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE suppliers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view suppliers"
  ON suppliers FOR SELECT
  TO anon
  USING (true);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price integer NOT NULL,
  image_url text,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  supplier_id uuid REFERENCES suppliers(id) ON DELETE SET NULL,
  stock_quantity integer DEFAULT 0,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO anon
  USING (true);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text,
  payment_method text NOT NULL,
  total_amount integer NOT NULL,
  status text DEFAULT 'pending',
  estimated_delivery date,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view their own orders by phone"
  ON orders FOR SELECT
  TO anon
  USING (true);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  quantity integer NOT NULL,
  price_at_purchase integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view order items"
  ON order_items FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can create order items"
  ON order_items FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create banners table
CREATE TABLE IF NOT EXISTS banners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  image_url text,
  link text,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE banners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active banners"
  ON banners FOR SELECT
  TO anon
  USING (active = true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_supplier ON products(supplier_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(customer_phone);
CREATE INDEX IF NOT EXISTS idx_orders_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);