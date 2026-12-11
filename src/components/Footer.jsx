import React from 'react'

const Footer = () => {
  return (
    <section className='bg-slate-950 w-full'>
        <div className='mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8'>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-15">
                <div>
                    <div className='flex h-10 w-10 font-bold items-center justify-center rounded-2xl  bg-blue-700 text-white shadow-2xl shadow-blue-300'>
                    W
                </div>
                <p className='mt-4 text-slate-400 text-md leading-relaxed'>Find your somewhere. Travel thoughtfully, come home with stories.</p>
                </div>
                
                <div>
                    <div className='text-white font-bold text-md'>Explore</div>
                    <div className='text-slate-500 text-md mt-5 flex flex-col gap-3 '>
                    <div><a href="#destinations" className='decoration-0 hover:text-white'>Destinations</a></div>
                    <div><a href="#tours" className='decoration-0 hover:text-white'>Tours</a></div>
                    <div><a href="#travelideas" className='decoration-0 hover:text-white'>Travel ideas</a></div>
                    </div>
                    
                </div>
                <div>
                    <div className='text-white font-bold text-md'>Wanderly</div>
                    <div className='text-slate-500 font-semibold text-md mt-5 flex flex-col gap-3'>
                    <div><a href="#destinations" className='decoration-0 hover:text-white'>Our story</a></div>
                    <div><a href="#tours" className='decoration-0 hover:text-white'>Contact</a></div>
                    <div><a href="#travelideas" className='decoration-0 hover:text-white'>FAQs</a></div>
                    </div>
                    
                </div>
                <div>
                    <div className='text-white font-bold text-md'>Follow along</div>
                    <div className='text-slate-500 font-semibold text-md mt-5 flex flex-col gap-3'>
                    <div><a href="#destinations" className='decoration-0 hover:text-white'>Instagram</a></div>
                    <div><a href="#tours" className='decoration-0 hover:text-white'>Pinterest</a></div>
                    <div><a href="#travelideas" className='decoration-0 hover:text-white'>Youtube</a></div>
                    </div>
                    
                </div>
                
            </div>
        </div>

         <div className="mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8 [container-type:inline-size]">
  <h1
    className="
      select-none text-center font-black uppercase leading-none tracking-tighter
      text-[17cqw]
      bg-gradient-to-b from-blue-300 to-blue-500/0
      bg-clip-text text-transparent
    "
  >
    WANDERLY
  </h1>
</div>
        <hr className='mt-5 text-slate-400' />

        <div className='mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8'>
            <div className='flex justify-between text-gray-500 text-sm'>
            <div>
                © 2026 Wanderly. Demo project for React + Tailwind practice.
            </div>
            <div>
                Made for the curious.
            </div>

            </div>
            
        </div>


    </section>
  )
}

export default Footer
