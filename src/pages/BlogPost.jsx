import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaCalendar, FaUser, FaClock, FaTag, FaShare, FaPrint } from 'react-icons/fa';
import { blogPosts } from '../data/mockData';

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    const found = blogPosts.find(p => p.id === parseInt(id));
    if (found) {
      setPost(found);
      // Find related posts
      const related = blogPosts
        .filter(p => p.id !== found.id && p.category === found.category)
        .slice(0, 3);
      setRelatedPosts(related);
    }
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
          <Link to="/blog" className="text-primary-600 hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Article */}
      <section className="py-20">
        <div className="container-custom max-w-4xl">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8 transition-colors"
          >
            <FaArrowLeft /> Back
          </button>

          <div className="bg-white rounded-xl shadow-sm p-8 md:p-12">
            <div className="h-64 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-8">
              <span className="text-8xl">📝</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1">
                <FaCalendar className="text-primary-500" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <FaClock className="text-primary-500" />
                {post.readTime}
              </span>
              <span className="flex items-center gap-1">
                <FaUser className="text-primary-500" />
                {post.author}
              </span>
              <span className="bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-xs font-semibold">
                {post.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag, index) => (
                <span key={index} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>
              <p className="text-gray-700 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>

            <div className="flex items-center justify-between mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">Share this article:</span>
                <button className="text-blue-600 hover:text-blue-700 transition-colors">
                  <FaShare />
                </button>
                <button className="text-gray-600 hover:text-gray-700 transition-colors">
                  <FaPrint />
                </button>
              </div>
              <Link
                to="/appointment"
                className="bg-primary-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary-700 transition-all hover:shadow-lg"
              >
                Book Appointment
              </Link>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.id}
                    to={`/blog/${related.id}`}
                    className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="h-32 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                      <span className="text-4xl">📝</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">{related.title}</h3>
                      <p className="text-gray-500 text-xs">{related.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}