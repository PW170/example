import React, { forwardRef } from 'react';

const SortMenu = forwardRef(({ products, setData, isVisible, setVisibility }, ref) => {
    const sortBtns = [
        { name: "Best sellers", value: "rating", order: "-1" },
        { name: "Price: Low-High", value: "sellPrice", order: "1" },
        { name: "Price: High-Low", value: "sellPrice", order: "-1" },
    ];

    const toggleSortMenu = () => setVisibility(prev => !prev);

    const handleSort = (btn) => {
        const { value, order } = btn;
        const sortedData = [...products].sort((a, b) => {
            if (value === "sellPrice") {
                return order === "1" ? a.sellPrice - b.sellPrice : b.sellPrice - a.sellPrice;
            }
            if (value === "rating") {
                return order === "1" ? a.rating - b.rating : b.rating - a.rating;
            }
            return 0;
        });
        setData(sortedData);
        setVisibility(false);
    };

    return (
        <div className='xs:mx-2 text-sm md:text-sm relative' ref={ref}>
            <button
                className='flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-200 font-medium'
                onClick={toggleSortMenu}
                aria-expanded={isVisible}
                aria-haspopup="true"
            >
                <span>Sort</span>
                <svg className='w-3.5 h-3.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4' />
                </svg>
            </button>
            {isVisible && (
                <div className='flex flex-col z-20 absolute mt-1 rounded-xl shadow-lg bg-white border border-gray-100 overflow-hidden min-w-[180px]'>
                    {sortBtns.map((btn, id) => (
                        <button
                            className='w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-colors duration-150'
                            onClick={() => handleSort(btn)}
                            key={id}
                        >
                            {btn.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
});

export default SortMenu;
