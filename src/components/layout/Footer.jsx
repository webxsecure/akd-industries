import React from "react";
import { Phone, Mail, MapPin, Globe } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 px-6 lg:px-12">
      
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* 🔹 Brand Info */}
        <div>
          <h2 className="text-2xl font-bold tracking-wide">
            Akd Industries
          </h2>
          <p className="text-sm text-slate-400 mt-4 leading-relaxed">
            Leading Shot Blasting Machine Manufacturer in India delivering
            high-performance, durable, and customized industrial solutions.
          </p>
        </div>

        {/* 🔹 Quick Links */}
        <nav>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/about" className="hover:text-white transition">About Us</a></li>
            <li><a href="/services" className="hover:text-white transition">Services</a></li>
            <li><a href="/products" className="hover:text-white transition">Products</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </nav>

        {/* 🔹 Products */}
        <nav>
          <h3 className="text-lg font-semibold mb-4">Our Products</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><a href="#" className="hover:text-white">Portable Machines</a></li>
            <li><a href="#" className="hover:text-white">Cabinet Machines</a></li>
            <li><a href="#" className="hover:text-white">Tumblast Machines</a></li>
            <li><a href="#" className="hover:text-white">Hanger Type Machines</a></li>
            <li><a href="#" className="hover:text-white">Blast Room Systems</a></li>
          </ul>
        </nav>

        {/* 🔹 Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Info</h3>

          <address className="not-italic space-y-3 text-sm text-slate-400">
            
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-yellow-400" />
              Jodhpur Rajasthan, India
            </div>

            <a href="tel:+917378170924" className="flex items-center gap-3 hover:text-white transition">
              <Phone size={18} className="text-yellow-400" />
              Contact Us
            </a>

            <a href="mailto:info@akdindustries.com" className="flex items-center gap-3 hover:text-white transition">
              <Mail size={18} className="text-yellow-400" />
              Email Support
            </a>

            <a
              href="https://akdindustries.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-white transition"
            >
              <Globe size={18} className="text-yellow-400" />
              akdindustries.com
            </a>

          </address>
        </div>
      </div>

      {/* 🔹 CTA Section */}
      <div className="max-w-7xl mx-auto mt-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-slate-800 pt-8">
        
        <p className="text-sm text-slate-400 text-center md:text-left">
          Looking for the best shot blasting solution? Connect with our experts today.
        </p>
<a href="https://wa.me/917378170924?text=Hello%20AKD%20Industries%2C%20I%20am%20interested%20in%20your%20machines" target="_blank">
        <button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-6 py-3 rounded-xl text-sm font-semibold transition shadow-md">
          Request a Quote
        </button>
        </a>
      </div>

      {/* 🔹 Bottom Bar */}
      <div className="border-t border-slate-800 mt-8 pt-6 text-center">
        <p className="text-xs text-slate-500 tracking-wide">
          © 2026 Akd Industries. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;