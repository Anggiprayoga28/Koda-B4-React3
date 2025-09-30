import React from 'react';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const isActive = (page) => currentPage === page;
  
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-8 py-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-white text-2xl font-bold tracking-wider">
          COFFEE
        </div>
        <div className="flex items-center space-x-8">
          <button
            onClick={() => setCurrentPage('home')}
            className={`text-sm tracking-wide transition ${
              isActive('home') 
                ? 'text-white font-medium' 
                : 'text-gray-300 hover:text-white'
            }`}
          >
            HOME
          </button>
          <button
            onClick={() => setCurrentPage('about')}
            className={`text-sm tracking-wide transition ${
              isActive('about') 
                ? 'text-white font-medium' 
                : 'text-gray-300 hover:text-white'
            }`}
          >
            ABOUT
          </button>
          <button
            onClick={() => setCurrentPage('contact')}
            className={`text-sm tracking-wide transition ${
              isActive('contact') 
                ? 'text-white font-medium' 
                : 'text-gray-300 hover:text-white'
            }`}
          >
            CONTACT US
          </button>
          <button className="text-white hover:text-gray-300">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;