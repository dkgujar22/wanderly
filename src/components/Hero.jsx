import React from 'react'

const Hero = () => {
  return (
    <section className='bg-white'>
        <div className='mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 lg-py-20'> 
            <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16'>
                {/* content */}
                <div className=''>
                    <span className='mb-5 inline-block rounded-full bg-blue-50 px-4 py-2 text-blue-700 font-semibold '>Explore the world &#9992;</span>
                    <h1 className='text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl'>Discover your {" "}
                        <span className='text-blue-600 '>Next Adventure</span>
                    </h1>
                    <p className='mt-5 max-w-xl text-base leading-relaxed text-slate-500'>Find beautiful destinations , unforgetable experiences, and carefully planned trips for you next journey.</p>
                    {/* search */}
                    <div className='mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg'>
                        <div className='flex-1 px-3 py-2'>
                            <label className='block text-sm font-semibold text-slate-500' htmlFor="">Destination</label>
                            <input className='mt-1 w-full text-sm outline-none ' type="text" placeholder='Where do you want to go?' />
                        </div>
                        <div className='flex-1 px-3 py-2'>
                            <label className='block text-xs font-semibold text-slate-500' htmlFor="">
                            </label>
                            <input type="date" className='mt-1 w-full text-sm outline-none'/>
                        </div>
                        <button className='rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold cursor-pointer'>Search</button>
                    </div>

                </div>
                {/* Image Grid */}
                <div className='grid h-[400px] grid-cols-2 gap-4 sm:h-[500px]'>
                    <div className='rows-span-2 overflow-hidden rounded-3xl '>
                        <img src="https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9saWRheSUyMHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D" 
                        className='h-full w-full object-cover transition duration-500 hover:scale-105'
                        alt="" />
                    </div>
                    <div className='overflow-hidden rounded-3xl'>
                        <img src="https://images.unsplash.com/photo-1682685797208-c741d58c2eff?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRlc3RpbmF0aW9ufGVufDB8fDB8fHww"
                        className='w-full h-full object-cover transition duration-500 hover:scale-105' alt="" />
                    </div>
                    {/* <div className='overflow-hidden rounded-3xl'>
                        <img src="https://plus.unsplash.com/premium_photo-1675629118861-dc8aa2acea74?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG1vdW50YWluc3xlbnwwfHwwfHx8MA%3D%3D"
                        className='w-full h-full object-cover transition duration-500 scale-105' alt="" />
                    </div> */}
                    {/* <div className='overflow-hidden rounded-3xl'>
                        <img src="https://images.unsplash.com/photo-1682685797208-c741d58c2eff?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRlc3RpbmF0aW9ufGVufDB8fDB8fHww"
                        className='w-full h-full object-cover transition duration-500 scale-105' alt="" />
                    </div> */}
                </div>
                 
            </div>
           </div>
    </section>
  )
}

export default Hero
