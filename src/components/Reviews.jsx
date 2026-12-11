import React from 'react'

const Reviews = () => {
  return (
    <section className='bg-white w-full'>
        <div className='mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8'>
            <div className='leading-relaxed'>
                <h1 className='text-blue-600 font-sm font-semibold'>NOTES FROM THE ROAD</h1>
                <p className='mt-2 font-extrabold text-4xl'>Stories worth sharing</p>
                <p className='mt-3 text-slate-500'>A few kind words from travelers who found their somewhere.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
                <div className='px-7 py-4 border border-gray-300 rounded-xl'>
                    <span className='text-amber-500'>&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                    <p className='mt-3 text-slate-500 leading-relaxed'>“The planning felt effortless and the local recommendations made our trip special.”</p>
                    <hr className='text-slate-200 mt-4'/>

                    <div className='flex mt-5 gap-3'>
                        <div className='rounded-full bg-sky-100 text-blue-600 font-semibold size-11 flex justify-center items-center'>
                            AK
                        </div>
                        <div>
                            <h1 className='font-semibold'>Amna Khalid</h1>
                            <p className='text-slate-400'>Lahore , Pakistan</p>
                        </div>

                    </div>

                </div>
                <div className='px-7 py-4 border border-gray-300 rounded-xl'>
                    <span className='text-amber-500'>&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                    <p className='mt-3 text-slate-500 leading-relaxed'>“A beautiful, simple way to discover places we would never have found ourselves.”</p>
                    <hr className='text-slate-200 mt-4'/>

                    <div className='flex mt-5 gap-2'>
                        <div className='rounded-full bg-sky-100 text-blue-600 font-semibold size-11 flex justify-center items-center'>
                            UM
                        </div>
                        <div>
                            <h1 className='font-semibold'>Usman Malik</h1>
                            <p className='text-slate-400'>Karachi , Pakistan</p>
                        </div>

                    </div>

                </div>
                <div className='px-7 py-4 border border-gray-300 rounded-xl'>
                    <span className='text-amber-500'>&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                    <p className='mt-3 text-slate-500 leading-relaxed'>“Everything was clear from the start. We came home already planning the next trip.”</p>
                    <hr className='text-slate-200 mt-4'/>

                    <div className='flex mt-5 gap-2'>
                        <div className='rounded-full bg-sky-100 text-blue-600 font-semibold size-11 flex justify-center items-center'>
                            SA
                        </div>
                        <div>
                            <h1 className='font-semibold'>Sara Ahmed</h1>
                            <p className='text-slate-400'>Islamabad , Pakistan</p>
                        </div>

                    </div>

                </div>
            </div>
        </div>
        <div className='mt-30 px-5 py-16 sm:px-8 lg:px-20'>
            <div className=' bg-blue-600 rounded-2xl flex flex-col justify-center items-center'>
                 <div className='text-white text-sm text-center px-2 py-1 bg-blue-500/55 rounded-2xl mt-13 font-semibold'>A LITTLE INSPIRATION, DELIVERED</div>
                 <p className='mt-5 text-4xl text-white font-extrabold tracking-tighter text-center'>Your next favorite place is out there.</p>
                 <p className='mt-5 text-lg text-sky-200 font-semibold text-center'>Get thoughtful travel ideas and destination guides in your inbox.</p>

                <div className="flex flex-col sm:flex-row gap-2 p-8 w-full justify-center">
                    <input
                        type="search"
                        placeholder="Your email address"
                        className="focus:outline-4 outline-blue-300 px-6 py-3 bg-white text-black font-semibold rounded-lg text-md w-full sm:max-w-[600px]"
                    />

                    <div className="bg-black text-sm rounded-lg font-semibold text-white flex justify-center items-center px-4 py-2 whitespace-nowrap cursor-pointer">
                        Join the list &#x2197;
                    </div>
                </div>
                 <br />
            </div>

           
            

        </div>
    </section>
  )
}

export default Reviews
