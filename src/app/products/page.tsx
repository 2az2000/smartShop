import { prisma, PrismaType } from '../../lib/prisma';
import ProductListView from '@/modules/product/view/ProductListView';
import React from 'react';

export default async function Products() {
  const data: PrismaType.Product[] = await prisma.product.findMany();
  console.log(data);

  return (
    <div>
      <ProductListView />
    </div>
  );
}
