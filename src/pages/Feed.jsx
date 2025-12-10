import React from 'react'

function Feed({ images = [] }) {

    const imgs = images.length
    ? images
    : [
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop",
      ];
  return (
    <div className="w-full bg-[#5c5444]">
      <div className="max-w-6xl mx-auto relative">
        <div className="py-6" />

        <div className="mx-6 md:mx-8 flex items-center justify-center">
          <div className="w-full max-w-6xl overflow-hidden">
            <div className="flex">
              {imgs.map((src, i) => (
                <div
                  key={i}
                  className="flex-1 overflow-hidden"
                  style={{ minWidth: 0 }} 
                >
                  <div className="h-28 md:h-40 w-full">
                    <img
                      src={src}
                      alt={`ig-${i}`}
                      className="w-full h-full object-cover object-center block transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors pointer-events-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute right-8 top-6 text-xs uppercase tracking-widest text-white/90 pointer-events-none">
          @IGHANDLE
        </div>

        <div className="py-6" />
      </div>
    </div>
  )
}

export default Feed