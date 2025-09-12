import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import API from '../api/api';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await API.get('/items');
      setProducts(res.data);
    };
    fetchProducts();
  }, []);

  // Extract unique categories
  const categories = [...new Set(products.map(p => p.category))];

  // Predefined price ranges
  const priceRanges = [
    { label: 'All', value: '' },
    { label: '0 - 500', value: '0-500' },
    { label: '501 - 1000', value: '501-1000' },
    { label: '1001 - 2000', value: '1001-2000' },
    { label: '2001 - 5000', value: '2001-5000' },
    { label: 'Above 5000', value: '5001-Infinity' },
  ];

  const filteredProducts = products.filter((p) => {
    let [min, max] = priceRange ? priceRange.split('-').map(Number) : [0, Infinity];
    return (
      (category ? p.category === category : true) &&
      (priceRange ? p.price >= min && p.price <= max : true)
    );
  });

  return (
    <div>
      <div className="filters">
        <div>
          <strong>Category:</strong>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <strong>Price Range:</strong>
          <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
            {priceRanges.map((range) => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="product-list">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;


