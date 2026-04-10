import React from "react";
import { CheckCircle2, Settings, Shield, Wrench, ArrowRight } from "lucide-react";

function About() {
  return (
    <section id="about" className="w-full bg-gradient-to-b from-white to-slate-50 py-10 px-6 lg:px-12 overflow-hidden">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-10 gap-14 lg:gap-20 items-center">

        {/* LEFT IMAGE */}
        <div className="relative md:col-span-4">
          
          {/* Image */}
          <div className="relative group">
            <img
              src="https://kitairu.net/images/products/products_904089_2dc4d05a65dc1925e685a6caad1e7e0e.jpeg"
              alt="Akd Industries Manufacturing"
              className="w-full h-[420px] md:h-[520px] object-cover rounded-3xl shadow-2xl border border-slate-200"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/40 to-transparent opacity-70"></div>

            {/* Floating Badge */}
            <div className="absolute top-6 left-6 bg-yellow-500 text-slate-900 px-5 py-3 rounded-xl shadow-xl rotate-[-3deg]">
              <p className="text-lg font-black leading-none">10+ Years</p>
              <p className="text-[9px] font-bold uppercase tracking-widest">Experience</p>
            </div>

            {/* Bottom Tag */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] bg-white/90 backdrop-blur-md px-4 py-3 rounded-xl shadow-xl text-[10px] font-bold text-slate-900 flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              ISO Certified Manufacturing Unit
            </div>
          </div>

          {/* Background Shape */}
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-yellow-400/10 rounded-3xl"></div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="space-y-5 md:col-span-6">

          {/* Tag */}
          <div className="flex items-center gap-3">
            <span className="text-yellow-600 text-xs font-bold uppercase">
              About Company
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-black text-slate-900">
            Engineering Excellence in <br />
            <span className="text-yellow-500">
              Shot Blasting Solutions
            </span>
          </h2>

          {/* Description */}
          <div className="space-y-5">
            <p className="text-slate-600 text-md leading-relaxed font-medium">
              Akd Industries is a trusted manufacturer specializing in advanced surface preparation technology. 
              We deliver high-performance shot blasting machines designed for durability, precision, and efficiency.
            </p>

            <p className="text-slate-500 text-md leading-relaxed">
              From portable blasting systems to fully customized blast rooms, our solutions are engineered 
              to meet modern industrial demands with minimal maintenance and maximum productivity.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[
              { icon: CheckCircle2, title: "Quality Assurance", desc: "Strict inspection process" },
              { icon: Settings, title: "Advanced Technology", desc: "Modern engineering systems" },
              { icon: Shield, title: "Reliable Support", desc: "Service & spare parts" },
              { icon: Wrench, title: "Custom Solutions", desc: "Designed for your needs" }
            ].map((item, idx) => (
              <div
                key={idx}
                className="group p-5 rounded-2xl border border-slate-200 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <item.icon className="text-yellow-500 mb-3 group-hover:scale-110 transition" size={26} />
                
                <h4 className="font-black text-slate-900 text-sm uppercase tracking-wide mb-1">
                  {item.title}
                </h4>
                
                <p className="text-xs text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="pt-6 flex flex-col sm:flex-row items-center gap-6">
            <a href="https://wa.me/917378170924?text=Hello%20AKD%20Industries%2C%20I%20am%20interested%20in%20your%20machines" target="_blank">
            <button className="w-full sm:w-auto bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-900 px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl transition-all duration-300 flex items-center justify-center gap-3">
              Download Catalog
              <ArrowRight size={16} />
            </button>
            </a>

            {/* Trust Line */}
            <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Trusted by</span>
              <span className="text-slate-600">Automotive</span>
              <span className="text-slate-600">Defense</span>
              <span className="text-slate-600">Aerospace</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;