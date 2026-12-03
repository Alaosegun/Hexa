import footerlogo from "../src/assets/footerlogo.png";
import { FaTwitter, FaInstagram, FaDiscord } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";

const marketplaceLinks = [
  "Explore",
  "All NFTs",
  "How it Works",
  "Top Sellers",
  "Collections",
];

const companyLinks = [
  "About Us",
  "Careers",
  "Partners",
  "Blog",
  "Help Center",
];

const socialIcons = [FaTwitter, FaInstagram, FaDiscord, FaYoutube, CiMail];

function Footer() {
  return (
    <footer className="bg-[#171717]">
      <section className="bg-[#171717] px-[5%] py-10 text-white lg:py-15">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1.3fr] lg:gap-10">
          
          <div className="order-1 min-w-0 lg:order-4">
            <h3 className="text-center text-xl font-semibold text-[#FF6435] lg:text-left">
              Get Latest Updates
            </h3>

            <p className="mx-auto mt-3 max-w-[21rem] text-center text-[0.9rem] font-semibold lg:mx-0 lg:text-left">
              Join our mailing list and get notified about latest news, live
              bids, NFT Drops.
            </p>

            <form
              className="mt-4 flex flex-col gap-3 sm:flex-row"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                placeholder="Info@yourgmail.com"
                className="h-[3.3rem] w-full rounded-xl border-2 border-white bg-transparent px-3 text-center placeholder:text-gray-400 sm:flex-1 lg:text-left"
                type="email"
              />
              <button
                className="h-12 w-full cursor-pointer rounded-lg bg-white px-4 font-semibold text-[#FF6435] shadow-[-3px_3px_0_-1px_#171717,-3px_3px_0_0_#fff] sm:w-[8.5rem]"
                type="submit"
              >
                Join List
              </button>
            </form>
          </div>

         
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <img
              src={footerlogo}
              className="mx-auto w-24 lg:mx-0"
              alt="HEXA"
            />
            <p className="mx-auto mt-3 max-w-[19rem] text-[0.9rem] font-semibold lg:mx-0">
              The world’s largest digital marketplace for crypto profile
              pictures. Non-Fungible Tokens (NFTs). Buy, sell and explore
              amazing PFPs.
            </p>
          </div>

         
          <nav className="order-3 lg:order-2" aria-label="Marketplace">
            <details className="group lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between text-xl font-semibold text-[#FF6435]">
                Marketplace
                <span className="text-2xl text-white transition-transform group-open:rotate-180">
                  ⌄
                </span>
              </summary>
              <ul className="mt-4 space-y-3 text-[0.9rem] font-semibold">
                {marketplaceLinks.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </details>

            <div className="hidden lg:block">
              <h3 className="text-xl font-semibold text-[#FF6435]">
                Marketplace
              </h3>
              <ul className="mt-3 space-y-3 text-[0.9rem] font-semibold">
                {marketplaceLinks.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>
          </nav>

         
          <nav className="order-4 lg:order-3" aria-label="Company">
            <details className="group lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between text-xl font-semibold text-[#FF6435]">
                Company
                <span className="text-2xl text-white transition-transform group-open:rotate-180">
                  ⌄
                </span>
              </summary>
              <ul className="mt-4 space-y-3 text-[0.9rem] font-semibold">
                {companyLinks.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </details>

            <div className="hidden lg:block">
              <h3 className="text-xl font-semibold text-[#FF6435]">
                Company
              </h3>
              <ul className="mt-3 space-y-3 text-[0.9rem] font-semibold">
                {companyLinks.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>
          </nav>

          
          <div className="order-5 flex justify-center gap-4 lg:justify-start">
            {socialIcons.map((Icon, index) => (
              <span
                key={index}
                className="flex h-9 w-9 items-center justify-center rounded-[7px] bg-white text-black shadow-[-3px_3px_0_-1px_#171717,-3px_3px_0_0_#fff]"
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </span>
            ))}
          </div>
        </div>
      </section>

      
      <div className="bg-[#171717] px-[5%] text-white">
        <div className="flex flex-col border-t border-white/80 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="order-2 mt-5 text-center sm:order-1 sm:mt-0 sm:text-left">
            Copyright 2022 HEXA. All right reserved.
          </p>

          <nav
            className="order-1 flex justify-between sm:order-2 sm:justify-end sm:gap-10"
            aria-label="Legal"
          >
            <a href="/terms">Terms &amp; Condition</a>
            <a href="/privacy-policy">Privacy Policy</a>
          </nav>
        </div>
      </div>

      <div className="hidden h-1 w-full bg-[#168BFF] lg:block" />
    </footer>
  );
}

export default Footer;