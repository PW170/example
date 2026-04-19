import React from 'react'
import { Link } from 'react-router-dom';
import { useWishList } from '../context/WishListContext';

const ProductCard = ({ product, home }) => {
    const { toggleItemWishList, list } = useWishList();

    const { img, title, sellPrice, brand, category, mrp, discount, rating } = product;
    return (
        <div
            className={`xs:text-xs xs:mx-1 my-2 xs:w-full xs:h-[260px] md:h-[360px]
                md:mx-2 flex justify-between flex-col bg-white rounded-xl border border-gray-100 hover:border-gray-300 p-3 relative font-medium card-hover group`}>
            <button onClick={() => toggleItemWishList(product._id)} className='z-10 w-7 h-7 absolute top-2 left-2 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform duration-200'>
                {
                    list.includes(product._id) ? "❤️" : "🤍"
                }
            </button>
            {/* Best Seller Badge */}
            {rating > 3.9 && !home && (
                <span className='badge-bestseller absolute top-2 right-2'>
                    Best Seller
                </span>
            )}

            <Link to={`/product-details/${product._id}`} className='h-full' >
                {/* Img */}
                <div className='h-4/6 flex items-center justify-center'>
                    <img className='w-5/6 mx-auto group-hover:scale-105 transition-transform duration-500' src={img} alt={title} />
                </div>
                {/* Title */}
                <div className='h-1/6 flex flex-col justify-end items-start xs:mt-2 md:mt-4'>
                    <p className='md:text-sm font-semibold text-gray-800 truncate w-full'>{title}</p>
                    <div className='flex justify-between w-full text-gray-400 xs:text-xs md:text-xs mt-0.5'>
                        <p className='font-medium text-gray-500'>{brand}</p>
                        <p>{category == "child" ? `Kids` : category == "men" ? `Men's` :
                            category === "women" ? `Women's` : 'Unisex'} Shoes</p>
                    </div>
                </div>
                {/* Price */}
                <div className='h-1/6 flex justify-start items-center xs:gap-1 md:gap-2 pb-1'>
                    <p className='font-bold text-gray-900 xs:text-base md:text-lg'>
                        {`\u20B9 ${new Intl.NumberFormat('en-IN').format(sellPrice)}`}
                    </p>
                    <p className='line-through text-gray-300 md:text-xs'>{mrp}</p>
                    <p className='text-emerald-500 font-semibold md:text-xs'>{discount}% off</p>
                </div>
            </Link >
        </div>
    )
}

export default ProductCard
