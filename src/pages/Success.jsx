import { Link, useLocation } from 'react-router-dom';
import { FaCheckCircle, FaCalendarCheck, FaHome, FaPrint, FaDownload } from 'react-icons/fa';

export default function Success() {
  const location = useLocation();
  const appointment = location.state?.appointment;

  const handlePrint = () => {
    window.print();
  };

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="container-custom max-w-2xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">No Appointment Found</h1>
            <p className="text-gray-600 mb-8">Please book an appointment first.</p>
            <Link
              to="/appointment"
              className="bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors inline-flex items-center gap-2"
            >
              <FaCalendarCheck /> Book Appointment
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="container-custom max-w-2xl">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center animate-fade-in">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <FaCheckCircle className="text-green-500 text-5xl" />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Appointment Confirmed! 🎉
          </h1>
          <p className="text-gray-600 mb-8">
            Your appointment has been successfully booked. We'll send you a confirmation email with all the details.
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left border-2 border-gray-100">
            <h3 className="font-bold text-lg mb-4 text-gray-900">Appointment Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Patient</span>
                <span className="font-medium">{appointment.patient_name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Email</span>
                <span className="font-medium">{appointment.patient_email}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Phone</span>
                <span className="font-medium">{appointment.patient_phone}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Service</span>
                <span className="font-medium">{appointment.service_name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Doctor</span>
                <span className="font-medium">{appointment.doctor_name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Date</span>
                <span className="font-medium">{appointment.appointment_date}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Time</span>
                <span className="font-medium">{appointment.appointment_time}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Status</span>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                  {appointment.status || 'Pending'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/"
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-300 transition-colors flex items-center gap-2"
            >
              <FaHome /> Home
            </Link>
            <Link
              to="/appointment"
              className="bg-primary-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors flex items-center gap-2 shadow-lg shadow-primary-200"
            >
              <FaCalendarCheck /> Book Another
            </Link>
            <button
              onClick={handlePrint}
              className="border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-full font-semibold hover:bg-primary-600 hover:text-white transition-colors flex items-center gap-2"
            >
              <FaPrint /> Print
            </button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-700">
              💡 You'll receive a confirmation email shortly. Please arrive 10 minutes before your appointment time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}