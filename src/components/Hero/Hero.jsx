import React from 'react'
import blackcar1 from '../../assets/blackcar1.png';
import yellowcar from '../../assets/yellowcar.png';


const Hero = ({theme}) => {
  return (
    <div className='dark:bg-black dark:text-white duration-300 relative -z-20'>
      <div className="container min-h-[620px] flex ">
        <div className='grid place-items-center grid-cols-1 sm:grid-cols-2'>
        <div className="order-1 sm:order-2">
          <img
            src={theme === "dark" ? blackcar1 : yellowcar}
            alt="Car"
            data-aos='zoom-in'
            data-aos-duration="1000"
            className="relative -z-10 max-h-[600px] sm:scale-125 drop-shadow-[2px_20px_6px_rgba(0,0,0,0.5)]"
            style={{ width: "700px", height: "auto" }}
          />
        </div>
          <div className='order-2 sm:order-1 space-y-3 sm:pr-30'>
            <p data-aos='fade-up'
            data-aos-duration="1000" className='text-primary text-2xl font-bold'>DriveEase</p>
            <h1 data-aos='fade-up'
            data-aos-duration="1000" className='text-5xl lg:text-7xl font-semibold font-montserrat'>Sahan Car Rental</h1>
            <p data-aos='fade-up'data-aos-duration='1000' className='text-lg font-medium' >A car ready for you anytime, anywhere.</p>
            <p data-aos='fade-up'
            data-aos-duration="1000"> Discover affordable and comfortable car rentals that fit your lifestyle.
             Whether you're traveling for work or adventure — we’ve got the keys to your next trip.</p>
            <button data-aos='fade-up'
            data-aos-duration="1000" className='btn bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/80 duration-300 mt-4'>Get Started</button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Hero