import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import axios from 'axios';

const Booking = () => {
  // Initialize dates
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  // State declarations
  const [availableCars, setAvailableCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [dates, setDates] = useState({
    start_date: today,
    end_date: tomorrow
  });

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm();

  // Check if user is logged in
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setIsLoggedIn(true);
      const userData = JSON.parse(user);
      setUserInfo(userData);
      // Pre-fill form with user data
      setValue('full_name', userData.full_name);
      setValue('phone', userData.phone);
      setValue('email', userData.email);
      setValue('driver_license', userData.driver_license);
      setValue('address', userData.address);
    }
  }, [setValue]);

  // Fetch available cars when dates change
  useEffect(() => {
    if (dates.start_date && dates.end_date && currentStep >= 2) {
      fetchAvailableCars();
    }
  }, [dates, currentStep]);

  // Fetch available cars from API
  const fetchAvailableCars = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get('/api/cars/available', {
        params: {
          start_date: dates.start_date.toISOString(),
          end_date: dates.end_date.toISOString()
        }
      });
      setAvailableCars(response.data);
    } catch (error) {
      console.error('Error fetching available cars:', error);
      const mockCars = [
        { 
          car_id: 1, 
          make: 'Toyota', 
          model: 'Camry', 
          year: 2022, 
          license_plate: 'ABC123', 
          daily_rate: 50,
          image_url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          min_age: 21
        },
        { 
          car_id: 2, 
          make: 'Honda', 
          model: 'Accord', 
          year: 2021, 
          license_plate: 'XYZ789', 
          daily_rate: 45,
          image_url: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          min_age: 21
        },
        { 
          car_id: 3, 
          make: 'Ford', 
          model: 'Mustang', 
          year: 2023, 
          license_plate: 'MUS202', 
          daily_rate: 80,
          image_url: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
          min_age: 25
        },
      ];
      setAvailableCars(mockCars);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle date range selection
  const handleDateChange = (dates) => {
    const [start, end] = dates;
    setDates({
      start_date: start || dates.start_date,
      end_date: end || dates.end_date
    });
  };
  const [searchTerm, setSearchTerm] = useState('');
const filteredCars = availableCars.filter((car) =>
  `${car.make} ${car.model} ${car.license_plate}`.toLowerCase().includes(searchTerm.toLowerCase())
);


  // Calculate total rental price
  const calculateTotalPrice = (car) => {
    if (!car || !dates.start_date || !dates.end_date) return 0;
    const days = Math.ceil((dates.end_date - dates.start_date) / (1000 * 60 * 60 * 24));
    return days * car.daily_rate;
  };

  // Handle form submission
  const onSubmit = async (data) => {
    if (!selectedCar) {
      alert('Please select a car first');
      return;
    }

    if (!acceptedTerms) {
      alert('Please accept the rental terms and conditions');
      return;
    }

    setIsLoading(true);
    try {
      const bookingData = {
        customer_id: isLoggedIn ? userInfo.customer_id : null,
        car_id: selectedCar.car_id,
        start_date: dates.start_date.toISOString(),
        end_date: dates.end_date.toISOString(),
        total_price: calculateTotalPrice(selectedCar),
        payment_method: paymentMethod,
        customer_info: isLoggedIn ? null : {
          full_name: data.full_name,
          phone: data.phone,
          email: data.email,
          driver_license: data.driver_license,
          address: data.address,
          birth_date: data.birth_date
        }
      };

      const response = await axios.post('/api/rentals', bookingData);
      setBookingSuccess(true);
      reset();
      setSelectedCar(null);
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Format dates for display
  const formatDate = (date) => {
    return date ? date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    }) : 'Not selected';
  };

  // Calculate age from birth date
  const calculateAge = (birthDate) => {
    if (!birthDate) return 0;
    const today = new Date();
    const birthDateObj = new Date(birthDate);
    let age = today.getFullYear() - birthDateObj.getFullYear();
    const monthDiff = today.getMonth() - birthDateObj.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }
    return age;
  };

  // Check if user meets age requirement for selected car
  const meetsAgeRequirement = () => {
    if (!selectedCar || !watch('birth_date')) return true;
    const age = calculateAge(watch('birth_date'));
    return age >= selectedCar.min_age;
  };

  // Steps in the booking process
  const steps = [
    { id: 1, name: 'Personal Information' },
    { id: 2, name: 'Booking Details' },
    { id: 3, name: 'Valid Identification' },
    { id: 4, name: 'Age Verification' },
    { id: 5, name: 'Payment Method' },
    { id: 6, name: 'Driving Eligibility' },
    { id: 7, name: 'Rental Agreement' },
    { id: 8, name: 'Confirmation' }
  ];

  // Go to next step
  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  // Go to previous step
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className='bg-gray-50 dark:bg-gray-900 dark:text-white min-h-screen py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-12'>
          <h1 className='text-4xl font-bold text-gray-900 dark:text-white mb-2'>Car Rental Booking</h1>
          <p className='text-lg text-gray-600 dark:text-gray-300'>
            Complete all 8 steps to secure your rental vehicle
          </p>
        </div>
        
        {/* Progress Steps */}
        <div className='mb-8'>
          <nav className='flex items-center justify-center'>
            <ol className='flex items-center space-x-4 overflow-x-auto py-4'>
              {steps.map((step, index) => (
                <li key={step.id} className='flex items-center'>
                  {index !== 0 && (
                    <svg className='h-5 w-5 text-gray-400' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'>
                      <path fillRule='evenodd' d='M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z' clipRule='evenodd' />
                    </svg>
                  )}
                  <span
                    className={`ml-4 text-sm font-medium ${
                      currentStep >= step.id
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {step.name}
                  </span>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {bookingSuccess ? (
          <div className='max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden p-8 text-center'>
            <div className='mb-6'>
              <svg className='w-20 h-20 mx-auto text-green-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'></path>
              </svg>
            </div>
            <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Booking Confirmed!</h2>
            <p className='text-gray-600 dark:text-gray-300 mb-6'>
              Your rental car is now reserved. A confirmation has been sent to your email.
            </p>
            <div className='bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-6 text-left'>
              <h3 className='font-bold mb-2'>Booking Summary</h3>
              <p className='mb-1'><span className='font-semibold'>Car:</span> {selectedCar.make} {selectedCar.model}</p>
              <p className='mb-1'><span className='font-semibold'>Dates:</span> {formatDate(dates.start_date)} to {formatDate(dates.end_date)}</p>
              <p className='mb-1'><span className='font-semibold'>Total:</span> ${calculateTotalPrice(selectedCar).toFixed(2)}</p>
            </div>
            <button 
              onClick={() => {
                setBookingSuccess(false);
                setCurrentStep(1);
              }}
              className='px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200'
            >
              Make Another Booking
            </button>
          </div>
        ) : (
          <div className='bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden'>
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className='p-6'>
                  <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-white'>Personal Information</h2>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Full Name *</label>
                      <input
                        type='text'
                        {...register('full_name', { required: 'Full name is required' })}
                        className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                        disabled={isLoggedIn}
                      />
                      {errors.full_name && <p className='mt-1 text-sm text-red-600'>{errors.full_name.message}</p>}
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Phone Number *</label>
                      <input
                        type='tel'
                        {...register('phone', { 
                          required: 'Phone number is required',
                          pattern: {
                            value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/,
                            message: 'Invalid phone number'
                          }
                        })}
                        className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                        disabled={isLoggedIn}
                      />
                      {errors.phone && <p className='mt-1 text-sm text-red-600'>{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Email Address *</label>
                      <input
                        type='email'
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        })}
                        className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                        disabled={isLoggedIn}
                      />
                      {errors.email && <p className='mt-1 text-sm text-red-600'>{errors.email.message}</p>}
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Date of Birth *</label>
                      <input
                        type='date'
                        {...register('birth_date', { required: 'Date of birth is required' })}
                        className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                      />
                      {errors.birth_date && <p className='mt-1 text-sm text-red-600'>{errors.birth_date.message}</p>}
                    </div>
                    <div className='md:col-span-2'>
                      <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Address *</label>
                      <textarea
                        {...register('address', { required: 'Address is required' })}
                        rows={3}
                        className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                        disabled={isLoggedIn}
                      />
                      {errors.address && <p className='mt-1 text-sm text-red-600'>{errors.address.message}</p>}
                    </div>
                  </div>
                  <div className='flex justify-end'>
                    <button
                      type='button'
                      onClick={nextStep}
                      className='px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200'
                    >
                      Next: Booking Details
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Booking Details */}
          {currentStep === 2 && (
            <div className='p-6'>
              <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-white'>Booking Details</h2>
              <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                <div>
                  <div className='mb-6'>
                    <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>Rental Period *</label>
                    <DatePicker
                      selected={dates.start_date}
                      onChange={handleDateChange}
                      startDate={dates.start_date}
                      endDate={dates.end_date}
                      selectsRange
                      inline
                      minDate={new Date()}
                      className='border-0'
                    />
                  </div>
                  <div className='bg-blue-50 dark:bg-gray-700 p-4 rounded-lg'>
                    <div className='flex justify-between items-center mb-2'>
                      <span className='text-gray-600 dark:text-gray-300'>From:</span>
                      <span className='font-medium text-gray-800 dark:text-white'>{formatDate(dates.start_date)}</span>
                    </div>
                    <div className='flex justify-between items-center'>
                      <span className='text-gray-600 dark:text-gray-300'>To:</span>
                      <span className='font-medium text-gray-800 dark:text-white'>{formatDate(dates.end_date)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className='text-lg font-medium mb-4 text-gray-800 dark:text-white'>Available Vehicles</h3>

                  {/* 🚗 Search Cars Input */}
                  <input
                    type='text'
                    placeholder='Search by make, model or license plate'
                    className='w-full px-4 py-2 mb-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-800 dark:text-white bg-white dark:bg-gray-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />

                  {isLoading ? (
                    <div className='flex justify-center items-center h-64'>
                      <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500'></div>
                    </div>
                  ) : filteredCars.length > 0 ? (
                    <div className='space-y-4'>
                      {filteredCars.map((car) => (
                        <div
                          key={car.car_id}
                          className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                            selectedCar?.car_id === car.car_id
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 ring-2 ring-blue-200 dark:ring-blue-800'
                              : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                          }`}
                          onClick={() => setSelectedCar(car)}
                        >
                          <div className='flex flex-col sm:flex-row gap-4'>
                            <div className='flex-shrink-0'>
                              <img
                                src={car.image_url || 'https://via.placeholder.com/150'}
                                alt={`${car.make} ${car.model}`}
                                className='w-32 h-24 object-cover rounded-lg'
                              />
                            </div>
                            <div className='flex-grow'>
                              <div className='flex justify-between items-start'>
                                <div>
                                  <h3 className='font-bold text-lg text-gray-800 dark:text-white'>
                                    {car.make} {car.model} <span className='text-gray-600 dark:text-gray-300'>({car.year})</span>
                                  </h3>
                                  <p className='text-gray-600 dark:text-gray-400 text-sm'>License: {car.license_plate}</p>
                                  <p className='text-gray-600 dark:text-gray-400 text-sm'>Minimum Age: {car.min_age}</p>
                                </div>
                                <div className='text-right'>
                                  <p className='font-bold text-lg text-blue-600 dark:text-blue-400'>${car.daily_rate}/day</p>
                                </div>
                              </div>
                              {selectedCar?.car_id === car.car_id && (
                                <div className='mt-2 flex items-center text-blue-600 dark:text-blue-400'>
                                  <svg className='w-5 h-5 mr-1' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M5 13l4 4L19 7'></path>
                                  </svg>
                                  <span className='text-sm font-medium'>Selected</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className='text-center py-12'>
                      <svg className='w-16 h-16 mx-auto text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' d='M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'></path>
                      </svg>
                      <p className='mt-4 text-gray-600 dark:text-gray-400'>No cars available for the selected dates.</p>
                      <p className='text-sm text-gray-500 dark:text-gray-500 mt-1'>Please try different dates.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className='flex justify-between mt-6'>
                <button
                  type='button'
                  onClick={prevStep}
                  className='px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition duration-200'
                >
                  Back
                </button>
                <button
                  type='button'
                  onClick={nextStep}
                  disabled={!selectedCar}
                  className={`px-6 py-2 text-white font-medium rounded-lg transition duration-200 ${
                    !selectedCar ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  Next: Identification
                </button>
              </div>
            </div>
          )}


              {/* Step 3: Valid Identification */}
              {currentStep === 3 && (
                <div className='p-6'>
                  <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-white'>Valid Identification</h2>
                  <div className='mb-6'>
                    <p className='text-gray-600 dark:text-gray-300 mb-4'>
                      Please provide a valid driver's license. You must present this license when picking up the vehicle.
                    </p>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Driver License Number *</label>
                      <input
                        type='text'
                        {...register('driver_license', { required: 'Driver license is required' })}
                        className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                        disabled={isLoggedIn}
                      />
                      {errors.driver_license && <p className='mt-1 text-sm text-red-600'>{errors.driver_license.message}</p>}
                    </div>
                    <div className='mt-4'>
                      <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>License Expiration Date *</label>
                      <input
                        type='date'
                        {...register('license_expiry', { required: 'Expiration date is required' })}
                        className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                      />
                      {errors.license_expiry && <p className='mt-1 text-sm text-red-600'>{errors.license_expiry.message}</p>}
                    </div>
                    <div className='mt-4'>
                      <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Upload License (Front) *</label>
                      <input
                        type='file'
                        accept='image/*,.pdf'
                        className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                      />
                    </div>
                  </div>
                  <div className='flex justify-between'>
                    <button
                      type='button'
                      onClick={prevStep}
                      className='px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition duration-200'
                    >
                      Back
                    </button>
                    <button
                      type='button'
                      onClick={nextStep}
                      className='px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200'
                    >
                      Next: Age Verification
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Age Verification */}
              {currentStep === 4 && (
                <div className='p-6'>
                  <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-white'>Age Verification</h2>
                  <div className='mb-6'>
                    {watch('birth_date') && (
                      <div className='bg-blue-50 dark:bg-gray-700 p-4 rounded-lg mb-4'>
                        <p className='font-medium'>
                          Your age: {calculateAge(watch('birth_date'))} years
                        </p>
                        {selectedCar && (
                          <p className={`font-medium ${
                            meetsAgeRequirement() ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                          }`}>
                            Minimum age for {selectedCar.make} {selectedCar.model}: {selectedCar.min_age} years - {
                              meetsAgeRequirement() ? 'You qualify!' : 'You do not meet the age requirement'
                            }
                          </p>
                        )}
                      </div>
                    )}
                    <p className='text-gray-600 dark:text-gray-300 mb-4'>
                      All renters must meet the requirements; the minimum age for a renter is 18 years old
                    </p>
                    {!meetsAgeRequirement() && (
                      <div className='bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-400 dark:border-yellow-600 p-4 mb-4'>
                        <div className='flex'>
                          <div className='flex-shrink-0'>
                            <svg className='h-5 w-5 text-yellow-400' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'>
                              <path fillRule='evenodd' d='M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z' clipRule='evenodd' />
                            </svg>
                          </div>
                          <div className='ml-3'>
                            <p className='text-sm text-yellow-700 dark:text-yellow-400'>
                              You do not meet the minimum age requirement for this vehicle. Please select a different vehicle or contact us for assistance.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className='flex justify-between'>
                    <button
                      type='button'
                      onClick={prevStep}
                      className='px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition duration-200'
                    >
                      Back
                    </button>
                    <button
                      type='button'
                      onClick={nextStep}
                      disabled={!meetsAgeRequirement()}
                      className={`px-6 py-2 text-white font-medium rounded-lg transition duration-200 ${
                        !meetsAgeRequirement() ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                    >
                      Next: Payment Method
                    </button>
                  </div>
                </div>
              )}

              {/* Step 5: Payment Method */}
              {currentStep === 5 && (
                <div className='p-6'>
                  <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-white'>Payment Method</h2>
                  <div className='mb-6'>
                    <p className='text-gray-600 dark:text-gray-300 mb-4'>
                      A payment method is required to secure your reservation. Your card or account will not be charged until you pick up the vehicle.
                    </p>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6'>
                      {/* Credit Card */}
                      <div 
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          paymentMethod === 'credit_card' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        onClick={() => setPaymentMethod('credit_card')}
                      >
                        <div className='flex items-center'>
                          <input
                            type='radio'
                            className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600'
                            checked={paymentMethod === 'credit_card'}
                            onChange={() => {}}
                          />
                          <label className='ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300'>
                            Credit Card
                          </label>
                        </div>
                        {paymentMethod === 'credit_card' && (
                          <div className='mt-4 space-y-4'>
                            <div>
                              <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Card Number *</label>
                              <input
                                type='text'
                                placeholder='1234 5678 9012 3456'
                                className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                              />
                            </div>
                            <div className='grid grid-cols-2 gap-4'>
                              <div>
                                <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Expiry Date *</label>
                                <input
                                  type='text'
                                  placeholder='MM/YY'
                                  className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                                />
                              </div>
                              <div>
                                <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>CVV *</label>
                                <input
                                  type='text'
                                  placeholder='123'
                                  className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                                />
                              </div>
                            </div>
                            <div>
                              <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Name on Card *</label>
                              <input
                                type='text'
                                placeholder='John Smith'
                                className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Debit Card */}
                      <div 
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          paymentMethod === 'debit_card' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        onClick={() => setPaymentMethod('debit_card')}
                      >
                        <div className='flex items-center'>
                          <input
                            type='radio'
                            className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600'
                            checked={paymentMethod === 'debit_card'}
                            onChange={() => {}}
                          />
                          <label className='ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300'>
                            Debit Card
                          </label>
                        </div>
                      </div>

                      {/* PayPal */}
                      <div 
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          paymentMethod === 'paypal' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        onClick={() => setPaymentMethod('paypal')}
                      >
                        <div className='flex items-center'>
                          <input
                            type='radio'
                            className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600'
                            checked={paymentMethod === 'paypal'}
                            onChange={() => {}}
                          />
                          <label className='ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300'>
                            PayPal
                          </label>
                        </div>
                      </div>

                      {/* EVC Plus */}
                      <div 
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          paymentMethod === 'evc' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        onClick={() => setPaymentMethod('evc')}
                      >
                        <div className='flex items-center'>
                          <input
                            type='radio'
                            className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600'
                            checked={paymentMethod === 'evc'}
                            onChange={() => {}}
                          />
                          <label className='ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300'>
                            EVC Plus
                          </label>
                        </div>
                        {paymentMethod === 'evc' && (
                          <div className='mt-4'>
                            <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>EVC Number *</label>
                            <input
                              type='text'
                              placeholder='+252 61xxxxxxx'
                              className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700'
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className='flex justify-between'>
                    <button
                      type='button'
                      onClick={prevStep}
                      className='px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition duration-200'
                    >
                      Back
                    </button>
                    <button
                      type='button'
                      onClick={nextStep}
                      className='px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200'
                    >
                      Next: Driving Eligibility
                    </button>
                  </div>
                </div>
              )}


              {/* Step 6: Driving Eligibility */}
              {currentStep === 6 && (
                <div className='p-6'>
                  <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-white'>Driving Eligibility</h2>
                  <div className='mb-6'>
                    <div className='bg-blue-50 dark:bg-gray-700 p-4 rounded-lg mb-4'>
                      <h3 className='font-medium mb-2'>Please confirm the following:</h3>
                      <ul className='list-disc pl-5 space-y-1'>
                        <li>You have a valid driver’s license issued by a recognized authority.</li>
                        <li>Your license is not expired (it is still valid).</li>
                        <li>You have no major traffic violations, such as accidents causing death or serious injury, in the past 3 years.</li>
                        <li>You do not drive while under the influence of alcohol, khat, or any other substances that affect your ability to drive safely</li>
                        <li>You understand and agree to comply with all local traffic laws and regulations while driving the vehicle.</li>
                      </ul>
                    </div>
                    <div className='flex items-start'>
                      <div className='flex items-center h-5'>
                        <input
                          id='eligibility-confirmation'
                          name='eligibility-confirmation'
                          type='checkbox'
                          className='focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 dark:border-gray-600 rounded'
                        />
                      </div>
                      <div className='ml-3 text-sm'>
                        <label htmlFor='eligibility-confirmation' className='font-medium text-gray-700 dark:text-gray-300'>
                          I confirm that I meet all the driving eligibility requirements listed above
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className='flex justify-between'>
                    <button
                      type='button'
                      onClick={prevStep}
                      className='px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition duration-200'
                    >
                      Back
                    </button>
                    <button
                      type='button'
                      onClick={nextStep}
                      className='px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200'
                    >
                      Next: Rental Agreement
                    </button>
                  </div>
                </div>
              )}

              {/* Step 7: Rental Agreement */}
              {currentStep === 7 && (
                <div className='p-6'>
                  <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-white'>Rental Agreement</h2>
                  <div className='mb-6'>
                    <div className='bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600 mb-4 h-64 overflow-y-auto'>
                      <h3 className='font-bold mb-2'>Standard Rental Terms and Conditions</h3>
                      <p className='mb-4 text-sm'>
                        By proceeding with this booking, you agree to the following terms and conditions:
                      </p>
                      <ol className='list-decimal pl-5 space-y-3 text-sm'>
                        <li>
                          <strong>Rental Period:</strong> The rental begins at the date and time specified in this agreement and ends when the vehicle is returned to the agreed location.
                        </li>
                        <li>
                          <strong>Vehicle Use:</strong> The vehicle shall only be driven by authorized drivers listed in this agreement and shall not be used for any illegal purposes.
                        </li>
    
                        <li>
                          <strong>Fuel Policy:</strong> The vehicle must be returned with the same amount of fuel as at the start of the rental, or a refueling fee will apply.
                        </li>
                        <li>
                          <strong>Late Returns:</strong> Late returns may result in additional charges at 1.5 times the daily rate.
                        </li>
                        <li>
                          <strong>Cancellation Policy:</strong> Cancellations made more than 24 hours before the rental start time will receive a full refund.
                        </li>
                        <li>
                          <strong>Prohibited Uses:</strong> Off-road driving, towing, and commercial use are strictly prohibited unless specifically authorized.
                        </li>
                        
                        <li>
                          <strong>Traffic Violations:</strong> The renter is responsible for all traffic and parking violations during the rental period.
                        </li>
                        <li>
                          <strong>Vehicle Condition:</strong> The renter must inspect the vehicle before departure and report any existing damage.
                        </li>
                      </ol>
                    </div>
                    <div className='flex items-start'>
                      <div className='flex items-center h-5'>
                        <input
                          id='terms-acceptance'
                          name='terms-acceptance'
                          type='checkbox'
                          checked={acceptedTerms}
                          onChange={(e) => setAcceptedTerms(e.target.checked)}
                          className='focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 dark:border-gray-600 rounded'
                        />
                      </div>
                      <div className='ml-3 text-sm'>
                        <label htmlFor='terms-acceptance' className='font-medium text-gray-700 dark:text-gray-300'>
                          I have read and agree to the rental terms and conditions *
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className='flex justify-between'>
                    <button
                      type='button'
                      onClick={prevStep}
                      className='px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition duration-200'
                    >
                      Back
                    </button>
                    <button
                      type='button'
                      onClick={nextStep}
                      disabled={!acceptedTerms}
                      className={`px-6 py-2 text-white font-medium rounded-lg transition duration-200 ${
                        !acceptedTerms ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                    >
                      Next: Confirmation
                    </button>
                  </div>
                </div>
              )}

              {/* Step 8: Confirmation */}
              {currentStep === 8 && (
                <div className='p-6'>
                  <h2 className='text-xl font-semibold mb-6 text-gray-800 dark:text-white'>Booking Confirmation</h2>
                  <div className='mb-6'>
                    <div className='bg-gray-50 dark:bg-gray-700 p-6 rounded-lg border border-gray-200 dark:border-gray-600 mb-6'>
                      <h3 className='font-bold text-lg mb-4 text-gray-800 dark:text-white'>Booking Summary</h3>
                      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                          <h4 className='font-medium mb-2 text-gray-700 dark:text-gray-300'>Vehicle Details</h4>
                          <p className='mb-1'><span className='font-semibold'>Make/Model:</span> {selectedCar.make} {selectedCar.model}</p>
                          <p className='mb-1'><span className='font-semibold'>Year:</span> {selectedCar.year}</p>
                          <p className='mb-1'><span className='font-semibold'>License Plate:</span> {selectedCar.license_plate}</p>
                          <p className='mb-1'><span className='font-semibold'>Daily Rate:</span> ${selectedCar.daily_rate}</p>
                        </div>
                        <div>
                          <h4 className='font-medium mb-2 text-gray-700 dark:text-gray-300'>Rental Period</h4>
                          <p className='mb-1'><span className='font-semibold'>Pickup:</span> {formatDate(dates.start_date)}</p>
                          <p className='mb-1'><span className='font-semibold'>Return:</span> {formatDate(dates.end_date)}</p>
                          <p className='mb-1'><span className='font-semibold'>Duration:</span> {Math.ceil((dates.end_date - dates.start_date) / (1000 * 60 * 60 * 24))} days</p>
                        </div>
                        <div>
                          <h4 className='font-medium mb-2 text-gray-700 dark:text-gray-300'>Customer Information</h4>
                          <p className='mb-1'><span className='font-semibold'>Name:</span> {watch('full_name')}</p>
                          <p className='mb-1'><span className='font-semibold'>Email:</span> {watch('email')}</p>
                          <p className='mb-1'><span className='font-semibold'>Phone:</span> {watch('phone')}</p>
                          <p className='mb-1'><span className='font-semibold'>License:</span> {watch('driver_license')}</p>
                        </div>
                        <div>
                          <h4 className='font-medium mb-2 text-gray-700 dark:text-gray-300'>Payment</h4>
                          <p className='mb-1'><span className='font-semibold'>Payment Method:</span> {paymentMethod === 'credit_card' ? 'Credit Card' : paymentMethod === 'debit_card' ? 'Debit Card' : 'PayPal'}</p>
                          <p className='mb-1'><span className='font-semibold'>Total Price:</span> ${calculateTotalPrice(selectedCar).toFixed(2)}</p>
                        </div>
                      </div>
                      <div className='border-t border-gray-200 dark:border-gray-600 my-4'></div>
                      <div className='flex justify-between font-bold text-lg'>
                        <span>Total Amount Due:</span>
                        <span className='text-blue-600 dark:text-blue-400'>${calculateTotalPrice(selectedCar).toFixed(2)}</span>
                      </div>
                    </div>
                    <div className='flex items-start'>
                      <div className='flex items-center h-5'>
                        <input
                          id='final-confirmation'
                          name='final-confirmation'
                          type='checkbox'
                          className='focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 dark:border-gray-600 rounded'
                        />
                      </div>
                      <div className='ml-3 text-sm'>
                        <label htmlFor='final-confirmation' className='font-medium text-gray-700 dark:text-gray-300'>
                          I confirm that all the information provided is accurate and complete
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className='flex justify-between'>
                    <button
                      type='button'
                      onClick={prevStep}
                      className='px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition duration-200'
                    >
                      Back
                    </button>
                    <button
                      type='submit'
                      disabled={isLoading}
                      className={`px-6 py-2 text-white font-medium rounded-lg transition duration-200 ${
                        isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
                      }`}
                    >
                      {isLoading ? 'Processing...' : 'Confirm Booking'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;