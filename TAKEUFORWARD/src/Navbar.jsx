import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Navbar1 ki height ~48px hai, uske baad sticky ho jaata hai
      setIsSticky(window.scrollY > 48);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`w-full bg-[#3c3c3d] px-4 md:px-6 py-3 md:py-4 transition-all duration-300 z-50
        ${isSticky ? "fixed top-0 left-0 shadow-lg" : "relative"}`}
    >
      <div className="flex w-full items-center justify-between max-w-7xl mx-auto">

        {/* Left: Logo + Title */}
        <div className="flex items-center gap-2 md:gap-3">
          <img
            src="https://yt3.googleusercontent.com/dSkEwiYrGlZPE6t9irfN8RlpDlaU_n7u3oEnHxJIY_knycUXPzEVlFKbYtwzkcysNDVZPn5zmHg=s900-c-k-c0x00ffffff-no-rj"
            alt="takeUforward Logo"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full"
          />
          <h1 className="text-lg md:text-xl font-semibold text-white">takeUforward</h1>
        </div>

        {/* Center: Nav Links */}
        <div className="hidden sm:flex items-center gap-6 md:gap-8">
          <a href="#" className="text-white text-sm font-medium hover:text-orange-400 transition-colors duration-200">Home</a>
          <a href="#" className="text-white text-sm font-medium hover:text-orange-400 transition-colors duration-200">Pricing</a>
          <a href="#" className="text-white text-sm font-medium hover:text-orange-400 transition-colors duration-200">Resources</a>
        </div>

        {/* Right: Login Button */}
        <button className="bg-[#e8673a] text-white text-xs md:text-sm font-semibold px-4 md:px-5 py-2 rounded-md hover:bg-orange-600 transition-all duration-200">
          Login
        </button>

      </div>
    </div>
  );
};

export default Navbar;