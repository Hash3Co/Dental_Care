import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaArrowRight, FaCheck, FaCalendar, FaClock, FaUser } from 'react-icons/fa';
import { doctors, services } from '../data/mockData';
import { storage } from '../api/localStorage';

export default function Appointment() {
  const [step, setStep] = useState(1);
  const [allServices, setAllServices] = useState([]);
  const [allDoctors, setAllDoctors] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      patient_name: '',
      patient_email: '',
      patient_phone: '',
      patient_dob: '',
      patient_gender: '',
      service: location.state?.serviceId || '',
      doctor: location.state?.doctorId || '',
      appointment_date: '',
      appointment_time: '',
      notes: ''
    }
  });

  const selectedService = watch('service');
  const selectedDoctor = watch('doctor');
  const selectedDate = watch('appointment_date');

  useEffect(() => {
    setAllServices(services);
    setAllDoctors(doctors);
  }, []);

  useEffect(() => {
    if (selectedDate && selectedDoctor) {
      const doctor = allDoctors.find(d => d.id === parseInt(selectedDoctor));
      if (doctor) {
        // Fix: Use proper weekday values
        const dateObj = new Date(selectedDate);
        const dayOfWeek = dateObj.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
        const slots = doctor.availability[dayOfWeek] || [];
        setAvailableSlots(slots);
      }
    }
  }, [selectedDate, selectedDoctor, allDoctors]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const service = allServices.find(s => s.id === parseInt(data.service));
      const doctor = allDoctors.find(d => d.id === parseInt(data.doctor));
      
      const appointmentData = {
        ...data,
        service_name: service?.title || '',
        doctor_name: doctor?.name || '',
        status: 'pending'
      };
      
      const saved = storage.saveAppointment(appointmentData);
      toast.success('Appointment booked successfully!');
      navigate('/success', { state: { appointment: saved } });
    } catch (error) {
      toast.error('Error booking appointment. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const getDayName = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { weekday: 'long' });
    } catch (error) {
      return '';
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">1</div>
              <h2 className="text-2xl font-bold">Select Service</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allServices.map((service) => (
                <div
                  key={service.id}
                  onClick={() => setValue('service', service.id)}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedService === service.id
                      ? 'border-primary-600 bg-primary-50 shadow-md'
                      : 'border-gray-200 hover:border-primary-400 hover:shadow-sm'
                  }`}
                >
                  <h3 className="font-semibold">{service.title}</h3>
                  <p className="text-sm text-gray-600">{service.description.substring(0, 60)}...</p>
                  {service.price && (
                    <p className="text-sm font-medium text-primary-600 mt-1">${service.price}</p>
                  )}
                  {service.duration && (
                    <p className="text-xs text-gray-500 mt-1">⏱ {service.duration}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-6">
              <button
                onClick={nextStep}
                disabled={!selectedService}
                className="bg-primary-600 text-white px-6 py-2 rounded-full flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
              >
                Next <FaArrowRight />
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">2</div>
              <h2 className="text-2xl font-bold">Choose Doctor</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allDoctors.map((doctor) => (
                <div
                  key={doctor.id}
                  onClick={() => setValue('doctor', doctor.id)}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedDoctor === doctor.id
                      ? 'border-primary-600 bg-primary-50 shadow-md'
                      : 'border-gray-200 hover:border-primary-400 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-2xl">
                      👨‍⚕️
                    </div>
                    <div>
                      <h3 className="font-semibold">Dr. {doctor.name}</h3>
                      <p className="text-sm text-primary-600">{doctor.specialization}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{doctor.experience_years} years experience</p>
                  {doctor.consultation_fee && (
                    <p className="text-sm font-medium text-primary-600 mt-1">${doctor.consultation_fee} consultation fee</p>
                  )}
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-sm font-medium">{doctor.rating}</span>
                    <span className="text-sm text-gray-500">({doctor.reviews} reviews)</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-6">
              <button
                onClick={prevStep}
                className="border-2 border-gray-300 px-6 py-2 rounded-full flex items-center gap-2 hover:bg-gray-50 transition-all"
              >
                <FaArrowLeft /> Back
              </button>
              <button
                onClick={nextStep}
                disabled={!selectedDoctor}
                className="bg-primary-600 text-white px-6 py-2 rounded-full flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
              >
                Next <FaArrowRight />
              </button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">3</div>
              <h2 className="text-2xl font-bold">Select Date & Time</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block font-medium mb-2 flex items-center gap-2">
                  <FaCalendar className="text-primary-600" />
                  Select Date
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  {...register('appointment_date', { required: 'Date is required' })}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                />
                {errors.appointment_date && (
                  <p className="text-red-500 text-sm mt-1">{errors.appointment_date.message}</p>
                )}
              </div>
              {selectedDate && selectedDoctor && (
                <div>
                  <label className="block font-medium mb-2 flex items-center gap-2">
                    <FaClock className="text-primary-600" />
                    Available Time Slots
                  </label>
                  <div className="text-sm text-gray-600 mb-3">
                    {getDayName(selectedDate)}
                  </div>
                  {availableSlots.length === 0 ? (
                    <p className="text-gray-500 bg-gray-50 p-4 rounded-lg text-center">
                      No available slots for this date
                    </p>
                  ) : (
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setValue('appointment_time', slot)}
                          className={`p-3 border-2 rounded-lg text-sm font-medium transition-all ${
                            watch('appointment_time') === slot
                              ? 'bg-primary-600 text-white border-primary-600 shadow-md'
                              : 'border-gray-300 hover:border-primary-400 hover:bg-primary-50'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="flex justify-between mt-6">
              <button
                onClick={prevStep}
                className="border-2 border-gray-300 px-6 py-2 rounded-full flex items-center gap-2 hover:bg-gray-50 transition-all"
              >
                <FaArrowLeft /> Back
              </button>
              <button
                onClick={nextStep}
                disabled={!watch('appointment_date') || !watch('appointment_time')}
                className="bg-primary-600 text-white px-6 py-2 rounded-full flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
              >
                Next <FaArrowRight />
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">4</div>
              <h2 className="text-2xl font-bold">Patient Information</h2>
            </div>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-1 flex items-center gap-2">
                    <FaUser className="text-primary-600" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...register('patient_name', { required: 'Name is required' })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                    placeholder="John Doe"
                  />
                  {errors.patient_name && (
                    <p className="text-red-500 text-sm mt-1">{errors.patient_name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block font-medium mb-1">Email *</label>
                  <input
                    type="email"
                    {...register('patient_email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                    placeholder="john@example.com"
                  />
                  {errors.patient_email && (
                    <p className="text-red-500 text-sm mt-1">{errors.patient_email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block font-medium mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    {...register('patient_phone', { 
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[0-9\-\+]{10,15}$/,
                        message: 'Invalid phone number'
                      }
                    })}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                    placeholder="(555) 123-4567"
                  />
                  {errors.patient_phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.patient_phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="block font-medium mb-1">Date of Birth</label>
                  <input
                    type="date"
                    {...register('patient_dob')}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Gender</label>
                  <select
                    {...register('patient_gender')}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium mb-1">Notes / Symptoms</label>
                  <textarea
                    {...register('notes')}
                    rows="2"
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                    placeholder="Any additional information..."
                  />
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Appointment Summary</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Service:</span>
                    <span className="font-medium ml-2">
                      {allServices.find(s => s.id === parseInt(selectedService))?.title || 'Not selected'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Doctor:</span>
                    <span className="font-medium ml-2">
                      {allDoctors.find(d => d.id === parseInt(selectedDoctor))?.name || 'Not selected'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium ml-2">{watch('appointment_date')}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium ml-2">{watch('appointment_time')}</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <button
                  type="button"
                  onClick={prevStep}
                  className="border-2 border-gray-300 px-6 py-2 rounded-full flex items-center gap-2 hover:bg-gray-50 transition-all"
                >
                  <FaArrowLeft /> Back
                </button>
                <button
                  type="button"
                  onClick={handleSubmit(onSubmit)}
                  disabled={loading}
                  className="bg-primary-600 text-white px-8 py-2 rounded-full flex items-center gap-2 disabled:opacity-50 hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
                >
                  {loading ? 'Booking...' : (
                    <>
                      <FaCheck /> Confirm Appointment
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        );

      default:
        return null;
    }
  };

  const progress = (step / 4) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span className={step >= 1 ? 'text-primary-600 font-semibold' : ''}>Service</span>
              <span className={step >= 2 ? 'text-primary-600 font-semibold' : ''}>Doctor</span>
              <span className={step >= 3 ? 'text-primary-600 font-semibold' : ''}>Date & Time</span>
              <span className={step >= 4 ? 'text-primary-600 font-semibold' : ''}>Information</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {renderStep()}
        </div>
      </div>
    </div>
  );
}