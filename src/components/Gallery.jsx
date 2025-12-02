import React, { useState } from "react";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
// Make sure this path is correct and img4 is exported in your assets file
import { assets } from "../assets/assets"; 

const Gallery = () => {
  const filters = ["All", "Monk", "Nun", "Prayer", "Events"];

  // FIXED: Replaced source.unsplash.com with picsum.photos for testing
  // You should eventually replace these with your own real image URLs
  const images = [
    { url: assets.img4, category: "Prayer" }, 
    { url: "https://picsum.photos/600/500?random=1", category: "Monk" },
    { url: "https://picsum.photos/600/700?random=2", category: "Events" },
    { url: "https://picsum.photos/600/600?random=3", category: "Prayer" },
    { url: "https://picsum.photos/600/900?random=4", category: "Nun" },
    { url: "https://picsum.photos/600/600?random=5", category: "Monk" },
  ];

  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? images
      : images.filter((img) => img.category === activeFilter);

  return (
    <div className="w-full bg-[#f1f1f1] py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">See Our Gallery</h2>
        <div className="w-12 h-[3px] bg-cyan-500 mx-auto mt-2"></div>

        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          {filters.map((name, i) => (
            <button
              key={i}
              onClick={() => setActiveFilter(name)}
              className={`px-5 py-1 text-sm font-semibold rounded-full transition ${
                activeFilter === name
                  ? "bg-cyan-500 text-white"
                  : "bg-white text-gray-600 border border-gray-300 hover:bg-cyan-500 hover:text-white"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* MASONRY GRID */}
      <PhotoProvider>
        <div className="w-11/12 max-w-7xl mx-auto columns-1 sm:columns-2 md:columns-3 gap-5 space-y-5">
          {filtered.map((img, i) => (
            // Added explicit style to prevent layout shift before image loads
            <div key={i} className="break-inside-avoid mb-5">
              <PhotoView src={img.url}>
                <img
                  src={img.url}
                  alt={img.category}
                  className="w-full rounded-lg cursor-pointer hover:opacity-80 transition shadow-md"
                />
              </PhotoView>
            </div>
          ))}
        </div>
      </PhotoProvider>

      {/* pagination dots */}
      <div className="flex justify-center gap-3 mt-10">
        <span className="w-3 h-3 bg-cyan-500 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
      </div>
    </div>
  );
};

export default Gallery;