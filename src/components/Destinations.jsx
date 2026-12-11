import React, { useEffect } from "react";

import data from '../data/data.json'

const Destinations = () => {
    // useEffect(()=>{
    //    console.log(data);    
    // },[])
  return (
    // <div className={`group relative overflow-hidden rounded-3xl
    //   ${destination.large?"sm:col-span-2 lg:col-span-2 lg:row-span-2":""}`}>

    //     <img src={destination.image} alt=""
    //     className='absolute inset-0 h-full' />
    <section className="bg-gray-100 w-full">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 justify-between items-end">
                <div>
                    <h1 className="text-blue-600 font-semibold text-xs tracking-widest">FIND YOUR SOMEWHERE</h1>
                    <p className="text-4xl text-black font-bold mt-2">Places that stay with you</p>
                    <p className="mt-4 text-gray-600 leading-relaxed">From iconic city breaks to quiet island escapes, start with a place that speaks to you.</p>
           
                </div>
                <div className="text-blue-600 sm:place-items-end">
                    <h1 className="text-sm font-semibold">Explore all trips <span className="ml-2">&rarr;</span></h1>
                </div>

              </div>
                
                
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-3">
           
                 {/* relative group overflow-hidden rounded-2xl h-[300px] sm:h-[400px] lg:h-[500px] */}
                <div className="relative group overflow-hidden rounded-2xl h-[300px] sm:h-[400px] lg:h-[500px]">
                    <img src={data[0].image} alt="" className="object-cover h-[500px] w-full transition duration-500 hover:scale-105" />
                    <div className="absolute bottom-6 left-6 ">
                        <h3 className="text-sm text-slate-300 font-bold tracking-wide">{data[0].country}</h3>
                        <h1 className="text-white text-3xl font-bold tracking-wide">{data[0].name}</h1>
                    </div>
                    <div className="absolute right-6 bottom-6 bg-slate-500/75 rounded-2xl px-2 py-1">
                        <h1 className="text-white font-semibold text-xs">{data[0].experience}</h1>
                    </div>
                </div>
          
           
            
                
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="relative h-[240px]">
                    <img src='https://www.anywhere.com/img-a/indonesia/destinations/sanur/sanur.bali.jpg?q=95&w=450' alt="" className="w-full h-[240px]   rounded-2xl object-cover transition duration-500 hover:scale-105" />
                    <div className="absolute bottom-6 left-6 ">
                        <h3 className="text-sm text-slate-300 font-bold tracking-wide">INDONESIA</h3>
                        <h1 className="text-white text-lg font-bold tracking-wide">Bali</h1>
                    </div>
                    <div className="absolute right-6 bottom-6 bg-slate-500/75 rounded-2xl px-2 py-1">
                        <h1 className="text-white font-semibold text-xs">85 experiences</h1>
                    </div>
                </div>
                <div className="relative h-[240px]">
                    <img src='https://www.travelstart.co.za/blog/wp-content/uploads/sites/5/2025/05/Thailand-on-a-Budget.jpg' alt="" className="w-full h-[240px]   rounded-2xl object-cover transition duration-500 hover:scale-105" />
                    <div className="absolute bottom-6 left-6 ">
                        <h3 className="text-sm text-slate-300 font-bold tracking-wide">SOUTH EAST ASIA</h3>
                        <h1 className="text-white text-lg font-bold tracking-wide">Thailand</h1>
                    </div>
                    <div className="absolute right-6 bottom-6 bg-slate-500/75 rounded-2xl px-2 py-1">
                        <h1 className="text-white font-semibold text-xs">102 experiences</h1>
                    </div>
                </div>
                <div className="relative h-[240px]">
                    <img src='https://4kwallpapers.com/images/walls/thumbs_2t/3672.jpg' alt="" className="w-full h-[240px]   rounded-2xl object-cover transition duration-500 hover:scale-105" />
                    <div className="absolute bottom-6 left-6 ">
                        <h3 className="text-sm text-slate-300 font-bold tracking-wide">EAST ASIA</h3>
                        <h1 className="text-white text-lg font-bold tracking-wide">Japan</h1>
                    </div>
                    <div className="absolute right-6 bottom-6 bg-slate-500/75 rounded-2xl px-2 py-1">
                        <h1 className="text-white font-semibold text-xs">98 experiences</h1>
                    </div>
                </div>
                <div className="relative h-[240px]">
                    <img src='https://media.cntraveller.com/photos/611bf35380db5ca184e714b0/master/w_1024%2Cc_limit/lucerne.jpg' alt="" className="w-full h-[240px]   rounded-2xl object-cover transition duration-500 hover:scale-105" />
                    <div className="absolute bottom-6 left-6 ">
                        <h3 className="text-sm text-slate-300 font-bold tracking-wide">EUROPE</h3>
                        <h1 className="text-white text-lg font-bold tracking-wide">Switzerland</h1>
                    </div>
                    <div className="absolute right-6 bottom-6 bg-slate-500/75 rounded-2xl px-2 py-1">
                        <h1 className="text-white font-semibold text-xs">94 experiences</h1>
                    </div>
                </div>
                
                    


            </div>


        </div> 


            

        </div>
        
      
    </section>

    // </div>
  );
};

export default Destinations;
