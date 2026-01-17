import React from 'react';

const Cancel = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl text-center max-w-md w-full">
        <div className="text-6xl mb-4">😢</div>
        <h1 className="text-3xl font-bold mb-4 text-red-400">Payment Cancelled</h1>
        <p className="text-gray-300 mb-8">
          You haven't been charged. Feel free to try again whenever you're ready.
        </p>
        <a 
          href="/" 
          className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-full transition"
        >
          Back to Feed
        </a>
      </div>
    </div>
  );
};

export default Cancel;