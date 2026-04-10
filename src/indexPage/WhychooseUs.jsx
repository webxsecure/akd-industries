import React from "react";
import {
  Award,
  ShieldCheck,
  Settings,
  BadgeIndianRupee,
  Headset,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

function WhyChooseUs() {
  const highlights = [
    {
      title: "Experienced Manufacturer",
      desc: "Decades of expertise in shot blasting and industrial surface preparation systems.",
      icon: <Award size={22} />,
    },
    {
      title: "High-Quality Machines",
      desc: "Manufactured using premium materials with strict quality control and precision engineering.",
      icon: <ShieldCheck size={22} />,
    },
    {
      title: "Customized Solutions",
      desc: "Tailor-made machine designs aligned with your production goals and operational needs.",
      icon: <Settings size={22} />,
    },
    {
      title: "Cost-Effective Pricing",
      desc: "Optimized pricing structure delivering maximum value without compromising performance.",
      icon: <BadgeIndianRupee size={22} />,
    },
    {
      title: "Reliable After-Sales Support",
      desc: "Fast technical assistance, maintenance services, and genuine spare parts availability.",
      icon: <Headset size={22} />,
    },
  ];

  return (
    <section className="w-full bg-white py-10 px-6 lg:px-12 relative overflow-hidden">
      
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-[35%] h-full bg-gradient-to-l from-slate-50 to-transparent hidden lg:block"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          
          {/* LEFT CONTENT */}
          <div className="space-y-5">
            
            {/* Small Tag */}
            <p className="text-xs font-semibold text-yellow-500 uppercase">
              Why Choose Us
            </p>

            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              Built for Performance.
              <br />
              <span className="text-yellow-500">Trusted by Industries.</span>
            </h2>

            {/* Description */}
            <p className="text-slate-600 text-md leading-relaxed max-w-lg">
              At Akd Industries, we deliver more than machines — we deliver
              reliability, performance, and long-term industrial value.
              Our solutions are engineered to maximize productivity and minimize downtime.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-6 bg-slate-900 rounded-2xl text-white shadow-lg">
                <TrendingUp className="text-yellow-400 mb-2" size={24} />
                <p className="text-2xl font-bold">High Efficiency</p>
                <p className="text-xs text-slate-400 mt-1">
                  Optimized output performance
                </p>
              </div>

              <div className="p-6 border border-slate-200 rounded-2xl hover:shadow-md transition">
                <CheckCircle2 className="text-yellow-500 mb-2" size={24} />
                <p className="text-2xl font-bold text-slate-900">24/7 Support</p>
                <p className="text-xs text-slate-500 mt-1">
                  Always available assistance
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="space-y-5">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="group flex gap-5 p-5 bg-white border border-slate-100 rounded-2xl hover:shadow-lg hover:border-yellow-300 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 group-hover:bg-yellow-400 group-hover:text-black transition">
                  {item.icon}
                </div>

                {/* Text */}
                <div>
                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-yellow-500">
                    {item.title}
                  </h4>
                  <p className="text-md text-slate-500 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

 
      </div>
    </section>
  );
}

export default WhyChooseUs;