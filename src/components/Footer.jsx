import React from 'react'
const Footer = () => {
  return (
    <footer id='contact' className="bg-gray-900 text-gray-300 py-8  mt-[60vh]">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 1️⃣ Logo / About section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            My<span className="text-purple-500">Website</span>
          </h2>
          <p className="text-sm">
            Biz foydalanuvchilarga eng so‘nggi yangiliklar va foydali ma’lumotlarni taqdim etamiz. 
            Har doim sifat va ishonchlilik bizning ustuvorligimiz.
          </p>
        </div>

        {/* 2️⃣ Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-purple-400 transition">Home</a>
            </li>
            <li>
              <a href="/about" className="hover:text-purple-400 transition">About</a>
            </li>
            <li>
              <a href="/services" className="hover:text-purple-400 transition">Services</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-purple-400 transition">Contact</a>
            </li>
          </ul>
        </div>

        {/* 3️⃣ Contact / Socials */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Contact Us</h3>
          <p>Email: <a href="mailto:info@mywebsite.com" className="hover:text-purple-400">info@mywebsite.com</a></p>
          <p>Phone: +998 90 123 45 67</p>
          <div className="flex gap-4 mt-3">
            <a href="#" className="hover:text-purple-400"><i className="fa-brands fa-telegram"></i></a>
            <a href="#" className="hover:text-purple-400"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="hover:text-purple-400"><i className="fa-brands fa-facebook"></i></a>
          </div>
        </div>
      </div>

      {/* 4️⃣ Bottom line */}
      <div className="border-t border-gray-700 mt-6 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
