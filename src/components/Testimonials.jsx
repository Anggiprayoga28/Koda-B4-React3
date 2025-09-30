import React from 'react';
import TestimonialCard from './TestimonialCard';

const Testimonials = ({ testimonials }) => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8">
        <p className="text-center text-sm text-gray-500 mb-2">Come and join</p>
        <h2 className="text-center text-2xl font-bold mb-12">OUR HAPPY CUSTOMERS</h2>
        <div className="grid grid-cols-3 gap-6">
          {testimonials.slice(-3).map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
        <div className="flex justify-center mt-8 space-x-2">
          <button className="w-2 h-2 rounded-full bg-gray-800"></button>
          <button className="w-2 h-2 rounded-full bg-gray-300"></button>
          <button className="w-2 h-2 rounded-full bg-gray-300"></button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;