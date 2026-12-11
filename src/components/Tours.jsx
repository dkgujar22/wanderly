import React from 'react'

const Tours = () => {
    const Tours=[
  {
    "id": 1,
    "country": "France",
    "city": "Paris",
    "days": 5,
    "price": 1200,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 2,
    "country": "Japan",
    "city": "Tokyo",
    "days": 7,
    "price": 1800,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 3,
    "country": "Italy",
    "city": "Rome",
    "days": 4,
    "price": 950,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80"
  }
]
  return (
    <section className='bg-white w-full'>
        <div className='mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8'>
            <div className="grid grid-cols-1 md:grid-cols-2 items-end">
                <div>
                    <h1 className='text-blue-600 font-semibold tracking-wide text-sm'>MADE FOR YOUR BUCKET LIST</h1>
                    <p className='text-4xl font-bold mt-1 tracking-tight'>Popular trips, thoughtfully planned</p>
                    <p className='mt-2 text-gray-500 text-lg'>Great itineraries, local moments, and the little details taken care of.</p>
                </div>
                <div className='text-blue-700 text-md md:place-items-end'>
                    <h1 className='font-semibold'>View all tours <span>&rarr;</span></h1>
                </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-3 gap-5'>
                {Tours.map((tour)=>(
                    <div key={tour.id} className='border border-gray-200 rounded-2xl transition duration-500 hover:scale-105 shadow-2xl shadow-gray-200'>
                        <div className='relative '>
                            <img src={tour.image} alt="" className='h-[240px] w-full object-cover rounded-t-2xl  ' />
                            <div className="absolute left-6 top-6 px-2 py-1 bg-white rounded-2xl">
                               <p className='text-sm font-semibold'>{tour.days} days</p>
                            </div>
                            <div className="absolute right-6 top-6 px-2 py-1 bg-white rounded-2xl">
                               <p className='text-sm font-semibold'>&#9734; {tour.rating}</p>
                            </div>
                        </div>
                        <div className='mt-2 px-4'>
                            <div>
                                <p className='text-gray-400 font-semibold text-md'>{tour.country}</p>
                                <p className='mt-1 text-3xl font-bold'>{tour.city}</p>
                       
                            </div>
                            <hr  className='mt-3 text-gray-300'/>
                            <div className="flex justify-between items-center mt-3">
                                <div>
                                    <p><span className='text-sm text-gray-500'>FROM</span> <span className='text-lg tracking-tighter font-bold'>${tour.price}</span></p>   
                                </div>
                                <div className='place-items-end'>
                                    <div className='bg-blue-600 rounded-lg p-3 cursor-pointer'>
                                    <p className='text-white font-bold flex justify-center items-center text-xs'>View Trip &#8599;</p>
                                </div>
                                </div>
                                
                            </div>
                            <br />
                        </div>

                    </div>
                ))}

            </div>
        </div>

        
    </section>
  )
}

export default Tours
