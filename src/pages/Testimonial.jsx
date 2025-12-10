import React, { useState, useRef } from "react";

const REVIEWS = [
  {
    text:
      "Our home went from being a place that caused me stress to being an absolute refuge. I never want to leave.",
  },
  {
    text:
      "The team transformed our family room — it’s warm, elegant and actually lives well for our kids. Couldn’t be happier.",
  },
  {
    text:
      "Attention to detail, great communication and a timeless result. We recommend them to anyone wanting a personal, elevated home.",
  },
  {
    text:
      "They delivered the perfect balance of refined finishes and everyday comfort. Our guests always comment on the styling.",
  }
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [nextIndex, setNextIndex] = useState(null);
  const dirRef = useRef("next");

  const startTransition = (to, direction) => {
    if (transitioning) return;
    dirRef.current = direction;
    setNextIndex(to);
    setTransitioning(true);

    setTimeout(() => {
      setIndex(to);
      setNextIndex(null);
      setTransitioning(false);
    }, 520);
  };

  const handleNext = () => {
    startTransition((index + 1) % REVIEWS.length, "next");
  };

  const handlePrev = () => {
    startTransition((index - 1 + REVIEWS.length) % REVIEWS.length, "prev");
  };

  const baseAnim =
    "absolute inset-0 flex flex-col items-center justify-center text-center transition-transform transition-opacity duration-500";

  const outClass =
    dirRef.current === "next"
      ? "opacity-0 translate-x-[-2rem]"
      : "opacity-0 translate-x-[2rem]";

  const inFromClass =
    dirRef.current === "next"
      ? "opacity-0 translate-x-[2rem]"
      : "opacity-0 translate-x-[-2rem]";

  return (
    <section id="inquire" className="bg-beign py-32 px-6 text-center relative overflow-hidden">
      <div className="max-w-2xl mx-auto relative">
        <h5 className="text-[10px] tracking-[0.25em] uppercase text-brown mb-12 font-alexandria">
          What our clients are saying
        </h5>

        <div className="h-40 md:h-52 relative mb-12">
          <div
            className={`${baseAnim} ${
              transitioning ? outClass : "opacity-100 translate-x-0"
            }`}
          >
            <blockquote className="font-spectral text-2xl md:text-4xl text-brown leading-tight">
              “{REVIEWS[index].text}”
            </blockquote>
          </div>

          {transitioning && nextIndex !== null && (
            <div className={`${baseAnim} ${inFromClass} opacity-100`}>
              <blockquote className="font-spectral text-2xl md:text-4xl text-brown leading-tight">
                “{REVIEWS[nextIndex].text}”
              </blockquote>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-8 text-[10px] tracking-widest uppercase text-brown font-alexandria">
          <button
            onClick={handlePrev}
            disabled={transitioning}
            className="flex items-center gap-2 hover:text-black transition-colors font-medium text-brown"
          >
            <svg
              width="18"
              height="8"
              viewBox="0 0 18 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="opacity-70"
            >
              <path d="M18 4H1" />
              <path d="M4 1L1 4L4 7" />
            </svg>
            Previous
          </button>

          <div className="h-8 w-px bg-[#CABFB5]/70" />

          <button
            onClick={handleNext}
            disabled={transitioning}
            className="flex items-center gap-2 hover:text-black transition-colors font-medium text-brown"
          >
            Next
            <svg
              width="18"
              height="8"
              viewBox="0 0 18 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="opacity-70"
            >
              <path d="M0 4H17" />
              <path d="M14 1L17 4L14 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
