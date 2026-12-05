import { AnimatePresence } from 'framer-motion';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import FAQPage from './pages/FAQPage';
import ThemeToggle from './components/ThemeToggle';
import Academy from './components/Academy';
import NotFound from './components/Notfound';
import JoinUs from './pages/JoinUs';
import ContactPage from './pages/ContactPage';
import Navbar from './components/Navbar';
import About from './components/About';
import OurServices from './pages/OurServices';
import UGC from './pages/UGC';

import FloatingContact from './components/FloatingContact';
import SpotlightCursor from './components/SpotlightCursor';

function App() {
  const location = useLocation();
  const isUgcPage = location.pathname === '/ugc' || location.pathname === '/ugc-brands';

  return (
    <>
      <SpotlightCursor />
      {/* Global Components */}
      <ThemeToggle />
      <Navbar />
      {isUgcPage ? (
        <div className="hidden min-[900px]:block">
          <FloatingContact />
        </div>
      ) : (
        <FloatingContact />
      )}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ourservices" element={<OurServices />} />
          <Route path="/ugc" element={<UGC />} />
          <Route path="/ugc-brands" element={<UGC />} />
          <Route path="/service/:id" element={<ServiceDetail />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/join" element={<JoinUs />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
