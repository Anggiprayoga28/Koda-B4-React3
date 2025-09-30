import React from 'react';
import useForm from '../hooks/useForm';

const ContactForm = ({ onSubmit }) => {
  const { formData, handleChange, resetForm } = useForm({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      onSubmit(formData);
      resetForm();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 h-full">
      <div className="flex items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Send us a Message</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
            Your Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition"
            placeholder="Anggi Prayoga"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition"
            placeholder="anggi@example.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
            Your Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2"
            placeholder="Tell us what's on your mind"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg transition font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;