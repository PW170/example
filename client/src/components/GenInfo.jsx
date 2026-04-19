import React from 'react'
import { useNavigate } from 'react-router-dom';

const GenInfo = () => {
    const data = [
        {
            src: "/GenInfo/free-shipping.png",
            title: "Free Shipping",
            text: "On all orders"
        },
        {
            src: "/GenInfo/coins.png",
            title: "Payment Options",
            text: "COD, cards, mobile payments"
        },
        {
            src: "/GenInfo/product-return.png",
            title: "Free Returns",
            text: "Refunds within 7 days"
        },
        {
            src: "/GenInfo/support.png",
            title: "24/7 Support",
            text: "Always here to help"
        }
    ];

    return (
        <div className='flex justify-center items-center my-16 px-4'>
            <ul className='grid gap-6 grid-cols-2 lg:grid-cols-4 w-full max-w-screen-lg'>
                {
                    data.map((elem, id) => (
                        <li className='flex flex-col items-center bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100' key={id}>
                            <div className='flex-shrink-0 mb-3 p-3 bg-gray-50 rounded-full'>
                                <img src={elem.src} alt={elem.title} className='h-12 w-12' />
                            </div>
                            <div className='text-center'>
                                <p className='text-sm font-semibold text-gray-900 tracking-wide'>{elem.title}</p>
                                <p className='text-xs text-gray-400 mt-1'>{elem.text}</p>
                            </div>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}

export default GenInfo

export const Brands = () => {
    const navigate = useNavigate();

    const data = [
        { src: "/GenInfo/adidas.jpg", name: "Adidas", to: "/search/adidas" },
        { src: "/GenInfo/nike.png", name: "Nike", to: "/search/nike" },
        { src: "/GenInfo/skechers.jpg", name: "Skechers", to: "/search/skechers" },
        { src: "/GenInfo/puma.jpg", name: "Puma", to: "/search/puma" },
    ];

    return (
        <div className='flex flex-col items-center my-16 w-full px-4'>
            <h2 className='section-title text-2xl font-bold mb-8'>Top Brands</h2>
            <div className='flex flex-wrap justify-center gap-4'>
                {data.map((elem, id) => (
                    <div
                        key={id}
                        className='relative w-[280px] h-[280px] md:w-[300px] md:h-[300px] rounded-2xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500'
                        onClick={() => navigate(elem.to)}
                    >
                        <div className='absolute w-full flex justify-center items-center top-4 z-10'>
                            <span className='logo font-semibold text-lg bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full shadow-sm group-hover:bg-white/90 transition-all duration-300'>
                                {elem.name}
                            </span>
                        </div>
                        <img
                            src={elem.src}
                            alt={elem.name}
                            className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out'
                        />
                        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-8'>
                            <span className='text-white font-medium text-sm tracking-wider uppercase'>
                                Explore Collection →
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
