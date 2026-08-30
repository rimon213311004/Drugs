'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { useAuth } from '@/components/AuthProvider';

export default function Payment() {
  const { items, totalPrice, clearCart } = useCart();
  const { user, loading } = useAuth();
  const router = useRouter();
  const [paid, setPaid] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/payment');
    }
  }, [user, loading, router]);

  const handleConfirmPayment = async () => {
    setProcessing(true);
    try {
      const res = await fetch('/api/orders', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        await clearCart();
        setPaid(true);
      }
    } catch {
      alert('Something went wrong');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (paid) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 sm:p-10 border border-gray-200 shadow-sm text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Confirmed</h1>
          <p className="text-gray-600 mb-6">Thank you for your purchase. Your order has been placed successfully.</p>
          <Link href="/" className="inline-flex px-6 py-3 bg-gradient-to-r from-primary to-sky-400 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <Link href="/products" className="text-primary hover:text-sky-700 font-medium">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Payment</h1>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm mb-6">
          <h2 className="text-xl font-semibold mb-6 text-center">bKash Payment</h2>

          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 bg-pink-50 rounded-2xl flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="24" height="24" rx="6" fill="#E91E63" />
                <path d="M6.5 7.5h11M6.5 12h11M6.5 16.5h6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-lg font-semibold text-gray-900 mb-1">bKash</p>
            <p className="text-sm text-gray-500 mb-4">Personal Number</p>
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl px-6 py-4 mb-2">
              <p className="text-2xl font-bold text-gray-900 tracking-wide">01875895858</p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <p className="text-sm text-yellow-800 text-center font-medium">
              Please payment this bkash number
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.productId} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="h-12 w-12 object-cover rounded-lg" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-gray-900 text-sm">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-4 border-t border-gray-200">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleConfirmPayment}
            disabled={processing}
            className="w-full mt-6 py-4 bg-gradient-to-r from-primary to-sky-400 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing...
              </span>
            ) : (
              'I Have Paid'
            )}
          </button>

          <Link
            href="/cart"
            className="w-full mt-3 py-3 text-center text-gray-600 hover:text-primary font-medium transition-colors block"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
