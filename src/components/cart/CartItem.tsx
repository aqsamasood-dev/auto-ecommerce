import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '../../types';
import { useCart } from '../../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(item.product.id);
    } else {
      updateQuantity(item.product.id, newQuantity);
    }
  };

  const itemTotal = item.product.price * item.quantity;

  return (
    <div className="flex items-center space-x-4 py-6 border-b border-gray-200">
      {/* Product image */}
      <div className="flex-shrink-0">
        <img
          src={item.product.images[0]}
          alt={item.product.name}
          className="w-20 h-20 object-cover rounded-md"
        />
      </div>

      {/* Product details */}
      <div className="flex-1 min-w-0">
        <Link
          to={`/product/${item.product.id}`}
          className="text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors"
        >
          {item.product.name}
        </Link>
        <p className="text-sm text-gray-600 mt-1">{item.product.brand}</p>
        <p className="text-sm text-gray-500 mt-1">Part #{item.product.partNumber}</p>
        
        {/* Stock warning */}
        {item.quantity > item.product.stockQuantity && (
          <p className="text-sm text-red-600 mt-1">
            Only {item.product.stockQuantity} available in stock
          </p>
        )}
      </div>

      {/* Quantity controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
          aria-label="Decrease quantity"
        >
          <Minus className="w-4 h-4" />
        </button>
        
        <span className="w-12 text-center font-medium">
          {item.quantity}
        </span>
        
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          disabled={item.quantity >= item.product.stockQuantity}
          className="p-1 text-gray-500 hover:text-gray-700 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
          aria-label="Increase quantity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Price */}
      <div className="text-right">
        <p className="text-lg font-semibold text-gray-900">
          ${itemTotal.toFixed(2)}
        </p>
        <p className="text-sm text-gray-500">
          ${item.product.price.toFixed(2)} each
        </p>
      </div>

      {/* Remove button */}
      <button
        onClick={() => removeFromCart(item.product.id)}
        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
        aria-label="Remove item from cart"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
};

export default CartItem;