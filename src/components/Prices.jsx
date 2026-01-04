// import { assets } from '../assets/assets'
import React from 'react'
const Prices = () => {
  return (
    <div 
        className="bg-green-400 py-20 bg-cover bg-center bg-no-repeat w-full" 
        id='Prices'
        style={{backgroundImage: "url('/bgPrices.png')"}}
        >  
        <div className='flex flex-col justify-center pt-20 items-center'>
            <h1 className='text-2xl sm:text-4xl font-bold p-4'>Our <span className='underline underline-offset-4 decoration-1 under font-light text-white'>Pricing</span></h1>
            <h1 className='text-6xl text-white text-center px-4 py-4'>Choose From Our Lowest Plans and Prices</h1>
            <p className='text-2xl text-center text-white '>Choose a plan that fits your needs. No hidden fees, cancel anytime.</p>
        </div> 
        <div className='flex flex-wrap justify-center gap-8 py-12'>
            <div className='max-w-[400px] border shadow-lg rounded-2xl px-8 py-12 text-center bg-white gap-4'> 
                <h2 className=' text-gray-700 text-2xl font-semibold py-2 mb-4'>Basic Cleaning</h2>
                <div className='flex flex-row items-center bg-green-600 px-6 py-4 text-white text-lg gap-2 rounded-[10px]'>
                    <h4 className='font-semibold text-3xl'>$59.00 / </h4>
                    <span className=''>per session</span>
                </div>
                {/* <p className='text-gray-600 mb-4'>$50 per session</p> */}
                <div className='w-full px-4 py-8'>
                   <ul className='text-gray-600 text-left list-disc'>       
                    <li className='mb-2'>General surface cleaning</li>
                    <li className='mb-2'>Vacuuming and mopping</li>
                    <li className='mb-2'>Vacuuming carpets and rugs</li>
                    <li className='mb-2'>Cleaning of kitchen surfaces</li>
                    <li className='mb-2'>Bathroom cleaning</li>
                </ul>
                </div>
                       
                <button className='bg-green-600 text-white px-6 py-2 rounded-md cursor-pointer hover:bg-green-700'>Choose Plan</button>
            </div>
             <div className='max-w-[400px] border shadow-lg rounded-2xl px-8 py-12 text-center bg-white gap-4'> 
                <h2 className=' text-gray-700 text-2xl font-semibold py-2 mb-4'>Enterprise Cleaning</h2>
                <div className='flex flex-row items-center bg-green-600 px-6 py-4 text-white text-lg gap-2 rounded-[10px]'>
                    <h4 className='font-semibold text-3xl'>$99.00 / </h4>
                    <span className=''>per session</span>
                </div>
                {/* <p className='text-gray-600 mb-4'>$50 per session</p> */}
                <div className='w-full px-4 py-8'>
                   <ul className='text-gray-600 text-left list-disc'>       
                    <li className='mb-2'>All services in the Basic Plan</li>
                    <li className='mb-2'>Detailed dusting</li>
                    <li className='mb-2'>Wiping down of kitchen</li>
                    <li className='mb-2'>Cleaning inside the microwave</li>
                    <li className='mb-2'>Spot cleaning walls and doors</li>
                </ul>
                </div>
                       
                <button className='bg-green-600 text-white px-6 py-2 rounded-md cursor-pointer hover:bg-green-700'>Choose Plan</button>
            </div>
            <div className='max-w-[400px] border shadow-lg rounded-2xl px-8 py-12 text-center bg-white gap-4'> 
                <h2 className=' text-gray-700 text-2xl font-semibold py-2 mb-4'>Premium Cleaning</h2>
                <div className='flex flex-row items-center bg-green-600 px-6 py-4 text-white text-lg gap-2 rounded-[10px]'>
                    <h4 className='font-semibold text-3xl'>$149.00 / </h4>
                    <span className=''>per session</span>
                </div>
                {/* <p className='text-gray-600 mb-4'>$50 per session</p> */}
                <div className='w-full px-4 py-8'>
                   <ul className='text-gray-600 text-left list-disc'>       
                    <li className='mb-2'>All services in the Enterprise Plan</li>
                    <li className='mb-2'>Deep cleaning of kitchen</li>
                    <li className='mb-2'>Baseboards, door frames, & vents</li>
                    <li className='mb-2'>Carpet, upholstery spot cleaning</li>
                    <li className='mb-2'>Detailed bathroom cleaning</li>
                </ul>
                </div>
                       
                <button className='bg-green-600 text-white px-6 py-2 rounded-md cursor-pointer hover:bg-green-700'>Choose Plan</button>
            </div>
        </div>
    </div>
  )
}
export default Prices;