import React from 'react'

function Service() {
  return (
    <section id='services' className="bg-beign pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        <div className="flex flex-col gap-4 text-center group cursor-pointer">
          <div className="overflow-hidden aspect-[3/4]">
             <img 
               src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop" 
               alt="New Builds" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
          </div>
          <div className="mt-2 text-brown">
            <span className="block text-sm font-hipporiAntiquemb-1">.01</span>
            <h4 className="text-lg tracking-widest uppercase font-hipporiAntique font-medium">New Builds</h4>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-center md:mt-16 group cursor-pointer">
          <div className="overflow-hidden aspect-[3/4]">
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop" 
              alt="Renovations" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="mt-2 text-brown">
            <span className="block text-sm font-hipporiAntique mb-1">.02</span>
            <h4 className="text-lg tracking-widest uppercase font-hipporiAntique font-medium">Renovations</h4>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-center group cursor-pointer">
          <div className="overflow-hidden aspect-[3/4]">
             <img 
               src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop" 
               alt="Design Consults" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
          </div>
          <div className="mt-2 text-brown">
            <span className="block text-sm text-ej-gray font-hipporiAntique mb-1">.03</span>
            <h4 className="text-lg tracking-widest uppercase font-hipporiAntique font-medium">Design Consults</h4>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Service