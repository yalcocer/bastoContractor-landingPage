import React from 'react'
import { assets, teamData } from '../assets/assets'

const Testimonials = () => {
  return (
    <div className='container mx-auto py-24 lg:px-32 w-full overflow-hidden' id='Projects'>

      {/* <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Our <span className='underline underline-offset-4 decoration-1 under font-light'>Team</span></h1>
      <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>Real Stories  from Those Who Found Home with Us </p> */}
      <div className='flex flex-row justify-between container w-full p-2 gay-x-4 sm:flex-nowrap flex-wrap'>
            <h1 className='text-4xl text-center sm:text-6xl font-bold mb-4 gap-4'>
                Transforming Visions <br /> into Reality {""} 
            </h1>
            <div className='max-w-md m-4'>
                <h3 className='font-semibold text-lg'>Projects</h3>
                <p className='text-gray-500 mb-8 mx-auto'>Discover how to transform ideas into exceptional spaces. Each project reflects our commitment to excellence and attention to detail.</p>
            </div>
        </div>
        {/* Divider */}
        <hr className='w-full h-1 my-8 bg-gray-200 border-0 rounded-sm dark:bg-red-900' />
      <div className='flex flex-wrap justify-center gap-8'>
        {teamData.map((team, index) => (
        <div key={index} className='max-w-[340px] border shadow-lg rounded-2xl px-8 py-12 text-center'>
            <img src={team.image} alt={team.alt} className='bg-white mx-auto mb-4' />
            <div className='container'>
              <h2 className='text-xl text-gray-700 font-medium'>{team.name}</h2>
              <p className='text-gray-500 mb-4 text-sm'>{team.role}</p>
              <div className='flex justify-center gap-1 text-red-500 mb-4'>
                  {Array.from({length: team.rating},(item, index)=>(
                      <img key={index} src={assets.star_icon} alt="" />
                  ))}
              </div>
              <p className='text-gray-600'>{team.text}</p>
              <div>
                <ul className='flex flex-row items-center justify-center mt-4'>
                  <li>
                    <img src={assets.facebook_icon} alt="Facebook" className='w-6 h-6 inline-block mx-2 cursor-pointer' />
                  </li>
                  <li>
                    <img src={assets.xpace_icon} alt="Xpace" className='w-6 h-6 inline-block mx-2 cursor-pointer' />
                  </li>
                  <li>
                    <img src={assets.instagram_icon} alt="Instagram" className='w-6 h-6 inline-block mx-2 cursor-pointer' />
                  </li>
                  <li>
                    <img src={assets.linkedin_icon} alt="Linkedin" className='w-6 h-6 inline-block mx-2 cursor-pointer' />
                  </li>
                </ul>
              </div>
            </div>
        </div>
        ))}
      </div>

    </div>
  )
}

export default Testimonials
