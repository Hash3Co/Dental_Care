import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaMinus, FaSearch, FaTooth } from 'react-icons/fa';
import { faqs } from '../data/mockData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-bg text-white py-20">
        <div className="absolute inset-0 bg-white/5"></div>
        <div className="container-custom relative text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed">
            Find answers to the most common questions about our dental services.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-4xl">
          {/* Search */}
          <div className="relative mb-8">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
            />
          </div>

          {filteredFAQs.length === 0 ? (
            <p className="text-center text-gray-600 py-12">No questions found matching your search.</p>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <div key={faq.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 text-sm">{faq.question}</span>
                    <span className="flex-shrink-0 ml-4">
                      {openIndex === index ? (
                        <FaMinus className="text-primary-600" />
                      ) : (
                        <FaPlus className="text-primary-600" />
                      )}
                    </span>
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600 leading-relaxed text-sm">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Still have questions */}
          <div className="mt-12 bg-primary-50 rounded-xl p-8 text-center border-2 border-primary-200">
            <FaTooth className="text-3xl text-primary-600 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-primary-800 mb-2">Still Have Questions?</h3>
            <p className="text-primary-600 mb-4 text-sm">
              Can't find the answer you're looking for? Please contact us directly.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 text-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}