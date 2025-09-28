import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* About */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Sahan Car Rental</h2>
            <p className="text-gray-400">
              Reliable and affordable car rentals in Somalia. Serving you with a wide range of vehicles for all your travel needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Quick Links</h2>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-primary transition">Home</a></li>
              <li><a href="/about" className="hover:text-primary transition">About Us</a></li>
              <li><a href="/Booking" className="hover:text-primary transition">Booking</a></li>
              <li><a href="/contact" className="hover:text-primary transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Contact Us</h2>
            <p className="flex items-center space-x-2">
              <span>📞</span>
              <a href="tel:+252612345678" className="hover:text-primary transition">+252 61 612747828</a>
            </p>
            <p className="flex items-center space-x-2 mt-2">
              <span>✉️</span>
              <a href="mailto:info@sahancarrental.com" className="hover:text-primary transition">
                info@sahancarrental.com
              </a>
            </p>
            <p className="flex items-center space-x-2 mt-2">
              <span>📍</span>
              <span>Mogadishu, Somalia</span>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Sahan Car Rental. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
