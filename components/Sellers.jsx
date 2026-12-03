import { FaEthereum } from "react-icons/fa";
import { SiSolana } from "react-icons/si";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { sellerdata } from "./Sellerdata";
import { useState } from "react";

function shortenAddress(address) {
  return `${address.slice(0, 7)}...${address.slice(-4)}`;
}

function Sellers() {
  const [showAll, setShowAll] = useState(false);
  const visibleSellers = showAll ? sellerdata : sellerdata.slice(0, 9);

  return (
    <section className="bg-[#FEFEE4EB]">
      {/* Header row */}
      <div className="mb-6 flex flex-col gap-4 px-4 py-4 md:mb-10 md:flex-row md:items-center md:justify-between md:px-8 lg:px-19 lg:py-2">
        <div className="flex w-fit flex-col items-center gap-3 self-center md:flex-row md:items-center md:gap-4 md:self-auto lg:mt-12 lg:justify-start">
          <h3 className="text-center text-xl font-semibold md:text-left lg:text-[1.3rem]">
            Our Top Sellers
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

        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center rounded-xl border-2 border-black py-2 md:w-auto md:border-0 md:py-0 lg:mt-12"
        >
          <span className="text-xl font-semibold text-[#FF6435] lg:text-[1.3rem]">
            Today
          </span>
          <RiArrowDropDownLine size={30} />
        </button>
      </div>

      {/* Sellers list */}
      <div className="mx-auto mt-5 grid max-w-[81rem] grid-cols-1 gap-x-10 gap-y-6 px-4 md:grid-cols-2 md:gap-y-8 md:px-8 xl:grid-cols-3 xl:px-0">
        {visibleSellers.map((seller, index) => (
          <div
            key={seller.id}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="w-6 shrink-0 text-sm md:text-base">
                {index + 1}.
              </span>
              <img
                src={seller.image}
                className="h-8 w-8 shrink-0 md:h-9 md:w-9"
                alt=""
              />

              <div className="min-w-0">
                <h4 className="truncate text-sm font-semibold md:text-base">
                  {seller.name}
                </h4>
                <h3
                  className="cursor-pointer truncate text-xs font-semibold md:text-base"
                  title={seller.wallet}
                >
                  {shortenAddress(seller.wallet)}
                </h3>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <h4 className="text-sm font-semibold md:text-base">
                {seller.volume}
              </h4>
              <h3 className="text-xs font-semibold md:text-base">
                {seller.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Show more / less */}
      <div className="mt-8 px-4 pb-7 text-center">
        {sellerdata.length > 9 && (
          <button
            className="w-full max-w-sm cursor-pointer rounded-lg bg-black px-6 py-3 font-semibold text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000] md:w-auto"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        )}
      </div>
    </section>
  );
}

export default Sellers;