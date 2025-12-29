import React from "react";
import heroImg from "../assets/apartmenthero.jpg";

export function Hero() {
  return (
    <section className="relative w-full h-[calc(100vh-80px)]">
      {/* Background Image */}
      <img
        src={heroImg}
        alt="Modern Apartments"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6">
        <div className="max-w-xl text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-snug">
            Find Your Perfect Home with
            <span className="block mt-2">
              <span className="text-[#9C6B1B]">Aurum</span>
              <span className="text-white">Estate</span>
            </span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-gray-200">
            Discover premium apartments, smart investments, and trusted real
            estate services all in one place.
          </p>

          <button className="mt-8 bg-white text-[#9C6B1B] px-8 py-3 rounded-xl font-semibold shadow hover:bg-gray-100 transition">
            Browse Listings
          </button>
        </div>
      </div>
    </section>
  );
}
