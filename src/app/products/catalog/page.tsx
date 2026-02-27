import React from 'react';
import CatalogList from '../../../components/catalog/List';
import { Button } from '@/components/ui';
import Link from 'next/link';

export default function page() {
  return (
    <div>
      <CatalogList />
      <Button asChild>
        <Link href="./products">Go To Products Page</Link>
      </Button>
    </div>
  );
}
