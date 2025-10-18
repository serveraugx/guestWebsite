import { useState } from 'react';
import { supabase, Order, OrderItem } from '../lib/supabase';
import { Search, Package, Truck, CheckCircle } from 'lucide-react';

type TrackOrderPageProps = {
  onNavigate: (page: string) => void;
};

export default function TrackOrderPage({ onNavigate }: TrackOrderPageProps) {
  const [searchType, setSearchType] = useState<'order' | 'phone'>('order');
  const [searchValue, setSearchValue] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setNotFound(false);
    setOrder(null);

    try {
      let query = supabase.from('orders').select('*');

      if (searchType === 'order') {
        query = query.eq('order_number', searchValue);
      } else {
        query = query.eq('customer_phone', searchValue);
      }

      const { data: orderData } = await query.maybeSingle();

      if (orderData) {
        setOrder(orderData);

        const { data: itemsData } = await supabase
          .from('order_items')
          .select('*, products(*)')
          .eq('order_id', orderData.id);

        if (itemsData) setOrderItems(itemsData);
      } else {
        setNotFound(true);
      }
    } catch (error) {
      console.error('Error searching order:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return `TZS ${price.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { text: 'Pending', color: 'text-yellow-600', icon: Package };
      case 'processing':
        return { text: 'Processing', color: 'text-blue-600', icon: Package };
      case 'in_transit':
        return { text: 'In Transit', color: 'text-purple-600', icon: Truck };
      case 'delivered':
        return { text: 'Delivered', color: 'text-emerald-600', icon: CheckCircle };
      default:
        return { text: status, color: 'text-gray-600', icon: Package };
    }
  };

  const statusInfo = order ? getStatusInfo(order.status) : null;
  const StatusIcon = statusInfo?.icon || Package;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Track Your Order</h1>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="mb-4">
            <div className="flex gap-4 mb-4">
              <button
                onClick={() => setSearchType('order')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  searchType === 'order'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Order Number
              </button>
              <button
                onClick={() => setSearchType('phone')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  searchType === 'phone'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Phone Number
              </button>
            </div>

            <form onSubmit={handleSearch} className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder={
                    searchType === 'order'
                      ? 'Enter order number (e.g., ORD-1023)'
                      : 'Enter phone number (e.g., +255712345678)'
                  }
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </form>
          </div>

          {notFound && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-800">
                No order found. Please check your {searchType === 'order' ? 'order number' : 'phone number'} and try again.
              </p>
            </div>
          )}
        </div>

        {order && statusInfo && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
                <div className={`flex items-center ${statusInfo.color}`}>
                  <StatusIcon className="h-6 w-6 mr-2" />
                  <span className="font-semibold text-lg">{statusInfo.text}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Order Number</p>
                  <p className="font-semibold text-gray-900">{order.order_number}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Order Date</p>
                  <p className="font-semibold text-gray-900">{formatDate(order.created_at)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Customer Name</p>
                  <p className="font-semibold text-gray-900">{order.customer_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Estimated Delivery</p>
                  <p className="font-semibold text-gray-900">
                    {order.estimated_delivery ? formatDate(order.estimated_delivery) : 'TBD'}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Order Items</h3>
              <div className="space-y-3 mb-6">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-900">{item.products?.name}</p>
                      <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-900">
                      {formatPrice(item.price_at_purchase * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>{formatPrice(order.total_amount)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => onNavigate('home')}
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Back to Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
