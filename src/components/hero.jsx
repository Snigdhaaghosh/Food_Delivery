import React from "react";
import hero from '../assets/hero.jpeg'

const Hero=()=>{
    return(
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[600px]">
         <div className="">
            <h1 className="text-4xl-lg:text-6xl font-semibold">Delicious food is waiting for you</h1>
            <p className="text-gray-600 text-lg lg:text-xl">Discover a variety of delicious means and enjoy exclusive offer with our food delivery services</p>
            <div className="flex gap-5 items-center md:justiy-start justify-center">
                <button className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition-all duration-300">Food Order</button>
                <button className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition-all duration-300">Book Table</button>

            </div>
         </div>
        </div>
    )
}

export default Hero;