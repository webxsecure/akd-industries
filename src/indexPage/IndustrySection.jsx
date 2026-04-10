import React from "react";
import {
  Car,
  Building2,
  Plane,
  Factory,
  Ship,
} from "lucide-react";

function Applications() {
  const apps = [
    {
      icon: <Car size={26} />,
      title: "Automotive Industry",
      desc: "Cleaning, deburring, and finishing of engine components and automotive parts.",
    },
    {
      icon: <Building2 size={26} />,
      title: "Construction Sector",
      desc: "Surface preparation of steel structures and concrete for better coating adhesion.",
    },
    {
      icon: <Plane size={26} />,
      title: "Aerospace Industry",
      desc: "Precision cleaning and finishing of high-performance critical components.",
    },
    {
      icon: <Factory size={26} />,
      title: "Manufacturing",
      desc: "Removal of sand, scale, and impurities from castings and forged parts.",
    },
    {
      icon: <Ship size={26} />,
      title: "Shipbuilding Industry",
      desc: "Rust removal and surface treatment for long-lasting corrosion protection.",
    },
  ];

  return (
    <section className="w-full py-20 px-6 lg:px-12 bg-slate-50">
      
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm text-yellow-500 font-semibold">
          Applications
        </p>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-3">
          Applications of <span className="text-yellow-400">Shot Blasting</span>
        </h2>
        <p className="text-slate-600 mt-4 text-base">
          Our machines are widely used across multiple industries to enhance surface quality,
          durability, and performance.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {apps.map((item, index) => (
          <div
            key={index}
            className="group bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
          >
            {/* Icon */}
            <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl text-yellow-400  group-hover:bg-yellow-400 group-hover:text-white transition">
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-slate-900 leading-snug mt-1 group-hover:text-yellow-500 transition">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-md text-slate-500 mt-2 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Applications;