import React from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaTwitter } from "react-icons/fa";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div
      className="w-full bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://source.unsplash.com/1600x800/?buddha,temple,night')",
      }}
    >
      <div className="bg-black/80 w-full h-full py-16">
        <div className="w-11/12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* About Address */}
          <div>
            <h3 className="text-xl font-bold mb-4">About Address</h3>
            <p className="text-sm opacity-80 mb-5">
              Lorem ipsum dolor sit sectet uradipiscing elit ut vestibulum.
            </p>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-cyan-500" /> Info@example.com
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-cyan-500" /> Standford Road, City Name
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-cyan-500" /> +123456789
              </li>
            </ul>
          </div>

          {/* Latest News */}
          <div>
            <h3 className="text-xl font-bold mb-4">Latest News</h3>

            <div className="flex gap-4 mb-5">
              <img
                src={assets.budh3}
                alt=""
                className="rounded-sm w-14 h-14 object-cover"
              />
              <div className="text-sm">
                <p>Dolor sit secet urapiscip elit ut vestibulum</p>
                <span className="text-gray-400">March 12 / 2017</span>
              </div>
            </div>

            <div className="flex gap-4">
              <img
                src={assets.budh4}
                alt=""
                className="rounded-sm w-14 h-14 object-cover"
              />
              <div className="text-sm">
                <p>Dolor sit secet urapiscip elit ut vestibulum</p>
                <span className="text-gray-400">March 12 / 2017</span>
              </div>
            </div>
          </div>

          {/* Twitter Feed */}
          <div>
            <h3 className="text-xl font-bold mb-4">Twitter Feed</h3>

            <div className="flex gap-3 text-sm mb-5">
              <FaTwitter className="text-cyan-500 mt-1" />
              <div>
                <p>
                  <span className="text-cyan-400">KodeForest</span> 1 day ago <br />
                  Our New WordPress Theme "Bud-hspace" for...
                </p>
              </div>
            </div>

            <div className="flex gap-3 text-sm">
              <FaTwitter className="text-cyan-500 mt-1" />
              <div>
                <p>
                  <span className="text-cyan-400">KodeForest</span> 1 day ago <br />
                  Our New WordPress Theme "Bud-hspace" for...
                </p>
              </div>
            </div>
          </div>

          {/* Flickr Photos */}
          <div>
           <h3 className="text-xl font-bold mb-4">Flickr Photo</h3>
<div className="grid grid-cols-3 gap-2">
  {[
   assets.img1,
    "https://images.pexels.com/photos/460370/pexels-photo-460370.jpeg?auto=compress&cs=tinysrgb&w=150",
    "https://images.pexels.com/photos/208208/pexels-photo-208208.jpeg?auto=compress&cs=tinysrgb&w=150",
    assets.img2,
    "https://images.pexels.com/photos/356353/pexels-photo-356353.jpeg?auto=compress&cs=tinysrgb&w=150",
    "https://images.pexels.com/photos/259772/pexels-photo-259772.jpeg?auto=compress&cs=tinysrgb&w=150"
  ].map((imgUrl, index) => (
    <img
      key={index}
      src={imgUrl}
      className="w-full h-20 object-cover rounded-sm cursor-pointer hover:opacity-80 transition-opacity"
      alt="Buddha Gallery"
    />
  ))}
</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-sm py-3 bg-black/80 border-t border-gray-600">
        © All Rights Reserved To KodeForest
      </div>
    </div>
  );
};

export default Footer;
