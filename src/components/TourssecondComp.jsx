import React from 'react'

const TourssecondComp = () => {
  return (
    <section className='bg-slate-950 w-full'>
        <div className='mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8'>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className='py-25'>
                    <p className='text-blue-300 text-sm tracking-wider font-semibold'>THE WANDERLY WAY</p>
                    <p className='font-bold text-4xl mt-3 text-white'>Less planning stress. More <br /> <span className='text-blue-300'>“remember when?”</span></p>
                    <p className='leading-relaxed mt-2 text-gray-200 mt-7'>A good trip is more than a destination. We help you get to the moments that make it yours.</p>
                    <button className='bg-white cursor-pointer px-5 py-2 rounded-lg text-sm text-black font-bold mt-7'>
                        Find your trip &rarr;
                    </button>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                    <div className='rounded-2xl border border-sky-950/60 h-[250px] '>
                        <div className='ml-5 mt-5 lg:ml-10  lg:mt-10'>
                            <div className='text-blue-400 w-15 flex justify-center items-center p-3 rounded-2xl  text-2xl  bg-sky-700/75'>
                            &#9825; 
                         </div>
                         <div>
                            <h1 className='text-white font-semibold text-md mt-3'>Handpicked stays</h1>
                            <p className='text-gray-400 leading-relaxed mt-3'>Thoughtful places and experiences, not endless lists.</p>
                         </div>

                        </div>   
                    </div>
                    <div className='rounded-2xl border border-sky-950/60 h-[250px] '>
                        <div className='ml-5 mt-5 lg:ml-10  lg:mt-10'>
                            <div className='text-blue-400 w-15 flex justify-center items-center p-3 rounded-2xl  text-2xl  bg-sky-700/75'>
                            &#9825; 
                         </div>
                         <div>
                            <h1 className='text-white font-semibold text-md mt-3'>Travel with confidence</h1>
                            <p className='text-gray-400 leading-relaxed mt-3'>Helpful support before and during your trip.</p>
                         </div>

                        </div>   
                    </div>
                    <div className='rounded-2xl border border-sky-950/60 h-[250px] '>
                        <div className='ml-5 mt-5 lg:ml-10  lg:mt-10'>
                            <div className='text-blue-400 w-15 flex justify-center items-center p-3 rounded-2xl  text-2xl  bg-sky-700/75'>
                            &#9825; 
                         </div>
                         <div>
                            <h1 className='text-white font-semibold text-md mt-3'>More value, less hassle</h1>
                            <p className='text-gray-400 leading-relaxed mt-3'>Clear options to make planning feel easy.</p>
                         </div>

                        </div>   
                    </div>
                    <div className='rounded-2xl border border-sky-950/60 h-[250px] '>
                        <div className='ml-5 mt-5 lg:ml-10  lg:mt-10'>
                            <div className='text-blue-400 w-15 flex justify-center items-center p-3 rounded-2xl  text-2xl  bg-sky-700/75'>
                            &#9825; 
                         </div>
                         <div>
                            <h1 className='text-white font-semibold text-md mt-3'>Made for real moments</h1>
                            <p className='text-gray-400 leading-relaxed mt-3'>Space for the detours you’ll remember most.</p>
                         </div>

                        </div>   
                    </div>
                    

                </div>
            </div>
        </div>

    </section>
  )
}

export default TourssecondComp
