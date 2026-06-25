import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaAmbulance, 
  FaCheckCircle, 
  FaTooth,
  FaPhoneAlt
} from 'react-icons/fa';
import { contactInfo } from '../data/mockData';
import { storage } from '../api/localStorage';

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      storage.saveContactMessage(data);
      toast.success('Message sent successfully!');
      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      toast.error('Error sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Google Maps embed URL - replace with your actual location
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bb7af8d%3A0x87f6413eaff3fbb4!2sDental%20Office!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus";

  const contactInfoItems = [
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      details: contactInfo.address,
      color: 'text-blue-500 bg-blue-50'
    },
    {
      icon: FaPhoneAlt,
      title: 'Phone',
      details: contactInfo.phone,
      color: 'text-green-500 bg-green-50'
    },
    {
      icon: FaEnvelope,
      title: 'Email',
      details: contactInfo.email,
      color: 'text-purple-500 bg-purple-50'
    },
    {
      icon: FaClock,
      title: 'Office Hours',
      details: (
        <>
          <div>Mon-Fri: {contactInfo.workingHours.monday_friday}</div>
          <div>Sat: {contactInfo.workingHours.saturday}</div>
          <div className="text-gray-400">Sun: {contactInfo.workingHours.sunday}</div>
        </>
      ),
      color: 'text-orange-500 bg-orange-50'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-bg text-white py-16 md:py-20">
        <div className="absolute inset-0 bg-white/5"></div>
        <div className="container-custom relative text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed">
            We're here to help you achieve a healthy, beautiful smile.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-4">
              {contactInfoItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-50">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Icon className="text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        <div className="text-gray-600 text-sm">{item.details}</div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Emergency Contact */}
              <div className="bg-red-50 border-2 border-red-200 p-5 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <FaAmbulance className="text-red-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-red-700">Dental Emergency?</h3>
                    <p className="text-gray-700 text-sm">
                      Call us immediately at <span className="font-bold text-red-700">{contactInfo.emergency}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-50">
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <FaCheckCircle className="text-green-500 text-4xl mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-green-700">Message Sent!</h3>
                  <p className="text-green-600">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block font-medium mb-1 text-sm">Full Name *</label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block font-medium mb-1 text-sm">Email *</label>
                    <input
                      type="email"
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block font-medium mb-1 text-sm">Phone Number</label>
                    <input
                      type="tel"
                      {...register('phone')}
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1 text-sm">Subject *</label>
                    <input
                      type="text"
                      {...register('subject', { required: 'Subject is required' })}
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                      placeholder="How can we help?"
                    />
                    {errors.subject && (
                      <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block font-medium mb-1 text-sm">Message *</label>
                    <textarea
                      rows="5"
                      {...register('message', { required: 'Message is required' })}
                      className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                      placeholder="Your message here..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all disabled:opacity-50 shadow-lg shadow-primary-200"
                  >
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Google Maps Integration - Full Width */}
          <div className="mt-12">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-50">
              <div className="flex items-center gap-3 mb-4">
                <FaMapMarkerAlt className="text-primary-600 text-2xl" />
                <h3 className="text-xl font-bold text-gray-900">Find Us Here</h3>
              </div>
              <div className="relative w-full" style={{ height: '400px' }}>
                <iframe
                  src={mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '12px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="DentalCare Location"
                  className="shadow-md"
                />
              </div>
              <div className="mt-4 text-sm text-gray-500 text-center">
                <p className="flex items-center justify-center gap-2">
                  <FaMapMarkerAlt className="text-primary-500" />
                  {contactInfo.address}
                </p>
                <p className="mt-1">
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contactInfo.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium hover:underline"
                  >
                    Get Directions →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}