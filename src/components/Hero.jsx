import React from 'react';

const Hero = () => {
  return (
    <div className="relative h-screen bg-cover bg-center" style={{
      backgroundImage: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/cover1.png')"
    }}>
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-white max-w-xl">
            <p className="text-sm tracking-widest mb-4">Welcome!</p>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              We serve the richest coffee in the city!
            </h1>
            <button className="bg-white text-gray-800 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;