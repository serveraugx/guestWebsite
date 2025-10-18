import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useCart } from '../contexts/CartContext';
import { Loader2, CheckCircle } from 'lucide-react';

type PaymentPageProps = {
  orderData: string;
  onNavigate: (page: string, orderId?: string) => void;
};

export default function PaymentPage({ orderData, onNavigate }: PaymentPageProps) {
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');
  const [orderId, setOrderId] = useState<string>('');
  const { items, clearCart } = useCart();

  useEffect(() => {
    processPayment();
  }, []);

  async function processPayment() {
    try {
      const data = JSON.parse(orderData);
      const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;

      const estimatedDelivery = new Date();
      estimatedDelivery.setDate(estimatedDelivery.getDate() + 3);

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          order_number: orderNumber,
          customer_name: data.name,
          customer_phone: data.phone,
          customer_email: data.email || null,
          payment_method: data.paymentMethod,
          total_amount: data.totalAmount,
          status: 'processing',
          estimated_delivery: estimatedDelivery.toISOString().split('T')[0],
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.product.id,
        quantity: item.quantity,
        price_at_purchase: item.product.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      setTimeout(() => {
        setStatus('success');
        setOrderId(order.id);
        clearCart();
      }, 2000);

    } catch (error) {
      console.error('Error processing payment:', error);
      setStatus('error');
    }
  }

  if (status === 'processing') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-16 w-16 text-emerald-600 mx-auto mb-4 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Processing Payment</h2>
          <p className="text-gray-500">Please wait while we process your order...</p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✕</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h2>
          <p className="text-gray-500 mb-6">Something went wrong. Please try again.</p>
          <button
            onClick={() => onNavigate('checkout')}
            className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <CheckCircle className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful</h2>
        <p className="text-gray-500 mb-6">Your order has been placed successfully</p>
        <button
          onClick={() => onNavigate('success', orderId)}
          className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
        >
          View Order Details
        </button>
      </div>
    </div>
  );
}
