// import { useState, useRef, useEffect } from "react";
// import { Heart } from "lucide-react";

// /* ------------------ Tabs ------------------ */
// const tabs = [
//   "Kart-e-char",
//   "Kart-e-3",
//   "Makrorayan",
//   "Shahr-e-naw",
//   "Khair Khana",
//   "Bagh-e reis",
// ];

// /* ------------------ Data Generator ------------------ */
// const generateProperties = (area, image) =>
//   Array.from({ length: 10 }, (_, i) => ({
//     id: `${area}-${i}`,
//     price: `$${80_000 + i * 1500}`,
//     title: `Modern Apartment ${i + 1}`,
//     location: `Kabul, ${area}`,
//     beds: 2 + (i % 3),
//     baths: 1 + (i % 2),
//     size: `${110 + i * 3}m²`,
//     image,
//   }));

// const propertiesData = {
//   "Kart-e-char": generateProperties("Kart-e-Char", "/src/assets/p1.jpg"),
//   "Kart-e-3": generateProperties("Kart-e-3", "/src/assets/p2.jpg"),
//   Makrorayan: generateProperties("Makrorayan", "/src/assets/p3.jpg"),
//   "Shahr-e-naw": generateProperties("Shahr-e-naw", "/src/assets/p1.jpg"),
//   "Khair Khana": generateProperties("Khair Khana", "/src/assets/p2.jpg"),
//   "Bagh-e reis": generateProperties("Bagh-e reis", "/src/assets/p3.jpg"),
// };

// export default function FeaturedProperties() {
//   const [activeTab, setActiveTab] = useState("Kart-e-char");
//   const [favorites, setFavorites] = useState({});
//   const sliderRef = useRef(null);
//   const animationRef = useRef(null);

//   // Drag states
//   const isDragging = useRef(false);
//   const startX = useRef(0);
//   const scrollLeft = useRef(0);

//   /* ------------------ Favorite ------------------ */
//   const toggleFavorite = (id) => {
//     setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
//   };

//   /* ------------------ Smooth Infinite Auto Scroll ------------------ */
//   useEffect(() => {
//     const slider = sliderRef.current;
//     if (!slider) return;

//     const speed = 0.35; // کمتر = نرم‌تر

//     const animate = () => {
//       if (!isDragging.current) {
//         slider.scrollLeft += speed;
//       }

//       // Loop بدون مکث
//       if (slider.scrollLeft >= slider.scrollWidth / 2) {
//         slider.scrollLeft = 0;
//       }

//       animationRef.current = requestAnimationFrame(animate);
//     };

//     animationRef.current = requestAnimationFrame(animate);

//     return () => cancelAnimationFrame(animationRef.current);
//   }, [activeTab]);

//   /* ------------------ Mouse Drag ------------------ */
//   const handleMouseDown = (e) => {
//     isDragging.current = true;
//     startX.current = e.pageX - sliderRef.current.offsetLeft;
//     scrollLeft.current = sliderRef.current.scrollLeft;
//   };

//   const handleMouseUp = () => {
//     isDragging.current = false;
//   };

//   const handleMouseLeave = () => {
//     isDragging.current = false;
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging.current) return;
//     e.preventDefault();
//     const x = e.pageX - sliderRef.current.offsetLeft;
//     const walk = (x - startX.current) * 1.2;
//     sliderRef.current.scrollLeft = scrollLeft.current - walk;
//   };

//   /* ------------------ Touch Drag (Mobile) ------------------ */
//   const handleTouchStart = (e) => {
//     isDragging.current = true;
//     startX.current = e.touches[0].pageX;
//     scrollLeft.current = sliderRef.current.scrollLeft;
//   };

//   const handleTouchMove = (e) => {
//     if (!isDragging.current) return;
//     const x = e.touches[0].pageX;
//     const walk = (x - startX.current) * 1.2;
//     sliderRef.current.scrollLeft = scrollLeft.current - walk;
//   };

//   const handleTouchEnd = () => {
//     isDragging.current = false;
//   };

//   const data = propertiesData[activeTab];

//   return (
//     <section className="max-w-7xl mx-auto px-4 py-16">
//       {/* Title */}
//       <div className="text-center mb-10">
//         <h2 className="text-3xl font-bold">Handpicked Homes for You</h2>
//         <p className="text-gray-500 mt-2">
//           Carefully selected properties tailored to your lifestyle.
//         </p>
//       </div>

//       {/* Tabs */}
//       <div className="flex flex-wrap justify-center gap-3 mb-12">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => {
//               setActiveTab(tab);
//               if (sliderRef.current) sliderRef.current.scrollLeft = 0;
//             }}
//             className={`px-5 py-2 rounded-full border transition
//               ${
//                 activeTab === tab
//                   ? "bg-[#C6A46A] text-white border-[#C6A46A]"
//                   : "bg-white border-gray-300 hover:border-[#C6A46A]"
//               }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Slider */}
//       <div
//         ref={sliderRef}
//         className="flex gap-6 overflow-x-hidden cursor-grab active:cursor-grabbing"
//         onMouseDown={handleMouseDown}
//         onMouseUp={handleMouseUp}
//         onMouseLeave={handleMouseLeave}
//         onMouseMove={handleMouseMove}
//         onTouchStart={handleTouchStart}
//         onTouchMove={handleTouchMove}
//         onTouchEnd={handleTouchEnd}
//       >
//         {[...data, ...data].map((item, index) => (
//           <div
//             key={`${item.id}-${index}`}
//             className="min-w-[300px] bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
//           >
//             {/* Image */}
//             <div className="relative">
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="w-full h-56 object-cover"
//               />
//               <button
//                 onClick={() => toggleFavorite(item.id)}
//                 className="absolute top-4 right-4 bg-white p-2 rounded-full shadow"
//               >
//                 <Heart
//                   size={20}
//                   className={
//                     favorites[item.id]
//                       ? "fill-red-500 text-red-500"
//                       : "text-gray-600"
//                   }
//                 />
//               </button>
//             </div>

//             {/* Content */}
//             <div className="p-5">
//               <p className="text-xl font-bold mb-1">{item.price}</p>
//               <h3 className="font-semibold text-lg">{item.title}</h3>
//               <p className="text-gray-500 text-sm">{item.location}</p>

//               <div className="flex gap-4 text-sm text-gray-600 mt-3">
//                 <span>🛏 {item.beds}</span>
//                 <span>🛁 {item.baths}</span>
//                 <span>📐 {item.size}</span>
//               </div>

//               <button className="mt-5 w-full bg-[#9C6B1B] text-white py-3 rounded-lg font-semibold hover:bg-[#855a14] transition">
//                 View Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

import { useState, useRef, useEffect } from "react";
import { Heart } from "lucide-react";

/* ------------------ Images (Local) ------------------ */
import p1 from "../assets/image1.png";
import p2 from "../assets/imag2.png";
import p3 from "../assets/imag3.png";

/* ------------------ Icons (Local) ------------------ */
import bedIcon from "../assets/bedicon.png";
import bathIcon from "../assets/bathicon.png";
import sizeIcon from "../assets/sizeicon.png";

/* ------------------ Tabs ------------------ */
const tabs = [
  "Kart-e-char",
  "Kart-e-3",
  "Makrorayan",
  "Shahr-e-naw",
  "Khair Khana",
  "Bagh-e reis",
];

/* ------------------ Data Generator ------------------ */
const generateProperties = (area, image) =>
  Array.from({ length: 10 }, (_, i) => ({
    id: `${area}-${i}`,
    price: `$${80_000 + i * 1500}`,
    title: `Modern Apartment ${i + 1}`,
    location: `Kabul, ${area}`,
    beds: 2 + (i % 3),
    baths: 1 + (i % 2),
    size: `${110 + i * 3}m²`,
    image,
  }));

const propertiesData = {
  "Kart-e-char": generateProperties("Kart-e-Char", p1),
  "Kart-e-3": generateProperties("Kart-e-3", p2),
  Makrorayan: generateProperties("Makrorayan", p3),
  "Shahr-e-naw": generateProperties("Shahr-e-naw", p1),
  "Khair Khana": generateProperties("Khair Khana", p2),
  "Bagh-e reis": generateProperties("Bagh-e reis", p3),
};

export default function FeaturedProperties() {
  const [activeTab, setActiveTab] = useState("Kart-e-char");
  const [favorites, setFavorites] = useState({});
  const sliderRef = useRef(null);
  const animationRef = useRef(null);

  /* ------------------ Drag States ------------------ */
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  /* ------------------ Favorite ------------------ */
  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  /* ------------------ Smooth Infinite Auto Scroll ------------------ */
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const speed = 0.35;

    const animate = () => {
      if (!isDragging.current) {
        slider.scrollLeft += speed;
      }

      if (slider.scrollLeft >= slider.scrollWidth / 2) {
        slider.scrollLeft = 0;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [activeTab]);

  /* ------------------ Mouse Drag ------------------ */
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - sliderRef.current.offsetLeft;
    scrollLeft.current = sliderRef.current.scrollLeft;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.2;
    sliderRef.current.scrollLeft = scrollLeft.current - walk;
  };

  /* ------------------ Touch Drag (Mobile) ------------------ */
  const handleTouchStart = (e) => {
    isDragging.current = true;
    startX.current = e.touches[0].pageX;
    scrollLeft.current = sliderRef.current.scrollLeft;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    const x = e.touches[0].pageX;
    const walk = (x - startX.current) * 1.2;
    sliderRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const data = propertiesData[activeTab];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">Handpicked Homes for You</h2>
        <p className="text-gray-500 mt-2">
          Carefully selected properties tailored to your lifestyle.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              if (sliderRef.current) sliderRef.current.scrollLeft = 0;
            }}
            className={`px-5 py-2 rounded-full border transition
              ${
                activeTab === tab
                  ? "bg-[#C6A46A] text-white border-[#C6A46A]"
                  : "bg-white border-gray-300 hover:border-[#C6A46A]"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="flex gap-6 overflow-x-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {[...data, ...data].map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="min-w-[300px] bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover"
              />
              <button
                onClick={() => toggleFavorite(item.id)}
                className="absolute top-4 right-4 bg-white p-2 rounded-full shadow"
              >
                <Heart
                  size={20}
                  className={
                    favorites[item.id]
                      ? "fill-red-500 text-red-500"
                      : "text-gray-600"
                  }
                />
              </button>
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-xl font-bold mb-1">{item.price}</p>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.location}</p>

              <div className="flex gap-4 text-sm text-gray-600 mt-3 items-center">
                <span className="flex items-center gap-1">
                  <img src={bedIcon} className="w-4 h-4" />
                  {item.beds}
                </span>

                <span className="flex items-center gap-1">
                  <img src={bathIcon} className="w-4 h-4" />
                  {item.baths}
                </span>

                <span className="flex items-center gap-1">
                  <img src={sizeIcon} className="w-4 h-4" />
                  {item.size}
                </span>
              </div>

              <button className="mt-5 w-full bg-[#9C6B1B] text-white py-3 rounded-lg font-semibold hover:bg-[#855a14] transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
