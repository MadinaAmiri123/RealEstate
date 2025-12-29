// import React from "react";
// import logo from "../assets/logo.jpg";

// export function Nav() {
//   return (
//     <header className="sticky top-0 z-50 bg-white  shadow-sm opacity-90">
//       <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
//         {/* Logo */}
//         <div className="flex items-center gap-3">
//           <img
//             src={logo}
//             alt="Aurum Estate Logo"
//             className=" rounded-full w-12 h-12"
//           />
//           <div className="leading-tight">
//             <p className="text-lg font-bold text-[#9C6B1B]">Aurum</p>
//             <p className="text-lg font-bold text-gray-900 pl-8">Estate</p>
//           </div>
//         </div>

//         {/* Menu */}
//         <ul className="hidden md:flex items-center gap-10 text-gray-800 font-medium">
//           <li className="hover:text-[#9C6B1B] cursor-pointer">Home</li>
//           <li className="hover:text-[#9C6B1B] cursor-pointer">About</li>
//           <li className="hover:text-[#9C6B1B] cursor-pointer">Contact us</li>
//         </ul>

//         {/* Login */}
//         <button className="bg-[#9C6B1B] text-white px-6 py-2 rounded-full font-semibold hover:opacity-90 transition">
//           Login
//         </button>
//       </nav>
//     </header>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm opacity-90">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo (Home) */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Aurum Estate Logo"
            className="rounded-full w-12 h-12"
          />
          <div className="leading-tight">
            <p className="text-lg font-bold text-[#9C6B1B]">Aurum</p>
            <p className="text-lg font-bold text-gray-900 pl-8">Estate</p>
          </div>
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-10 text-gray-800 font-medium">
          <li>
            <Link to="/" className="hover:text-[#9C6B1B] transition">
              Home
            </Link>
          </li>

          <li>
            <Link to="/about" className="hover:text-[#9C6B1B] transition">
              About
            </Link>
          </li>

          <li>
            <Link to="/contact" className="hover:text-[#9C6B1B] transition">
              Contact us
            </Link>
          </li>
        </ul>

        {/* Login */}
        <button className="bg-[#9C6B1B] text-white px-6 py-2 rounded-full font-semibold hover:opacity-90 transition">
          Login
        </button>
      </nav>
    </header>
  );
}
