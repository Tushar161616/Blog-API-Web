import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-blue-400 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-gray-800 cursor-pointer">
          BLOG WEBSITE
        </h1>

        {/* Menu Items */}
        <ul className="flex space-x-6 text-gray-700 font-medium">
          <li className="cursor-pointer hover:text-blue-600 transition"><NavLink to="./">Home</NavLink></li>
          <li className="cursor-pointer hover:text-blue-600 transition"><NavLink to="./form">Add Blogs</NavLink></li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
