import React from 'react';
import ContactForm from '../components/ContactForm';
import MessageList from '../components/MessageList';
import useContactMessages from '../hooks/useContactMessages';

const Contact = () => {
  const { messages, addMessage, deleteMessage } = useContactMessages();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-80 bg-cover bg-center" style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/cover3.png')"
      }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg">We'd love to hear from you</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-1 justify-center">
        <div className=" ">
          <div>
            <ContactForm onSubmit={addMessage} />
          </div>
        </div>

        {messages.length > 0 && (
          <div className="mt-12">
            <div className="text-center mb-8">
            </div>
            <MessageList messages={messages} onDelete={deleteMessage} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;
