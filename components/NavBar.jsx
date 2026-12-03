import { useState } from 'react'
import hexalogo from '../src/assets/hexalogo.png'
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";

const links = [
    { label: 'Home', href: '#home' },
    { label: 'Explore', href: '#explore' },
    { label: 'Market Place', href: '#marketplace' },
    { label: 'Create', href: '#create' },
]

function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <nav className='sticky scroll-mt-20 top-0 z-50 flex items-center justify-between bg-[#FEFEE4EB] px-4 py-3 font-sora font-medium md:px-8 lg:px-23 lg:py-2'>
            <a href="#home">
                <img className='w-16 md:w-20 lg:w-22' src={hexalogo} alt="Hexa logo" />
            </a>

            <ul className='hidden gap-10 lg:flex'>
                {links.map((link) => (
                    <li key={link.label}>
                        <a
                            href={link.href}
                            className='cursor-pointer transition-colors hover:text-[#FF6435]'
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Right side */}
            <div className='flex items-center gap-4 lg:gap-5'>
                <FaSearch className='cursor-pointer text-lg md:text-xl' />

                {/* Desktop button */}
                <button className='hidden w-40 cursor-pointer rounded-xl bg-black p-4 text-sm text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000] lg:block'>
                    Connect Wallet
                </button>

                {/* Hamburger (mobile + tablet) */}
                <button
                    className='cursor-pointer text-2xl lg:hidden'
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                >
                    {open ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile / tablet dropdown */}
            {open && (
                <div className='absolute left-0 top-full w-full bg-[#FEFEE4] px-4 py-6 shadow-md md:px-8 lg:hidden'>
                    <ul className='flex flex-col gap-5'>
                        {links.map((link) => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    className='block cursor-pointer'
                                    onClick={() => setOpen(false)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <button className='mt-6 w-full cursor-pointer rounded-xl bg-black p-4 text-sm text-white shadow-[3px_3px_0_0_#fff,3px_3px_0_0.5px_#000]'>
                        Connect Wallet
                    </button>
                </div>
            )}
        </nav>
    )
}

export default Navbar;