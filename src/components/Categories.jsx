import React from 'react';

const Categories = () => {
  const categories = [
    { name: 'Hot Coffee', icon: '☕️' },
    { name: 'Cold Coffee', icon: '🥤' },
    { name: 'Cup Coffee', icon: '🧋' },
    { name: 'Dessert', icon: '🧁' }
  ];

  return (
    <div className="bg-[#d4c4b0] py-12">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-5xl mb-3">{cat.icon}</div>
              <p className="text-gray-700 font-medium">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;