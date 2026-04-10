import React, { useState } from "react";
import {
  Phone,
  Mail,
  Menu,
  X,
  Home,
  Info,
  Box,
  Settings,
  PhoneCall,
} from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "home", icon: <Home size={16} /> },
    { name: "About", id: "about", icon: <Info size={16} /> },
    { name: "Products", id: "products", icon: <Box size={16} /> },
    { name: "Services", id: "services", icon: <Settings size={16} /> },
    
  ];

  return (
    <header className="w-full sticky top-0 z-50 backdrop-blur-lg bg-white/80 border-b border-slate-200">

      {/* 🔶 Top Bar */}
      <div className="hidden md:flex justify-between items-center px-8 py-2 text-xs bg-slate-900 text-slate-300">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <Phone size={14} /> +91 7378170924
          </span>
          <span className="flex items-center gap-2">
            <Mail size={14} /> info@akdindustries.com
          </span>
        </div>
        <span className="text-yellow-400 font-medium">
          Industrial Shot Blasting Experts
        </span>
      </div>

      {/* 🔶 Main Navbar */}
      <div className="flex justify-between items-center px-4 md:px-8 py-4 max-w-7xl mx-auto">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="akd-logo.png" alt="AKD Industries" className="h-10 md:h-12" />
          <div className="leading-tight">
            <h1 className="text-lg font-bold text-slate-900">AKD Industries</h1>
            <p className="text-xs text-slate-500">Shot Blasting Experts</p>
          </div>
        </div>

        {/* 🔥 Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={`#${item.id}`}
              className="relative flex items-center gap-1 hover:text-yellow-500 transition group"
            >
              {item.icon}
              {item.name}

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* 🔥 CTA */}
        <div className="flex items-center gap-3">

          {/* Correct WhatsApp Button */}
          <a
            href="https://wa.me/917378170924?text=Hello%20AKD%20Industries%2C%20I%20am%20interested%20in%20your%20machines"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-6 py-2.5 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition"
          >
            Get Quote
          </a>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-slate-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* 🔶 Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="bg-white px-6 py-4 shadow-lg border-t border-slate-100">
          <nav className="flex flex-col gap-4 text-sm font-medium text-slate-700">

            {navItems.map((item, index) => (
              <a
                key={index}
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)} // 🔥 CLOSE MENU
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-yellow-50 hover:text-yellow-600 transition"
              >
                {item.icon}
                {item.name}
              </a>
            ))}

            {/* Mobile CTA */}
            <a
              href="https://wa.me/917378170924?text=Hello%20AKD%20Industries%2C%20I%20am%20interested%20in%20your%20machines"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-center bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-5 py-2.5 rounded-lg text-sm font-semibold shadow transition"
            >
              Get Quote
            </a>

          </nav>
        </div>
      </div>
    
    </header>
  );
}

export default Header;