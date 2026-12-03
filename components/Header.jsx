import headimg from "../src/assets/headimg.png"
import countimg from "../src/assets/countimg.png"

import { useEffect, useState } from "react";

function Countdown() {
  const [secondsLeft, setSecondsLeft] = useState(10000 * 60 * 60 + 20 * 60 + 40);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((seconds) => Math.max(seconds - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  return (
    <span>
      {hours}h:{String(minutes).padStart(2, "0")}m:
      {String(seconds).padStart(2, "0")}s
    </span>
  );
}

function Header() {
  return (
    <header id="home" className="flex flex-col items-center gap-8 bg-[#FEFEE4EB] px-4 pb-10 pt-6 text-center font-sora md:px-8 lg:flex-row lg:justify-around lg:gap-0 lg:px-0 lg:pb-0 lg:pt-2 lg:text-left">
    
      <div className="contents lg:block">
        <div className="order-1 w-full">
          <h1 className="mx-auto max-w-sm text-3xl font-semibold md:max-w-xl md:text-5xl lg:mx-0 lg:w-135 lg:max-w-none lg:text-6xl">
            Explore, Collect and Sell Exclusive NFT{" "}
            <span className="text-[#FF6435]">Avatars</span>
          </h1>

          <h4 className="mx-auto max-w-xs pt-4 text-base font-normal md:max-w-md md:text-lg lg:mx-0 lg:w-80 lg:max-w-none lg:pt-8 lg:text-[1.2rem]">
            Digital Marketplace for buying and selling amazing NFT Profile
            Pictures <span className="text-[#FF6435]">(PFPs).</span>
          </h4>

          <div className="mx-auto flex max-w-sm gap-4 pt-6 font-semibold md:max-w-md lg:mx-0 lg:max-w-none lg:gap-5 lg:pt-8">
            <button className="flex-1 cursor-pointer rounded-xl bg-black p-4 text-sm text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000] lg:w-35 lg:flex-none">
              Explore
            </button>
            <button className="flex-1 cursor-pointer rounded-xl bg-[#FF521B] p-4 text-sm text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000] lg:w-35 lg:flex-none">
              Create
            </button>
          </div>
        </div>


        <section className="order-3 flex w-full max-w-sm justify-between gap-2 font-sora md:max-w-md lg:max-w-none lg:justify-start lg:pt-16">
          <div className="text-center lg:text-left">
            <h3 className="text-2xl font-semibold md:text-3xl">85k+</h3>
            <h4 className="font-normal text-[#FF521B]">Artworks</h4>
          </div>
          <div className="text-center lg:text-left">
            <h3 className="text-2xl font-semibold md:text-3xl">34k+</h3>
            <h4 className="font-normal text-[#FF521B]">Auctions</h4>
          </div>
          <div className="text-center lg:text-left">
            <h3 className="text-2xl font-semibold md:text-3xl">30k+</h3>
            <h4 className="font-normal text-[#FF521B]">Artists</h4>
          </div>
        </section>
      </div>

      <div className="order-2 flex w-full flex-col items-center lg:block lg:w-auto">
        <img
          className="w-full max-w-sm md:max-w-md lg:w-130 lg:max-w-none"
          src={headimg}
          alt="Featured NFT avatar"
        />

        <section className="mt-3 flex w-full max-w-sm items-center justify-between gap-2 rounded-[15px] border-3 border-black bg-white p-3 text-left font-semibold md:max-w-md md:gap-4 md:p-4 lg:w-127 lg:max-w-none lg:justify-start lg:gap-6 lg:p-5">
          <div className="flex items-center gap-2 lg:gap-3">
            <img className="h-8 w-8 lg:h-10 lg:w-10" src={countimg} alt="" />
            <div>
              <h4 className="text-[0.7rem] text-[#FF521B] md:text-base lg:text-[1.3rem]">HAPE#383</h4>
              <h5 className="text-[0.55rem] md:text-xs lg:text-[0.75rem]">HAPE PRIME</h5>
            </div>
          </div>
          <div>
            <h4 className="text-[0.7rem] text-[#FF521B] md:text-base lg:text-[1.3rem]">1.43 ETH</h4>
            <h5 className="text-[0.55rem] md:text-xs lg:text-[0.75rem]">Current Bid</h5>
          </div>
          <div>
            <h4 className="text-[0.7rem] text-[#FF521B] md:text-base lg:text-[1.3rem]">
              <Countdown />
            </h4>
            <h5 className="text-[0.55rem] md:text-xs lg:text-[0.75rem]">Remaining time</h5>
          </div>
        </section>

      
        <div className="mt-4 flex gap-2 lg:hidden">
          <span className="h-1 w-8 rounded-full bg-black" />
          <span className="h-1 w-8 rounded-full bg-black/30" />
          <span className="h-1 w-8 rounded-full bg-black/30" />
        </div>
      </div>
    </header>
  );
}

export default Header;