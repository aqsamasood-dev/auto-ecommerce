import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-w-16 aspect-h-12 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Stock status badge */}
        <div className="absolute top-2 left-2">
          {product.inStock ? (
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
              In Stock
            </span>
          ) : (
            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
              Out of Stock
            </span>
          )}
        </div>

        {/* Quick actions overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <Link
            to={`/product/${product.id}`}
            className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label={`View details for ${product.name}`}
          >
            <Eye className="w-5 h-5" />
          </Link>
          {product.inStock && (
            <button
              onClick={handleAddToCart}
              className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2">
              <Link to={`/product/${product.id}`}>
                {product.name}
              </Link>
            </h3>
            <p className="text-sm text-gray-600 mt-1">{product.brand}</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-red-600">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-gray-500">
            Part #{product.partNumber}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            {product.category}
          </span>
          
          {product.inStock && (
            <button
              onClick={handleAddToCart}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>

        {product.inStock && product.stockQuantity <= 5 && (
          <div className="mt-2 text-xs text-orange-600">
            Only {product.stockQuantity} left in stock
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;