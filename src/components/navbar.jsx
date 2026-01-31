import React from "react";

const Navbar=()=>{
    return(
        <div className="py-5 lg:py-8">
            <div className="container flex justify-between items-center">
              <h1>LOGO</h1>
            <div>
            <p className="text-3xl font-bold">FOOD</p>
            </div>
        <div className="flex justify-center items-center gap-6">
            <ul className="gap-8 hidden-sm:flex">
              <li className="hover: text-orange-500 cursor-pointer">Home</li>
              <li className="hover: text-orange-500 cursor-pointer">Menu</li>
              <li className="hover: text-orange-500 cursor-pointer">About</li>
              <li className="hover: text-orange-500 cursor-pointer">Contact</li>
            </ul>
            <div className="flex gap-4 items-center">
                <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="profile" 
                className="w-8 h-8 rounded-full object-cover cursor-pointer"/>
                IoIosArrowDown
            </div>
        </div>    

      </div>

    </div>    
    )
}

export default Navbar;