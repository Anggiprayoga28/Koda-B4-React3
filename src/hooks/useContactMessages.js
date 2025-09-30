import { useState, useEffect } from 'react';

const useContactMessages = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('contactMessages');
    if (stored) {
      setMessages(JSON.parse(stored));
    }
  }, []);

  const addMessage = (formData) => {
    const newMessage = {
      ...formData,
      id: Date.now(),
      date: new Date().toLocaleString('id-ID')
    };
    
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
  };

  const deleteMessage = (id) => {
    const updatedMessages = messages.filter(msg => msg.id !== id);
    setMessages(updatedMessages);
    localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
  };

  return { messages, addMessage, deleteMessage };
};

export default useContactMessages;