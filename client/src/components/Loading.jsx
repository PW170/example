import React from 'react'
import { NavLink } from 'react-router-dom'

export const Loading = () => {
    return (
        <div className='flex flex-col items-center justify-center py-16 gap-4'>
            <div className='w-10 h-10 border-3 border-gray-200 border-t-gray-800 rounded-full' style={{ animation: 'spin 0.8s linear infinite' }}></div>
            <p className='text-sm text-gray-400 font-medium'>Loading products...</p>
        </div>
    )
}

export const Error = ({ error }) => {
    return (
        <div className='flex items-center justify-center py-12 px-4'>
            <div className='bg-red-50 border border-red-100 rounded-xl p-6 max-w-md text-center'>
                <span className='text-2xl'>⚠️</span>
                <p className='text-red-600 font-medium mt-2 text-sm'>
                    {error.message || 'Something went wrong.'}
                </p>
                <p className='text-red-400 text-xs mt-1'>Please try refreshing the page.</p>
            </div>
        </div>
    )
}

export const Empty = ({ page, img }) => {
    return (
        <div className='w-5/6 max-w-lg mx-auto my-12 py-16 flex flex-col justify-center items-center bg-white rounded-2xl border border-gray-100 shadow-sm'>
            <img src={img} alt="Empty icon" className='h-32 opacity-60 mb-6' />
            <p className='text-xl font-semibold text-gray-800'>Your {page} is empty!</p>
            <p className='text-gray-400 text-sm mt-2 text-center px-4'>You haven't added any items to your {page} yet.</p>
            <NavLink to="/" className='mt-6 btn-primary text-sm'>
                Start Shopping →
            </NavLink>
        </div>
    )
}
