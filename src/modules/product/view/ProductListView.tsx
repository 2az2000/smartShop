'use client';
import React, { useEffect, useState } from 'react';
import ProductList from '../components/ProductList';
import { getProductsAPI } from '../services';

export default function ProductListView() {
  const [products, setProducts] = useState([]);

  async function getProductData() {
    const result = await getProductsAPI();
    setProducts(result?.data);
  }

  useEffect(() => {
    getProductData();
  }, []);

  return (
    <div>
      <ProductList products={products} />
    </div>
  );
}
