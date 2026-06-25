import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaUserMd, FaCalendarCheck, FaAward, FaGraduationCap, FaTooth } from 'react-icons/fa';
import { doctors } from '../data/mockData';

export default function Doctors() {
  const [allDoctors, setAllDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('all');

  useEffect(() => {
    setAllDoctors(doctors);
  }, []);

  const specializations = ['all', ...new Set(doctors.map(d => d.specialization))];

  const filteredDoctors = allDoctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = specializationFilter === 'all' || doctor.specialization === specializationFilter;
    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-bg text-white py-20">
        <div className="absolute inset-0 bg-white/5"></div>
        <div className="container-custom relative text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Dentists</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed">
            Meet our team of experienced and dedicated dental professionals.
          </p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search dentists by name or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
              />
            </div>
            <div className="md:w-64">
              <select
                value={specializationFilter}
                onChange={(e) => setSpecializationFilter(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
              >
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec === 'all' ? 'All Specializations' : spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredDoctors.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No dentists found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredDoctors.map((doctor) => (
                <div key={doctor.id} className="card text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto text-4xl">
                    🦷
                  </div>
                  <h3 className="text-xl font-bold mt-4 mb-1">{doctor.name}</h3>
                  <p className="text-primary-600 font-medium text-sm">{doctor.specialization}</p>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-sm font-medium">{doctor.rating}</span>
                    <span className="text-sm text-gray-500">({doctor.reviews} reviews)</span>
                  </div>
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
                    className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary-700 transition-all mt-4"
                  >
                    <FaCalendarCheck /> Book Appointment
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}