import React from "react";
import {
  FaPinterest,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#5c5444] text-white border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <nav className="text-center">
            <ul className="flex flex-col gap-4 text-xs tracking-widest text-white/80">
              <li className="font-spectral italic text-sm text-white/70">
                menu
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-white uppercase font-alexandria"
                >
                  services
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-white uppercase font-alexandria"
                >
                  portfolio
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-white uppercase font-alexandria"
                >
                  about
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white uppercase font-alexandria"
                >
                  contact
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  className="hover:text-white uppercase font-alexandria"
                >
                  blog
                </a>
              </li>
              <li>
                <a
                  href="#inquire"
                  className="hover:text-white uppercase font-alexandria"
                >
                  inquire
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col items-center justify-center text-center">
            <div className="relative w-28 h-36 flex items-center justify-center mb-6">
              <div className="absolute inset-0 rounded-[44%] border border-white/90" />
              <div className="absolute inset-[6px] rounded-[44%] border border-white/90" />
              <span className="relative text-white font-serif text-2xl leading-none">
                EJ
              </span>
            </div>

            <h3 className="text-xl tracking-[0.25em] font-bold uppercase mb-2 font-hipporiAntique">
              Eleanor Jean
            </h3>
            <p className="font-serif italic text-xs text-white/70">
              interior design
            </p>

            <div className="mt-4 flex gap-6 md:hidden">
              <FaFacebookF size={16} />
              <FaTwitter size={16} />
              <FaInstagram size={16} />
              <FaPinterest size={16} />
            </div>
          </div>

          <div className="flex flex-col md:items-end items-center text-center md:text-right">
            <div className="hidden md:flex items-center gap-6 mb-8">
              <FaFacebookF size={16} />
              <FaTwitter size={16} />
              <FaInstagram size={16} />
              <FaPinterest size={16} />
            </div>

            <button
              className="border border-white/30 px-10 py-4 text-sm tracking-widest uppercase 
              hover:bg-white hover:text-[#3b302a] transition-colors font-alexandria w-[180px]"
            >
              Subscribe
            </button>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-white/70 uppercase tracking-wider">
            <div className="flex items-center gap-3 text-center md:text-left">
              <p className="mb-0">
                Copyright 2024 Eleanor Jean. All rights reserved.
              </p>
              <span className="opacity-80 hidden md:inline">
                Made by Blair Staky
              </span>
            </div>

            <a href="#" className="cursor-pointer">
              <svg width="18" height="40" viewBox="0 0 18 40" fill="none">
                <path
                  d="M9 30V0"
                  stroke="white"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <path
                  d="M5 6L9 2L13 6"
                  stroke="white"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
