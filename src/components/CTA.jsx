
import React from 'react';
import { ArrowRight, Phone, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const CTA = () => {
  const navigate = useNavigate();

  const handleCTAClick = () => {
    navigate('/contact');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:029067100';
  };

  return (
    <section id="cta" className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#388E3C]"></div>
      
      {/* Animated Background Patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 sm:w-64 h-48 sm:h-64 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Decorative Elements - Hidden on mobile */}
      <div className="hidden sm:block absolute top-10 left-10 w-20 h-20 border-2 border-white/20 rounded-full"></div>
      <div className="hidden sm:block absolute bottom-10 right-10 w-32 h-32 border-2 border-white/20 rounded-full"></div>
      <div className="hidden md:block absolute top-1/2 right-20 w-16 h-16 border-2 border-white/20 rounded-lg rotate-45"></div>
      <div className="hidden md:block absolute bottom-20 left-20 w-24 h-24 border-2 border-white/20 rounded-lg rotate-12"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/20 backdrop-blur-sm rounded-full mb-4 sm:mb-6 border border-white/30"
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300" />
            <span className="text-xs sm:text-sm font-medium text-white">ปรึกษาฟรี ไม่มีค่าใช้จ่าย</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight px-2 sm:px-0"
          >
            พร้อมเริ่มโครงการของคุณ
            <span className="block mt-2 text-yellow-300">หรือยัง?</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2 sm:px-0"
          >
            ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรี และใบเสนอราคาที่ดีที่สุด<br className="hidden md:block" />
            จากทีมงานมืออาชีพที่พร้อมดูแลทุกโครงการของคุณ
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2 sm:px-0"
          >
            <Button
              onClick={handleCTAClick}
              size="lg"
              className="w-full sm:w-auto bg-white text-[#1B5E20] hover:bg-gray-100 font-bold px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base rounded-full group shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              ติดต่อเราเลย
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              onClick={handleCallClick}
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-[#1B5E20] font-bold px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base rounded-full group shadow-xl transition-all duration-300 hover:scale-105 bg-transparent"
            >
              <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
              โทร: 02-906-7100
            </Button>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 text-white/80 text-xs sm:text-sm px-2 sm:px-0"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>หรือแชท LINE: <span className="font-semibold text-white">@108alunet</span></span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
