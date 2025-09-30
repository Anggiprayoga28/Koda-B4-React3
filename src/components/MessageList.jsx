import React from 'react';
import MessageCard from './MessageCard';

const MessageList = ({ messages, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="flex items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Your Messages</h2>
          <p className="text-sm text-gray-500">{messages.length} message(s) saved</p>
        </div>
      </div>
      <div className="space-y-4">
        {messages.map((msg) => (
          <MessageCard key={msg.id} message={msg} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};

export default MessageList;