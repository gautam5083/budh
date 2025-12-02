import React from "react";
import { FaHeart, FaShoppingCart, FaSearch } from "react-icons/fa";
import { assets } from "../assets/assets";

const NewFewture = () => {
  const books = [
    {
      img: assets.budh1,
      title: "Introducing Buddha",
      hover: false,
    },
    {
      img: assets.budh2,
      title: "Introduction to Buddhism",
      hover: false,
    },
    {
      img: assets.budh3,
      title: "The Book of Buddha",
      hover: true,
      price: "$119.89",
      stars: 5,
    },
    {
      img: assets.budh4,
      title: "The Life of the Buddha",
      hover: false,
    },
  ];

  return (
    <div className="w-full py-16 bg-white">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">Feature New & Events</h2>
        <div className="w-12 h-[3px] bg-cyan-500 mx-auto mt-2"></div>
      </div>

      {/* Books Grid */}
      <div className="w-11/12 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {books.map((item, index) => (
          <div key={index} className="relative group cursor-pointer">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[350px] object-cover rounded-sm shadow"
            />

            {/* Hover Overlay only for middle book */}
            {item.hover && (
              <div className="absolute inset-0 bg-cyan-600/85 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>

                {/* Stars */}
                <div className="flex text-yellow-300 text-lg">
                  {"★".repeat(item.stars)}
                </div>

                <p className="text-2xl text-white font-bold mt-2">
                  {item.price}
                </p>

                {/* Icons */}
                <div className="flex gap-4 text-white text-xl mt-4">
                  <FaSearch className="hover:text-black" />
                  <FaShoppingCart className="hover:text-black" />
                  <FaHeart className="hover:text-black" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-3 mt-10">
        <span className="w-3 h-3 bg-cyan-500 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
      </div>
    </div>
  );
};

export default NewFewture;
