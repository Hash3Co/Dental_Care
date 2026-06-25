import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  FaTooth, 
  FaSmile, 
  FaChild, 
  FaStar,
  FaCalendarCheck,
  FaPhoneAlt,
  FaQuoteLeft,
  FaArrowRight,
  FaShieldAlt,
  FaClock,
  FaAward,
  FaCheckCircle,
  FaUserMd
} from 'react-icons/fa';
import { services, testimonials, stats } from '../data/mockData';

export default function Home() {
  const [displayedTestimonials, setDisplayedTestimonials] = useState([]);

  useEffect(() => {
    const visible = testimonials.filter(t => t.is_visible).slice(0, 3);
    setDisplayedTestimonials(visible);
  }, []);

  const featuredServices = services.slice(0, 4);

  const benefits = [
    { icon: FaShieldAlt, title: 'Gentle Care', description: 'We prioritize your comfort with gentle, pain-free treatments' },
    { icon: FaClock, title: 'Same-Day Appointments', description: 'Get seen when you need it, no long waits' },
    { icon: FaAward, title: 'Excellence Awarded', description: 'Recognized for outstanding dental care' },
    { icon: FaCheckCircle, title: 'Comprehensive Services', description: 'All your dental needs in one place' },
  ];

  const getServiceIcon = (iconName) => {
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
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/80 via-white to-primary-50/40"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary-100/30 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-primary-50 px-3 py-1.5 rounded-full border border-primary-100">
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse"></span>
                <span className="text-xs font-medium text-primary-700">Trusted Dental Care Since 2012</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
                Your Smile, <br />
                <span className="gradient-text">Our Passion</span>
              </h1>
              
              <p className="text-base text-gray-600 max-w-lg leading-relaxed">
                Experience gentle, compassionate dental care with our dedicated team of professionals. 
                We're here to help you achieve the healthy, beautiful smile you deserve.
              </p>
              
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/appointment"
                  className="btn-primary text-sm"
                >
                  <FaCalendarCheck size={16} />
                  Book Appointment
                </Link>
                <Link
                  to="/contact"
                  className="btn-secondary text-sm"
                >
                  <FaPhoneAlt size={16} />
                  Contact Us
                </Link>
              </div>
              
              <div className="flex items-center gap-6 pt-2">
                <div>
                  <div className="text-xl font-bold text-primary-600">{stats.patientsServed.toLocaleString()}+</div>
                  <div className="text-xs text-gray-500">Happy Smiles</div>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div>
                  <div className="text-xl font-bold text-primary-600">{stats.yearsOfExperience}+</div>
                  <div className="text-xs text-gray-500">Years Experience</div>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div>
                  <div className="text-xl font-bold text-primary-600">{stats.doctorsCount}</div>
                  <div className="text-xs text-gray-500">Expert Dentists</div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-slide-in-right">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary-200 to-secondary-200 rounded-3xl blur-2xl opacity-30"></div>
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=450&fit=crop"
                  alt="Dentist"
                  className="relative rounded-2xl shadow-2xl w-full h-[350px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 max-w-xs animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-xl">🦷</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">4.9/5 Rating</p>
                    <p className="text-xs text-gray-500">Based on 400+ reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-8 md:py-10 bg-white border-t border-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center p-4 rounded-2xl hover:bg-primary-50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Icon className="text-primary-600 text-xl" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{benefit.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-16 gradient-bg-light">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="badge badge-primary">Our Services</span>
            <h2 className="section-title mt-3">
              Comprehensive Dental <br />
              <span className="gradient-text">Services</span>
            </h2>
            <p className="section-subtitle mt-2 text-sm">
              We offer a wide range of dental services to meet all your oral health needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <div key={service.id} className="card p-6">
                <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                  <span className="text-2xl group-hover:text-white transition-colors duration-300">
                    {getServiceIcon(service.icon)}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{service.description}</p>
                {service.price && (
                  <p className="text-primary-600 font-semibold text-sm">From ${service.price}</p>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link
              to="/services"
              className="btn-primary text-sm"
            >
              View All Services <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {displayedTestimonials.length > 0 && (
        <section className="py-12 md:py-16 bg-white">
          <div className="container-custom">
            <div className="text-center mb-10">
              <span className="badge badge-primary">Testimonials</span>
              <h2 className="section-title mt-3">
                What Our Patients <br />
                <span className="gradient-text">Say About Us</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {displayedTestimonials.map((testimonial) => (
                <div key={testimonial.id} className="card relative p-6">
                  <FaQuoteLeft className="text-primary-100 text-3xl absolute top-4 right-4" />
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-base">
                      {testimonial.patient_name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{testimonial.patient_name}</h4>
                      <div className="text-yellow-400 text-xs">
                        {'⭐'.repeat(testimonial.rating)}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed italic">"{testimonial.content}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative overflow-hidden py-12 md:py-16 gradient-bg text-white">
        <div className="absolute inset-0 bg-white/5"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="container-custom relative text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">
            Ready to Book Your Dental Appointment?
          </h2>
          <p className="text-base text-primary-100 max-w-2xl mx-auto mb-6 leading-relaxed">
            Take the first step towards a healthier, more beautiful smile. Schedule your appointment with our experienced dental professionals.
          </p>
          <Link
            to="/appointment"
            className="inline-flex items-center gap-3 bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:-translate-y-1 text-sm"
          >
            <FaCalendarCheck />
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
}