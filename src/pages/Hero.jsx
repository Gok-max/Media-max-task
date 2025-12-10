import React, { useState } from "react";
import {
  FaPinterest,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import { HiOutlineMenuAlt4 } from "react-icons/hi";

function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Services", id: "services" },
    { label: "Portfolio", id: "portfolio" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
    { label: "Blog", id: "blog" },
    { label: "Inquire", id: "inquire" },
  ];

  return (
    <>
      <header className="absolute top-0 left-0 w-full z-50 text-white px-6 py-6 md:px-12 border-white/10">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="hidden md:flex gap-4 text-xs tracking-widest">
            <FaFacebookF
              size={16}
              className="hover:text-gray-300 cursor-pointer"
            />
            <FaTwitter
              size={16}
              className="hover:text-gray-300 cursor-pointer"
            />
            <FaInstagram
              size={16}
              className="hover:text-gray-300 cursor-pointer"
            />
            <FaPinterest
              size={16}
              className="hover:text-gray-300 cursor-pointer"
            />
          </div>

          <div className="text-center md:flex-1">
            <h1 className="text-lg md:text-2xl tracking-[0.2em] font-hipporiAntique font-medium uppercase">
              Eleanor Jean
            </h1>
            <p className="text-[10px] md:text-xs tracking-[0.3em] font-serif italic mt-1 text-gray-300">
              interior design
            </p>
          </div>

          <div className="flex items-center gap-8">
            <HiOutlineMenuAlt4
              size={28}
              className="cursor-pointer hover:opacity-70"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            />
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-beign p-8 flex flex-col items-center gap-4 shadow-lg border-t border-white/10">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm tracking-widest hover:text-gray-600 uppercase text-brown"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <section className="relative h-screen w-full flex flex-col justify-center items-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />

        <div
          className="absolute inset-0 bg-cover bg-center z-0 scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop')",
          }}
        />

        <div className="relative z-20 text-center max-w-3xl px-6 pt-20">
          <h2 className="text-6xl md:text-6xl font-spectral font-light">
            We create spaces that feel <br />
            cozy <span className="italic font-light">and</span> comfortable.
          </h2>

          <div className="mt-6 h-px w-24 bg-white/60 mx-auto"></div>

          <div className="mt-12 flex flex-col items-center gap-6">
            <p className="text-xs md:text-sm font-serif italic tracking-wider text-gray-200">
              established 2015 • Aspen, CO
            </p>

            <a href="#portfolio" className="mt-4 animate-bounce">
              <svg
                width="40"
                height="80"
                viewBox="0 0 28 35"
                className="mx-auto opacity-70 cursor-pointer"
                fill="none"
                stroke="white"
                strokeWidth="1"
                strokeLinecap="round"
              >
                <path d="M12 2v20" />
                <path d="M8 18l4 4 4-4" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
