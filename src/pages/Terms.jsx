import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="animate-fade-in">
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Our terms and conditions for using our services.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-xl shadow-sm p-8 md:p-12">
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold mb-4">Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                By using our website and services, you agree to comply with and be bound by these terms 
                and conditions. If you do not agree with any part of these terms, you may not use our services.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">Medical Disclaimer</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                The information provided on this website is for general informational purposes only and 
                is not intended as medical advice. Always seek the advice of a qualified healthcare provider 
                with any questions you may have regarding a medical condition.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">Appointment Booking</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                When you book an appointment through our website, you agree to provide accurate and complete 
                information. We reserve the right to cancel or reschedule appointments at our discretion. 
                Please cancel or reschedule your appointment at least 24 hours in advance to avoid fees.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">User Conduct</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                You agree to use our services only for lawful purposes and in a way that does not infringe 
                the rights of others or restrict their use of the services. You must not transmit any harmful 
                or offensive content through our website.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our services are provided "as is" without any warranties. We are not liable for any damages 
                arising from the use of our services or website, including but not limited to direct, indirect, 
                incidental, or consequential damages.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">Changes to Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We reserve the right to update or modify these terms at any time without prior notice. 
                Your continued use of our services after any changes indicates your acceptance of the updated terms.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">Contact Information</h2>
              <p className="text-gray-600 leading-relaxed">
                If you have any questions about these terms, please contact us at{' '}
                <a href="mailto:legal@medicare.com" className="text-primary-600 hover:underline">
                  legal@medicare.com
                </a>
                {' '}or call us at (555) 123-4567.
              </p>

              <p className="text-gray-500 text-sm mt-8 pt-8 border-t border-gray-200">
                Last updated: January 1, 2024
              </p>
              
              <div className="mt-8 text-center">
                <Link to="/" className="text-primary-600 hover:underline">
                  ← Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}