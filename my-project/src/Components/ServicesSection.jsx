import { useState } from "react";

import homeIcon from "../assets/homelogo.png";
import compareIcon from "../assets/secondlogo.png";
import shieldIcon from "../assets/thirdlogo.png";
import plus from "../assets/plus.png";
import user from "../assets/user.png";
import tredingup from "../assets/tredingup.png";
import bag from "../assets/bag.png";
import light from "../assets/light.png";

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState("buy");

  const data = {
    buy: [
      {
        title: "Find homes that fit your budget",
        desc: "Explore verified properties and find homes that match your lifestyle and budget.",
        action: "Browse properties",
        icon: homeIcon,
      },
      {
        title: "Compare prices and features",
        desc: "Easily compare locations, prices, and amenities before making a decision.",
        action: "View comparisons",
        icon: compareIcon,
      },
      {
        title: "Buy with confidence",
        desc: "Get support from listing to closing with transparent and secure processes.",
        action: "Start buying",
        icon: shieldIcon,
      },
    ],

    sell: [
      {
        title: "List your property easily",
        desc: "Add your property with photos, details, and reach serious buyers quickly.",
        action: "Add property",
        icon: plus,
      },
      {
        title: "Reach more buyers",
        desc: "Your property gets maximum exposure to verified users and investors.",
        action: "View selling tips",
        icon: user,
      },
      {
        title: "Sell faster and smarter",
        desc: "Track inquiries, messages, and offers directly from your dashboard.",
        action: "Sell with AurumEstate",
        icon: tredingup,
      },
    ],

    consultant: [
      {
        title: "Expert market advice",
        desc: "Get professional insights on pricing, locations, and investment opportunities.",
        action: "Talk to a consultant",
        icon: bag,
      },
      {
        title: "Personalized guidance",
        desc: "Receive tailored advice based on your goals and budget.",
        action: "Request consultation",
        icon: user,
      },
      {
        title: "Smart investment decisions",
        desc: "Make confident real estate investments with expert support.",
        action: "Get expert help",
        icon: light,
      },
    ],
  };

  const TabButton = ({ id, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-6 py-2 rounded-full font-semibold transition border
        ${
          activeTab === id
            ? "bg-[#C6A46A] text-white border-[#C6A46A]"
            : "bg-transparent text-black border-transparent hover:text-[#9C6B1B]"
        }`}
    >
      {label}
    </button>
  );

  return (
    <section className="bg-[#F3EEE4] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10">
          Discover how <span className="text-[#9C6B1B]">AurumEstate</span> can
          help you
        </h2>

        <div className="flex items-center gap-6 mb-14">
          <TabButton id="buy" label="Buy" />
          <TabButton id="sell" label="Sell" />
          <TabButton id="consultant" label="Real Estate Consultant" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {data[activeTab].map((item, index) => (
            <div
              key={index}
              className="bg-white border border-[#C6A46A] rounded-2xl p-8 shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-bold max-w-[70%]">{item.title}</h3>
                <img src={item.icon} alt="" className="w-10 h-10" />
              </div>

              <p className="text-gray-600 mb-10">{item.desc}</p>

              <button className="font-semibold hover:text-[#9C6B1B] transition">
                {item.action}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
