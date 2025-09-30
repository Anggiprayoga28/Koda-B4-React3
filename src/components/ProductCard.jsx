import React from 'react';

const ProductCard = ({ name, price, image }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md">
      <div className="relative h-64 bg-cover bg-center" style={{backgroundImage: `url(${image})`}}>
        <button className="absolute top-4 right-4 text-white hover:text-red-500">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-800 mb-1">{name}</h3>
        <p className="text-xs text-gray-500 mb-3">Lorem ipsum dolor sit amet</p>
        <div className="flex justify-between items-center">
          <span className="font-bold text-gray-800">Rp. {price}</span>
          <button className="bg-gray-800 text-white px-4 py-1 rounded text-sm hover:bg-gray-700">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;