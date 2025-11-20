import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Award, 
  Users, 
  Wrench, 
  Package, 
  Settings, 
  Target,
  Calendar,
  MapPin,
  Sparkles,
  Shield,
  TrendingUp,
  Loader2
} from 'lucide-react';
import { eventsAPI } from '@/services/api';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20
  },
  in: {
    opacity: 1,
    y: 0
  },
  out: {
    opacity: 0,
    y: -20
  }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5
};

const About = () => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getAll({ status_type: 'active' });
      if (response.success && response.data && response.data.length > 0) {
        // Get the first active event
        setEvent(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching event:', error);
      // Keep event as null on error
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'สายการผลิต',
      description: 'โรงงานผลิตมุ้งลวดที่ทันสมัย พร้อมเทคโนโลยีการผลิตระดับพรีเมี่ยม',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'บุคลากรฝ่ายผลิตและติดตั้ง',
      description: 'ทีมงานมืออาชีพที่มีความชำนาญในการประกอบและติดตั้ง',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'ทีมงานบริการหลังการขาย',
      description: 'พร้อมดูแลและให้คำปรึกษาหลังการขายตลอดการใช้งาน',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'เครื่องมือครบครัน',
      description: 'อุปกรณ์ติดตั้งครบครัน พร้อมงานบริการที่รวดเร็ว',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'ประกอบง่าย ติดตั้งง่าย',
      description: 'ออกแบบให้ติดตั้งง่าย สะดวก และรวดเร็ว',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: 'ผ้ามุ้ง Fiber อย่างดี',
      description: 'วัสดุพรีเมี่ยมคุณภาพสูง ทนทาน ใช้งานได้ยาวนาน',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'อลูมิเนียมหลากสี',
      description: 'อลูมิเนียมคุณภาพ หลากหลายสี ให้เลือกตามความต้องการ',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'อุปกรณ์ และ อะไหล่อย่างดี',
      description: 'อะไหล่และอุปกรณ์คุณภาพ รับประกันความทนทาน',
      color: 'from-pink-500 to-pink-600'
    },
  ];

  const factoryImages = [
    {
      url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop&q=80',
      alt: 'โรงงานผลิต 108 Alu-Net ภาพที่ 1'
    },
    {
      url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=800&fit=crop&q=80',
      alt: 'โรงงานผลิต 108 Alu-Net ภาพที่ 2'
    },
    {
      url: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&h=800&fit=crop&q=80',
      alt: 'โรงงานผลิต 108 Alu-Net ภาพที่ 3'
    },
    {
      url: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&h=800&fit=crop&q=80',
      alt: 'โรงงานผลิต 108 Alu-Net ภาพที่ 4'
    },
  ];

  const stats = [
    { icon: <TrendingUp />, number: '1', suffix: 'st', label: 'อันดับหนึ่งของไทย' },
    { icon: <Award />, number: '100', suffix: '%', label: 'คุณภาพพรีเมี่ยม' },
    { icon: <Users />, number: '1000', suffix: '+', label: 'ลูกค้าพึงพอใจ' },
    { icon: <CheckCircle2 />, number: '15', suffix: '+', label: 'ปีประสบการณ์' },
  ];

  return (
    <motion.div 
      initial="initial" 
      animate="in" 
      exit="out" 
      variants={pageVariants} 
      transition={pageTransition}
      className="pt-16"
    >
      <Helmet>
        <title>เกี่ยวกับเรา - 108 Alu-Net | โรงงานมุ้งจีบคุณภาพอันดับหนึ่งของไทย</title>
        <meta name="description" content="108 Alu-Net โรงงานมุ้งจีบถอดล้างได้ อันดับหนึ่งของไทย ผลิตภัณฑ์คุณภาพพรีเมี่ยม บริการมืออาชีพ นึกถึงคุณภาพนึกถึงเรา" />
        <meta name="keywords" content="108 Alu-Net, โรงงานมุ้งจีบ, มุ้งลวด, อลูมิเนียม, ตาข่ายกันยุง, มุ้งถอดล้างได้" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative text-white py-20 md:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&h=800&fit=crop&q=80"
            alt="Background"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&h=800&fit=crop&q=80';
            }}
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1B5E20]/90 via-[#2E7D32]/85 to-[#388E3C]/90"></div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 border border-white/30">
              <Award className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-medium">อันดับหนึ่งของประเทศไทย</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              โรงงานมุ้งจีบคุณภาพ<br />
              <span className="text-yellow-300">ที่ไม่มีใครเทียบเท่า</span>
            </h1>

            <p className="text-base md:text-lg text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              มุ้งจีบถอดล้างได้ อันดับหนึ่ง เจ้าแรกเจ้าเดียวของประเทศไทย<br />
              มาตรฐานของวัสดุอุปกรณ์ในการผลิตมีคุณภาพพรีเมี่ยม<br />
              และงานบริการอีกมากมาย รวบรวมไว้ในที่นี่ที่เดียว<br />
              <span className="font-semibold">เราตั้งใจคัดสรรมาเพื่อคุณโดยเฉพาะ!!</span>
            </p>

            <div className="inline-block px-8 py-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/30">
              <p className="text-xl md:text-2xl font-bold text-yellow-300 mb-2">
                " นึกถึงคุณภาพ นึกถึงเรา "
              </p>
              <p className="text-2xl md:text-3xl font-bold">108 Alu-Net</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white rounded-full mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-[#1B5E20] mb-2">
                  {stat.number}
                  <span className="text-2xl">{stat.suffix}</span>
                </div>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Images Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              โรงงาน<span className="text-[#1B5E20]">ของเรา</span>
            </h2>
            <p className="text-sm text-gray-600">ภาพบรรยากาศโรงงานผลิตและสายการผลิตที่ทันสมัย</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {factoryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-lg group bg-gray-200"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    e.target.src = `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop&q=80`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              จุดเด่น<span className="text-[#1B5E20]">ของเรา</span>
            </h2>
            <p className="text-sm text-gray-600">คุณภาพพรีเมี่ยมที่เรามุ่งมั่นมอบให้คุณ</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${feature.color} text-white rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-[#1B5E20] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#1B5E20]/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Section */}
      <section className="py-12 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            {loading ? (
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 p-12">
                <div className="flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
                </div>
              </div>
            ) : event ? (
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
                <div className="relative h-64 md:h-80 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] overflow-hidden">
                  {event.image_url && (
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-30"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                  </div>
                  <div className="relative z-10 h-full flex items-center justify-center text-white text-center p-8">
                    <div>
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/20 backdrop-blur-sm rounded-full mb-4 border border-yellow-300/30">
                        <Sparkles className="w-4 h-4 text-yellow-300" />
                        <span className="text-sm font-medium text-yellow-100">งานออกบูทประจำเดือน</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-2">
                        {event.title}
                      </h3>
                      {event.status && (
                        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mt-2">
                          {event.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  {event.description && (
                    <p className="text-base text-gray-700 mb-6 leading-relaxed">
                      {event.description}
                    </p>
                  )}

                  <div className="bg-gradient-to-br from-[#1B5E20]/5 to-[#2E7D32]/5 rounded-2xl p-6 mb-6 border border-[#1B5E20]/10">
                    <div className="flex flex-col md:flex-row gap-4 mb-4">
                      {event.date && (
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-10 h-10 bg-[#1B5E20] text-white rounded-full">
                            <Calendar className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-600">วันที่</p>
                            <p className="text-sm font-bold text-gray-900">{event.date}</p>
                          </div>
                        </div>
                      )}
                      {event.location && (
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-10 h-10 bg-[#2E7D32] text-white rounded-full">
                            <MapPin className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-600">สถานที่</p>
                            <p className="text-sm font-bold text-gray-900">{event.location}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 text-center">
                    <p className="text-sm font-bold text-yellow-900">
                      🎉 ราคาโปรโมชั่นพิเศษ เฉพาะที่หน้างานเท่านั้น! 🎉
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 p-12 text-center">
                <p className="text-gray-600">ไม่มีงานแสดงสินค้าในขณะนี้</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              พร้อมสร้างบ้านในฝันของคุณแล้วหรือยัง?
            </h2>
            <p className="text-base md:text-lg text-white/90 mb-8">
              ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรีและใบเสนอราคาพิเศษ
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1B5E20] rounded-full font-bold text-base hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl"
            >
              ติดต่อเราเลย
              <CheckCircle2 className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;


