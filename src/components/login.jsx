import React from "react";

export default function Login({ onLogin }){
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-200"> 
            <div className="bg-white shadow-xl rounded-2xl flex max-w-4xl w-full"></div>
              <div className="hidden md:block w-1/2">
                <img 
                 src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=481&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                 alt="login"
                 className="h-full w-full object-cover"
                 />
              </div>
        <div className="w-full md:w-1/2 p-8">
           <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome To Our Website</h2>
           <p className="text-gray-500 mb-6">Please Login to your account</p>
           <form className="space-y-4">
            <input
            type="email" 
            placeholder="Enter your email" 
            className="w-full p-x-5 p-y-3 border-rounded-lg"
            />
            <input
            type="password"
            placeholder="Enter your password" 
            className="w-full p-x-5 p-y-3 border-rounded-lg"
            />
            <button 
            type="button"
            onClick={onLogin}
            className="bg-green-600 w-full text-white hover:bg-blue-700 p-y-4 rounded-lg cursor-pointer">
            Login
            </button>
           </form>
        <p className="text-sm mt-3 text-gray-500 text-center">Forgot your password? 
            <span className="text-red-700 cursor-pointer">
              Reset
            </span>
        </p>   
        </div>      
        </div>
    );
}