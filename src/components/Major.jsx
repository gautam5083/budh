import React from "react";
import { assets } from "../assets/assets";

const Major = () => {
  const causes = [
    {
      title: "Sponsor A Nun",
      img:assets.img5,
      donated: 45000,
      goal: 85000,
    },
    {
      title: "Sponsor A Monk",
      img: assets.img6,
      donated: 45000,
      goal: 85000,
    },
    {
      title: "Sponsor A Nun",
      img:assets.img5,
      donated: 45000,
      goal: 85000,
    },
  ];

  return (
    <div className="w-full bg-[#f1f1f1] py-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Major Causes of Buddhism</h2>
        <p className="text-gray-500 mt-1 text-sm">Support spiritual communities worldwide</p>
      </div>

      {/* Cards Wrapper */}
      <div className="w-11/12 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {causes.map((item, index) => {
          const percent = Math.round((item.donated / item.goal) * 100);

          return (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden border"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
              </div>

              {/* Progress Bar Box */}
              <div className="px-5 py-3 bg-white shadow -mt-5 mx-5 rounded-md relative z-10">
                <div className="flex justify-between text-xs uppercase font-semibold text-gray-600">
                  <span>Donated</span>
                  <span>Goal</span>
                </div>

                <div className="w-full h-1 bg-gray-300 rounded mt-2 mb-1">
                  <div
                    className="h-1 bg-cyan-500 rounded"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-sm font-bold mt-1">
                  <span>${item.donated}</span>
                  <span>${item.goal}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                  Vivamus vestibulum nisi sit amet fringilla. Nam sagittis pharetra lorem.
                </p>

                <button className="mt-5 bg-black text-white px-6 py-2 rounded hover:bg-cyan-500 transition">
                  Donate Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dots Pagination (Static UI only) */}
      <div className="flex justify-center gap-3 mt-10">
        <span className="w-3 h-3 rounded-full bg-cyan-500"></span>
        <span className="w-3 h-3 rounded-full bg-gray-400"></span>
        <span className="w-3 h-3 rounded-full bg-gray-400"></span>
      </div>
    </div>
  );
};

export default Major;
