import React from 'react';
import { getProductById } from '../services';
import ProductForm from '../components/ProductFormWithAction';
// import ProductForm from '../components/ProductForm';

async function ProductDetailView(props: { id: string }) {
  const { id } = props;
  const product = await getProductById(id);
  return (
    <div>
      <ProductForm product={product} />
    </div>
  );
}

export default ProductDetailView;
