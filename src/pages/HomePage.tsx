import { useEffect, useState } from 'react';
import { supabase, Product, Category, Supplier, Banner } from '../lib/supabase';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Tag } from 'lucide-react';

type HomePageProps = {
  onNavigate: (page: string, productId?: string) => void;
};

export default function HomePage({ onNavigate }: HomePageProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [productsRes, categoriesRes, suppliersRes, bannersRes] = await Promise.all([
        supabase.from('products').select('*').eq('featured', true).limit(8),
        supabase.from('categories').select('*').limit(6),
        supabase.from('suppliers').select('*').limit(3),
        supabase.from('banners').select('*').eq('active', true).limit(3),
      ]);

      if (productsRes.data) setFeaturedProducts(productsRes.data);
      if (categoriesRes.data) setCategories(categoriesRes.data);
      if (suppliersRes.data) setSuppliers(suppliersRes.data);
      if (bannersRes.data) setBanners(bannersRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {banners.length > 0 && (
        <section className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {banners[0].title}
              </h1>
              <p className="text-xl mb-8 text-emerald-50">
                Quality stationery for every need
              </p>
              <button
                onClick={() => onNavigate('products')}
                className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors inline-flex items-center"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => onNavigate('products')}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center group"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-200 transition-colors">
                  <Tag className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="font-medium text-gray-900">{category.name}</h3>
              </button>
            ))}
          </div>
        </section>
      )}

      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            <button
              onClick={() => onNavigate('products')}
              className="text-emerald-600 font-medium hover:text-emerald-700 inline-flex items-center"
            >
              View All
              <ArrowRight className="ml-1 h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={id => onNavigate('product', id)}
              />
            ))}
          </div>
        </section>
      )}

      {suppliers.length > 0 && (
        <section className="bg-white py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Our Trusted Suppliers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {suppliers.map(supplier => (
                <div
                  key={supplier.id}
                  className="bg-gray-50 p-6 rounded-lg text-center"
                >
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    {supplier.name}
                  </h3>
                  {supplier.phone && (
                    <p className="text-sm text-gray-600">{supplier.phone}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
