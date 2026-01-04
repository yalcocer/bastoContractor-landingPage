import React from 'react'
import NavBar from './NavBar'
const Header = () => {
  return (
    <div 
      className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden relative'
      style={{
        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.75) 0%, #82181a 85%), url('/hero_bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      id='header'
    >
      <NavBar />
      <div className='container text-left mt-4 mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
        <h3 className='font-semibold text-lg'>Drywall / Framing / Complete Remodeling</h3>
        <h2 className='text-5xl py-6 sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold'>We <span className='text-yellow-400'>Transform</span> Your Spaces with Precision and Art</h2>
        <p>Passionate and committed to providing a personalized and high-quality service in each of our projects.</p>
        <div className='flex flex-col sm:flex-row gap-4 md:gap-6 mt-8 md:mt-16'>
          <a href="#Contact" className='bg-white hover:bg-gray-200 text-black font-semibold px-8 py-3 rounded transition-colors duration-200 shadow-lg text-center'>Get Start Now</a>
          <a href="#Services" className='border border-white px-8 py-3 rounded text-center'>View All Services</a>
        </div>
      </div>
    </div>
  )
}

export default Header
