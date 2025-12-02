import React from "react";

const AddBox = () => {
  const brands = [
    "https://dummyimage.com/250x120/ffffff/000000&text=Bronxs",
    "https://dummyimage.com/250x120/ffffff/000000&text=Sparonio",
    "https://dummyimage.com/250x120/ffffff/00bcd4&text=New+Experience",
    "https://dummyimage.com/250x120/ffffff/000000&text=Bronxs",
  ];

  return (
    <div className="w-full bg-[#efefef] py-12">
      <div className="w-11/12 max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
        {brands.map((logo, i) => (
          <div
            key={i}
            className="bg-white shadow-sm rounded-md flex justify-center items-center p-6 hover:scale-105 transition cursor-pointer"
          >
            <img src={logo} alt="brand" className="w-40 opacity-80 hover:opacity-100 transition" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddBox;
