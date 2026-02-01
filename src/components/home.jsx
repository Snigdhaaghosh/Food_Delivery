import React, { useEffect, useState } from "react";

const heroImages = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=1400&auto=format&fit=crop",
];

const foods = [
  {
    name: "Pizza",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Chicken Biryani",
    img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Burger",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Sandwich",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <div className="w-full bg-gray-500 text-white py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <h1 className="text-2xl font-bold">LOGO</h1>

          <p className="text-3xl font-bold">FOOD</p>

          <ul className="hidden sm:flex gap-8 font-medium">
            <li className="hover:text-orange-500 cursor-pointer">Home</li>
            <li className="hover:text-orange-500 cursor-pointer">Menu</li>
            <li className="hover:text-orange-500 cursor-pointer">About</li>
            <li className="hover:text-orange-500 cursor-pointer">Contact</li>
          </ul>
        </div>
      </div>

      {/* Hero Slider */}
      <div className="w-full">
        <img
          src={heroImages[current]}
          alt="Hero Slider"
          className="w-full h-[400px] object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 px-4 py-10">
        {/* Left Side: Food Cards */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
          {foods.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition-all duration-300"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-[140px] object-cover"
              />
              <p className="text-center font-semibold text-lg py-3">
                {item.name}
              </p>
            </div>
          ))}
        </div>

        {/* Right Side: Text + Buttons */}
        <div className="flex flex-col justify-center gap-5">
          <h1 className="text-4xl lg:text-6xl font-semibold">
            Delicious food is waiting for you
          </h1>

          <p className="text-gray-600 text-lg lg:text-xl">
            Discover a variety of delicious meals and enjoy exclusive offers
            with our food delivery service.
          </p>

          <div className="flex gap-5 items-center md:justify-start justify-center">
            <button className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition-all duration-300">
              Food Order
            </button>
            <button className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition-all duration-300">
              Book Table
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
