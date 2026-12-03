import wallet from "../src/assets/wallet.png"
import design from "../src/assets/design.png"
import handshake from "../src/assets/handshake.png"
import vector from "../src/assets/Vector.png"

const steps = [
  {
    icon: wallet,
    alt: "Wallet",
    title: "Set Up your Crypto Wallet",
    text: "On Hexa, go to your profile and click “My Collection” Create your collection, Add social links, profile, banner images",
    titleLg: "lg:mt-4 lg:w-60",
    textLg: "lg:mt-3 lg:w-60",
  },
  {
    icon: design,
    alt: "Design",
    title: "Upload your NFTS",
    text: "On Hexa, go to your profile and click “My Collection” Create your collection, Add social links, profile, banner images",
    titleLg: "lg:mt-5",
    textLg: "lg:mt-5 lg:w-70",
  },
  {
    icon: handshake,
    alt: "Handshake",
    title: "Create Your Collection",
    text: "Hexa supports JPG, PNG, GIF, TIFF formats. The max file size is 100MB. Click on the “Add New Items” button.",
    titleLg: "lg:mt-5",
    textLg: "lg:mt-5 lg:w-70",
  },
  {
    icon: vector,
    alt: "Listing",
    title: "List Your NFTs For Sale",
    text: "Upload your image, then pick the available supply. Then you are done. Definitely, you are the owner of an NFT.",
    titleLg: "lg:mt-5",
    textLg: "lg:mt-5 lg:w-70",
  },
]

function Create() {
  return (
    <section className="bg-[#FEFEE4] font-sora " id="create">
      {/* Title */}
      <div className="px-4 py-6 md:px-8 lg:px-15 lg:py-1">
        <h4 className="text-center text-xl font-semibold md:text-2xl lg:text-left lg:text-[1.6rem]">
          Create and sell your own NFTS
        </h4>
      </div>

      {/* Cards: 1 col mobile, 2 col tablet, row on desktop */}
      <div className="mt-16 grid grid-cols-1 justify-items-center gap-x-5 gap-y-16 px-4 md:grid-cols-2 md:px-8 lg:mt-30 lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-5 lg:px-0">
        {steps.map((step) => (
          <div
            key={step.title}
            className="relative flex w-full max-w-sm flex-col items-center justify-center rounded-3xl border-4 border-white bg-[#EBEBEBB2] px-6 pb-8 pt-14 text-center lg:h-65 lg:w-80 lg:max-w-none lg:px-0 lg:pb-0 lg:pt-0"
          >
            {/* Icon badge, centered on the card's top edge */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full border-4 border-[#FF4D1D] bg-white p-3 lg:-top-14 lg:p-5">
              <img
                className="h-12 w-12 object-contain lg:h-16 lg:w-16"
                src={step.icon}
                alt={step.alt}
              />
            </div>

            <h3 className={`mt-2 text-xl font-semibold lg:text-[1.4rem] ${step.titleLg}`}>
              {step.title}
            </h3>
            <h4 className={`mt-3 w-full text-sm font-normal md:text-[0.95rem] ${step.textLg}`}>
              {step.text}
            </h4>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 flex justify-center px-4 lg:mt-9">
        <button className="mb-5 w-full max-w-xs cursor-pointer rounded-lg bg-black px-6 py-3 font-semibold text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000] lg:w-47 lg:max-w-none">
          Get Started Now
        </button>
      </div>
    </section>
  )
}

export default Create