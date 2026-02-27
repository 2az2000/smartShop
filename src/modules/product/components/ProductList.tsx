import React from 'react';
// import { DATA } from '../mock/products'
import ProductItem from './ProductItem';
import { productWithImages } from '@/type';

export default function ProductList(props: { products: productWithImages[] }) {
  const { products } = props;
  return (
    <div className="flex flex-wrap justify-between items-center w-full my-10">
      {products.map((item) => {
        return <ProductItem key={item.id} product={item} />;
      })}
    </div>
  );
}
