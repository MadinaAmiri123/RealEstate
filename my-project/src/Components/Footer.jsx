import logo from "../assets/logo.jpg";

import whatsapp from "../assets/whatsapp.png";
import twitter from "../assets/tiweter.png";
import instagram from "../assets/insta.png";
import tiktok from "../assets/tiktok.png";

import phone from "../assets/phonee.png";
import mail from "../assets/email.png";
import location from "../assets/location.png";

const Footer = () => {
  return (
    <footer className="bg-[#e9e2d7] text-[#6b4a1f]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-3 mb-4 ">
              <img
                src={logo}
                alt="AurumEstate Logo"
                className="w-12 h-12 rounded-full object-cover "
              />
              <h2 className="text-xl font-semibold text-[#8a5a18] text-bold pb-7">
                Aurum <span className="text-black">Estate</span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#7a6a55]">
              Helping you find the property of your dreams. Tailored and
              seamless real estate experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-black pl-20">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm pl-20">
              <li className="hover:text-[#8a5a18] cursor-pointer">Home</li>
              <li className="hover:text-[#8a5a18] cursor-pointer">About</li>
              <li className="hover:text-[#8a5a18] cursor-pointer">
                Properties
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-black">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <img src={phone} alt="phone" className="w-4 h-4" />
                <span>+93 705 18 18 18</span>
              </li>
              <li className="flex items-center gap-3">
                <img src={mail} alt="email" className="w-4 h-4" />
                <span>info@estate.com</span>
              </li>
              <li className="flex items-center gap-3">
                <img src={location} alt="location" className="w-4 h-4" />
                <span>123 Main Street, Kabul, Afghanistan</span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-black">Follow Us</h3>

            <div className="flex gap-3">
              <a
                href="https://wa.me/93705181818"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#9c6a1b] hover:bg-[#7a4f12] transition cursor-pointer"
              >
                <img src={whatsapp} alt="WhatsApp" className="w-5 h-5" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#9c6a1b] hover:bg-[#7a4f12] transition cursor-pointer"
              >
                <img src={twitter} alt="Twitter" className="w-5 h-5" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#9c6a1b] hover:bg-[#7a4f12] transition cursor-pointer"
              >
                <img src={instagram} alt="Instagram" className="w-5 h-5" />
              </a>

              <a
                href="https://www.tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#9c6a1b] hover:bg-[#7a4f12] transition cursor-pointer"
              >
                <img src={tiktok} alt="TikTok" className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#d3c7b7] text-center py-4 text-sm text-[#7a6a55]">
        © 2024 Your Real Estate. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
