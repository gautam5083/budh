import React, { useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import { assets } from "../assets/assets";

const Meditation = () => {
  const playlist = [
    "Calm Down - Anything",
    "Calm Down - Soul",
    "Calm Down - Mind",
    "Calm Down - Place",
    "Calm Down - Peace",
    "Calm Down - Peace",
    "Calm Down - Peace",
    "Calm Down - Peace",
  ];

  const [active, setActive] = useState(3);

  return (
    <div
      // Added 'bg-fixed' here
      className="w-full py-16 bg-cover bg-center bg-fixed relative"
      style={{
        backgroundImage: `url(${assets.budh1})`,
      }}
    >
      {/* Optional: Add an overlay to make text readable if the image is bright */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="w-full h-full py-16 relative z-10">
        <div className="w-11/12 max-w-7xl mx-auto flex flex-col md:flex-row gap-10">
          {/* LEFT PLAYLIST */}
          <div className="w-full md:w-1/3 bg-cyan-600/90 text-white p-6 rounded-lg backdrop-blur-sm">
            <h2 className="text-2xl font-bold mb-5">Meditation Playlist</h2>

            <ul className="space-y-3">
              {playlist.map((item, i) => (
                <li
                  key={i}
                  onClick={() => setActive(i)}
                  className={`cursor-pointer py-2 px-3 rounded flex items-center gap-3 ${
                    active === i ? "bg-black/40" : "hover:bg-black/20"
                  }`}
                >
                  ☰ <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT AUDIO SECTION */}
          <div className="w-full md:w-2/3 text-white">
            <h2 className="text-3xl font-bold mb-6">Meditation & Music</h2>

            {[1, 2].map((data, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row gap-5 items-center bg-white/20 backdrop-blur-md p-4 rounded-lg mb-6 border border-white/10"
              >
                <img
                  src={assets.img6}
                  alt=""
                  className="rounded-lg w-40 h-28 object-cover"
                />

                <div className="flex-1 text-white">
                  <h3 className="text-lg font-semibold">Take me away</h3>
                  <p className="text-sm opacity-80">Meditation</p>

                  {/* Fake audio bar */}
                  <div className="w-full h-1 bg-gray-400 rounded mt-3 mb-2">
                    <div className="w-1/2 h-full bg-cyan-400 rounded"></div>
                  </div>

                  <div className="flex justify-between text-xs opacity-90">
                    <span>02:21</span>
                    <span>04:00</span>
                  </div>
                </div>

                <button className="text-xl border border-white rounded-full p-3 hover:bg-white hover:text-black transition">
                  <FaPlay />
                </button>
              </div>
            ))}

            {/* Bottom Navigation */}
            <div className="flex justify-center gap-10 mt-6">
              <button className="flex items-center gap-2 hover:text-cyan-400 font-semibold">
                ◀ Prev
              </button>
              <button className="flex items-center gap-2 hover:text-cyan-400 font-semibold">
                Next ▶
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Meditation;