import React from "react";
import { FaFacebookF, FaTwitter, FaGooglePlusG, FaLinkedinIn } from "react-icons/fa";
import { assets } from "../assets/assets";

const OurTeam = () => {
  const team = [
    {
      name: "Miss Samantha",
      role: "Member",
      img: assets.img9,
    },
    {
      name: "David Shawn",
      role: "Member",
      img: assets.img7,
    },
    {
      name: "John Black",
      role: "Member",
      img: assets.img8,
    },
    {
      name: "Jenny Braithwate",
      role: "Member",
      img: assets.img10,
    },
  ];

  return (
    <div className="w-full bg-white py-16">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">Our Team Member</h2>
        <div className="w-12 h-[3px] bg-cyan-500 mx-auto mt-2"></div>
      </div>

      {/* Team Grid */}
      <div className="w-11/12 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {team.map((member, index) => (
          <div key={index} className="overflow-hidden cursor-pointer group">
            <div className="relative">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-[350px] object-cover"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-cyan-500/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <div className="flex gap-3 text-white text-lg">
                  <FaFacebookF className="hover:text-black cursor-pointer" />
                  <FaTwitter className="hover:text-black cursor-pointer" />
                  <FaGooglePlusG className="hover:text-black cursor-pointer" />
                  <FaLinkedinIn className="hover:text-black cursor-pointer" />
                </div>
              </div>
            </div>

            {/* Info Section */}
            <div className="bg-gray-100 text-center py-4">
              <h3 className="font-semibold text-lg">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-3 mt-10">
        <span className="w-3 h-3 bg-cyan-500 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
      </div>
    </div>
  );
};

export default OurTeam;
