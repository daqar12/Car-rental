import React from 'react'
import carblue from '../../assets/carblue.png'
import carblack from '../../assets/carblack.png'
import yellowcar from '../../assets/yellowcar.png'

const CarListData = [
  {
    id: 1,
    name: 'Toyota Camry',
    image: carblue,
    price: '$50/day',
  },
  {
    id: 2,
    name: 'Honda Accord',
    image: carblack,
    price: '$55/day',
  },
  {
    id: 3,
    name: 'Ford Explorer',
    image: yellowcar,
    price: '$70/day',
  },
  {
    id: 4,
    name: 'Chevrolet Tahoe',
    image: carblue,
    price: '$80/day',
  },
  {
    id: 5,
    name: 'Nissan Altima',
    image: carblack,
    price: '$60/day',
  },
  {
    id: 6,
    name: 'Hyundai Sonata',
    image: yellowcar,
    price: '$65/day',
  },
  {
    id: 7,
    name: 'Kia Sorento',
    image: carblue,
    price: '$75/day',
  },
  {
    id: 8,
    name: 'Mazda CX-5',
    image: carblack,
    price: '$70/day',
  },
  {
    id: 9,
    name: 'Subaru Outback',
    image: yellowcar,
    price: '$65/day',
  },
  {
    id: 10,
    name: 'BMW 3 Series',
    image: carblue,
    price: '$85/day',
  },
  {
    id: 11,
    name: 'Mercedes-Benz C-Class',
    image: carblack,
    price: '$95/day',
  },
  {
    id: 12,
    name: 'Audi A4',
    image: yellowcar,
    price: '$90/day',
  }
];


const CarList = () => {
  return (
    <div className='pb-24 pt-12  bg-slate-100  dark:bg-dark dark:text-white '>
        <div className="container">
            <h1 data-aos='fade-up' className='text-3xl font-semibold text-center font-montserrat sm:text-4xl'>Available Rental Cars</h1>
            <p data-aos='fade-up' className='text  text-center font-montserrat'>We offer a wide variety of rental cars to suit your needs, ranging from economy cars, luxury sedans, powerful SUVs, to large vans</p>
            <div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 '>
                    {
                        CarListData.map((data) =>{
                            return <div className='space-y-3 border-2 border-gray-300 hover:border-primary p-3 rounded-xl relative group m-4'>
                                <div data-aos='fade-up' data-aos-delay={data.aosDelay} className='w-full h-[220px] bg-gray-200 rounded-xl overflow-hidden'>
                                    <img className='w-full h-[220px] object-contain sm:translate-x-8 group-hover:translate-x-16 duration-700' src={data.image} alt='' />
                                </div>
                                <div data-aos='fade-up' data-aos-delay={data.aosDelay} className='space-y-2'>
                                    <h1 className='tetx-primary font-semibold '>{data.name}</h1>
                                </div>
                                <div data-aos='fade-up' data-aos-delay={data.aosDelay} className='flex justify-between items-center text-xl  font-semibold'> 
                                    <p>{data.price}</p>
                                    <a href="#">Details</a>
                                </div>
                                
                                {/* ✅ Book Now button */}
                                <div className="text-center">
                                  <button 
                                    onClick={() => alert()}
                                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md"
                                  >
                                    Book Now
                                  </button>
                                </div>
                                <p className='text-xl font-semibold text-primary absolute top-0 left-3 ml-2'>12km</p>
                            </div>
                        } )
                    }

                </div>
            </div>
        </div>
    </div>
  )
}

export default CarList