import React from 'react'
import { FaCameraRetro } from 'react-icons/fa';
import { GiNotebook } from 'react-icons/gi';
import { BsCalendarCheck } from 'react-icons/bs';


const skillsdata = [
  {
    name: 'Best Price',
    icon: (
        <FaCameraRetro className='text-5xl text-primary group-hover:text-white duration-300'/>
    ),
    link: '#',
    description: 'At Sahal Car Rental, we guarantee the best price for every journey. Enjoy top-quality service without overpaying—affordable, transparent, and tailored to fit your budget.',
    aosDelay: '0'
  },
  {
    name: 'Fast & Safe',
    icon: (
        <GiNotebook className='text-5xl text-primary group-hover:text-white duration-300'/>
    ),
    link: '#',
    description: 'Enjoy a smooth and secure ride with Sahal Car Rental. We ensure quick booking, reliable vehicles, and a safe journey every time you travel with us.',
    aosDelay: '500'
  },
  {
    name: 'Easy Booking Process',
    icon: (
        <BsCalendarCheck   className='text-5xl text-primary group-hover:text-white duration-300'/>
    ),
    link: '#',
    description: 'Booking a car with Sahal Car Rental is quick and hassle-free. With just a few clicks, you can choose your vehicle, pick your dates, and confirm your reservation. No long forms or complicated steps — just a smooth and easy experience from start to finish.',
    aosDelay: '1000'
  }
];
const Services = () => {
  return <div className='py-12 dark:bg-black dark:text-white sm:min-h-[700px] sm:grid sm:place-items-center'>
    <div className='container flex '></div>
    <div className='pb-12'>
    <h1 className='text-3xl font-semibold text-center font-montserrat sm:text-4xl'>Why Choose Us? </h1>
    <h1 className='text-2xl  text-center font-montserrat '>Drive with confidence. Choose Sahan Car Rental.</h1>
    </div>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-5 min-h-[350px]'>
        {
            skillsdata.map((skill)=>(
                <div 
                key={skill.name}
                data-aos='fade-up'
                data-aos-delay={skill.aosDelay}
                className='card text-center group space-y-6 sm:space-y-6 p-4 sm:py-16 bg-slate-100 text-black hover:text-white hover:bg-primary dark:bg-dark dark:text-white dark:hover:text-white dark:hover:bg-accent rounded-lg shadow-md duration-600'
                >
                    <div className='grid place-items-center'>{skill.icon}</div>
                    <h1>{skill.name}</h1>
                    <p>{skill.description}</p>
                    <a href={skill.link}></a>
                </div>
            ))
        }
    </div>
  </div>
}

export default Services