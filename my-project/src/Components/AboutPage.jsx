import heroImg from "../assets/about1.png";
import aboutImg from "../assets/about2.png";
import value1 from "../assets/aboutl1.png";
import value2 from "../assets/aboutl2.png";
import value3 from "../assets/aboutl3.png";

export default function About() {
  return (
    <main className="bg-[#FAF7F2]">
      {/* ================= HERO ================= */}
      <section className="relative h-[60vh] flex items-center">
        <img
          src={heroImg}
          alt="About AurumEstate"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-white ">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 mr-7">About Us</h1>
          <p className="max-w-xl text-gray-200">
            Helping people find the perfect place to call home.
          </p>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We are a professional real estate platform dedicated to helping
            people buy, sell, and rent properties with confidence.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our mission is to simplify the real estate journey by providing
            verified listings, expert guidance, and a user-friendly experience
            tailored to our clients’ needs.
          </p>
          <p className="text-gray-600 leading-relaxed">
            With a strong local presence and deep market knowledge, we ensure
            every client finds the right property at the right value.
          </p>
        </div>

        <img
          src={aboutImg}
          alt="Modern Living Room"
          className="rounded-2xl shadow-md"
        />
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="bg-[#F3EEE4] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-14">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {[
              {
                icon: value1,
                title: "Customer Satisfaction",
                text: "We put our clients first by understanding their needs and delivering solutions that exceed expectations.",
              },
              {
                icon: value2,
                title: "Service Quality",
                text: "We are committed to providing high-quality service with attention to detail, accuracy, and professionalism.",
              },
              {
                icon: value3,
                title: "Fast Response",
                text: "Quick communication and timely support are our priorities to ensure a smooth experience.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition"
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-14 h-14 mx-auto mb-6"
                />
                <h3 className="font-bold mb-4">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ACHIEVEMENTS + GOOGLE MAP ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Google Map */}
        <div className="w-full h-[350px] rounded-2xl overflow-hidden shadow-md">
          <iframe
            title="AurumEstate Location"
            src="https://www.google.com/maps?q=Kabul%20Afghanistan&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-2xl p-10 grid grid-cols-2 gap-8 shadow-md text-center">
          <div>
            <h3 className="text-2xl font-bold text-[#9C6B1B]">100+</h3>
            <p className="text-gray-600 text-sm">Properties Registered</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#9C6B1B]">500+</h3>
            <p className="text-gray-600 text-sm">Satisfied Customers</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#9C6B1B]">5+</h3>
            <p className="text-gray-600 text-sm">Years of Experience</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#9C6B1B]">5+</h3>
            <p className="text-gray-600 text-sm">Market Expertise</p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-white py-20 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
        <p className="text-gray-600 max-w-xl mx-auto mb-8">
          Ready to find your dream home? Contact us today and let our experts
          guide you every step of the way.
        </p>

        <button className="bg-[#C6A46A] text-white px-10 py-3 rounded-xl font-semibold hover:bg-[#b8965f] transition">
          Contact Us
        </button>
      </section>
    </main>
  );
}
