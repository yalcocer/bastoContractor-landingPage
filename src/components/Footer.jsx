// import React from 'react'
// import { assets } from '../assets/assets'

// const Footer = () => {
//   return (
//     <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full' id='Footer'>
//       <div className='mx-auto max-w-7xl flex flex-col lg:flex-row justify-between items-start gap-8'>
        
//         {/* Columna 1: Logo y descripción */}
//         <div className='w-full lg:w-1/3 flex flex-col items-center lg:items-start'>
//           <img 
//             src={assets.logoBastoWhite} 
//             alt="Basto Contractor Logo" 
//             className='w-40 md:w-44 h-auto max-w-full object-contain'
//           />
//           <p className='text-gray-400 mt-4 text-center lg:text-left text-sm md:text-base'>
//             "Committed to your project, passionate about the results."
//           </p>
//         </div>

//         {/* Columna 2: Company y Hours - EN 2 COLUMNAS EN MÓVIL */}
//         <div className='w-full lg:w-1/3'>
//           <div className='grid grid-cols-2 md:flex md:flex-row md:justify-between gap-6 md:gap-8'>
            
//             {/* Sección Company */}
//             <div className='w-full'>
//               <h3 className='text-white text-lg font-bold mb-4 text-center md:text-left'>
//                 Company
//               </h3>
//               <ul className='space-y-3 text-gray-400'>
//                 <li>
//                   <a 
//                     href="#About" 
//                     className='hover:text-white transition-colors duration-200 block text-center md:text-left'
//                   >
//                     About
//                   </a>
//                 </li>
//                 <li>
//                   <a 
//                     href="#Gallery" 
//                     className='hover:text-white transition-colors duration-200 block text-center md:text-left'
//                   >
//                     Projects
//                   </a>
//                 </li>
//                 <li>
//                   <a 
//                     href="#Services" 
//                     className='hover:text-white transition-colors duration-200 block text-center md:text-left'
//                   >
//                     Services
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* Sección Business Hours - Visible siempre pero con texto adaptado */}
//             <div className='w-full'>
//               <h3 className='text-white text-lg font-bold mb-4 text-center md:text-left'>
//                 Business Hours
//               </h3>
//               <ul className='space-y-3 text-gray-400'>
//                 <li className='text-center md:text-left'>Mon - Sat</li>
//                 <li className='text-center md:text-left'>6:00 am - 10:00 pm</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* Columna 3: Newsletter */}
//         <div className='w-full lg:w-1/3'>
//           <h3 className='text-white text-lg font-bold mb-4 text-center lg:text-left'>
//             Subscribe
//           </h3>
//           <p className='text-gray-400 mb-6 text-center lg:text-left text-sm md:text-base'>
//             The latest news, articles, and resources, sent to your inbox weekly.
//           </p>
//           <div className='flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0'>
//             <input 
//               type="email"
//               name='email' 
//               placeholder='Enter Your Email' 
//               className='flex-1 p-3 rounded-lg bg-gray-800 text-gray-300 border border-gray-700 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-500'
//               required 
//             />
//             <button className='py-3 px-6 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors duration-200 whitespace-nowrap'>
//               Subscribe
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Copyright */}
//       <div className='border-t border-gray-800 mt-10 pt-6 pb-4 text-center text-gray-500 text-sm'>
//         Copyright 2025 © Basto Contractor Llc. All Right Reserved.
//       </div>
//     </div>
//   )
// }

// export default Footer


import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  const companyEmail = "basto.contractor@gmail.com"
  
  const handleSubscribe = () => {
    const subject = "Newsletter Subscription Request"
    const body = `Hello Basto Contractor,\n\nPlease add me to your newsletter mailing list.\n\nThank you!`
    
    window.open(`mailto:${companyEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank')
  }

  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full' id='Footer'>
      <div className='mx-auto max-w-7xl flex flex-col lg:flex-row justify-between items-start gap-8'>
        
        <div className='w-full lg:w-1/3 flex flex-col items-center lg:items-start'>
          <img src={assets.logoBastoWhite} alt="" className='w-40 md:w-44 h-auto' />
          <p className='text-gray-400 mt-4 text-center lg:text-left text-sm md:text-base'>
            "Committed to your project, passionate about the results."
          </p>
        </div>

        <div className='w-full lg:w-1/3'>
          <div className='grid grid-cols-2 md:flex md:flex-row md:justify-between gap-6 md:gap-8'>
            <div className='w-full'>
              <h3 className='text-white text-lg font-bold mb-4 text-center md:text-left'>Company</h3>
              <ul className='space-y-3 text-gray-400'>
                <li><a href="#About" className='hover:text-white block text-center md:text-left'>About</a></li>
                <li><a href="#Gallery" className='hover:text-white block text-center md:text-left'>Projects</a></li>
                <li><a href="#Services" className='hover:text-white block text-center md:text-left'>Services</a></li>
              </ul>
            </div>
            <div className='w-full'>
              <h3 className='text-white text-lg font-bold mb-4 text-center md:text-left'>Business Hours</h3>
              <ul className='space-y-3 text-gray-400'>
                <li className='text-center md:text-left'>Mon - Sat</li>
                <li className='text-center md:text-left'>6:00 am - 10:00 pm</li>
              </ul>
            </div>
          </div>
        </div>

        <div className='w-full lg:w-1/3'>
          <h3 className='text-white text-lg font-bold mb-4 text-center lg:text-left'>Subscribe</h3>
          <p className='text-gray-400 mb-6 text-center lg:text-left text-sm md:text-base'>
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          
          <div className='max-w-md mx-auto lg:mx-0'>
            <button 
              onClick={handleSubscribe}
              className='w-full py-3 px-6 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors duration-200'
            >
              Subscribe via Email
            </button>
            
            <p className='text-gray-500 text-xs mt-3 text-center lg:text-left'>
              Email: <a href={`mailto:${companyEmail}`} className='text-green-400'>{companyEmail}</a>
            </p>
          </div>
        </div>
      </div>

      <div className='border-t border-gray-800 mt-10 pt-6 pb-4 text-center text-gray-500 text-sm'>
        Copyright 2025 © Basto Contractor Llc. All Right Reserved.
      </div>
    </div>
  )
}

export default Footer