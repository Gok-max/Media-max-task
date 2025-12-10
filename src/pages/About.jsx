import React from "react";

function About() {
  return (
    <section id="about" className="bg-beign py-22 px-6 md:px-12 text-center">
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        <div className="relative flex items-center justify-center mb-10">
          <div className="relative w-28 h-36 flex items-center justify-center mb-6">
            <div className="absolute inset-0 rounded-[44%] border border-brown" />

            <div className="absolute inset-[6px] rounded-[44%] border border-brown" />

            <span className="relative text-brown font-serif text-2xl leading-none">
              EJ
            </span>
          </div>
        </div>

        <h3 className="font-spectral text-[44px] md:text-[56px] leading-[1.06] text-brown mb-6 font-light max-w-[920px]">
          Cozy homes designed to
          <br />
          be lived in and loved.
        </h3>

        <p className="text-brown text-xs md:text-base leading-relaxed mb-12 max-w-[560px] font-light font-alexandria">
          Taiyaki irony stumptown bespoke, normcore cold-pressed man bun
          portland tilde blackbird spyplane organic VHS jean shorts. Man braid
          bruh portland gentrify, try-hard jianbing pabst.
        </p>

        <a
          href="#"
          className="text-sm tracking-widest uppercase border-b border-ej-text pb-1 hover:text-ej-gray transition-colors font-alexandria text-brown"
        >
          See the Work
        </a>
      </div>
    </section>
  );
}

export default About;
