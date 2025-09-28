import React from 'react';

const Contact = () => {
  return (
    <div className="dark:bg-dark dark:text-white duration-700 py-14 px-4 min-h-screen">
      <div className="max-w-8xl mx-8xl mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-dark p-8 mt-10  ">

          {/* Left: Contact Info */}
          <div className="flex flex-col justify-center space-y-6">
            <h1 className="text-3xl font-bold">Get in Touch with Sahan Car Rental</h1>
            <p className="text-gray-800">
              Have questions, need assistance, or ready to book your rental? Our team is here to help. Reach out to us anytime — we're just a message or call away.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">📞 Phone:</h3>
                <p className="text-gray-600">+252 61 2747828</p>
              </div>
              <div>
                <h3 className="font-semibold">✉️ Email:</h3>
                <p className="text-gray-600">info@sahancarrental.com</p>
              </div>
              <div>
                <h3 className="font-semibold">📍 Location:</h3>
                <p className="text-gray-600">Mogadishu, Somalia</p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <form className="space-y-6">
            <div>
              <label className="block mb-1 font-medium">Full Name</label>
              <input
                type="text"
                className="w-full p-3 rounded-lg bg-gray-100 dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Email Address</label>
              <input
                type="email"
                className="w-full p-3 rounded-lg bg-gray-100 dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Message</label>
              <textarea
                rows="4"
                className="w-full p-3 rounded-lg bg-gray-100 dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Write your message here..."
              />
            </div>

            <button
              type="submit"
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition duration-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
