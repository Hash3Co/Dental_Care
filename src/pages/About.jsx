import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaAward, FaGraduationCap, FaBriefcase, FaUsers, FaStar, FaHeart, FaArrowRight, FaTooth, FaSmile } from 'react-icons/fa';
import { doctors } from '../data/mockData';

export default function About() {
  const [allDoctors, setAllDoctors] = useState([]);

  useEffect(() => {
    setAllDoctors(doctors);
  }, []);

  const achievements = [
    {
      icon: FaAward,
      title: 'Award Winning Practice',
      description: 'Recognized for excellence in dental care and patient satisfaction.',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      icon: FaGraduationCap,
      title: 'Highly Qualified',
      description: 'Our dentists are board-certified with advanced dental training.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: FaBriefcase,
      title: '12+ Years Experience',
      description: 'Extensive experience in providing quality dental care.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: FaUsers,
      title: 'Patient-Centered',
      description: 'We put our patients first in everything we do.',
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-bg text-white py-20">
        <div className="absolute inset-0 bg-white/5"></div>
        <div className="container-custom relative text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Our Practice</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed">
            Committed to providing exceptional dental care with compassion and expertise since 2012.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge badge-primary">Our Mission</span>
              <h2 className="section-title mt-4">
                Creating Beautiful <br />
                <span className="gradient-text">Healthy Smiles</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mt-6">
                At our dental practice, our mission is to provide exceptional, patient-centered dental care 
                in a comfortable and welcoming environment. We believe in treating every patient with 
                dignity, respect, and compassion.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                We are committed to excellence in dental care, continuous learning, and using the latest 
                technology to ensure the best outcomes for our patients.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {achievements.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50">
                      <div className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Icon className="text-lg" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-gray-900">{item.title}</h4>
                        <p className="text-gray-500 text-xs leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-200 to-secondary-200 rounded-3xl blur-2xl opacity-30"></div>
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=450&fit=crop"
                alt="Dental practice"
                className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 animate-float">
                <div className="flex items-center gap-3">
                  <FaTooth className="text-primary-600 text-3xl" />
                  <div>
                    <p className="font-bold text-gray-900">3500+</p>
                    <p className="text-xs text-gray-500">Happy Smiles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 gradient-bg-light">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge badge-primary">Our Values</span>
            <h2 className="section-title mt-4">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <FaHeart className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Compassion</h3>
              <p className="text-gray-500 leading-relaxed">
                We treat every patient with kindness, empathy, and understanding.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <FaStar className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Excellence</h3>
              <p className="text-gray-500 leading-relaxed">
                We strive for the highest standards in dental care and service.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <FaUsers className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Integrity</h3>
              <p className="text-gray-500 leading-relaxed">
                We are honest, transparent, and ethical in all we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      {allDoctors.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <span className="badge badge-primary">Our Team</span>
              <h2 className="section-title mt-4">Meet Our Dentists</h2>
              <p className="section-subtitle mt-4">
                Our team of experienced and dedicated dental professionals.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {allDoctors.map((doctor) => (
                <div key={doctor.id} className="card text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto text-4xl">
                    🦷
                  </div>
                  <h3 className="text-xl font-bold mt-4 mb-1">{doctor.name}</h3>
                  <p className="text-primary-600 font-medium text-sm">{doctor.specialization}</p>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed line-clamp-2">{doctor.bio}</p>
                  <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">{doctor.experience_years} years</span>
                    <span className="w-px h-4 bg-gray-200"></span>
                    <span className="text-sm text-green-600 font-semibold flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
                      Available
                    </span>
                  </div>
                  <Link
                    to="/appointment"
                    state={{ doctorId: doctor.id }}
                    className="inline-flex items-center gap-2 text-primary-600 font-semibold text-sm mt-4 hover:text-primary-700 transition-colors"
                  >
                    Book Appointment <FaArrowRight size={12} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}