import React from 'react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import CatalogView from '../components/product/CatalogView';
import { usePageTitle } from '../hooks/useCategories';

const Shop = () => {
  usePageTitle('Shop cakes & bakes');
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: 'Shop' }]} />
      <header className="page-hero">
        <span className="eyebrow">Freshly baked to order</span>
        <h1>Cakes, bakes &amp; celebration treats</h1>
        <p>Celebration cakes, designer tiers, cupcakes, cookies and breads — baked fresh every morning and delivered with care.</p>
      </header>
      <CatalogView />
    </div>
  );
};

export default Shop;
