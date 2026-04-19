import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Error, Loading } from './Loading';
import Similar from './Similar';
import ReactStars from 'react-stars';
import { useWishList } from '../context/WishListContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    // Destructure context values for wishlist and cart operations
    const { toggleItemWishList, list } = useWishList();
    const { toggleItemCart, cartList } = useCart();

    // Get the product ID from the URL params
    const { id } = useParams();
    
    // State variables to manage product data, loading, error, and quantity
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [count, setCount] = useState(1);

    // Increment quantity with a maximum limit
    const incCount = () => {
        if (count >= 5) {
            return alert("You can only purchase a maximum of 5 units per item.");
        }
        setCount(prev => prev + 1);
    };

    // Decrement quantity with a minimum limit
    const decCount = () => {
        if (count <= 1) {
            return alert("The quantity cannot be less than 1.");
        }
        setCount(prev => prev - 1);
    };

    // Fetch product data from API when component mounts or `id` changes
    useEffect(() => {
        let isMounted = true;
        const fetchData = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/product/${id}`);
                if (isMounted) {
                    setProduct(res.data);
                    setLoading(false);
                }
            } catch (err) {
                if (isMounted) {
                    console.error(`Error while fetching products: ${err.message}`);
                    setError(err);
                    setLoading(false);
                }
            }
        };
        fetchData();
        return () => {
            isMounted = false; // Clean up to avoid setting state on an unmounted component
        };
    }, [id]);

    // Placeholder description for the product
    const desc = `Lorem ipsum dolor sit amet consectetur adipisicing elit.Sequi, 
    laudantium? Quaerat, magni.Consectetur modi vel adipisci voluptatum tenetur 
    repellendus non vero eveniet, quia laborum tempora saepe aut labore deleniti 
    assumenda! Lorem ipsum dolor sit amet consectetur adipisicing elit.Sequi, 
    laudantium? Quaerat, magni.Consectetur modi vel adipisci voluptatum tenetur 
    repellendus non vero eveniet, quia laborum tempora saepe aut labore deleniti 
    assumenda!`;

    return (
        <>
            {
                // Show loading spinner while data is being fetched
                loading ? <Loading /> : error ? <Error error={error} /> : (
                    <div className='xs:w-[95vw] sm:w-[90vw] md:w-full md:max-w-screen-xl mx-auto my-8 animate-fade-in-up'>
                        <div className='flex xs:justify-start xs:items-start xs:p-4 md:p-8 md:mx-4 md:justify-between md:items-start bg-white rounded-2xl border border-gray-100 shadow-sm xs:flex-col md:flex-row'>
                            <div className='md:w-2/3 xs:w-full relative md:border-r border-gray-100 md:pr-4'>
                                {/* Button to add/remove from wishlist */}
                                <button onClick={() => toggleItemWishList(product._id)} className='z-20 absolute top-2 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform duration-200'>
                                    {
                                        list.includes(product._id) ? "❤️" : "🤍"
                                    }
                                </button>
                                {/* Product image */}
                                <img src={product.img} alt={product.title} className='md:w-2/3 m-auto xs:my-8 hover:scale-105 transition-transform duration-500' />
                            </div>
                            <div className='md:w-1/2 xs:w-full flex flex-col md:justify-between md:pl-6 md:ml-4 h-full'>
                                <div>
                                    {/* Product title and brand */}
                                    <p className='text-2xl md:text-3xl font-bold text-gray-900'>{product.title}</p>
                                    <p className='text-gray-400 font-medium mt-1'>{product.brand}</p>
                                </div>
                                <div className='flex gap-3 items-baseline my-4'>
                                    {/* Product price and discount */}
                                    <p className='text-2xl font-bold text-gray-900'>
                                        {`\u20B9 ${new Intl.NumberFormat('en-IN').format(product.sellPrice)}`}
                                    </p>
                                    <p className='line-through text-sm text-gray-300'>{product.mrp} </p>
                                    {product.discount ? (
                                        <span className='text-sm font-semibold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md'>{product.discount}% off</span>
                                    ) : ''}
                                </div>
                                <div className='flex flex-col mb-4'>
                                    <div className='flex gap-2 items-center'>
                                        {/* Product rating */}
                                        <span className='text-sm font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded-md'>
                                            {product.rating}
                                        </span>
                                        <ReactStars
                                            count={5}
                                            value={product.rating}
                                            size={20}
                                            color2={'#FFD700'}
                                            color1={'#e7e7e7'}
                                            edit={false}
                                            half={true}
                                        />
                                        <p className='xs:text-xs sm:text-sm text-gray-400'>{product.reviews} reviews</p>
                                    </div>
                                    <p className='text-gray-400 text-xs mt-2'>{product.orders ? product.orders + ` bought in past month` : ''} </p>
                                </div>
                                <div className='flex items-center gap-1 my-3'>
                                    {/* Quantity control buttons */}
                                    <span className='text-sm text-gray-500 mr-2'>Qty:</span>
                                    <button onClick={decCount} className='w-8 h-8 text-sm rounded-lg border border-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-200 font-medium'>-</button>
                                    <p className='w-10 h-8 text-sm text-center leading-8 font-semibold'>{count}</p>
                                    <button onClick={incCount} className='w-8 h-8 text-sm rounded-lg border border-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-200 font-medium'>+</button>
                                </div>
                                <div className='flex flex-col gap-2 mt-4'>
                                    {/* Add to cart button */}
                                    <button
                                        className='btn-primary w-full sm:w-2/3 text-center'
                                        onClick={() => toggleItemCart(product._id)}
                                    >{cartList.includes(product._id) ? 'Remove from Cart' : "Add to Cart"}</button>
                                    {/* Buy now button */}
                                    <button
                                        className='btn-outline w-full sm:w-2/3 text-center'
                                    >Buy Now</button>
                                </div>
                            </div>
                        </div>
                        {/* Product description */}
                        <div className='mt-10 md:mx-4 bg-white rounded-2xl border border-gray-100 p-6 md:p-8'>
                            <p className='text-lg font-bold text-gray-900 mb-4'>Description</p>
                            <p className='text-gray-500 leading-relaxed text-sm xs:w-full md:w-2/3'>{desc + desc}</p>
                        </div>
                        {/* Similar products section */}
                        <div className='mt-12 md:mx-4'>
                            <h2 className='section-title text-2xl mb-6'>You May Also Like</h2>
                            <Similar gender={product.category} id={id} home={1} />
                        </div>
                    </div>
                )
            }
        </>
    );
}

export default ProductDetails;
