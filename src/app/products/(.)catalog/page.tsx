import React from 'react';
import CatalogList from '../../../components/catalog/List';
import CatalogSelector from '../../../components/catalog/Selector';

export default function page() {
  return (
    <div>
      <CatalogList />
      <CatalogSelector />
    </div>
  );
}
