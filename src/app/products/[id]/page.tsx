import ProductDetail from '@/modules/product/components/ProductDetail';
import React from 'react';
import { getProductById } from '../../../modules/product/services/index';
import { productWithImages } from '@/type';

export default async function ProductItems({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const data = await params;
  const { id } = data;
  const product = (await getProductById(id)) as productWithImages;

  return (
    <div>
      <ProductDetail {...product} />
    </div>
  );
}
