import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  Package, 
  Wrench, 
  Shield, 
  Award, 
  CheckCircle2,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { productsAPI } from '@/services/api';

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

const ProductsServices = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll({ 
        status: 'active',
        limit: 100 
      });
      
      if (response.success && response.data) {
        setProducts(response.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['ทั้งหมด', ...new Set(products.map(p => p.category).filter(Boolean))];
  const filteredProducts = selectedCategory === 'ทั้งหมด' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const services = [
    {
      id: 1,
      icon: <Wrench className="w-8 h-8" />,
      title: 'บริการติดตั้ง',
      description: 'ทีมช่างมืออาชีพพร้อมติดตั้งให้คุณด้วยความประณีตและรวดเร็ว',
      features: ['ติดตั้งโดยช่างมืออาชีพ', 'รับประกันงานติดตั้ง', 'บริการหลังการขาย']
    },
    {
      id: 2,
      icon: <Shield className="w-8 h-8" />,
      title: 'รับประกันคุณภาพ',
      description: 'ทุกผลิตภัณฑ์ผ่านการตรวจสอบคุณภาพอย่างเข้มงวด พร้อมรับประกัน',
      features: ['รับประกันสินค้า', 'บริการซ่อมแซม', 'อะไหล่ครบครัน']
    },
    {
      id: 3,
      icon: <Award className="w-8 h-8" />,
      title: 'ปรึกษาฟรี',
      description: 'ทีมงานพร้อมให้คำปรึกษาและแนะนำสินค้าที่เหมาะสมกับคุณ',
      features: ['ปรึกษาฟรี', 'ออกแบบตามความต้องการ', 'คำนวณราคาให้']
    },
    {
      id: 4,
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: 'บริการหลังการขาย',
      description: 'ดูแลและให้คำปรึกษาหลังการขายตลอดการใช้งาน',
      features: ['บริการซ่อมแซม', 'เปลี่ยนอะไหล่', 'คำปรึกษา']
    }
  ];

  const handleProductClick = (productSlug) => {
    navigate(`/product/${productSlug}`);
  };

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
        <title>สินค้าและบริการของเรา - 108 Alu-Net</title>
        <meta name="description" content="สินค้าและบริการอลูมิเนียม ตาข่ายกันยุง บานประตู-หน้าต่างคุณภาพสูง จาก 108 Alu-Net" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative text-white py-16 md:py-20 overflow-hidden">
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

        {/* Decorative Elements */}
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
              <Package className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-medium">สินค้าและบริการคุณภาพ</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              สินค้าและบริการ<span className="text-yellow-300">ของเรา</span>
            </h1>

            <p className="text-base md:text-lg text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              ผลิตภัณฑ์อลูมิเนียมและตาข่ายคุณภาพสูง พร้อมบริการติดตั้งและดูแลหลังการขาย
              จากทีมงานมืออาชีพที่มีประสบการณ์มากกว่า 15 ปี
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              บริการ<span className="text-[#1B5E20]">ของเรา</span>
            </h2>
            <p className="text-sm text-gray-600">บริการครบวงจรเพื่อความพึงพอใจของคุณ</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] rounded-xl flex items-center justify-center text-white mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-[#1B5E20] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              สินค้า<span className="text-[#1B5E20]">ของเรา</span>
            </h2>
            <p className="text-sm text-gray-600">ผลิตภัณฑ์คุณภาพสูงที่เราเลือกสรรมาให้คุณ</p>
          </motion.div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#1B5E20] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
                  onClick={() => handleProductClick(product.slug || product.id)}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={product.image_url || (Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : 'https://via.placeholder.com/500')}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/500';
                      }}
                    />
                    {product.badge && (
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-[#1B5E20] text-white text-xs font-semibold rounded-full shadow-lg">
                          {product.badge}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <span className="text-xs text-gray-500 uppercase tracking-wide">
                      {product.category}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 mt-2 mb-2 line-clamp-2 group-hover:text-[#1B5E20] transition-colors">
                      {product.name}
                    </h3>
                    {product.excerpt && (
                      <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                        {product.excerpt}
                      </p>
                    )}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      {product.price && (
                        <div>
                          <span className="text-xs text-gray-500">เริ่มต้น</span>
                          <p className="text-lg font-bold text-[#1B5E20]">
                            ฿{product.price.toLocaleString('th-TH')}
                          </p>
                        </div>
                      )}
                      <button className="flex items-center gap-1 text-sm text-[#1B5E20] font-medium group-hover:gap-2 transition-all">
                        ดูรายละเอียด
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">ไม่พบสินค้าในหมวดหมู่นี้</p>
            </div>
          )}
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
              สนใจสินค้าหรือต้องการคำปรึกษา?
            </h2>
            <p className="text-base md:text-lg text-white/90 mb-8">
              ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรีและใบเสนอราคาพิเศษ
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1B5E20] rounded-full font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl"
              >
                ติดต่อเราเลย
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="tel:029067100"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-[#1B5E20] transition-all duration-300 hover:scale-105"
              >
                โทร: 02-9067100
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default ProductsServices;

