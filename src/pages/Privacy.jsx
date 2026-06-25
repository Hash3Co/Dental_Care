import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div className="animate-fade-in">
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            How we protect and handle your personal information.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-xl shadow-sm p-8 md:p-12">
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We collect information that you provide directly to us, such as when you book an appointment, 
                fill out a contact form, or communicate with us. This may include your name, email address, 
                phone number, date of birth, and any other information you choose to provide.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">How We Use Your Information</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We use the information we collect to provide, maintain, and improve our services, 
                to communicate with you, and to comply with legal obligations. We do not sell or share 
                your personal information with third parties for marketing purposes.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">Data Security</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We implement appropriate technical and organizational measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction. We regularly 
                review our security practices to ensure your data remains safe.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">Your Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                You have the right to access, correct, or delete your personal information at any time. 
                You may also request that we restrict the processing of your data or object to certain 
                types of processing. To exercise these rights, please contact us using the information provided below.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">Contact Us</h2>
              <p className="text-gray-600 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a href="mailto:privacy@medicare.com" className="text-primary-600 hover:underline">
                  privacy@medicare.com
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