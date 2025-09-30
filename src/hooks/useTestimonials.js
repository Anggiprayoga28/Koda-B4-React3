import { useState, useEffect } from 'react';

const useTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  const defaultTestimonials = [
    { id: 1, name: 'Jane Adams', role: 'Designer', rating: 4, text: 'I stopped by here a cappuccino and honestly, after taking the first sip I was sold. The barista who served this cappuccino was great. I would be tell all my friends and place this cafe definitely come here!' },
    { id: 2, name: 'Sam Williams', role: 'Developer', rating: 5, text: 'I\'ve been ordering beans from you for ten years, the quality of this product is consistently high! I\'m grateful for the care that is apparently put into the beans and packaging. I always look forward to enjoying the best cups of coffee.' },
    { id: 3, name: 'Angelo Gomez', role: 'Manager', rating: 5, text: 'I\'ve been ordering beans from you for ten years, the quality of this product is consistently high! I\'m grateful for the care that is apparently put into the beans and packaging. I always look forward to enjoying the best cups!' }
  ];

  useEffect(() => {
    const stored = localStorage.getItem('testimonials');
    if (stored) {
      setTestimonials(JSON.parse(stored));
    } else {
      setTestimonials(defaultTestimonials);
      localStorage.setItem('testimonials', JSON.stringify(defaultTestimonials));
    }
  }, []);

  const addTestimonial = (newTestimonial) => {
    const testimonialWithId = {
      ...newTestimonial,
      id: Date.now(),
      date: new Date().toLocaleString('id-ID')
    };
    
    const updatedTestimonials = [...testimonials, testimonialWithId];
    setTestimonials(updatedTestimonials);
    localStorage.setItem('testimonials', JSON.stringify(updatedTestimonials));
  };

  return { testimonials, addTestimonial };
};

export default useTestimonials;
