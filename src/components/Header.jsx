import React, { useState } from "react";
import { assets } from "../assets/assets";

const Header = () => {
  const images = [
    assets.img1,
    assets.budh1,
    assets.img3,
    assets.img4,
  ];

  const [activeImg, setActiveImg] = useState(images[0]);

  return (
    <div
      className="relative w-full h-screen bg-cover bg-center transition-all duration-700"
      style={{ backgroundImage: `url(${activeImg})` }}
    >
      {/* Dark Overlay - To ensure text is readable on mobile */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Quote Section */}
      <div 
        className="absolute 
        /* Mobile: Center the box */
        top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
        w-11/12 max-w-md text-center p-6
        
        /* Desktop: Move to left side */
        md:left-20 md:translate-x-0 md:text-left md:w-[480px] md:p-10
        
        bg-black/40 text-white border-2 border-white backdrop-blur-sm transition-all duration-500"
      >
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          The mind <br />
          is everything
        </h1>
        <p className="text-base md:text-lg mt-3 opacity-80">
          What you think you become
        </p>
        <p className="text-sm mt-4">- Buddha</p>
      </div>

      {/* Thumbnail Selector */}
      <div 
        className="absolute 
        /* Mobile: Bottom center, Horizontal row */
        bottom-8 left-1/2 -translate-x-1/2 flex flex-row gap-3
        
        /* Desktop: Right center, Vertical column */
        md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-auto md:right-10 md:flex-col md:translate-x-0"
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setActiveImg(img)}
            className={`object-cover cursor-pointer border-2 transition-all duration-300
              /* Mobile: Smaller images */
              w-12 h-12 rounded-md
              /* Desktop: Larger images */
              md:w-20 md:h-20 md:rounded-none
              ${
                activeImg === img
                  ? "border-white scale-110"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            alt="thumbnail"
          />
        ))}
      </div>
    </div>
  );
};

export default Header;