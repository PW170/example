import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Search from './Search';
import { useWishList } from '../context/WishListContext';
import { useCart } from '../context/CartContext';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { list } = useWishList();
    const { cartList } = useCart();

    // Toggle the menu
    const toggleMenu = () => setIsOpen(prev => !prev);

    // Track scroll for header shadow effect
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/shoes/men', label: 'Men' },
        { path: '/shoes/women', label: 'Women' },
        { path: '/shoes/kids', label: 'Kids' },
        { path: '/about-us', label: 'About Us' },
    ];

    return (
        <nav className={`sticky top-0 z-40 text-sm bg-white flex flex-col md:flex-row md:items-center md:justify-between px-6 py-3 gap-2 transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
            <div className='flex justify-between items-center'>
                {/* Logo */}
                <Link
                    to="/"
                    className="logo text-2xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent hover:from-gray-700 hover:to-gray-400 transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                >
                    ShoeVista
                </Link>

                {/* Toggle Button for Mobile */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden flex items-center p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                    aria-label="Toggle menu"
                >
                    {
                        isOpen ? (
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                                <path d="M3 21.32L21 3.32001" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M3 3.32001L21 21.32" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                            </svg>
                        )
                    }
                </button>
            </div>

            {/* Navbar Links and Right Side Bar */}
            <div className={`flex flex-col md:flex-row md:items-center gap-4 ${isOpen ? 'block' : 'hidden md:flex'}`}>
                {/* Links */}
                <ul className='flex flex-col md:flex-row md:gap-1'>
                    {navLinks.map(({ path, label }) => (
                        <li key={path}>
                            <NavLink
                                to={path}
                                onClick={toggleMenu}
                                className={({ isActive }) =>
                                    `block px-3 py-2 rounded-lg transition-all duration-200 ${isActive
                                        ? 'font-semibold text-gray-900 bg-gray-100'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                    }`
                                }
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Right Side Bar */}
                <div className="flex items-center gap-3 mt-2 md:mt-0 md:ml-4">
                    <Search />
                    <div className='flex items-center gap-3'>
                        <NavLink
                            to="/wishlist"
                            onClick={toggleMenu}
                            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                        >
                            {list.length > 0 && (
                                <span className='absolute -top-0.5 -right-0.5 w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-semibold bg-red-500 text-white'>
                                    {list.length}
                                </span>
                            )}
                            <img src="/Navbar/wishlist.png" alt="wishlist" className='w-5 h-5' />
                        </NavLink>
                        <NavLink
                            to="/cart"
                            onClick={toggleMenu}
                            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                        >
                            {cartList.length > 0 && (
                                <span className='absolute -top-0.5 -right-0.5 w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-semibold bg-gray-900 text-white'>
                                    {cartList.length}
                                </span>
                            )}
                            <img src="/Navbar/cart.png" alt="cart" className='w-5 h-5' />
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;