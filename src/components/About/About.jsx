import React from 'react'
import bluecar from '../../assets/bluecar.png'
import daqar from '../../assets/daqar.jpg'
import { FaFacebookF, FaInstagram,  FaLinkedinIn, FaTiktok, FaGithub } from 'react-icons/fa';



const About = () => {
  return (
    <div className='dark:bg-dark bg-slate-100 dark:text-white duration-300 sm:min-h-[600px] sm:grid sm:place-items-center'>
        <div className="container min-h-[650px] flex place-items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center"></div>
            <div data-aos='slide-right'
            data-aos-duration="1500"
            >
                <img src={bluecar} alt="Car" style={{ width: "700px", height: "auto" }} className='sm:scale-105 sm:translate-x-10 max-h-[300px] drop-shadow-[2px_10px_6px_rgba(0,0,0,0.50)]'/>
            </div>
            <div >
                <div className=' order-1 sm:order-2 space-y-3 sm:p-16 pb-6  max-w-[100ch] '>
                    <h1 data-aos='fade-up'
            data-aos-duration="1000" className='text-3xl sm:text-4xl font-bold font-montserrat'>About Us</h1>
            <h2 data-aos='fade-up'data-aos-duration='1000' className='text-lg font-medium'>Welcome to Sahan Car Rental – Your Trusted Travel Partner.</h2>
                    <p data-aos='fade-up'
            data-aos-duration="1000">At Sahan Car Rental, we believe that every journey should be smooth, safe, and enjoyable. Founded with a passion for exceptional service 
            and a commitment to reliability, we offer a wide range of well-maintained vehicles to meet all your travel needs – whether it’s a quick city trip, 
            a business visit, or a long vacation getaway.</p>
                    <p data-aos='fade-up'
            data-aos-duration="1000">Our fleet includes economy cars, luxury sedans, SUVs, and vans – all available at competitive rates and backed by round-the-clock customer support. With flexible rental plans, transparent pricing, and a focus on customer satisfaction</p>
                    <div data-aos='fade-up' data-aos-duration="1000" className='flex items-center space-x-4 pt-4'>
                    <img
                        src={daqar}
                        alt="Founder"
                        className="w-28 h-28 rounded-full object-cover border-2 border-blue-500"
                    />
                    <div>
                        <h3 className="text-xl font-semibold">Mohamed Dahir Abdullahi (daqar)</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Founder & CEO, Sahan Car Rental</p>
                    </div>
                    </div>

                    <button data-aos='fade-up'
            data-aos-duration="1000" className='button-outline'>Get Started</button>
                    <div className="pt-6 flex space-x-4">
                    <a href="https://facebook.com/daqar19" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:scale-110 duration-300">
                        <FaFacebookF size={24} />
                    </a>
                    <a href="https://instagram.com/daqar19" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:scale-110 duration-300">
                        <FaInstagram size={24} />
                    </a>
                    <a href="https://github.com/daqar12" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:scale-110 duration-300">
                        <FaGithub size={24} />
                    </a>
                    <a href="https://linkedin.com/in/daqar19/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:scale-110 duration-300">
                        <FaLinkedinIn size={24} />
                    </a>
                    <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:scale-110 duration-300">
                        <FaTiktok size={24} />
                    </a>
                    </div>

                </div>
            </div>
        </div>
    </div>
  )
}

export default About