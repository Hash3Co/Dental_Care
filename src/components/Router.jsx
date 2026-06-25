import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Appointment from '../pages/Appointment';
import Contact from '../pages/Contact';
import Success from '../pages/Success';
import Doctors from '../pages/Doctors';
import FAQ from '../pages/FAQ';
import Blog from '../pages/Blog';
import BlogPost from '../pages/BlogPost';
import Privacy from '../pages/Privacy';
import Terms from '../pages/Terms';

export default function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/success" element={<Success />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </Router>
  );
}