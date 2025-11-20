
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { heroAPI } from '@/services/api';

// Fallback slides if API fails
const fallbackSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=800&fit=crop',
    title: 'ผลิตภัณฑ์อลูมิเนียมคุณภาพสูง',
    subtitle: 'มาตรฐานระดับโลก ราคายุติธรรม',
    link: '/#services',
    type: 'internal',
    button_text: 'ดูรายละเอียด'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=800&fit=crop',
    title: 'ตาข่ายกันยุง กันแมลง',
    subtitle: 'ทนทาน คุณภาพดี ราคาเป็นกันเอง',
    link: '/#portfolio',
    type: 'internal',
    button_text: 'ดูรายละเอียด'
  }
];

const Hero = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [slides, setSlides] = useState(fallbackSlides);
  const [loading, setLoading] = useState(true);

  // Fetch hero sections from API
  useEffect(() => {
    const fetchHeroSections = async () => {
      try {
        setLoading(true);
        const response = await heroAPI.getAll();
        if (response.success && response.data && response.data.length > 0) {
          // Filter only active slides and map to component format
          const activeSlides = response.data
            .filter(section => section.status === 'active')
            .sort((a, b) => (a.order_index || 0) - (b.order_index || 0))
            .map((section) => ({
              id: section.id,
              image: section.image_url || '',
              title: section.title || '',
              subtitle: section.subtitle || '',
              link: section.button_link || '',
              button_text: section.button_text || 'ดูรายละเอียด',
              type: section.button_link?.startsWith('http') ? 'external' : 'internal'
            }));
          
          if (activeSlides.length > 0) {
            setSlides(activeSlides);
          }
        }
      } catch (error) {
        console.error('Error fetching hero sections:', error);
        // Use fallback slides on error
        setSlides(fallbackSlides);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroSections();
  }, []);

  // Auto-play slider
  useEffect(() => {
    if (slides.length === 0) return;
    
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // เปลี่ยนทุก 5 วินาที

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const handleSlideClick = (slide) => {
    if (slide.type === 'internal') {
      if (slide.link.includes('#')) {
        const [path, hash] = slide.link.split('#');
        if (path === '/' || path === '') {
          navigate('/');
          setTimeout(() => {
            const element = document.getElementById(hash);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }
      } else {
        navigate(slide.link);
      }
    } else {
      window.open(slide.link, '_blank');
    }
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  // Show loading state
  if (loading && slides.length === 0) {
    return (
      <section className="relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh] overflow-hidden mt-16 bg-gray-100 flex items-center justify-center">
        <div className="text-center px-4">
          <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin mx-auto mb-2" />
          <p className="text-sm sm:text-base text-gray-600">กำลังโหลด...</p>
        </div>
      </section>
    );
  }

  // Show empty state
  if (!loading && slides.length === 0) {
    return (
      <section className="relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh] overflow-hidden mt-16 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3">108 Alu-Net</h1>
          <p className="text-base sm:text-lg md:text-xl">อลูมิเนียมและตาข่ายคุณภาพสูง</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh] overflow-hidden mt-16">
      {/* Slides Container */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="absolute inset-0 cursor-pointer"
          onClick={() => slides[currentSlide]?.link && handleSlideClick(slides[currentSlide])}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slides[currentSlide]?.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=800&fit=crop'}
              alt={slides[currentSlide]?.title || 'Hero Image'}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=800&fit=crop';
              }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="max-w-2xl"
              >
                <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 leading-tight px-2 sm:px-0">
                  {slides[currentSlide]?.title || ''}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/90 mb-4 sm:mb-5 px-2 sm:px-0">
                  {slides[currentSlide]?.subtitle || ''}
                </p>
                {slides[currentSlide]?.link && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSlideClick(slides[currentSlide]);
                    }}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#1B5E20] hover:bg-[#2E7D32] text-white rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 transform hover:scale-105 ml-2 sm:ml-0"
                  >
                    {slides[currentSlide].button_text || 'ดูรายละเอียด'}
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          prevSlide();
        }}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-1 transition-transform" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          nextSlide();
        }}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              goToSlide(index);
            }}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-6 sm:w-8 h-1.5 sm:h-2 bg-white'
                : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20 px-3 sm:px-4 py-1.5 sm:py-2 bg-black/30 backdrop-blur-sm rounded-full text-white text-xs sm:text-sm font-medium">
        {currentSlide + 1} / {slides.length}
      </div>
    </section>
  );
};

export default Hero;
