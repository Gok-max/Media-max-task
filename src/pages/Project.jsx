import React, { useState } from "react";

function Project() {

  const slides = [
    {
      id: 1,
      left: "https://images.pexels.com/photos/19987953/pexels-photo-19987953/free-photo-of-road-in-deep-forest.jpeg",
      right: "https://shabiba.eu-central-1.linodeobjects.com/2023/02/1676998939-1676998939-8nfiy3cbs2cv.jpg",
      title: "Forest",
      subtitle: "view project",
    },
    {
      id: 2,
      left: "https://wallpapercave.com/wp/wp4511447.jpg",
      right: "https://static.vecteezy.com/system/resources/previews/032/986/782/non_2x/interior-design-living-room-with-serene-nature-view-beautiful-mansion-design-in-the-forest-ai-generative-photo.jpg",
      title: "Mountain Escape",
      subtitle: "view project",
    },
  ];

  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section className="flex flex-col md:flex-row h-[520px] md:h-[720px]">

      <div className="w-full md:w-5/12 relative h-64 md:h-full overflow-hidden">
        <div
          className="absolute inset-0 flex transition-transform duration-700"
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${index * (100 / slides.length)}%)`,
          }}
        >
          {slides.map((s) => (
            <div
              key={s.id}
              className="w-full h-full flex-shrink-0"
              style={{ width: `${100 / slides.length}%` }}
            >
              <img
                src={s.left}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="w-full md:w-7/12 relative h-64 md:h-full overflow-hidden group cursor-pointer">
        <div
          className="absolute inset-0 flex transition-transform duration-700"
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${index * (100 / slides.length)}%)`,
          }}
        >
          {slides.map((s) => (
            <div
              key={s.id}
              className="w-full h-full flex-shrink-0 relative"
              style={{ width: `${100 / slides.length}%` }}
            >
              <img
                src={s.right}
                alt=""
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
            </div>
          ))}
        </div>

        <div className="absolute right-12 bottom-12 text-right text-white flex flex-col items-end">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={prev} className="p-1" aria-label="Prev slide">
              <svg
                width="28"
                height="10"
                viewBox="0 0 28 10"
                fill="none"
                stroke="white"
                strokeWidth="1"
                strokeLinecap="round"
                className="opacity-80"
              >
                <path d="M28 5H2" />
                <path d="M6 1L2 5L6 9" />
              </svg>
            </button>

            <button onClick={next} className="p-1" aria-label="Next slide">
              <svg
                width="28"
                height="10"
                viewBox="0 0 28 10"
                fill="none"
                stroke="white"
                strokeWidth="1"
                strokeLinecap="round"
                className="opacity-80"
              >
                <path d="M0 5H26" />
                <path d="M22 1L26 5L22 9" />
              </svg>
            </button>
          </div>

          <h3 className="text-2xl md:text-4xl font-bold tracking-widest uppercase leading-none text-white">
            {slides[index].title}
          </h3>

          <span className="font-spectral italic text-sm text-white/90 mt-2">
            {slides[index].subtitle}
          </span>
        </div>
      </div>
    </section>
  );
}

export default Project;
