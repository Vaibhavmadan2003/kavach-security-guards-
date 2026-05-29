'use client';

import { useState, useEffect } from 'react';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('services');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: '👮',
      title: 'Security Guards',
      description: 'Trained and professional security guards for residential societies, offices, and commercial properties.',
      features: ['24/7 Security', 'Trained Personnel', 'Background Verified', 'Professional Uniform']
    },
    {
      icon: '🛡️',
      title: 'Bouncer Services',
      description: 'Professional bouncer services for events, clubs, parties, and special occasions with crowd control.',
      features: ['Event Security', 'Crowd Control', 'VIP Protection', 'Emergency Response']
    },
    {
      icon: '👩‍💼',
      title: 'Housekeeping Staff',
      description: 'Reliable housekeeping and cleaning staff for offices, residential complexes, and commercial spaces.',
      features: ['Daily Cleaning', 'Office Maintenance', 'Trained Staff', 'Quality Service']
    },
    {
      icon: '🏢',
      title: 'Corporate Security',
      description: 'Comprehensive security solutions for banks, malls, warehouses, and corporate organizations.',
      features: ['Access Control', 'CCTV Monitoring', 'Patrol Services', 'Emergency Response']
    },
    {
      icon: '🎉',
      title: 'Event Security',
      description: 'Specialized security services for events, weddings, conferences, and public gatherings.',
      features: ['Event Planning', 'Crowd Management', 'VIP Security', 'Emergency Protocols']
    },
    {
      icon: '🐕',
      title: 'Dog Squad Services',
      description: 'Trained dog squad services for enhanced security, detection, and patrol operations.',
      features: ['Detection Services', 'Patrol Support', 'Trained Dogs', 'Handler Included']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            OUR SERVICES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Security <span className="text-green-700">Solutions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive security and facility management solutions tailored to client needs 
            with a focus on professionalism, discipline, and customer safety.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="text-5xl mb-6 text-center">{service.icon}</div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{service.title}</h3>
              <p className="text-gray-600 mb-6 text-center leading-relaxed">{service.description}</p>
              
              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <span className="w-4 h-4 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs mr-3">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <div className="mt-6 text-center">
                <a
                  href="tel:+918171192965"
                  className="inline-block bg-green-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-800 transition-colors"
                >
                  Get Quote
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-green-700 to-emerald-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Need Custom Security Solution?</h3>
            <p className="text-green-100 mb-6">
              Contact us for customized security services tailored to your specific requirements and location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+918171192965"
                className="bg-white text-green-700 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
              >
                📞 Call: +91 81711 92965
              </a>
              <a
                href="https://wa.me/918171192965"
                className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;