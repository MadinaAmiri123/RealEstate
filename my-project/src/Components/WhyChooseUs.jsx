import agentImg from "../assets/man.png";

import shieldIcon from "../assets/whyus1.png";
import locationIcon from "../assets/whyus2.png";
import supportIcon from "../assets/whyus3.png";

export default function WhyChooseUs() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      {/* Title */}
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Why Choose <span className="text-[#9C6B1B]">AurumEstate</span>
        </h2>
        <p className="text-gray-500 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base">
          Trusted real estate solutions designed for modern living.
        </p>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6 items-center">
        {/* Image */}
        <div className="flex justify-center lg:justify-end lg:-mr-6">
          <img
            src={agentImg}
            alt="Real Estate Agent"
            className="w-48 sm:w-56 lg:w-full max-w-[260px]"
          />
        </div>

        {/* Cards */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Card 1 */}
          <div className="bg-white border border-[#E6D3A3] rounded-2xl p-6 sm:p-8 text-center shadow-sm hover:shadow-md transition">
            <img
              src={shieldIcon}
              alt="Trusted & Secure"
              className="w-20 h-16 sm:w-24 sm:h-16 mx-auto mb-5 sm:mb-6"
            />
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">
              Trusted & Secure
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We verify listings and protect your data for a safe and reliable
              experience.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-[#E6D3A3] rounded-2xl p-6 sm:p-8 text-center shadow-sm hover:shadow-md transition">
            <img
              src={locationIcon}
              alt="Prime Locations"
              className="w-20 h-16 sm:w-24 sm:h-16 mx-auto mb-5 sm:mb-6"
            />
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">
              Prime Locations
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Access properties in the most desirable neighborhoods and growing
              areas.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-[#E6D3A3] rounded-2xl p-6 sm:p-8 text-center shadow-sm hover:shadow-md transition">
            <img
              src={supportIcon}
              alt="24/7 Support"
              className="w-20 h-16 sm:w-24 sm:h-16 mx-auto mb-5 sm:mb-6"
            />
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">
              24/7 Support
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our team is always ready to assist you at every step of your
              journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
