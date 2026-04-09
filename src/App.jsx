import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Collection from "./pages/Collection";
import ProductDetail from "./pages/ProductDetail";
import Profile from "./pages/Profile";
import Voice from "./pages/Voice";
import Header from "./components/common/Header";
import BottomNav from "./components/common/BottomNav";
import Footer from "./components/common/Footer";
import CookieConsent from "./components/Cookies";
import { useEffect, useState } from "react";
import TagManager from "react-gtm-module";
import { setupGlobalClickSound } from "./utils/audio";

const tagManagerArgs = {
  gtmId: "GTM-PKXK7LPV",
};

TagManager.initialize(tagManagerArgs);

const ScrollDoodle = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(currentScroll / totalScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hand-drawn looking vertical line that wiggles a bit
  return (
    <div className="fixed top-0 left-4 md:left-8 w-1 h-full pointer-events-none z-0 overflow-hidden opacity-20">
      <svg width="20" height="100%" viewBox="0 0 20 1000" preserveAspectRatio="none">
        <path
          d="M 10 0 Q 15 100 10 200 T 10 400 T 10 600 T 10 800 T 10 1000"
          fill="none"
          stroke="#8f4c38"
          strokeWidth="2"
          strokeDasharray="1000"
          strokeDashoffset={1000 - scrollProgress * 1000}
          className="transition-all duration-100 ease-out"
        />
      </svg>
    </div>
  );
};

const App = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const cleanup = setupGlobalClickSound();
    return cleanup;
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const paths = entry.target.querySelectorAll('.sketch-path');
          paths.forEach(path => {
            path.classList.add('is-visible');
          });
        }
      });
    }, observerOptions);

    const svgs = document.querySelectorAll('svg');
    svgs.forEach(svg => {
      if (svg.querySelector('.sketch-path')) {
        observer.observe(svg);
      }
    });

    const sketchBorders = document.querySelectorAll('.sketch-border');
    sketchBorders.forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="bg-background min-h-screen font-body selection:bg-primary/20 relative">
      <ScrollDoodle />
      <Header />
      
      <main className="min-h-screen relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/voice" element={<Voice />} />
          
          <Route
            path="*"
            element={
              <div className="text-center mt-40 text-2xl font-headline text-primary">
                404 - Page Not Found
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
      <BottomNav />
      <CookieConsent />
    </div>
  );
};

export default App;
