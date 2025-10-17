import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-purple-300 via-purple-500 to-purple-300 text-white py-10 mt-0.5">
      <div className="container mx-auto px-5 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">

        {/* 🔹 Left Section */}
        <div>
          <h2 className="text-2xl font-bold drop-shadow-md">Ruhul Amin 💎</h2>
          <p className="text-white/90 mt-2 max-w-xs">
            Crafting creative and modern web experiences for everyone 🚀
          </p>
        </div>

        {/* 🔹 Middle Section */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li><a href="/" className="link link-hover">Home</a></li>
            <li><a href="/about" className="link link-hover">About</a></li>
            <li><a href="/contact" className="link link-hover">Contact</a></li>
            <li><a href="/login" className="link link-hover">Login</a></li>
          </ul>
        </div>

        {/* 🔹 Right Section */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
          <div className="flex justify-center md:justify-start gap-4">
            <a href="#" className="hover:text-gray-200"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" className="hover:text-gray-200"><i className="fa-brands fa-twitter"></i></a>
            <a href="#" className="hover:text-gray-200"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="hover:text-gray-200"><i className="fa-brands fa-github"></i></a>
          </div>
        </div>
      </div>

      {/* 🔹 Bottom Line */}
      <div className="text-center text-sm mt-8 border-t border-white/30 pt-4 animate-pulse">
        © {new Date().getFullYear()} <span className="font-bold">Utsho 💎</span> — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
