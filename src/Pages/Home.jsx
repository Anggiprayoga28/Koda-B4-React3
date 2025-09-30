import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import ProductsSection from '../components/ProductSection';
import CoffeeBanner from '../components/CoffeBanner';
import Testimonials from '../components/Testimonials';
import TestimonialForm from '../components/TestimonialForm';
import useTestimonials from '../hooks/useTestimonials';

const Home = () => {
  const { testimonials, addTestimonial } = useTestimonials();

  const coffeeProducts = [
    { name: 'Lungo Coffee', price: '10.000', image: '/lungo-coffee.png' },
    { name: 'Dalgona Coffee', price: '15.000', image: '/dalgona.png' },
    { name: 'Iced Coffee', price: '5.000', image: 'icedCoffee.png' },
    { name: 'Filter Coffee', price: '13.000', image: 'filter-coffee.png' }
  ];

  const dessertProducts = [
    { name: 'Gulab Jamun', price: '25.000', image: '/gulab-jamun.png' },
    { name: 'Chocolate Tiramisu', price: '40.000', image: '/tiramisu.png' },
    { name: 'Churros', price: '10.000', image: '/churros.png' },
    { name: 'Australian Lamingtons', price: '70.000', image: '/australian.png' }
  ];

  return (
    <div>
      <Hero />
      <Categories />
      <ProductsSection title="OUR SPECIAL COFFEE" products={coffeeProducts} />
      <ProductsSection title="OUR SPECIAL DESSERT" products={dessertProducts} />
      <CoffeeBanner />
      <Testimonials testimonials={testimonials} />
      <TestimonialForm onAddTestimonial={addTestimonial} />
    </div>
  );
};

export default Home;