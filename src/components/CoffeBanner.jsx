import React from 'react';

const CoffeeBanner = () => {
  return (
    <div className="relative py-20 bg-cover bg-center" style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200')"
    }}>
      <div className="absolute inset-0 bg-[#d4c4b0] opacity-90"></div>
      <div className="relative max-w-7xl mx-auto px-8 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Check out our best<br />coffee betans
        </h2>
        <button className="bg-gray-800 text-white px-8 py-3 rounded-full hover:bg-gray-700 transition mt-4">
          Explore our products →
        </button>
      </div>
    </div>
  );
};

export default CoffeeBanner;