
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tag, Calendar, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { promotionsAPI } from '@/services/api';

const Promotions = () => {
  const navigate = useNavigate();
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPromotions();
  }, []);

  const fetchPromotions = async () => {
    try {
      setLoading(true);
      const response = await promotionsAPI.getAll({ status: 'active' });
      if (response.success && response.data) {
        // Filter only active and not expired promotions
        const today = new Date();
        const activePromotions = response.data
          .filter(promo => {
            if (promo.status !== 'active') return false;
            if (promo.end_date) {
              const endDate = new Date(promo.end_date);
              return today <= endDate;
            }
            return true;
          })
          .slice(0, 3); // Show only first 3
        setPromotions(activePromotions);
      }
    } catch (error) {
      console.error('Error fetching promotions:', error);
      // Keep empty array on error
      setPromotions([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDateThai = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const thaiMonths = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 
                        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
    const day = date.getDate();
    const month = thaiMonths[date.getMonth()];
    const year = date.getFullYear() + 543;
    return `${day} ${month} ${year}`;
  };

  const handlePromotionClick = (promo) => {
    // Navigate to promotion detail page
    navigate(`/promotion/${promo.id}`);
  };

  return (
    <section id="promotions" className="py-8 sm:py-12 bg-gradient-to-br from-green-50 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 rounded-full mb-3">
              <Tag className="w-3.5 h-3.5 text-[#1B5E20]" />
              <span className="text-xs font-medium text-[#1B5E20]">โปรโมชั่นพิเศษ</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">
              โปรโมชั่น<span className="text-[#1B5E20]">ประจำเดือน</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
              ข้อเสนอพิเศษและโปรโมชั่นสุดคุ้มสำหรับคุณ อัพเดททุกเดือน
            </p>
          </motion.div>
        </div>

        {/* Promotions Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
          </div>
        ) : promotions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">ไม่มีโปรโมชั่นในขณะนี้</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {promotions.map((promo, index) => (
              <motion.div
                key={promo.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
                onClick={() => handlePromotionClick(promo)}
              >
                {/* Image */}
                <div className="relative h-36 sm:h-40 overflow-hidden bg-gray-200">
                  {promo.image_url ? (
                    <img
                      src={promo.image_url}
                      alt={promo.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/600x400';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                      <Tag className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" />
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Badge */}
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                    <span className="px-2 sm:px-2.5 py-0.5 bg-red-500 text-white text-xs font-semibold rounded-full">
                      โปรโมชั่น
                    </span>
                  </div>
                  
                  {/* Discount Badge */}
                  {promo.discount_percent > 0 && (
                    <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                      <div className="bg-white/95 backdrop-blur-sm rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-lg">
                        <span className="text-[#1B5E20] font-bold text-sm sm:text-base">
                          -{promo.discount_percent}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 group-hover:text-[#1B5E20] transition-colors">
                    {promo.title}
                  </h3>
                  <p className="text-xs text-gray-600 mb-2 sm:mb-3 line-clamp-2">
                    {promo.description || 'ไม่มีคำอธิบาย'}
                  </p>

                  {/* Valid Until */}
                  {promo.end_date && (
                    <div className="flex items-center gap-2 mb-2 sm:mb-3 text-xs text-gray-500">
                      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span className="line-clamp-1">ใช้ได้ถึง: {formatDateThai(promo.end_date)}</span>
                    </div>
                  )}

                  {/* CTA Button */}
                  <button className="w-full flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white rounded-lg text-xs sm:text-sm font-medium group-hover:shadow-lg transition-all duration-300">
                    <span>ดูรายละเอียด</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8"
        >
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-2.5 border-2 border-[#1B5E20] text-[#1B5E20] rounded-full text-sm font-medium hover:bg-[#1B5E20] hover:text-white transition-all duration-300"
          >
            ดูโปรโมชั่นทั้งหมด
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Promotions;

