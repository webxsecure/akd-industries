import React from "react";
import {
  Box,
  Table as TableIcon,
  Layers,
  Navigation,
  Maximize,
  Home,
  CheckCircle2,
  ArrowUpRight,
  FileText,
  Quote,
} from "lucide-react";

function ProductsSection() {
  const products = [
    {
      title: "Tumblast Machines",
      subtitle: "Batch Processing",
      desc: "High-volume batch processing with uniform tumbling for consistent surface finishing.",
      icon: <Box size={20} />,
      tag: "Best Seller",
      image: "https://www.sptblastings.com/products/shot-blasting-machines/tumblast-machine.png",
    },
    {
      title: "Table Type Systems",
      subtitle: "Fragile Component Care",
      desc: "Rotating table ensures precise 360° blasting without damaging delicate parts.",
      icon: <TableIcon size={20} />,
      tag: "Precision",
      image: "https://blastkinggroup.com/wp-content/uploads/2024/04/table-blaster.jpg",
    },
    {
      title: "Hanger Type Units",
      subtitle: "Intricate Geometries",
      desc: "Hook-based rotation ideal for complex shapes requiring full coverage.",
      icon: <Layers size={20} />,
      tag: "Versatile",
      image: "https://tse1.mm.bing.net/th/id/OIP.BfdbSgvnY2vCJUwrGf21jgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      title: "Portable Blasters",
      subtitle: "On-Site Mobility",
      desc: "Compact and mobile for bridges, pipelines, and large steel structures.",
      icon: <Navigation size={20} />,
      tag: "Mobile",
      image: "https://tse2.mm.bing.net/th/id/OIP.gXgcL98BnAAQfECHpHwixAHaFf?w=753&h=558&rs=1&pid=ImgDetMain&o=7&rm=3"},
    {
      title: "Cabinet Type",
      subtitle: "Precision Finishing",
      desc: "Dust-free enclosed systems for accurate manual blasting operations.",
      icon: <Maximize size={20} />,
      tag: "Manual",
      image: "https://tse4.mm.bing.net/th/id/OIP.4m7bGB84TUndB7UEIDTQ3AHaHa?w=800&h=800&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      title: "Blast Room Systems",
      subtitle: "Large Scale Engineering",
      desc: "Heavy-duty enclosed rooms for shipyards and large industrial surfaces.",
      icon: <Home size={20} />,
      tag: "Industrial",
      image: "https://5.imimg.com/data5/SELLER/Default/2021/4/FW/LJ/JT/40794247/paint-spray-booth-1000x1000.png",
    },
  ];

  return (
    <section id="products" className="w-full bg-slate-50 py-20 md:py-28 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-bold text-yellow-500">
            Our Products
          </p>

          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4">
            Products Built for <span className="text-yellow-500">Industry</span>
          </h2>

          <p className="text-slate-600 mt-6 text-base leading-relaxed">
            Precision-engineered shot blasting machines designed for durability,
            efficiency, and superior industrial performance.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-3xl border border-slate-200 hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-500 overflow-hidden flex flex-col"
            >
              {/* IMAGE */}
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Tag */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 rounded-full text-[10px] font-bold uppercase tracking-widest shadow">
                  {item.tag}
                </span>

                {/* Icon */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center text-black shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-3 transition-all duration-500">
                  {item.icon}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-semibold text-yellow-400 uppercase tracking-widest">
                  {item.subtitle}
                </p>

                <h3 className="text-xl font-bold text-slate-900  ">
                  {item.title}
                </h3>

                <p className="text-md text-slate-500 mt-3 leading-relaxed flex-1">
                  {item.desc}
                </p>

                {/* CTA */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <a  href="https://wa.me/917378170924?text=Hello%20AKD%20Industries%2C%20I%20am%20interested%20in%20your%20machines">
                  <button className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900 hover:bg-yellow-500 py-1 px-2 rounded hover:font-bold transition">
                    View Details
                    <ArrowUpRight size={14} />
                  </button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      

      </div>
    </section>
  );
}

export default ProductsSection;