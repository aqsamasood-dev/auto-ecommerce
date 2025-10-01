import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Heart, Share2, Truck, Shield, Package } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, loading } = useProducts();
  const { addToCart } = useCart();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlistAdded, setIsWishlistAdded] = useState(false);

  const product = id ? getProductById(id) : undefined;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-500">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <Package className="w-12 h-12 text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate('/products')}
            className="inline-flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleWishlist = () => {
    setIsWishlistAdded(!isWishlistAdded);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Product link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <button
            onClick={() => navigate('/products')}
            className="hover:text-red-600 transition-colors"
          >
            Products
          </button>
          <span>/</span>
          <span className="text-red-600">{product.category}</span>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="aspect-w-4 aspect-h-3 bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>
            
            {product.images.length > 1 && (
              <div className="flex space-x-4 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-red-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <p className="text-lg text-gray-600">{product.brand}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleWishlist}
                  className={`p-2 rounded-full transition-colors ${
                    isWishlistAdded 
                      ? 'bg-red-100 text-red-600' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlistAdded ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <span className="text-4xl font-bold text-red-600">${product.price.toFixed(2)}</span>
              <span className="text-sm text-gray-500">Part #{product.partNumber}</span>
            </div>

            {/* Stock status */}
            <div className="mb-6">
              {product.inStock ? (
                <div className="flex items-center space-x-2 text-green-600">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="font-medium">In Stock</span>
                  {product.stockQuantity <= 5 && (
                    <span className="text-orange-600 text-sm">
                      (Only {product.stockQuantity} left)
                    </span>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-red-600">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span className="font-medium">Out of Stock</span>
                </div>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            {product.inStock && (
              <div className="mb-8">
                <div className="flex items-center space-x-4 mb-4">
                  <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                    Quantity:
                  </label>
                  <select
                    id="quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  >
                    {[...Array(Math.min(product.stockQuantity, 10))].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            )}

            {/* Features */}
            <div className="mb-8 space-y-4">
              <div className="flex items-center space-x-3 text-gray-600">
                <Truck className="w-5 h-5 text-red-600" />
                <span>Free shipping on orders over $100</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <Shield className="w-5 h-5 text-red-600" />
                <span>Manufacturer warranty included</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <Package className="w-5 h-5 text-red-600" />
                <span>Expert installation guidance available</span>
              </div>
            </div>

            {/* Category badge */}
            <div className="mb-8">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-red-800">
                {product.category}
              </span>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="bg-red-700 rounded-lg shadow overflow-hidden">
            <div className="border-b border-gray-300">
              <nav className="-mb-px flex">
                <button className="w-1/3 py-4 px-6 text-center border-b-2 border-gray-100 text-gray-100 font-medium">
                  Description
                </button>
                <button className="w-1/3 py-4 px-6 text-center border-b-2 border-transparent text-gray-100 hover:text-gray-100">
                  Specifications
                </button>
                <button className="w-1/3 py-4 px-6 text-center border-b-2 border-transparent text-gray-100 hover:text-gray-100">
                  Compatibility
                </button>
              </nav>
            </div>

            <div className="p-6">
              {/* Description Tab */}
              <div>
                <h3 className="text-lg font-semibold text-gray-100 mb-4">Product Description</h3>
                <p className="text-gray-300 leading-relaxed mb-6">{product.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                  <div>
                    <h4 className="font-medium text-gray-100 mb-2">Weight</h4>
                    <p className="text-gray-300">{product.weight} lbs</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-100 mb-2">Dimensions</h4>
                    <p className="text-gray-300">
                      {product.dimensions.length}" × {product.dimensions.width}" × {product.dimensions.height}"
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-100 mb-2">Part Number</h4>
                    <p className="text-gray-300 font-mono">{product.partNumber}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-8">
          <div className="bg-red-700 rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-100 mb-6">Technical Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-300">{key}:</span>
                  <span className="text-gray-300">[{value}]</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compatibility */}
        <div className="mt-8">
          <div className="bg-red-700 rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-100 mb-6">Vehicle Compatibility</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {product.compatibility.map((vehicle, index) => (
                <div key={index} className="bg-gray-500-3 rounded-md text-center">
                  <span className="text-sm font-medium text-gray-300">{vehicle} vehicle</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-300 mt-4">
              * Compatibility information is provided as a guide. Please verify fitment with your specific vehicle model and year
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;