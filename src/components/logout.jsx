import React from "react";

export default function Logout({ onLogout }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl max-w-md w-full text-center p-6">
        
        <img
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=481&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="logout"
          className="h-64 w-full object-cover mx-auto mb-5 rounded-xl"
        />

        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          You are already logged in!
        </h2>

        <p className="text-gray-500 mb-6">
          Welcome, you are successfully logged in!
        </p>

        <button
          type="button"
          onClick={onLogout}
          className="bg-green-600 w-full text-white hover:bg-green-700 py-3 rounded-lg cursor-pointer font-semibold"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
