import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-80 bg-cover bg-center" style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/cover2.png')"
      }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">About Us</h1>
            <p className="text-lg">Discover our passion for great coffee</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-10 mb-12 transform hover:scale-[1.02] transition duration-300">
          <div className="flex items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Our Story</h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4 text-lg">
            We are passionate about serving the finest coffee in the city. Our journey began with a simple mission: 
            to bring exceptional coffee experiences to every customer who walks through our doors.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            Using premium beans sourced from the best coffee regions worldwide, we craft each cup with care and expertise. 
            Our baristas are trained to perfection, ensuring every sip is memorable and every visit is special.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;