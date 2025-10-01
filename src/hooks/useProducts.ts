import { useState, useEffect } from 'react';
import { Product, FilterOptions } from '../types';
import productsData from '../data/products.json';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call delay
    const loadProducts = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));
        setProducts(productsData as Product[]);
        setError(null);
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const getProductById = (id: string): Product | undefined => {
    return products.find(product => product.id === id);
  };

  const filterProducts = (
    searchTerm: string = '',
    filters: Partial<FilterOptions> = {}
  ): Product[] => {
    return products.filter(product => {
      // Search term filter
      const matchesSearch = searchTerm === '' || 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());

      // Category filter
      const matchesCategory = !filters.category || 
        filters.category === '' || 
        product.category === filters.category;

      // Brand filter
      const matchesBrand = !filters.brand || 
        filters.brand === '' || 
        product.brand === filters.brand;

      // Price range filter
      const matchesPrice = !filters.priceRange || (
        product.price >= filters.priceRange.min && 
        product.price <= filters.priceRange.max
      );

      // Stock filter
      const matchesStock = filters.inStock === undefined || 
        (filters.inStock ? product.inStock : !product.inStock);

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesStock;
    });
  };

  const getCategories = (): string[] => {
    const categories = [...new Set(products.map(product => product.category))];
    return categories.sort();
  };

  const getBrands = (): string[] => {
    const brands = [...new Set(products.map(product => product.brand))];
    return brands.sort();
  };

  const getFeaturedProducts = (count: number = 6): Product[] => {
    return products
      .filter(product => product.inStock)
      .sort((a, b) => b.price - a.price)
      .slice(0, count);
  };

  return {
    products,
    loading,
    error,
    getProductById,
    filterProducts,
    getCategories,
    getBrands,
    getFeaturedProducts,
  };
};