'use client';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-700 to-green-800 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">🛡️</span>
              </div>
              <div>
                <h1 className="text-2xl font-black text-green-600 tracking-wider font-serif">KAVACH</h1>
                <p className="text-sm text-gray-400 font-medium">Security Services</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Kavach Security Services provides professional security guard, bouncer, and housekeeping staff 
              services in Pune and nearby areas. We offer trained security personnel for residential societies, 
              offices, events, and commercial properties with a focus on professionalism and customer safety.
            </p>
            <div className="flex space-x-4">
              <a
                href="tel:+918171192965"
                className="bg-green-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-800 transition-colors"
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/918171192965"
                className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-300 hover:text-green-600 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-green-600 transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-green-600 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-gray-300">👮 Security Guards</span>
              </li>
              <li>
                <span className="text-gray-300">🛡️ Bouncer Services</span>
              </li>
              <li>
                <span className="text-gray-300">👩‍💼 Housekeeping Staff</span>
              </li>
              <li>
                <span className="text-gray-300">🏢 Corporate Security</span>
              </li>
              <li>
                <span className="text-gray-300">🎉 Event Security</span>
              </li>
              <li>
                <span className="text-gray-300">🐕 Dog Squad Services</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📞</span>
              </div>
              <div>
                <div className="font-semibold">Phone</div>
                <div className="text-gray-400">+91 81711 92965</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📧</span>
              </div>
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-gray-400">securityserviceskavach@gmail.com</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📍</span>
              </div>
              <div>
                <div className="font-semibold">Location</div>
                <div className="text-gray-400">Pune, Maharashtra</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Kavach Security Services. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>🛡️ Professional Security</span>
              <span>⭐ Trusted Service</span>
              <span>👮 Trained Personnel</span>
              <span>📞 24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;