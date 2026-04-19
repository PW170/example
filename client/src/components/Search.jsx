import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Search = () => {
    const [search, setSearch] = useState("");
    const [focused, setFocused] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (!search) {
            return alert("Enter something first!")
        }
        if (search.trim()) {
            navigate(`/search/${encodeURIComponent(search)}`);
            setSearch("")
        }
    };

    return (
        <form
            onSubmit={handleSearch}
            className={`flex items-center rounded-full border-2 transition-all duration-300 overflow-hidden ${focused
                ? 'border-gray-900 shadow-sm'
                : 'border-gray-200 hover:border-gray-300'
                }`}
        >
            <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder='Search shoes...'
                className='pl-4 pr-2 py-1.5 text-sm bg-transparent w-32 md:w-40 focus:w-48 transition-all duration-300'
            />
            <button type="submit" className='p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 mr-0.5'>
                <img src="/Navbar/search.png" alt="Search" className='w-4 h-4 opacity-60' />
            </button>
        </form>
    );
};

export default Search;
