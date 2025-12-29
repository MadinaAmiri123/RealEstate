import { useState, useEffect, useRef } from "react";
import { FaStar } from "react-icons/fa";

import user1 from "../assets/5.PNG";
import user2 from "../assets/9.PNG";
import user3 from "../assets/3.PNG";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  /* -------- Scroll Animation -------- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const slides = [
    [
      {
        name: "Sarah Johnson",
        role: "Homebuyer",
        image: user1,
        text: "Finding a home was never this easy! The real estate team was incredibly helpful and guided us every step of the way. Highly recommend!",
      },
      {
        name: "Ahmad Rahimi",
        role: "Seller",
        image: user2,
        text: "Sold my apartment within a week thanks to their expertise. Professional and efficient, they took care of everything seamlessly.",
      },
      {
        name: "Fatima Hakimi",
        role: "Buyer",
        image: user3,
        text: "Amazing experience! The team helped me find the perfect place quickly with a smooth and stress-free process.",
      },
    ],
    [
      {
        name: "Omid Karimi",
        role: "Seller",
        image: user2,
        text: "Very professional service. They handled my property listing perfectly and kept me informed throughout the process.",
      },
      {
        name: "Laila Azizi",
        role: "Buyer",
        image: user1,
        text: "Great support and trustworthy team. I felt confident during the entire buying journey.",
      },
      {
        name: "Hamid Noor",
        role: "Seller",
        image: user3,
        text: "Highly reliable real estate service. Everything was handled smoothly and efficiently.",
      },
    ],
    [
      {
        name: "Zahra Omari",
        role: "Buyer",
        image: user1,
        text: "Excellent experience from start to finish. The team truly cares about their clients.",
      },
      {
        name: "Farid Ahmad",
        role: "Seller",
        image: user2,
        text: "Fast, transparent, and professional. I sold my home without any hassle.",
      },
      {
        name: "Maryam Ali",
        role: "Buyer",
        image: user3,
        text: "Best real estate service I’ve experienced. Everything was clear and well organized.",
      },
    ],
  ];

  return (
    <section
      ref={sectionRef}
      className={`bg-[#FAF7F2] py-24 px-4 transition-all duration-1000 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
    >
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          What Our Clients Say
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          Real experiences from people who found their homes with us.
        </p>
      </div>

      {/* Slider */}
      <div className="relative max-w-7xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((group, i) => (
            <div
              key={i}
              className="min-w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-2"
            >
              {group.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-md min-h-[260px]"
                >
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.role}</p>

                      <div className="flex gap-1 text-[#C6A46A] mt-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} size={14} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Feedback */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-3 mt-12">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-3 h-3 rounded-full transition
                ${
                  active === i ? "bg-gray-800" : "bg-gray-300 hover:bg-gray-400"
                }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}
