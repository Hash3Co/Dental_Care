import { Link } from 'react-router-dom';
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin,
  FaClock,
  FaArrowRight
} from 'react-icons/fa';
import { contactInfo } from '../../data/mockData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-wrapper bg-gray-900 text-gray-300">
      <div className="container-custom py-6 md:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-bold mb-2">DentalCare</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Providing quality dental care with compassion and excellence since 2012.
            </p>
            <div className="flex gap-3 mt-3">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook size={14} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter size={14} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaLinkedin size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-2 text-sm">Quick Links</h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <FaArrowRight size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <FaArrowRight size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  Our Dentists
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <FaArrowRight size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                  <FaArrowRight size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info - Using FaPhoneAlt (correct direction) */}
          <div>
            <h4 className="text-white font-semibold mb-2 text-sm">Contact Info</h4>
            <ul className="space-y-1.5 text-xs">
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-primary-500 mt-0.5 flex-shrink-0" size={12} />
                <span className="text-gray-400 leading-relaxed">{contactInfo.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhoneAlt className="text-primary-500 flex-shrink-0" size={12} />
                <span className="text-gray-400">{contactInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-primary-500 flex-shrink-0" size={12} />
                <span className="text-gray-400">{contactInfo.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <FaClock className="text-primary-500 mt-0.5 flex-shrink-0" size={12} />
                <div className="text-gray-400 leading-relaxed">
                  <div>Mon-Fri: {contactInfo.workingHours.monday_friday}</div>
                  <div>Sat: {contactInfo.workingHours.saturday}</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-2 text-sm">Stay Connected</h4>
            <p className="text-xs text-gray-400 mb-2 leading-relaxed">
              Subscribe for dental health tips & updates.
            </p>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 py-1.5 text-sm rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
                required
              />
              <button className="w-full bg-primary-600 text-white px-3 py-1.5 text-sm rounded-xl hover:bg-primary-700 transition-colors font-medium">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-4 pt-3">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-400">
            <p>&copy; {currentYear} DentalCare. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span className="text-gray-700">|</span>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}