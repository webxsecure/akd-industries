import React from 'react'

function about() {
  return (
   <>
      <section id="home" className="relative w-full bg-[#fcfcfc] py-8 lg:py-10 px-6 md:px-12 overflow-hidden">
      
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: `radial-gradient(#000 1px, transparent 0)`, backgroundSize: '30px 30px' }}>
      </div>
      
      {/* Soft Industrial Glows */}
   
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-3 bg-white border border-slate-200 p-1 pr-4 rounded-full shadow-sm">
            <span className="bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              ISO Certified
            </span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="text-yellow-500 fill-yellow-500" />
              ))}
              <span className="text-[11px] text-slate-500 ml-1 font-bold">No.1 in India</span>
            </div>
          </div>

          {/* Main Heading (5xl) */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 ">
              Leading <span className="text-yellow-400 px-2">Shot Blasting</span> <br />
              Machine Manufacturer in India
            </h1>
            
            {/* Subheading (lg) */}
            <p className="text-md lg:text-md text-slate-700 font-bold max-w-2xl border-l-4 border-yellow-400 pl-5">
              High-performance portable, cabinet & blast room solutions designed for precision, durability, and efficiency.
            </p>
          </div>

          {/* Description (sm) */}
          <p className="text-sm text-slate-500 max-w-xl leading-relaxed font-medium">
            At Akd Industries, we manufacture advanced shot blasting machines that deliver 
            superior surface cleaning, rust removal, and finishing results. Trusted by 
            industries across India, we provide reliable and cost-effective solutions 
            tailored to your needs.
          </p>

          {/* CTA Group */}
          <div className="flex flex-wrap gap-5">
            {/* Yellow Quote Button */}
            <a href="https://wa.me/917378170924?text=Hello%20AKD%20Industries%2C%20I%20am%20interested%20in%20your%20machines" target="_blank">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-8 py-4 rounded-xl text-sm font-black shadow-xl shadow-yellow-100 flex items-center gap-3  border-yellow-600">
              Get a Quote
              <ArrowRight size={18} />
            </button>
</a>
           
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200">
            {[
              { label: 'Pan India Presence', value: '500+', icon: Users },
              { label: 'Years of Excellence', value: '10+', icon: Factory },
              { label: 'Precision Quality', value: '100%', icon: ShieldCheck }
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-2 mb-1">
                  <stat.icon size={16} className="text-yellow-600" />
                  <span className="text-xl font-black text-slate-900 tracking-tight">{stat.value}</span>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

      
      </div>
    </section>
   </>
  )
}

export default about
