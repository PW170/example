import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    const contactItems = [
        { src: "/Footer/telephone.png", alt: "Mobile", data: "+91 9876543210" },
        { src: "/Footer/email.png", alt: "Email", data: "shoevista@gmail.com" },
        { src: "/Footer/pin.png", alt: "Address", data: "ShoeVista, 45 Sapphire Road, Sector 22, <br />Gurgaon, Haryana, 122018, India" },
    ]

    return (
        <footer className='bg-gradient-to-b from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col items-start w-full mx-auto px-6 py-8 mt-12 text-sm'>
            <div className='flex justify-between flex-col items-start mt-2 md:flex-row md:justify-around md:w-full gap-8'>
                {/* Brand & Description */}
                <div className='max-w-xs'>
                    <Link to="/" className='logo text-2xl font-bold tracking-tight text-gray-900'>ShoeVista</Link>
                    <p className='text-gray-500 mt-3 leading-relaxed text-xs'>
                        Your ultimate destination for premium footwear. Discover the latest trends from top brands.
                    </p>
                </div>

                {/* Quick Links */}
                <ul className='flex justify-center items-start gap-3 flex-col'>
                    <li className='font-semibold text-sm text-gray-900 uppercase tracking-wider mb-1'>Quick Links</li>
                    {[
                        { to: '/about-us', label: 'About Us' },
                        { to: '/cart', label: 'Cart' },
                        { to: '/wishlist', label: 'Wishlist' },
                    ].map(link => (
                        <li key={link.to}>
                            <Link to={link.to} className='text-gray-500 hover:text-gray-900 transition-colors duration-200'>
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Categories */}
                <ul className='flex justify-center items-start gap-3 flex-col'>
                    <li className='font-semibold text-sm text-gray-900 uppercase tracking-wider mb-1'>Categories</li>
                    {[
                        { to: '/shoes/men', label: 'Men' },
                        { to: '/shoes/women', label: 'Women' },
                        { to: '/shoes/kids', label: 'Kids' },
                    ].map(link => (
                        <li key={link.to}>
                            <Link to={link.to} className='text-gray-500 hover:text-gray-900 transition-colors duration-200'>
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Contact */}
                <div>
                    <p className='font-semibold text-sm text-gray-900 uppercase tracking-wider mb-3'>Contact Us</p>
                    <div className='flex flex-col gap-3'>
                        {contactItems.map((elem, id) => (
                            <div className='flex items-start gap-2.5' key={id}>
                                <img src={elem.src} alt={elem.alt} className='w-4 h-4 mt-0.5 opacity-60' />
                                <p className='text-gray-500 text-xs leading-relaxed' dangerouslySetInnerHTML={{ __html: elem.data }} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className='w-full border-t border-gray-200 mt-8 pt-4 text-center'>
                <p className='text-gray-400 text-xs'>
                    © {new Date().getFullYear()} <span className='font-medium text-gray-500'>ShoeVista</span> • All rights reserved
                </p>
            </div>
        </footer>
    )
}

export default Footer