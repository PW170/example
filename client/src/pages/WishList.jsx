import React, { useEffect, useState } from 'react';
import axios from 'axios';
import box from "/box.png";
import { Empty, Error, Loading } from '../components/Loading';
import { useWishList } from '../context/WishListContext';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const WishList = () => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const { toggleItemCart, cartList } = useCart();
    const { toggleItemWishList, list } = useWishList();

    useEffect(() => {
        let isMounted = true;

        if (!Array.isArray(list) || list.length === 0) {
            setLoading(false);
            setProducts([]);
            return;
        }

        const fetchData = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products/${list}`);
                if (isMounted) {
                    if (res.data.message) {
                        setProducts([]);
                        setError(null);
                    } else {
                        setProducts(res.data);
                        setError(null);
                    }
                    setLoading(false);
                }
            } catch (err) {
                if (isMounted) {
                    console.error(`Error while fetching products: ${err.message}`);
                    setLoading(false);
                    setError(err);
                    setProducts([]);
                }
            }
        };
        fetchData();

        return () => {
            isMounted = false;
        };
    }, [list]);

    return (
        <div className="xs:w-[95vw] md:w-full max-w-screen-xl mx-auto py-8 px-4 min-h-[60vh]">
            {loading && <Loading />}
            {error && <Error error={error} />}
            {products.length === 0 ? (
                <Empty page="wishlist" img={box} />
            ) : (
                <div className='animate-fade-in-up'>
                    <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">Your Wishlist</h1>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {products.map((product) => (
                            <div
                                key={product._id}
                                className="bg-white rounded-xl border border-gray-100 hover:border-gray-300 overflow-hidden relative flex flex-col card-hover group"
                            >
                                <button
                                    onClick={() => toggleItemWishList(product._id)}
                                    className="absolute top-3 right-3 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-red-50 hover:scale-110 transition-all duration-200 text-xs"
                                >
                                    ✕
                                </button>
                                <Link
                                    to={`/product-details/${product._id}`}
                                    className="p-4 pb-2 flex items-center justify-center h-48"
                                >
                                    <img
                                        src={product.img}
                                        alt={product.title}
                                        className="h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                    />
                                </Link>
                                <div className="p-4 pt-2 flex flex-col flex-grow">
                                    <h2 className="text-sm font-semibold text-gray-800 truncate">{product.title}</h2>
                                    <p className="text-lg font-bold text-gray-900 mt-1">
                                        {`\u20B9 ${new Intl.NumberFormat('en-IN').format(product.sellPrice)}`}
                                    </p>
                                    <button
                                        onClick={() => toggleItemCart(product._id)}
                                        className={`mt-auto text-sm w-full py-2.5 rounded-lg font-medium transition-all duration-200 ${cartList.includes(product._id)
                                            ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                            : 'btn-primary'
                                            }`}
                                    >
                                        {cartList.includes(product._id) ? 'Remove from Cart' : 'Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default WishList;
