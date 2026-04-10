import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

function ClientSection() {
  const logos = [
    "https://www.adani.com/-/media/project/adaniv1/logo/adani-logo.svg",
    "https://www.airoshotblast.in/images/client/hal.png",
    "https://www.ntpc.co.in/themes/ntpc/images/logo.png",
    "https://www.airoshotblast.in/images/client/1774421728-indian-railways.png",
    "https://iocl.com/assets/images/logo.gif",
  ];

  return (
    <section className="bg-white py-10 lg:py-10 border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- SECTION HEADER: CONTENT BLOCK --- */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 bg-yellow-50 px-4 py-1.5 rounded-full border border-yellow-200">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-700">
                Our Global Network
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 ">
              Trusted by Industry <br /> 
              Leaders Across India
            </h2>
          </div>

          <div className="space-y-6">
            <p className="text-slate-600 text-md md:text-md leading-relaxed font-medium border-l-4 border-yellow-400 pl-6">
              At Akd Industries, we take pride in serving a diverse range of clients from multiple industries. Our commitment to quality, innovation, and customer satisfaction has helped us build long-term relationships.
            </p>
            <p className="text-slate-500 text-md leading-relaxed max-w-xl">
              From small manufacturing units to large industrial enterprises, our shot blasting machines are trusted for their reliability and performance. We deliver customized solutions that enhance productivity and efficiency for every unique need.
            </p>
          </div>
        </div>

        {/* --- LOGO CAROUSEL: HIGH BRIGHTNESS --- */}
        <div className="relative mt-10">
          {/* Side Fades for Premium Finish */}
         
          <Swiper
            modules={[Autoplay]}
            slidesPerView={2}
            spaceBetween={40}
            loop={true}
            speed={5000}
            allowTouchMove={false}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
              1280: { slidesPerView: 5 },
            }}
            className="logo-slider-linear"
          >
            {logos.map((logo, i) => (
              <SwiperSlide key={i}>
                <div className="flex items-center justify-center h-28 px-6 bg-slate-50/50 rounded-2xl border border-transparent hover:border-yellow-100 hover:bg-white transition-all duration-300">
                  <img
                    src={logo}
                    alt="Industry Partner Logo"
                    className="h-14 w-full object-contain filter-none opacity-100 contrast-125"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* --- SECTOR CHIPS --- */}
        <div className="mt-10 flex flex-wrap justify-center gap-4 border-t border-slate-100 pt-12">
          {['Automotive', 'Aerospace', 'Infrastructure', 'Defense', 'Energy', 'Railways'].map((sector) => (
            <span key={sector} className="px-5 py-2 bg-slate-50 rounded-lg text-[11px] font-bold uppercase tracking-widest text-slate-500 border border-slate-100 hover:text-yellow-600 transition-colors">
              {sector}
            </span>
          ))}
        </div>
      </div>

      
    </section>
  );
}

export default ClientSection;