import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { Empty, Error, Loading } from '../components/Loading';
import empty from "/empty.png";
import axios from 'axios';
import { Link } from 'react-router-dom';

const Cart = () => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartItems, setCartItems] = useState([]);
    const { cartList, toggleItemCart } = useCart();
    const DELIVERY_FEE = 0;
    const DISCOUNT_PERCENT = 10;

    useEffect(() => {
        let isMounted = true;

        if (!Array.isArray(cartList) || cartList.length === 0) {
            setLoading(false);
            setProducts([]);
            setCartItems([]);
            return;
        }

        const fetchData = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products/${cartList.join(',')}`);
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
    }, [cartList]);

    useEffect(() => {
        setCartItems(products.map(item => ({
            id: item._id,
            count: 1,
            subTotal: item.sellPrice
        })));
    }, [products]);


    const incCount = (id, price) => {
        setCartItems(prevItems => prevItems.map(e => {
            if (e.id === id) {
                if (e.count > 4) {
                    return e;
                } else {
                    return { ...e, count: e.count + 1, subTotal: (e.count + 1) * price };
                }
            }
            return e;
        }));
    };

    const decCount = (id, price) => {
        setCartItems(prevItems => prevItems.map(e => {
            if (e.id === id) {
                if (e.count <= 1) {
                    return e;
                } else {
                    return { ...e, count: e.count - 1, subTotal: (e.count - 1) * price };
                }
            }
            return e;
        }));
    };

    // Calculate subtotal, discount, and total
    const calculateTotals = () => {
        const subtotal = cartItems.reduce((total, item) => total + item.subTotal, 0);
        const discount = (DISCOUNT_PERCENT / 100) * subtotal;
        const total = subtotal - discount + DELIVERY_FEE;

        return { subtotal, discount, total };
    };

    const { subtotal, discount, total } = calculateTotals();

    return (
        <div className='min-h-[60vh]'>
            {loading && <Loading />}
            {error && <Error error={error} />}
            {products.length === 0 ? (
                <Empty page="Cart" img={empty} />
            ) : (
                <div className='max-w-screen-xl mx-auto px-4 py-8 animate-fade-in-up'>
                    <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">Your Cart</h1>
                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                        {/* Cart Items */}
                        <div className="flex flex-col w-full sm:w-3/5 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            {products.map((product, index) => {
                                const item = cartItems.find(e => e.id === product._id) || { count: 1 };
                                return (
                                    <div
                                        key={product.id}
                                        className={`flex items-start relative p-4 ${index < products.length - 1 ? 'border-b border-gray-100' : ''}`}>
                                        <button
                                            className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors duration-200 text-xs"
                                            onClick={() => toggleItemCart(product._id)}
                                        >
                                            ✕
                                        </button>
                                        <Link to={`/product-details/${product._id}`} className='w-24 h-24 flex-shrink-0 flex items-center justify-center mr-4'>
                                            <img src={product.img} alt={product.title} className='h-full object-contain' />
                                        </Link>
                                        <div className='flex flex-col gap-1.5 flex-grow pr-6'>
                                            <p className="text-sm md:text-base font-semibold text-gray-900">
                                                {product.title}
                                            </p>
                                            <div className="flex items-center gap-1 text-xs text-gray-400">
                                                <span>Qty:</span>
                                                <button
                                                    onClick={() => decCount(product._id, product.sellPrice)}
                                                    className={`w-6 h-6 rounded border border-gray-200 text-xs font-medium transition-colors duration-150 ${item.count <= 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                                                    disabled={item.count <= 1}
                                                >-</button>
                                                <span className='w-6 text-center font-semibold text-gray-700'>
                                                    {item.count}
                                                </span>
                                                <button
                                                    onClick={() => incCount(product._id, product.sellPrice)}
                                                    className={`w-6 h-6 rounded border border-gray-200 text-xs font-medium transition-colors duration-150 ${item.count >= 5 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                                                    disabled={item.count > 5}
                                                >+</button>
                                            </div>
                                            <p className="text-sm font-bold text-gray-900">
                                                {`\u20B9 ${new Intl.NumberFormat('en-IN').format(product.sellPrice)}`}
                                            </p>
                                            {item.subTotal !== product.sellPrice && (
                                                <p className="text-xs text-gray-400">
                                                    Subtotal: {`\u20B9 ${new Intl.NumberFormat('en-IN').format(item.subTotal)}`}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Order Summary */}
                        <div className="w-full sm:w-2/5 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:sticky sm:top-24">
                            <h2 className='font-bold text-gray-900 text-lg mb-4'>Order Summary</h2>
                            <div className="flex justify-between mb-3 text-sm text-gray-500">
                                <span>Subtotal</span>
                                <span className='font-medium text-gray-700'>{`\u20B9 ${new Intl.NumberFormat('en-IN').format(subtotal)}`}</span>
                            </div>
                            <div className="flex justify-between mb-3 text-sm text-gray-500">
                                <span>Discount ({DISCOUNT_PERCENT}%)</span>
                                <span className='font-medium text-emerald-500'>- {`\u20B9 ${new Intl.NumberFormat('en-IN').format(discount)}`}</span>
                            </div>
                            <div className="flex justify-between mb-4 text-sm text-gray-500">
                                <span>Delivery</span>
                                <span className='font-medium text-emerald-500'>{DELIVERY_FEE === 0 ? 'Free' : `\u20B9 ${new Intl.NumberFormat('en-IN').format(DELIVERY_FEE)}`}</span>
                            </div>
                            <div className='border-t border-gray-100 pt-4'>
                                <div className="flex justify-between font-bold text-gray-900 text-lg">
                                    <span>Total</span>
                                    <span>{`\u20B9 ${new Intl.NumberFormat('en-IN').format(total)}`}</span>
                                </div>
                            </div>
                            <button className='btn-primary w-full mt-6 py-3 text-center'>
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
