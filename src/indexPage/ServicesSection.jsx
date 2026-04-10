import React from "react";
import { 
  Settings, 
  PenTool, 
  ShieldCheck, 
  GraduationCap, 
  MoveRight,
  Hexagon
} from "lucide-react";

function ServicesSection() {
  const services = [
    {
      id: "01",
      icon: <Settings size={26} />,
      title: "Machine Manufacturing",
      subtitle: "High-Performance Systems",
      desc: "Advanced portable, cabinet, and tumblast systems engineered with precision materials for durability and consistent industrial output.",
      cta: "Explore Machines"
    },
    {
      id: "02",
      icon: <PenTool size={26} />,
      title: "Custom Machine Design",
      subtitle: "Tailored Engineering",
      desc: "Custom-built solutions optimized for your production workflow, improving efficiency while reducing long-term operational cost.",
      cta: "Get Custom Quote"
    },
    {
      id: "03",
      icon: <ShieldCheck size={26} />,
      title: "Maintenance & Support",
      subtitle: "Uninterrupted Performance",
      desc: "Scheduled servicing, expert troubleshooting, and genuine spare parts to keep your operations running without downtime.",
      cta: "Get Support"
    },
    {
      id: "04",
      icon: <GraduationCap size={26} />,
      title: "Installation & Training",
      subtitle: "Operational Excellence",
      desc: "On-site installation with hands-on operator training focused on safety, efficiency, and long-term machine performance.",
      cta: "Book Service"
    }
  ];

  return (
    <section id="services" className="w-full bg-gradient-to-b from-white to-slate-50 py-10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-5">

         <div className="flex items-center gap-3 ">    
            <span className="text-yellow-500 text-xs font-bold uppercase">
               AKD Industry Services
            </span>
          </div>
        {/* HEADER */}
        <div className="mb-10 grid lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-8">
          
   
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              Engineered for <br />
              <span className="text-yellow-500">Performance & Precision</span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-slate-500 text-md font-medium">
              We deliver complete shot blasting solutions combining innovation,
              engineering excellence, and long-term reliability for modern industries.
            </p>
          </div>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group relative bg-white rounded-2xl border border-slate-200 p-8 flex flex-col min-h-[460px] transition-all duration-500 hover:shadow-xl"
            >
             
              {/* TOP */}
              <div className="flex justify-between items-start mb-12 relative z-10">
                <span className="text-4xl font-black text-slate-100 group-hover:text-yellow-100 transition">
                  {service.id}
                </span>

                <div className="w-14 h-14 rounded-xl bg-yellow-400 text-slate-900 flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-6 transition duration-500">
                  {service.icon}
                </div>
              </div>

              {/* CONTENT */}
              <div className="flex-1 space-y-5 relative z-10">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-600">
                    {service.subtitle}
                  </p>

                  <h3 className="text-xl font-black text-slate-900 leading-snug mt-1 group-hover:text-yellow-500 transition">
                    {service.title}
                  </h3>
                </div>


                <p className="text-slate-500 text-md leading-relaxed font-medium">
                  {service.desc}
                </p>
              </div>
              

              {/* CTA */}
              <div className="relative z-10">
                <button className="flex items-center gap-3 text-[11px] font-bold uppercase text-slate-900 group-hover:text-yellow-500 ">
                  {service.cta}
                  <MoveRight size={16} className="group-hover:translate-x-2 transition" />
                </button>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}

export default ServicesSection;