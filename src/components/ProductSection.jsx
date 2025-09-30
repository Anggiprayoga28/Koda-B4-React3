import React from 'react';
import ProductCard from './ProductCard';

const ProductsSection = ({ title, products }) => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-center text-2xl font-bold mb-12 tracking-wide">{title}</h2>
        <div className="grid grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <ProductCard key={idx} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsSection;