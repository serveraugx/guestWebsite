import { useEffect, useState } from 'react';
import { supabase, Order, OrderItem } from '../lib/supabase';
import { CheckCircle, Download, Package } from 'lucide-react';

type OrderSuccessPageProps = {
  orderId: string;
  onNavigate: (page: string) => void;
};

export default function OrderSuccessPage({ orderId, onNavigate }: OrderSuccessPageProps) {
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  async function loadOrder() {
    try {
      const { data: orderData } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .maybeSingle();

      const { data: itemsData } = await supabase
        .from('order_items')
        .select('*, products(*)')
        .eq('order_id', orderId);

      if (orderData) setOrder(orderData);
      if (itemsData) setOrderItems(itemsData);
    } catch (error) {
      console.error('Error loading order:', error);
    } finally {
      setLoading(false);
    }
  }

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

  const downloadInvoice = () => {
    if (!order) return;

    const invoiceContent = `
ZANPAPER INVOICE
================

Invoice ID: INV-${order.order_number.slice(-5)}
Order Number: ${order.order_number}
Date: ${formatDate(order.created_at)}

CUSTOMER DETAILS
----------------
Name: ${order.customer_name}
Phone: ${order.customer_phone}
${order.customer_email ? `Email: ${order.customer_email}` : ''}

ORDER ITEMS
-----------
${orderItems.map(item => `${item.products?.name} x ${item.quantity} - ${formatPrice(item.price_at_purchase * item.quantity)}`).join('\n')}

SUMMARY
-------
Total: ${formatPrice(order.total_amount)}
Payment Method: ${order.payment_method}
Status: ${order.status}
Estimated Delivery: ${order.estimated_delivery ? formatDate(order.estimated_delivery) : 'TBD'}

Thank you for shopping with ZanPaper!
    `;

    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${order.order_number}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Order not found</p>
          <button
            onClick={() => onNavigate('home')}
            className="text-emerald-600 hover:text-emerald-700 font-medium"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="text-center mb-8">
            <CheckCircle className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed</h1>
            <p className="text-gray-500">Thank you for your purchase</p>
          </div>

          <div className="border-t border-b border-gray-200 py-6 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Order Number</p>
                <p className="font-semibold text-gray-900">{order.order_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Invoice ID</p>
                <p className="font-semibold text-gray-900">INV-{order.order_number.slice(-5)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Order Date</p>
                <p className="font-semibold text-gray-900">{formatDate(order.created_at)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Estimated Delivery</p>
                <p className="font-semibold text-gray-900">
                  {order.estimated_delivery ? formatDate(order.estimated_delivery) : 'TBD'}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Customer Details</h2>
            <div className="space-y-2">
              <p className="text-gray-600">
                <span className="font-medium">Name:</span> {order.customer_name}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Phone:</span> {order.customer_phone}
              </p>
              {order.customer_email && (
                <p className="text-gray-600">
                  <span className="font-medium">Email:</span> {order.customer_email}
                </p>
              )}
              <p className="text-gray-600">
                <span className="font-medium">Payment Method:</span> {order.payment_method}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Order Items</h2>
            <div className="space-y-3">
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
          </div>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <div className="flex justify-between text-xl font-bold text-gray-900">
              <span>Total</span>
              <span>{formatPrice(order.total_amount)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={downloadInvoice}
              className="flex-1 bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center justify-center"
            >
              <Download className="h-5 w-5 mr-2" />
              Download Invoice
            </button>
            <button
              onClick={() => onNavigate('track')}
              className="flex-1 bg-white text-emerald-600 py-3 rounded-lg font-semibold border-2 border-emerald-600 hover:bg-emerald-50 transition-colors inline-flex items-center justify-center"
            >
              <Package className="h-5 w-5 mr-2" />
              Track Order
            </button>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => onNavigate('home')}
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
