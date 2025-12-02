import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaLinkedinIn,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

const Member = () => {
  // UPDATED: Replaced broken source.unsplash.com links with working picsum.photos links.
  // Added ?random=xx to ensure different images load for different people.
  const testimonials = [
    {
      name: "John Ben",
      text: "Aenean a elit dictum, porta nulla eget, sollicitudin ipsum. Vivamus dictum turpis scelerisque justo ornare.",
      people: [
        "https://picsum.photos/100/100?random=1",
        "https://picsum.photos/100/100?random=2",
        "https://picsum.photos/100/100?random=3",
        "https://picsum.photos/100/100?random=4",
        "https://picsum.photos/100/100?random=5",
      ],
    },
    {
      name: "David Shawn",
      text: "Cras convallis lorem nec quam semper, non accumsan magna lobortis. Vivamus euismod nisi laoreet.",
      people: [
        "https://picsum.photos/100/100?random=6",
        "https://picsum.photos/100/100?random=7",
        "https://picsum.photos/100/100?random=8",
        "https://picsum.photos/100/100?random=9",
        "https://picsum.photos/100/100?random=10",
      ],
    },
  ];

  // UPDATED: Replaced the broken background image with a working static image URL.
  const backgroundImgUrl =
    "https://images.pexels.com/photos/208208/pexels-photo-208208.jpeg?auto=compress&cs=tinysrgb&w=1600";

  return (
    <div
      className="w-full py-16 bg-cover bg-center"
     
    >
      <div className="bg-cyan-700/85 py-16 px-4">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{ delay: 4000 }}
          loop
          className="max-w-5xl mx-auto text-center text-white"
        >
          {testimonials.map((item, i) => (
            <SwiperSlide key={i}>
              {/* Avatar Row */}
              <div className="flex justify-center gap-5 mb-6">
                {item.people.map((img, index) => (
                  <img
                    key={index} // Changed key to index since img URLs might repeat in a real scenario
                    src={img}
                    alt="person"
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                ))}
              </div>

              {/* Social Icons */}
              <div className="flex justify-center gap-4 text-xl mb-6">
                <FaFacebookF className="hover:text-black cursor-pointer transition-colors" />
                <FaTwitter className="hover:text-black cursor-pointer transition-colors" />
                <FaGooglePlusG className="hover:text-black cursor-pointer transition-colors" />
                <FaLinkedinIn className="hover:text-black cursor-pointer transition-colors" />
              </div>

              {/* Text */}
              <p className="max-w-3xl mx-auto text-lg opacity-90 mb-4 leading-relaxed">
                {item.text}
              </p>

              <h3 className="font-bold text-xl">- {item.name}</h3>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Member;