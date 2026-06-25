import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaDollarSign, FaArrowRight, FaClock } from 'react-icons/fa';
import { services } from '../data/mockData';

export default function Services() {
  const [allServices, setAllServices] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setAllServices(services);
  }, []);

  const categories = [
    { value: 'all', label: 'All Services' },
    { value: 'general', label: 'General Dentistry' },
    { value: 'cosmetic', label: 'Cosmetic Dentistry' },
    { value: 'orthodontics', label: 'Orthodontics' },
    { value: 'pediatric', label: 'Pediatric Dentistry' },
    { value: 'emergency', label: 'Emergency Care' },
  ];

  const filteredServices = filter === 'all' 
    ? allServices 
    : allServices.filter(s => s.category === filter);

  const getIcon = (iconName) => {
    const icons = {
      'FaTooth': '🦷',
      'FaStar': '⭐',
      'FaSmile': '😊',
      'FaChild': '👶',
      'FaSun': '☀️',
      'FaAmbulance': '🚑',
      'FaScalpel': '🔬'
    };
    return icons[iconName] || '🦷';
  };

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-bg text-white py-20">
        <div className="absolute inset-0 bg-white/5"></div>
        <div className="container-custom relative text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Dental Services</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed">
            Comprehensive dental care tailored to your unique needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          {/* Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat.value
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {filteredServices.length === 0 ? (
            <p className="text-center text-gray-500 py-12">No services found in this category.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredServices.map((service) => (
                <div key={service.id} className="card hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                      {getIcon(service.icon)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                          <span className="badge badge-primary text-xs mt-1">
                            {service.category.replace('_', ' ')}
                          </span>
                        </div>
                        {service.price && (
                          <div className="text-lg font-bold text-primary-600 whitespace-nowrap">
                            M{service.price}
                          </div>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm mt-3 leading-relaxed">{service.description}</p>
                      {service.benefits && (
                        <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                          <span className="font-semibold">Benefits:</span> {service.benefits}
                        </p>
                      )}
                      {service.duration && (
                        <p className="text-gray-500 text-sm mt-2 flex items-center gap-2">
                          <FaClock className="text-primary-400" />
                          Duration: {service.duration}
                        </p>
                      )}
                      <Link
                        to="/appointment"
                        state={{ serviceId: service.id }}
                        className="inline-flex items-center gap-2 text-primary-600 font-semibold text-sm mt-4 hover:text-primary-700 transition-colors"
                      >
                        Book Appointment <FaArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-bg-light">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Need Help Choosing a Service?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            Contact us and we'll help you find the right dental service for your needs.
          </p>
          <Link
            to="/contact"
            className="btn-primary"
          >
            Contact Us <FaArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}