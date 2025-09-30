import React from 'react';
import useForm from '../hooks/useForm';

const TestimonialForm = ({ onAddTestimonial }) => {
  const { formData, handleChange, resetForm, setFormData } = useForm({
    name: '',
    role: '',
    rating: 5,
    text: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.role && formData.text) {
      onAddTestimonial(formData);
      resetForm();
      setFormData({ name: '', role: '', rating: 5, text: '' });
    }
  };

  return (
    <div className="relative py-20 bg-cover bg-center" style={{
      backgroundImage: "url('/cover.png')"
    }}>
      <div className="absolute inset-0 bg-[#d4c4b0] opacity-95"></div>
      <div className="relative max-w-2xl mx-auto px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Share Your Experience!
        </h2>
        <p className="text-sm text-gray-600 mb-8">
          Tell us about your experience with our coffee and service
        </p>
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
              <input
                type="text"
                name="role"
                placeholder="Your Role"
                value={formData.role}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
            </div>
            <div>
              <label className="block text-left text-sm font-medium text-gray-700 mb-2">
                Rating: {formData.rating} 
              </label>
              <input
                type="range"
                name="rating"
                min="1"
                max="5"
                value={formData.rating}
                onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
                className="w-full"
              />
            </div>
            <textarea
              name="text"
              placeholder="Share your testimonial here"
              value={formData.text}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-800"
            />
            <button
              type="submit"
              className="w-full bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition font-medium"
            >
              Submit Testimonial
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TestimonialForm;