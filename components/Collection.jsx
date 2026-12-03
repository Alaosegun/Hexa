import collectline from "../src/assets/collectline.png"
import pic1 from "../src/assets/pic1.svg"
import pic2 from "../src/assets/pic2.svg"
import pic3 from "../src/assets/pic3.svg"
import pic4 from "../src/assets/pic4.svg"
import { FaEthereum } from "react-icons/fa";
import { SiSolana } from "react-icons/si";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useCallback, useEffect, useRef, useState } from "react";

function Collection() {
  const sliderRef = useRef(null);
  const [sliderPosition, setSliderPosition] = useState(0);
  const [sliderMax, setSliderMax] = useState(0);

  const updateSlider = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    setSliderPosition(slider.scrollLeft);
    setSliderMax(Math.max(0, slider.scrollWidth - slider.clientWidth));
  }, []);

  useEffect(() => {
    updateSlider();
    window.addEventListener("resize", updateSlider);
    return () => window.removeEventListener("resize", updateSlider);
  }, [updateSlider]);

  const moveSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".collection-card");
    const gap = Number.parseFloat(getComputedStyle(slider).gap) || 0;

    slider.scrollBy({
      left: direction * ((card?.getBoundingClientRect().width || 340) + gap),
      behavior: "smooth",
    });
  };

  const cards = [pic1, pic2, pic3, pic4, pic1, pic2, pic3, pic4];

  return (
    <section className="bg-[#FEFEE4EB]">

{/* Header row */}
<div className="flex flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-8 lg:px-21 lg:py-2">
  {/* Left group: title + chain buttons */}
  <div className="flex w-fit flex-col items-center gap-3 self-center md:flex-row md:items-center md:gap-4 md:self-auto lg:mt-5 lg:justify-start">
    <h3 className="text-center text-xl font-semibold md:text-left lg:text-[1.3rem]">
      Top Collections
    </h3>
    <div className="flex justify-center gap-4 lg:justify-start">
      <button className="rounded-[8px] bg-black p-2 shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000]">
        <FaEthereum className="text-white" />
      </button>
      <button className="rounded-[8px] bg-black p-2 shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000]">
        <SiSolana className="text-white" />
      </button>
      <button className="rounded-[8px] bg-black p-2 shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000]">
        <PiDotsThreeOutlineFill className="text-white" />
      </button>
    </div>
  </div>

  {/* Today dropdown */}
  <button
    type="button"
    className="flex w-full cursor-pointer items-center justify-center rounded-xl border-2 border-black py-2 md:w-auto md:border-0 md:py-0 lg:mt-5"
  >
    <span className="text-xl font-semibold text-[#FF6435] lg:text-[1.3rem]">Today</span>
    <RiArrowDropDownLine size={30} />
  </button>
</div>

      {/* Decorative line image: desktop only */}
      <img className="relative hidden h-150 lg:block" src={collectline} alt="" />

      <div className="collection-carousel">
        {/* Cards: normal flow on mobile/tablet, absolutely positioned over the image on desktop */}
      <div
  id="collection-track"
  ref={sliderRef}
  onScroll={updateSlider}
  className="collection-track mt-2 flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-8 lg:absolute lg:left-20 lg:top-170 lg:z-10 lg:mt-10 lg:w-[calc(100%-5rem)] lg:snap-none lg:gap-5 lg:px-0"
>
  {cards.map((src, i) => (
    <img
      key={i}
      onLoad={updateSlider}
      className="collection-card h-auto w-[78%] max-w-[22rem] shrink-0 snap-start md:w-[45%] lg:w-auto lg:max-w-none lg:shrink-0"
      src={src}
      alt=""
    />
  ))}
</div>

        {/* Controls */}
        <div className="collection-controls flex items-center justify-center px-4 py-5 md:justify-between md:px-8 lg:px-21 lg:py-2">
          {/* Arrows hidden on mobile (swipe instead) */}
          <div className="collection-arrow hidden md:block">
            <button
              className="collection-arrow mr-5 h-7 w-7 rounded-[8px] bg-gray-500 shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000]"
              type="button"
              onClick={() => moveSlider(-1)}
              disabled={sliderPosition <= 1}
              aria-label="Show previous collections"
            >
              ‹
            </button>

            <button
              className="collection-arrow h-7 w-7 rounded-[8px] bg-black text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000]"
              type="button"
              onClick={() => moveSlider(1)}
              disabled={sliderPosition >= sliderMax - 1}
              aria-label="Show next collections"
            >
              ›
            </button>
          </div>

          <input
            className="collection-range w-full accent-black md:w-[min(30%,360px)] lg:w-[min(20%,360px)]"
            type="range"
            min="0"
            max={sliderMax}
            value={Math.min(sliderPosition, sliderMax)}
            onChange={(event) =>
              sliderRef.current?.scrollTo({
                left: Number(event.target.value),
                behavior: "auto",
              })
            }
            aria-label="Scroll through collections"
            aria-controls="collection-track"
            disabled={sliderMax === 0}
          />
        </div>
      </div>
    </section>
  );
}

export default Collection;