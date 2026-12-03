import { useEffect, useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FaFire } from "react-icons/fa6";
import { IoHeartSharp } from "react-icons/io5";
import { HiMiniCheckCircle } from "react-icons/hi2";
import { CiClock2 } from "react-icons/ci";
import { livedropdata } from "./Livedropdata";

function Countdown({ initialSeconds = 10 * 60 * 60 + 20 * 60 + 40 }) {
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds);

  useEffect(() => {
    const endsAt = Date.now() + initialSeconds * 1000;
    let intervalId;

    function updateCountdown() {
      const secondsLeft = Math.max(
        0,
        Math.ceil((endsAt - Date.now()) / 1000)
      );

      setRemainingSeconds(secondsLeft);

      if (secondsLeft === 0) {
        clearInterval(intervalId);
      }
    }

    intervalId = setInterval(updateCountdown, 1000);
    updateCountdown();

    return () => clearInterval(intervalId);
  }, [initialSeconds]);

  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  return (
    <time
      className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#191919] bg-white px-1.5 py-1 text-[0.55rem] font-bold leading-tight text-[#FF5938] md:border-2 md:px-2 md:py-2 md:text-[0.7rem] lg:text-[0.8rem]"
      role="timer"
      aria-live="off"
    >
      {hours}h:{String(minutes).padStart(2, "0")}m:
      {String(seconds).padStart(2, "0")}s
    </time>
  );
}

function Livedrop() {
  const [visibleCount, setVisibleCount] = useState(6);
  const visibleNfts = livedropdata.slice(0, visibleCount);

  return (
    <section className="bg-[#FEFEE4]" id="explore">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 px-4 py-2 md:flex-row md:items-center md:justify-between md:px-8 lg:px-10">
        <div className="mt-8 flex items-center justify-center gap-4 md:justify-start lg:mt-20">
          <h3 className="text-xl font-semibold lg:text-[1.3rem]">Live NFT Drops</h3>
          <FaFire className="text-[#FF6435]" />
        </div>

        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center rounded-xl border-2 border-black py-2 md:mt-8 md:w-auto md:border-0 md:py-0 lg:mt-20"
        >
          <span className="text-xl font-semibold text-[#FF6435] lg:text-[1.3rem]">
            This week
          </span>
          <RiArrowDropDownLine size={30} />
        </button>
      </div>

      {/* Grid: 2 cols on mobile + tablet, 3 on desktop */}
      <div className="grid grid-cols-2 justify-items-center gap-3 px-3 md:gap-x-6 md:gap-y-8 md:px-8 lg:grid-cols-3 lg:gap-x-0 lg:gap-y-13 lg:px-0">
        {visibleNfts.map((nft) => (
          <div
            key={nft.id}
            className="w-full rounded-xl border-2 bg-white p-2 md:rounded-2xl md:px-5 md:py-5 lg:max-w-100 lg:px-6"
          >
            <img
              className="aspect-square w-full rounded-lg border-2 object-cover md:rounded-xl"
              src={nft.image}
              alt={nft.title}
            />

            {/* Title + likes */}
            <div className="mt-2 flex items-center justify-between gap-1 md:gap-2">
              <h3 className="min-w-0 truncate text-[0.7rem] font-semibold md:text-base lg:text-[1.1rem]">
                <span className="text-[#FF6435]">“</span>
                {nft.title}
                <span className="text-[#FF6435]">”</span>
              </h3>

              <h4 className="flex shrink-0 items-center text-[0.65rem] font-semibold md:text-sm lg:text-base">
                {nft.likes}
                <IoHeartSharp className="ml-0.5 text-red-600 md:ml-1" />
              </h4>
            </div>

            {/* Creator + bid */}
            <div className="mt-2 flex items-center justify-between gap-1 md:mt-3 md:gap-2">
              <div className="flex min-w-0 items-center gap-1 md:gap-2">
                <img
                  className="h-6 w-6 shrink-0 rounded-full md:h-8 md:w-8 lg:h-10 lg:w-10"
                  src={nft.ownerImage}
                  alt=""
                />
                <div className="min-w-0">
                  <h5 className="text-[0.5rem] font-semibold md:text-[0.65rem] lg:text-[0.7rem]">
                    Created By
                  </h5>
                  <h4 className="flex items-center text-[0.55rem] font-semibold md:text-[0.8rem] lg:text-[0.85rem]">
                    <span className="truncate">{nft.owner}</span>
                    <HiMiniCheckCircle className="ml-0.5 shrink-0 text-[#2F88E4] md:ml-1" />
                  </h4>
                </div>
              </div>

              <div className="shrink-0">
                <h5 className="text-[0.5rem] font-semibold md:text-[0.65rem] lg:text-[0.7rem]">
                  Current Bid
                </h5>
                <h4 className="text-[0.6rem] font-semibold md:text-[0.85rem] lg:text-[0.9rem]">
                  {nft.bid}
                </h4>
              </div>
            </div>

            {/* Timer + button */}
            <div className="mt-2 flex items-center justify-between gap-1 md:mt-3 md:gap-2">
              <div className="flex min-w-0 items-center gap-0.5 md:gap-1">
                <CiClock2 className="h-3 w-3 shrink-0 md:h-4 md:w-4 lg:h-5 lg:w-5" />
                <Countdown />
              </div>

              <button className="shrink-0 cursor-pointer rounded-md bg-black px-2 py-1 text-[0.55rem] font-semibold text-white shadow-[2px_2px_0_0_#fff,2px_2px_0_0.5px_#000] md:rounded-lg md:p-2 md:text-sm lg:w-21.5 lg:shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000]">
                Place Bid
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load more / show less */}
      <div className="mt-8 flex flex-col items-center justify-center gap-3 px-4 pb-5 md:flex-row">
        {visibleCount < livedropdata.length && (
          <button
            className="w-full max-w-sm cursor-pointer rounded-lg bg-black px-6 py-3 font-semibold text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000] md:mb-5 md:w-auto"
            onClick={() => setVisibleCount((count) => count + 6)}
          >
            Load More
          </button>
        )}

        {visibleCount > 6 && (
          <button
            className="w-full max-w-sm cursor-pointer rounded-lg border-2 border-black px-6 py-3 font-semibold shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000] md:mb-5 md:w-auto"
            onClick={() => setVisibleCount(6)}
          >
            Show Less
          </button>
        )}
      </div>
    </section>
  );
}

export default Livedrop;