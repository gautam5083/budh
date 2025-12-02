import React from "react";
import { FaPlay } from "react-icons/fa";
import { assets } from "../assets/assets";

const Welcom = () => {
  const bgimg = assets.img5;

  return (
    <div className="w-full bg-[#f1f1f1] py-10 lg:py-20 flex justify-center">
      {/* Container:
        - Mobile: Flex column to stack items
        - Desktop (lg): Block layout to allow absolute positioning
      */}
      <div className="relative w-full px-4 md:w-10/12 max-w-6xl flex flex-col lg:block group">
        
        {/* === Background Section === */}
        <div
          className="bg-cover bg-center w-full min-h-[450px] lg:h-[380px] rounded-xl relative z-0"
          style={{
            backgroundImage: `url(${bgimg})`,
          }}
        >
          {/* Overlay */}
          <div className="w-full h-full bg-black/60 rounded-xl flex items-start lg:items-center p-8 lg:p-10 text-white">
            <div className="max-w-lg lg:max-w-md w-full">
              <h2 className="text-2xl lg:text-3xl font-bold">
                Welcome to Budhaspace
              </h2>
              <p className="mt-2 text-sm opacity-80">
                Lorem ipsum doloet, consectetur adipiscing
              </p>
              <p className="mt-5 text-sm leading-relaxed text-gray-200">
                Pellentesque gravida mauris. Proin dignissim orci lectus,
                viverra elementum libero laoreet sit amet. Suspendisse potenti.
                Ut scelerisque ultricies urna ac posuere.
              </p>

              <button className="mt-6 w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-white flex justify-center items-center hover:bg-white hover:text-black transition duration-300">
                <FaPlay className="ml-1" />
              </button>
            </div>
          </div>
        </div>

        {/* === Right White Card === */}
        {/* Responsive Logic:
           - Mobile: relative position, negative top margin (to overlap vertically), full width
           - Desktop: absolute position, centered vertically, fixed width
        */}
        <div className="
            relative w-full bg-white p-6 lg:p-10 shadow-xl rounded-xl z-10
            mt-[-60px] mx-auto md:w-11/12
            lg:absolute lg:right-10 lg:top-1/2 lg:-translate-y-1/2 lg:w-[430px] lg:mt-0 lg:mx-0
        ">
          <div className="space-y-6">
            <div className="transition-transform hover:translate-x-2 duration-300 cursor-default">
              <h4 className="flex gap-3 items-center font-semibold text-lg">
                <span>⚙️</span> Dharma Chakra
              </h4>
              <p className="text-sm text-gray-500 mt-1 pl-9">
                Lorem ipsum doloet, consectetur adipiscing elit.
              </p>
            </div>

            <div className="transition-transform hover:translate-x-2 duration-300 cursor-default">
              <h4 className="flex gap-3 items-center font-semibold text-lg">
                <span>🌸</span> The Lotus
              </h4>
              <p className="text-sm text-gray-500 mt-1 pl-9">
                Lorem ipsum doloet, consectetur adipiscing elit.
              </p>
            </div>

            <div className="transition-transform hover:translate-x-2 duration-300 cursor-default">
              <h4 className="flex gap-3 items-center font-semibold text-cyan-600 text-lg">
                <span>🐚</span> Conch Shell
              </h4>
              <p className="text-sm text-gray-500 mt-1 pl-9">
                Lorem ipsum doloet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcom;