import React from "react";

function Contact() {
  return (
    <section id="contact" className="bg-beign relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 h-full flex items-start pointer-events-none select-none">
        <span className="text-[12rem] font-bold font-alexandria tracking-tight leading-none text-[#d7cfc7] opacity-40 -rotate-90 ml-[-8rem]">
          FREE
          <br />
          GUIDE
        </span>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center relative z-10 py-24 px-6 lg:left-20">
        <div className="w-full md:w-5/12 flex justify-center items-center">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop"
            alt="Guide Preview"
            className="w-full object-cover object-bottom rounded-sm shadow-md"
          />
        </div>

        <div className="w-full md:w-7/12 md:pl-12">
          <span className="text-[10px] tracking-widest uppercase text-brown font-alexandria block mb-4">
            Free Download
          </span>

          <h2 className="text-3xl md:text-5xl font-hipporiAntique font-bold uppercase leading-tight text-brown mb-6">
            Perfect Paint <br /> Color Guide
          </h2>

          <p className="text-brown font-alexandria text-sm leading-relaxed mb-10 max-w-sm">
            Struggling to pick paint colors for your home? Download our list of
            the best paint colors for your home. Soft, muted and pure
            perfection!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 bg-white border border-[#d8ccc0] p-4 text-sm outline-none focus:ring-1 focus:ring-[#3b302a]"
            />
            <button className="bg-brown text-white font-alexandria px-8 py-4 text-xs tracking-widest uppercase hover:bg-black transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
