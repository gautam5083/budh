import React from "react";
import { FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { assets } from "../assets/assets";

const Feature = () => {
  const events = [
    {
      title: "Nam Sagittis Pharetra vi",
      img: assets.img5,
      date: "05 May, 05:00pm to 09:00pm",
      place: "Beijing, China",
    },
    {
      title: "Sagittis Pharetra Monk",
     img: assets.img2,
      date: "05 May, 05:00pm to 09:00pm",
      place: "Beijing, China",
    },
    {
      title: "Sagittis Pharetra Monk",
      img: assets.img6,
      date: "05 May, 05:00pm to 09:00pm",
      place: "Beijing, China",
    },
  ];

  return (
    <div className="w-full py-16 bg-white">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Feature New & Events</h2>
        <div className="w-12 h-[3px] bg-cyan-500 mx-auto mt-2"></div>
      </div>

      {/* Events Cards */}
      <div className="w-11/12 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {events.map((item, i) => (
          <div key={i} className="bg-white rounded-lg shadow-md text-center">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-52 object-cover rounded-t-lg"
            />

            <div className="p-5">
              <h3 className="text-lg font-semibold hover:text-cyan-500 cursor-pointer">
                {item.title}
              </h3>

              {/* Date & Location */}
              <div className="flex justify-center gap-6 mt-2 text-gray-600 text-sm">
                <p className="flex items-center gap-2">
                  <FaClock className="text-cyan-500" />
                  {item.date}
                </p>
                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-cyan-500" />
                  {item.place}
                </p>
              </div>

              <p className="text-gray-500 mt-5 text-sm">
                Vivamus vestibulum nisi sit amet tincidunt fringilla. Nam sagittis pharetra lorem.
              </p>

              <button className="mt-6 bg-black hover:bg-cyan-500 text-white px-6 py-2 rounded-lg transition">
                See More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Dots Pagination */}
      <div className="flex justify-center gap-3 mt-10">
      

        <span  className="w-3 h-3 bg-cyan-500 rounded-full"></span>
      

      <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
      </div>
    </div>
  );
};

export default Feature;
