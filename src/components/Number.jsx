import React from "react";
import CountUp from "react-countup";
import { FaHandHoldingHeart, FaUsers, FaPagelines, FaPray } from "react-icons/fa";
import { assets } from "../assets/assets";

const Number = () => {
  const stats = [
    { icon: <FaHandHoldingHeart size={32} />, value: 3750, label: "Member" },
    { icon: <FaUsers size={32} />, value: 3750, label: "Member" },
    { icon: <FaPagelines size={32} />, value: 3750, label: "No of Temple" },
    { icon: <FaPray size={32} />, value: 3750, label: "Member" },
  ];

  return (
    <div
      // 1. Added 'bg-fixed' for the parallax effect
      // 2. Added 'relative' to handle the overlay positioning
      className="w-full bg-cover bg-center bg-fixed relative"
      style={{
        // 3. Replaced broken Unsplash link with a working Pexels image
        backgroundImage:
          `url(${assets.budh1})`,
      }}
    >
      {/* 4. Changed 'bg-black' to 'bg-black/70'. 
         If you use just 'bg-black', it covers the image completely. 
         /70 makes it transparent so you can see the photo.
      */}
      <div className="bg-black/70 w-full h-full py-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-white px-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3 text-center"
            >
              {/* Icon Circle */}
              <div className="w-20 h-20 rounded-full bg-cyan-500 flex justify-center items-center text-white shadow-lg shadow-cyan-500/30">
                {item.icon}
              </div>

              {/* Text Data */}
              <div>
                <h2 className="text-4xl font-bold mt-2">
                  <CountUp end={item.value} duration={2} separator="," />+
                </h2>
                <p className="text-gray-300 font-medium uppercase tracking-wide text-sm mt-1">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Number;