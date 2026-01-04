import React from 'react'
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';

const Contact = () => {
    const [result, setResult] = React.useState("");
     const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "f5731c91-f5e0-4a9a-ab65-b0f8c25179f6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
    //   setResult("Form Submitted Successfully");
      setResult("");
      toast.success("Form Submitted Successfully");
    //   alert("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message);
    //   alert(data.message);
    //   setResult(data.message);
      setResult("");
    }
  };



  return (
    <div className='w-full px-4 py-12 sm:px-6 lg:px-32 lg:py-20' id='Contact'>
  <div className='text-center mb-8 lg:mb-12'>
    <h1 className='text-2xl font-bold sm:text-3xl md:text-4xl mb-2'>
      Contact <span className='underline underline-offset-4 decoration-1 font-light'>With Us</span>
    </h1>
    <p className='text-gray-500 max-w-xs sm:max-w-sm md:max-w-md mx-auto'>
      We're here to help.
    </p>
  </div>

  {/* Contenedor principal - se convierte a fila en md+ */}
  <div className='flex flex-col gap-8  md:gap-10 lg:gap-16'>
    
    {/* Sección "Find Us" - ocupa 40% en pantallas medianas+ */}
    <div className='w-full'>
      <h2 className='text-2xl font-bold mb-6 md:text-3xl lg:text-4xl'>Find Us</h2>
      {/* space-y-4 md:space-y-4 */}
      <div className='w-full flex justify-center flex-col md:flex-row gap-2 md:gap-4 '>
        {/* Teléfono */}
        <div className='flex flex-row items-start w-full gap-4 p-4 bg-gray-100 rounded-lg'>
          <div className='flex-shrink-0 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-red-900 rounded-full'>
            <img 
              src={assets.callWhite} 
              alt="Phone icon" 
              className='w-5 h-5 md:w-6 md:h-6'
            />
          </div>
          <div>
            <h3 className='text-lg font-semibold md:text-xl'>Call Us</h3>
            <p className='text-gray-500 text-sm/6 md:text-base break-words'>
              (703) 705-8817 <br/> (703) 825-9621
            </p>
          </div>
        </div>

        {/* Email */}
        <div className='flex flex-row items-start w-full gap-4 p-4 bg-gray-100 rounded-lg'>
          <div className='flex-shrink-0 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-red-900 rounded-full'>
            <img 
              src={assets.mailWhite} 
              alt="Email icon" 
              className='w-5 h-5 md:w-6 md:h-6'
            />
          </div>
          <div className=''>
            <h3 className='text- font-semibold md:text-xl'>Email Now</h3>
            <p className='text-gray-500 text-sm/6 md:text-base break-words'>
             <a href="mailto:info@bastocontractorllc.com" className='underline'>info@bastocontractorllc.com</a><br /> basto.contractor@gmail.com
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Sección del formulario - ocupa 60% en pantallas medianas+ */}
    <div className='md:flex-1'>
      <form onSubmit={onSubmit} className='text-gray-600'>
        <h2 className='text-2xl font-bold text-black mb-4 md:text-3xl'>Keep In Touch</h2>
        <p className='mb-6 md:mb-8 text-sm md:text-base'>
          We prioritize responding to your inquiries promptly to ensure you receive the assistance you need in a timely manner
        </p>

        {/* Campos de nombre y email */}
        <div className='flex flex-col gap-4 mb-6 md:flex-row md:gap-6'>
          <div className='flex-1'>
            <label className='block text-sm font-medium mb-2'>Your Name</label>
            <input 
              type="text"
              name='name' 
              placeholder='Your Name' 
              className='w-full border border-gray-300 rounded-lg px-4 py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent'
              required 
            />
          </div>
          <div className='flex-1'>
            <label className='block text-sm font-medium mb-2'>Your Email</label>
            <input 
              type="email"
              name='email' 
              placeholder='Your Email' 
              className='w-full border border-gray-300 rounded-lg px-4 py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent'
              required 
            />
          </div>
        </div>

        {/* Campo de mensaje */}
        <div className='mb-6'>
          <label className='block text-sm font-medium mb-2'>Message</label>
          <textarea 
            name="message" 
            placeholder='Message'
            className='w-full border border-gray-300 rounded-lg px-4 py-3 text-sm md:text-base h-40 md:h-48 resize-none focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent'
            required
          ></textarea>
        </div>

        {/* Botón de envío */}
        <button 
          className='bg-red-900 text-white py-3 px-8 md:px-12 rounded-lg cursor-pointer hover:bg-red-800 transition-colors duration-200 text-sm md:text-base font-medium'
          type='submit'
        >
          {result ? result : "Send Message"}
        </button>
      </form>
    </div>
  </div>
</div>
  )
}

export default Contact
