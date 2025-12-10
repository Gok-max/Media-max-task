import React from 'react'

function Portfolio() {
  return (
    <section id='portfolio' className="flex flex-col md:flex-row min-h-[600px]">

      <div className="w-full md:w-1/2 relative min-h-[400px]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1200&auto=format&fit=crop')"
          }}
        />

        <div className="absolute inset-0 bg-black/10"></div>

        <img
          src="https://assets.vogue.com/photos/635aadd72046c188d7d4db3f/master/w_1600%2Cc_limit/FRANKIE%2520SHOP.jpeg"   // <-- replace with your model image URL
          alt="Designer Portrait"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-auto h-[85%] object-contain drop-shadow-2xl"
        />
      </div>

    
      <div className="w-full md:w-1/2 bg-brown text-white flex items-center justify-center p-12 md:p-20">
        <div className="max-w-md">
          
          <span className="font-spectral italic text-sm text-gray-300">designer + founder</span>
          
          <h2 className="text-4xl md:text-5xl font-hipporiAntique mt-4 mb-2">
            ELEANOR
          </h2>
          
          <h2 className="text-4xl md:text-5xl font-hipporiAntique font-light tracking-widest mb-8">
            JEAN
          </h2>

          <p className="text-xs font-light font-alexandria text-gray-300 leading-relaxed mb-10">
            With a background in fine arts and architecture, Eleanor founded the studio with a 
            simple philosophy: spaces should be as functional as they are beautiful. Drawing 
            inspiration from the rugged mountain landscapes and refined European design, she creates 
            homes that tell a story.
          </p>

          <a
            href="#"
            className="text-sm tracking-widest uppercase border-b border-white/30 pb-1 hover:border-white transition-colors font-alexandria"
          >
            Read My Story
          </a>
        </div>
      </div>

    </section>
  )
}

export default Portfolio
