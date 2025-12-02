import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Calendar,
  Menu,
  X,
  Leaf, // For the Budhspace logo
  Facebook,
  Twitter,
  Linkedin,
  Pin, // Changed from Pinterest (which caused an error) to Pin
  Instagram,
  ChevronDown,
} from 'lucide-react';

// Custom component to represent the Budhspace logo/title area
const Brand = () => (
  <div className="flex items-center space-x-2">
    <div className="p-3 rounded-full bg-white text-cyan-600 shadow-md">
      <Leaf className="w-6 h-6" />
    </div>
    <div className="flex flex-col text-white">
      <h1 className="text-xl font-extrabold tracking-widest leading-none">BUDHSPACE</h1>
      <p className="text-[10px] tracking-widest opacity-80 mt-[-2px] hidden sm:block">
        THEME FOR BUDDHISM
      </p>
    </div>
  </div>
);

// Navigation links configuration
const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'About us', href: '#' },
  { name: 'Events', href: '#' },
  { name: 'Blog', href: '#' },
  { name: 'Gallery', href: '#' },
  { name: 'Team', href: '#' },
  { name: 'Pages', href: '#', hasDropdown: true },
  { name: 'Contact', href: '#' },
];

 const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Top Bar Content
  const TopBar = () => (
    <div className="bg-cyan-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Left Section: Logo */}
        <div className="flex-shrink-0">
          <Brand />
        </div>

        {/* Center Section: Quote (Hidden on small screens) */}
        <div className="hidden lg:flex flex-grow justify-center px-8">
          <blockquote className="text-white text-center italic text-sm max-w-md">
            &ldquo;Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.&rdquo;
            <footer className="text-xs mt-1 block">- Buddha</footer>
          </blockquote>
        </div>

        {/* Right Section: Search & Icons */}
        <div className="flex items-center space-x-3">
          {/* Search Input Group */}
          <div className="relative flex items-center bg-white rounded-lg overflow-hidden h-10">
            <input
              type="text"
              placeholder="Search"
              className="py-2 pl-4 pr-1 focus:outline-none text-gray-700 w-24 md:w-36 text-sm"
            />
            <button className="h-full px-3 bg-gray-100 hover:bg-gray-200 transition text-gray-500">
              <Search className="w-5 h-5" />
            </button>
          </div>
          
          {/* Action Icons */}
          <button className="p-2 ml-1 rounded-lg hover:bg-cyan-700 transition hidden md:block">
            <Calendar className="w-6 h-6 text-white" />
          </button>
          <button className="p-2 rounded-lg hover:bg-cyan-700 transition">
            <ShoppingCart className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );

  // Bottom Bar Content (Main Menu & Social Links)
  const BottomBar = () => (
    <div className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-cyan-600 font-medium text-sm py-2 transition duration-150 flex items-center group relative"
            >
              {link.name}
              {link.hasDropdown && <ChevronDown className="w-3 h-3 ml-1 transition-transform group-hover:rotate-180" />}
              {/* Simple Dropdown Placeholder */}
              {link.hasDropdown && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-white border border-gray-100 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity z-10">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Subpage 1</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Subpage 2</a>
                </div>
              )}
            </a>
          ))}
        </nav>

        {/* Hamburger Menu Button (Mobile) */}
        <button
          className="lg:hidden p-2 rounded-full text-gray-700 hover:bg-gray-100 transition"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Right Section: Social Icons */}
        <div className="bg-gray-100 p-2 rounded-lg flex items-center space-x-3 text-gray-600">
          <a href="#" aria-label="Facebook" className="hover:text-cyan-600 transition"><Facebook className="w-5 h-5" /></a>
          <a href="#" aria-label="Twitter" className="hover:text-cyan-600 transition"><Twitter className="w-5 h-5" /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-cyan-600 transition hidden sm:block"><Linkedin className="w-5 h-5" /></a>
          <a href="#" aria-label="Pinterest" className="hover:text-cyan-600 transition hidden sm:block"><Pin className="w-5 h-5" /></a> {/* Used Pin instead of Pinterest */}
          <a href="#" aria-label="Instagram" className="hover:text-cyan-600 transition"><Instagram className="w-5 h-5" /></a>
        </div>
      </div>

      {/* Mobile Menu (Conditionally Rendered) */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-white border-t border-gray-100`}
      >
        <nav className="px-4 pt-2 pb-4 space-y-1 sm:px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-cyan-600"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
  
  return (
    <header className="fixed top-0 left-0 w-full z-20">
      <TopBar />
      <BottomBar />
    </header>
  );
};



export default Navbar