import marketplace from "../src/assets/marketplace.svg"

function Marketsection() {
  return (
    <section className="bg-[#FEFEE4EB] font-sora" id="marketplace">
      <div className="flex flex-col-reverse items-center gap-8 px-4 py-8 text-center md:px-8 lg:flex-row lg:justify-between lg:gap-0 lg:px-21 lg:py-2 lg:text-left">
        {/* Orbit graphic */}
        <div className="lg:mt-10">
          <img
            src={marketplace}
            className="w-full max-w-xs md:max-w-sm lg:w-110 lg:max-w-none"
            alt="HEXA marketplace creators orbiting the logo"
          />
        </div>

        {/* Text */}
        <div className="lg:mt-10">
          <h2 className="mx-auto max-w-xs text-2xl font-semibold md:max-w-lg md:text-4xl lg:mx-0 lg:w-120 lg:max-w-none lg:text-[2.1rem]">
            The <span className="text-[#FF6435]">Leading</span> Marketplace For NFT{" "}
            <span className="text-[#FF6435]">Avatars</span>
          </h2>

          <p className="mx-auto mt-4 max-w-sm text-base md:max-w-xl md:text-lg lg:mx-0 lg:mt-5 lg:w-140 lg:max-w-none lg:text-[1.375rem]">
            HEXA is a place to discover digital art and NFT collections. Explore
            distinctive work, meet the creators behind it, and find pieces that
            speak to you. Start browsing and find something worth adding to your
            collection.
          </p>

          <button className="mt-6 w-full max-w-xs cursor-pointer rounded-[8px] bg-black p-3 text-sm text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000] md:w-55 lg:mt-5 lg:p-2">
            Explore Our Marketplace
          </button>
        </div>
      </div>
    </section>
  )
}

export default Marketsection