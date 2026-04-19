import axios from 'axios';
import React, { useEffect, useState } from 'react'
import HorSlider from './HorSlider';

const ShopBy = ({ filter, title }) => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchData = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/filter/${filter}`);
                if (isMounted) {
                    setProducts(res.data);
                    setLoading(false);
                }
            } catch (err) {
                if (isMounted) {
                    console.error(`Error while fetching products: ${err.message}`);
                    setError(err);
                    setLoading(false);
                }

            }
        }
        fetchData();
        return () => {
            isMounted = false;
        }
    }, [])

    return (
        <div className='my-8'>
            <h2 className='section-title text-2xl mb-6'>{title}</h2>
            <div className='overflow-x-auto overflow-y-hidden md:max-w-full scroll-container mb-6 mx-auto relative'>
                {loading && (
                    <div className='flex gap-4 py-4'>
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className='min-w-[250px] h-[300px] rounded-xl animate-shimmer' />
                        ))}
                    </div>
                )}
                {error && (
                    <div className='bg-red-50 text-red-600 p-4 rounded-xl text-sm'>
                        Unable to load products. Please try again later.
                    </div>
                )}
                <div className='flex flex-nowrap gap-4 pb-2'>
                    {Array.isArray(products) && products.map(elem => (
                        <HorSlider product={elem} key={elem._id} className="inline-block" home={true} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ShopBy