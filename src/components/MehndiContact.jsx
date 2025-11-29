import React from 'react';

const MehndiContact = () => {
  return (
    <section className="bg-gradient-to-br from-amber-900 to-rose-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">

        {/* Brand Section */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-3xl font-bold">Mehndi<span className="text-amber-300">Magic</span></h3>
          <p className="text-amber-100 text-lg leading-relaxed max-w-md">
            Professional mehndi artists creating intricate bridal, festival, and custom henna designs.
          </p>

          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>

            <div>
              <p className="text-amber-300 text-sm font-semibold">CALL FOR BOOKINGS</p>
              <a href="tel:+918368183354" 
   className="text-2xl font-bold text-white hover:text-amber-300 transition-colors">
  +91 8368183354
</a>

            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-lg mb-6 text-amber-300 border-b border-amber-500/30 pb-2">Services</h4>
          <ul className="space-y-4">
            {["Bridal Mehndi", "Festival Designs", "Custom Patterns", "Arabic Mehndi", "Traditional Designs"].map(service => (
              <li key={service}>
                <span className="text-amber-100 hover:text-white transition-colors cursor-default">
                  {service}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-bold text-lg mb-6 text-amber-300 border-b border-amber-500/30 pb-2">Connect With Us</h4>

          <div className="flex space-x-4">

            {/* Instagram - Unclickable */}
            <div
              className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center hover:bg-amber-500/30 transition-colors duration-300 cursor-default"
              aria-label="Instagram icon"
            >
              <svg className="w-6 h-6 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm6-1a1 1 0 110 2 1 1 0 010-2z" />
              </svg>
            </div>

            {/* Facebook - Unclickable */}
            <div
              className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center hover:bg-amber-500/30 transition-colors duration-300 cursor-default"
              aria-label="Facebook icon"
            >
              <svg className="w-6 h-6 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1 .9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0022 12z" />
              </svg>
            </div>

            {/* Twitter - Unclickable */}
            <div
              className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center hover:bg-amber-500/30 transition-colors duration-300 cursor-default"
              aria-label="Twitter icon"
            >
              <svg className="w-6 h-6 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.37 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.3 3.9A12.14 12.14 0 013 5.1a4.27 4.27 0 001.32 5.7 4.28 4.28 0 01-1.94-.54v.06a4.29 4.29 0 003.44 4.2 4.3 4.3 0 01-1.93.07 4.29 4.29 0 004 2.98A8.6 8.6 0 012 19.54a12.1 12.1 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2v-.56A8.72 8.72 0 0022.46 6z" />
              </svg>
            </div>

          </div>
        </div>

      </div>

      <footer className="mt-12 pt-8 border-t border-amber-700/50 text-center text-amber-200 text-sm">
        © {new Date().getFullYear()} Mehndi Magic. All rights reserved. Creating beautiful memories with every design.
      </footer>
    </section>
  );
};

export default MehndiContact;
