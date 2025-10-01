import React from 'react';
import { useCart } from '../../context/CartContext';

interface CartSummaryProps {
  showCheckout?: boolean;
}

const CartSummary: React.FC<CartSummaryProps> = ({ showCheckout = true }) => {
  const { getTotalItems, getTotalPrice } = useCart();

  const subtotal = getTotalPrice();
  const shipping = subtotal > 100 ? 0 : 9.99; // Free shipping over $100
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Items ({getTotalItems()})</span>
          <span className="text-gray-900">${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="text-gray-900">
            {shipping === 0 ? (
              <span className="text-green-600 font-medium">FREE</span>
            ) : (
              `$${shipping.toFixed(2)}`
            )}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax</span>
          <span className="text-gray-900">${tax.toFixed(2)}</span>
        </div>
        
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between">
            <span className="text-lg font-semibold text-gray-900">Total</span>
            <span className="text-lg font-semibold text-gray-900">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {shipping > 0 && (
        <p className="text-sm text-gray-600 mt-4">
          Add ${(100 - subtotal).toFixed(2)} more for free shipping!
        </p>
      )}

      {showCheckout && (
        <button
          disabled={getTotalItems() === 0}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-4 rounded-md font-medium transition-colors"
        >
          Proceed to Checkout
        </button>
      )}
    </div>
  );
};

export default CartSummary;