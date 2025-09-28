import React, { useState } from 'react';
import { BiSolidMoon, BiSolidSun } from 'react-icons/bi';
import { Link } from 'react-router-dom';

const NavLinks = [
    {
        id: "1",
        name: "Home",
        link: "/home"
    },
    {
        id: "2",
        name: "Cars",
        link: "/CarList"
    },
    {
        id: "3",
        name: "Booking",
        link: "/booking"
    },
    {
        id: "4",
        name: "About",
        link: "/about"
    },
    {
        id: "5",
        name: "Contact",
        link: "/contact"
    }
];

const Navbar = ({ theme, setTheme }) => {
    const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);

    const toggleAccountDropdown = () => {
        setIsAccountDropdownOpen(!isAccountDropdownOpen);
    };

    const closeDropdown = () => {
        setIsAccountDropdownOpen(false);
    };

    return (
        <nav className='bg-white shadow-md p-4 bg-white dark:bg-dark dark:text-white duration-300'>
            <div className="container">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className='text-3xl font-bold font-montserrat'>Sahan Car Rental</h1>
                    </div>
                    <div className='ml-auto flex items-center gap-6 text-lg font-montserrat'>
                        <ul className='flex items-center gap-4'>
                            {NavLinks.map((item) => (
                                <li key={item.id}>
                                    <Link 
                                        className="inline-block hover:border-b-2 mr-2 hover:text-blue-600 transition hover:border-primary duration-300" 
                                        to={item.link}
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                            {/* Account Dropdown Trigger */}
                            <li className='relative'>
                                <button
                                    onClick={toggleAccountDropdown}
                                    className="inline-block hover:border-b-2 mr-2 hover:text-blue-600 transition hover:border-primary duration-300"
                                >
                                    Account
                                </button>
                                {/* Dropdown Menu */}
                                {isAccountDropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50 border border-gray-200 dark:border-gray-700">
                                        <Link
                                            to="/login"
                                            className="block px-4 py-2 text-gray-800 dark:text-white hover:text-blue-500  transition duration-300"
                                            onClick={closeDropdown}
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            to="/register"
                                            className="block px-4 py-2 text-gray-800 dark:text-white hover:text-blue-500  transition duration-300"
                                            onClick={closeDropdown}
                                        >
                                            Register
                                        </Link>
                                    </div>
                                )}
                            </li>
                        </ul>
                    </div>
                    <div>
                        {theme === 'dark' ? (
                            <BiSolidMoon 
                                onClick={() => setTheme('light')} 
                                className='text-2xl cursor-pointer hover:text-blue-500 transition duration-300' 
                            />
                        ) : (
                            <BiSolidSun 
                                onClick={() => setTheme('dark')} 
                                className='text-2xl cursor-pointer hover:text-blue-500 transition duration-300' 
                            />
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;