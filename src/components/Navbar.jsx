import React, { useState } from 'react'
import { FiMenu } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
    const [bar,setBar]=useState(false);
  return (
     <header className='sticky top-0 z-50 border-b border-slate-200 bg-white opacity-95'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <div className='flex h-16 items-center justify-between'>
                {/* logo */}
                <a href="#" className='flex gap-2 '>
                    <div className='flex h-10 w-10 font-bold items-center justify-center rounded-2xl  bg-blue-700 text-white shadow-2xl shadow-blue-300'>W</div>
                    <span className='text-xl font-bold flex items-center'>Wanderly</span>
                </a>
                <nav className='hidden items-center gap-8 md:flex'>
                {/* Desktop navigation */}
                   <a href="#destinations" className='text-sm font-medium text-slate-600 hover:text-blue-600'>
                    Destinations
                   </a>
                   <a href="#tours" className='text-sm font-medium text-slate-600 hover:text-blue-600'>
                    Tours
                   </a>
                   <a href="#pricings" className='text-sm font-medium text-slate-600 hover:text-blue-600'>
                    Pricing
                   </a>
                   <a href="#reviews" className='text-sm font-medium text-slate-600 hover:text-blue-600'>
                    Reviews
                   </a>
                </nav>

                {/* Desktop Button */}
                <button className='hidden rounded-lg px-5 py-2.5 text-white bg-blue-600 text-sm font-semibold transition hover:bg-blue-700  md:block cursor-pointer '>Book a Trip</button>
                {/* Mobile Menu */}
                <div className='relative md:hidden'>
                    <button className='text-2xl text-slate-700 md:hidden' onClick={()=>setBar(!bar)}>
                    {bar?<RxCross2/>:<FiMenu/>}
                    </button>
                {bar && 
                <div className='absolute right-6 top-6 bg-white flex flex-col justify-center shadow-md shadow-slate-400 w-[130px]'>
                    <div className=' hover:bg-gray-50 px-4 py-1 hover:text-blue-600 cursor-pointer'>
                       <a href="#destinations" className='text-sm font-medium text-slate-600 '>
                    Destinations
                   </a>
                    </div>
                    <div className=' hover:bg-gray-50 px-4 py-1 hover:text-blue-600 cursor-pointer'>
                        <a href="#tours" className='text-sm font-medium text-slate-600 '>
                    Tours
                   </a>
                    </div>
                   <div className=' hover:bg-gray-50 px-4 py-1 hover:text-blue-600 cursor-pointer'>
                    <a href="#pricings" className='text-sm font-medium text-slate-600 '>
                    Pricing
                   </a>
                   </div>
                   <div className=' hover:bg-gray-50 px-4 py-1 hover:text-blue-600 cursor-pointer'>
                    <a href="#reviews" className='text-sm font-medium text-slate-600 '>
                    Reviews
                   </a>
                   </div>
                   <div className=' px-4 py-2 cursor-pointer'>
                    <button className='rounded-md px-3 py-2 text-white bg-blue-600 text-sm font-semibold transition hover:bg-blue-700 cursor-pointer'>Book a Trip</button>

                   </div>
                   

                </div>
            }

                </div>
                
                

            </div>

            

        </div>
     </header>
  )
}

export default Navbar
