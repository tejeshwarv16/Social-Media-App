import React from 'react';

const Success = () => {
  return (
    <div className="text-center p-10 bg-gray-800 rounded-lg border border-gray-700 mt-10">
      <div className="text-6xl mb-4">🎉</div>
      <h1 className="text-3xl font-bold text-green-400 mb-2">Payment Successful!</h1>
      <p className="text-gray-300 mb-6">You are now a Premium member.</p>
      
      <a href="/" className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700">
        Back to Feed
      </a>
    </div>
  );
};

export default Success;