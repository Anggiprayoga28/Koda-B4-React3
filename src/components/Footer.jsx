import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-5 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">COFFEE</h3>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm">PRIVACY</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Terms of use</li>
              <li>Privacy policy</li>
              <li>Cookies</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm">SERVICES</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Shop</li>
              <li>Order tracking</li>
              <li>Menu</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm">ABOUT US</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Find a location</li>
              <li>About us</li>
              <li>Our story</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm">INFORMATION</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Where is pricing?</li>
              <li>Sell your products</li>
              <li>Jobs</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;