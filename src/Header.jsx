import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="shadow-lg bg-white sticky top-0 z-50">
      <nav className="container-custom flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-purple-700 tracking-wide">
          My<span className="text-gray-800">Website</span>
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 text-gray-700 font-medium">
          {["Home", "About", "Services", "Contact"].map((item) =>
            item === "Contact" ? (
              <a
                key={item}
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-purple-600 transition"
              >
                {item}
              </a>
            ) : (
              <NavLink
                key={item}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `hover:text-purple-600 transition ${
                    isActive ? "text-purple-700 font-semibold" : ""
                  }`
                }
              >
                {item}
              </NavLink>
            )
          )}
        </div>

        {/* Desktop Button */}
        <button className="hidden md:block cursor-pointer bg-purple-700 text-white px-4 py-2 rounded-xl hover:bg-purple-800 transition">
          Get Started
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-purple-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-inner">
          <div className="flex flex-col items-center gap-4 py-4 text-gray-700 font-medium">
            {["Home", "About", "Services", "Contact"].map((item) =>
              item === "Contact" ? (
                <a
                  key={item}
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-purple-600 transition"
                >
                  {item}
                </a>
              ) : (
                <NavLink
                  key={item}
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `hover:text-purple-600 transition ${
                      isActive ? "text-purple-700 font-semibold" : ""
                    }`
                  }
                >
                  {item}
                </NavLink>
              )
            )}
            <button className="bg-purple-700 cursor-pointer text-white px-4 py-2 rounded-xl hover:bg-purple-800 transition">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
