import React from "react";
import { FaLinkedinIn, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Component7() {
  return (
    <footer className="bg-[#0f0f12] text-gray-400 min-h-screen flex flex-col justify-end px-4 md:px-6 py-10 md:py-16 w-full overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 w-full">

        {/* Logo + Description */}
        <div className="md:col-span-1">
          <div className="w-14 h-14 bg-black rounded-md flex items-center justify-center mb-4">
            <span className="text-white text-xs">logo</span>
          </div>

          <p className="text-xs leading-relaxed mb-4">
            The best place to learn data Structures, algorithms, most asked
            coding interview questions, real interview experiences free of cost.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3">
            <div className="p-2 border border-gray-600 rounded-full hover:text-[#e8673a] hover:border-[#e8673a] transition cursor-pointer">
              <FaLinkedinIn size={12} />
            </div>
            <div className="p-2 border border-gray-600 rounded-full hover:text-[#e8673a] hover:border-[#e8673a] transition cursor-pointer">
              <FaTwitter size={12} />
            </div>
            <div className="p-2 border border-gray-600 rounded-full hover:text-[#e8673a] hover:border-[#e8673a] transition cursor-pointer">
              <FaInstagram size={12} />
            </div>
            <div className="p-2 border border-gray-600 rounded-full hover:text-[#e8673a] hover:border-[#e8673a] transition cursor-pointer">
              <FaYoutube size={12} />
            </div>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-[#e8673a] text-sm font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-xs">
            <li className="hover:text-[#e8673a] cursor-pointer transition">About Us</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Contact Us</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Pricing</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Privacy Policy</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Terms and Conditions</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Cancellation / Refund Policy</li>
          </ul>
        </div>

        {/* Quick Access */}
        <div>
          <h3 className="text-[#e8673a] text-sm font-semibold mb-4">Quick Access</h3>
          <ul className="space-y-2 text-xs">
            <li className="hover:text-[#e8673a] cursor-pointer transition">Striver's DSA Sheet</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Technical Blogs</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">CS Subjects</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Striver's CP Sheet</li>
          </ul>
        </div>

        {/* DSA Sheets */}
        <div>
          <h3 className="text-[#e8673a] text-sm font-semibold mb-4">DSA Sheets</h3>
          <ul className="space-y-2 text-xs">
            <li className="hover:text-[#e8673a] cursor-pointer transition">Striver's SDE Sheet</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Striver's A2Z DSA Playlist</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">SDE Core Sheet</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Striver's CP Sheet</li>
          </ul>
        </div>

        {/* DSA Playlist */}
        <div>
          <h3 className="text-[#e8673a] text-sm font-semibold mb-4">DSA Playlist</h3>
          <ul className="space-y-2 text-xs">
            <li className="hover:text-[#e8673a] cursor-pointer transition">Array Series</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">Graph Series</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">DP Series</li>
            <li className="hover:text-[#e8673a] cursor-pointer transition">LinkedList Series</li>
          </ul>
        </div>

      </div>
    </footer>
  );
}