import React from 'react';

const MessageCard = ({ message, onDelete }) => {
  return (
    <div className="border-2 border-gray-100 rounded-xl p-5 hover:shadow-lg hover:border-blue-200 transition-all duration-300 bg-gradient-to-r from-white to-gray-50">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold mr-3">
              {message.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg">{message.name}</h3>
              <p className="text-sm text-gray-500">{message.email}</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => onDelete(message.id)}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded-lg text-sm font-medium transition"
        >
          Delete
        </button>
      </div>
      <div className="bg-white rounded-lg p-4 border border-gray-100 mb-2">
        <p className="text-gray-700 leading-relaxed">{message.message}</p>
      </div>
      <p className="text-xs text-gray-400 flex items-center">
        {message.date}
      </p>
    </div>
  );
};

export default MessageCard;