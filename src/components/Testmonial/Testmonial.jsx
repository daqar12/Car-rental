import React from 'react'

const TestmonialData = [
    {
        id: 1,
        name: 'John Doe',
        image: 'https://m.media-amazon.com/images/M/MV5BODUyNzM1NzY0NF5BMl5BanBnXkFtZTYwNjk5ODQ0._V1_.jpg',
        review: 'Sahan Car Rental was excellent — easy booking, clean car, and great service. Highly recommended'
    },
    {
        id: 2,
        name: 'Jane Smith',
        image: 'https://d2a3o6pzho379u.cloudfront.net/90577.jpg',
        review: 'I had a great experience with Sahan Car Rental. The car was in perfect condition and the staff was very helpful.'
    },
    {
        id: 3,
        name: 'Mike Johnson',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsTQJDiMATCxWWiy7ubHWgyfShXSRIpwdYNA&s',
        review: 'The booking process was smooth and the car was exactly what I needed. Will definitely rent again!'
    }
]


const Testmonial = () => {
  return (
    <div  className='dark:bg-black dark:text-white py-14 sm:pb-24'>
        <div className='container'>
            <div className='space-y-4 pb-12'>
                <h1 data-aos='fade-up' className='text-3xl font-bold text-center font-montserrat'>What Our Clients Say About Us</h1>
                <p data-aos='fade-up' className='text-center sm:px-44'>Sahan Car Rental was excellent — easy booking, clean car, and great service. Highly recommended</p>
            </div>
            <div >
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-black dark:text-white'>
                    {
                        TestmonialData.map((data) => {
                            return (
                                <div key={data.name} data-aos='fade-up' data-aos-delay={data.aosdelay} className='card border-2 text-center group space-y-4 sm:space-y-6 p-4 bg-gray-100  dark:bg-white/20 sm:py-12 duration-300 rounded-lg ml-3 mr-3 shadow-md hover:shadow-lg hover:bg-primary dark:hover:bg-accent'>
                                    <div className='grid place-items-center'>
                                        {data.image ? <img className='w-24 h-24 rounded-full ' src={data.image} alt="" /> : <div className='w-20 h-20 rounded-full '></div>}
                                    </div>
                                    <div ata-aos='fade-up' className='text-2xl text-center'>⭐⭐⭐⭐⭐</div>
                                    <p ata-aos='fade-up' className='text-center mb-2'>{data.review}</p>
                                    <p ata-aos='fade-up' className='font-semibold text-center mb-2'>{data.name}</p>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default Testmonial