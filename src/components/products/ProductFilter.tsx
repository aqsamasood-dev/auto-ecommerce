import React from 'react';
import { FilterOptions } from '../../types';

interface ProductFilterProps {
  filters: Partial<FilterOptions>;
  categories: string[];
  brands: string[];
  onFilterChange: (filters: Partial<FilterOptions>) => void;
  onClearFilters: () => void;
}

const ProductFilter: React.FC<ProductFilterProps> = ({
  filters,
  categories,
  brands,
  onFilterChange,
  onClearFilters,
}) => {
  const handleCategoryChange = (category: string) => {
    onFilterChange({
      ...filters,
      category: category === filters.category ? '' : category,
    });
  };

  const handleBrandChange = (brand: string) => {
    onFilterChange({
      ...filters,
      brand: brand === filters.brand ? '' : brand,
    });
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    onFilterChange({
      ...filters,
      priceRange: { min, max },
    });
  };

  const handleStockChange = (inStock: boolean | undefined) => {
    onFilterChange({
      ...filters,
      inStock,
    });
  };

  const hasActiveFilters = filters.category || filters.brand || filters.priceRange || filters.inStock !== undefined;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Category filter */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Category</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {categories.map((category) => (
              <label key={category} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.category === category}
                  onChange={() => handleCategoryChange(category)}
                  className="rounded border-gray-300 text--600 shadow-sm focus:border-blue-300 focus:ring focus:ring-offset-0 focus:ring-blue-200 focus:ring-opacity-50"
                />
                <span className="ml-2 text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Brand filter */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Brand</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.brand === brand}
                  onChange={() => handleBrandChange(brand)}
                  className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-offset-0 focus:ring-blue-200 focus:ring-opacity-50"
                />
                <span className="ml-2 text-sm text-gray-700">{brand}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price range filter */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Price Range</h4>
          <div className="space-y-2">
            {[
              { label: 'Under $50', min: 0, max: 50 },
              { label: '$50 - $100', min: 50, max: 100 },
              { label: '$100 - $200', min: 100, max: 200 },
              { label: '$200 - $500', min: 200, max: 500 },
              { label: '$500 - $1000', min: 500, max: 1000 },
              { label: 'Over $1000', min: 1000, max: 999999 },
            ].map((range) => (
              <label key={range.label} className="flex items-center">
                <input
                  type="radio"
                  name="priceRange"
                  checked={
                    filters.priceRange?.min === range.min && 
                    filters.priceRange?.max === range.max
                  }
                  onChange={() => handlePriceRangeChange(range.min, range.max)}
                  className="border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-offset-0 focus:ring-blue-200 focus:ring-opacity-50"
                />
                <span className="ml-2 text-sm text-gray-700">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Stock filter */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Availability</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="stock"
                checked={filters.inStock === undefined}
                onChange={() => handleStockChange(undefined)}
                className="border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-offset-0 focus:ring-blue-200 focus:ring-opacity-50"
              />
              <span className="ml-2 text-sm text-gray-700">All Products</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="stock"
                checked={filters.inStock === true}
                onChange={() => handleStockChange(true)}
                className="border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-offset-0 focus:ring-blue-200 focus:ring-opacity-50"
              />
              <span className="ml-2 text-sm text-gray-700">In Stock</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="stock"
                checked={filters.inStock === false}
                onChange={() => handleStockChange(false)}
                className="border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-offset-0 focus:ring-blue-200 focus:ring-opacity-50"
              />
              <span className="ml-2 text-sm text-gray-700">Out of Stock</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;