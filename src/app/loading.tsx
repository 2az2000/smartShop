import React from 'react';
import { ShoppingCart, Loader2 } from 'lucide-react';

function loading() {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Loader2 className="w-8 h-8 text-white animate-spin" />
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-2">Digital Shop</h2>
        <p className="text-gray-600 mb-4">Loading your experience...</p>

        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
          <ShoppingCart className="w-4 h-4" />
          <span>Please wait</span>
        </div>
      </div>
    </div>
  );
}

export default loading;
