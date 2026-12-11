import React from 'react'

const Pricing = () => {
  return (
    <section className='bg-gray-100 w-full'>
        <div className='mx-auto max-w-7xl px-4 py-15 sm:px-6 lg:px-8'>
            <div className='leading-relaxed flex flex-col items-center text-center'>
                <h1 className='text-blue-600 text-sm font-semibold tracking-widest'>PICK YOUR PACE</h1>
                <p className='text-4xl text-sky-900 font-extrabold tracking-tight'>A plan for every kind of traveler</p>
                <p className='text-slate-400 text-md mt-3 leading-relaxed '>Sample packages to help you imagine your next trip.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-10 px-5 lg:px-15">
                <div className='bg-white border border-gray-300 rounded-2xl p-8 md:p-6 lg:p-8'>
                    <h1 className='text-xl font-bold'>Weekend</h1>
                    <p className='mt-3 text-slate-500'>A quick reset, done right.</p>
                    <p className='text-5xl font-extrabold mt-3'>$299<span className='text-sm font-normal text-slate-500'>/trip</span></p>
                    <ul className='mt-6 space-y-3'>
                    <li className='text-sm'><span className='text-blue-400'>&#10003;</span> Curated 2-3 day itinerary</li>
                    <li className='text-sm'><span className='text-blue-400'>&#10003;</span> Curated 2-3 day itinerary</li>
                    <li className='text-sm'><span className='text-blue-400'>&#10003;</span> Curated 2-3 day itinerary</li>
                </ul>

                <div className='mt-6 cursor-pointer font-semibold px-4 py-2 border border-gray-200 flex justify-center rounded-xl hover:text-blue-600 hover:border hover:border-blue-600 hover:shadow-sm hover:shadow-blue-300'>
                    Choose Weekend

                </div>
                </div>
                <div className='relative bg-blue-600 text-white border border-gray-300 rounded-2xl p-8 shadow-md shadow-sky-500'>
                    <h1 className='text-xl font-bold'>Signature</h1>
                    <p className='mt-3 text-sky-300'>Our most-loved way to travel.</p>
                    <p className='text-5xl font-extrabold mt-3'>$699<span className='text-sm font-normal '>/trip</span></p>
                    <ul className='mt-6 space-y-3'>
                    <li className='text-sm'><span className=''>&#10003;</span> Custom multi-day itinerary</li>
                    <li className='text-sm'><span className=''>&#10003;</span> Handpicked hotel options</li>
                    <li className='text-sm'><span className=''>&#10003;</span> Local experience shortlist
Choose Signature</li>
                </ul>

                <div className='mt-6 cursor-pointer font-bold px-4 py-2 border border-gray-200 flex justify-center bg-white text-blue-600  rounded-xl '>
                    Choose Signature

                </div>
                <div className="absolute text-xs px-2 py-1  bg-white text-blue-500 rounded-xl font-bold top-3 right-3">
                    MOST POPULAR
                </div>
                </div>
                <div className='bg-white border border-gray-300 rounded-2xl p-8'>
                    <h1 className='text-xl font-bold'>Tailored</h1>
                    <p className='mt-3 text-slate-500'>Your trip, your way.</p>
                    <p className='text-5xl font-extrabold mt-3'>$1499<span className='text-sm font-normal text-slate-500'>/trip</span></p>
                    <ul className='mt-6 space-y-3'>
                    <li className='text-sm'><span className='text-blue-400'>&#10003;</span> Personal trip planning</li>
                    <li className='text-sm'><span className='text-blue-400'>&#10003;</span> Premium stay recommendations</li>
                    <li className='text-sm'><span className='text-blue-400'>&#10003;</span> Flexible experience planning</li>
                </ul>

                <div className='mt-6 cursor-pointer font-semibold px-4 py-2 border border-gray-200 flex justify-center rounded-xl hover:text-blue-600 hover:border hover:border-blue-600 hover:shadow-sm hover:shadow-blue-300'>
                    Choose Tailored

                </div>
                </div>
                

            </div>

        </div>

      
    </section>
  )
}

export default Pricing
