import React, { useEffect, useState } from "react";
import { FaSearch, FaTimes, FaBars } from "react-icons/fa";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 text-white transition-all duration-500 ${
        scrolled
          ? "bg-[#1a2141] shadow-lg py-3"
          : "bg-transparent py-6 md:bg-transparent bg-[#1a2141]"
      }`}
    >
      <div className="flex flex-col items-center font-luxury">

        {/* TOP ROW */}
        <div className="w-full flex items-center justify-between px-6 md:justify-center relative">

          {/* LEFT TEXT (mobile only) */}
          <div className="md:hidden text-sm text-yellow-400">
            Select Item
          </div>

          {/* LOGO */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 transition-all duration-500 
            w-20 md:static md:translate-x-0 ${
              scrolled ? "md:w-16" : "md:w-56"
            }`}
          >
            <img
              src="/logo.jpeg"
              alt="logo"
              className="w-full object-contain"
            />
          </div>

          {/* RIGHT MENU ICON */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* SEARCH MODE */}
        {searchOpen ? (
          <div className="flex items-center gap-4 mt-4 w-full max-w-xl px-4 animate-fadeIn">
            <input
              type="text"
              placeholder="Search..."
              autoFocus
              className="flex-1 bg-white/20 px-4 py-2 outline-none placeholder-gray-300 backdrop-blur-md border border-white/30"
            />
            <button onClick={() => setSearchOpen(false)}>
              <FaTimes size={20} />
            </button>
          </div>
        ) : (
          <>
            {/* DESKTOP MENU */}
            <ul className="hidden md:flex gap-8 mt-4 text-sm tracking-wide text-yellow-400">
            <li onClick={() => scrollToSection("home")} className="hover:text-white cursor-pointer">
  Home
</li>

<li onClick={() => scrollToSection("services")} className="hover:text-white cursor-pointer">
  Know Us
</li>

<li onClick={() => scrollToSection("services")} className="hover:text-white cursor-pointer">
  Services
</li>

<li onClick={() => scrollToSection("contact")} className="hover:text-white cursor-pointer">
  Contact
</li>

<li onClick={() => scrollToSection("career")} className="hover:text-white cursor-pointer">
  Career
</li>
              <li
                onClick={() => setSearchOpen(true)}
                className="cursor-pointer"
              >
                <FaSearch />
              </li>
            </ul>

            {/* MOBILE MENU */}
            <div
              className={`md:hidden overflow-hidden transition-all duration-500 ${
                menuOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
              }`}
            >
              <ul className="flex flex-col items-center gap-6 text-yellow-400">
              <li onClick={() => scrollToSection("home")} className="hover:text-white cursor-pointer">
  Home
</li>

<li onClick={() => scrollToSection("services")} className="hover:text-white cursor-pointer">
  Know Us
</li>

<li onClick={() => scrollToSection("services")} className="hover:text-white cursor-pointer">
  Services
</li>

<li onClick={() => scrollToSection("contact")} className="hover:text-white cursor-pointer">
  Contact
</li>

<li onClick={() => scrollToSection("career")} className="hover:text-white cursor-pointer">
  Career
</li>
                <li
                  onClick={() => {
                    setSearchOpen(true);
                    setMenuOpen(false);
                  }}
                  className="cursor-pointer"
                >
                  <FaSearch />
                </li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;