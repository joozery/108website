import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Phone, 
  MessageCircle, 
  Calendar,
  Tag,
  CheckCircle2,
  Clock,
  Gift,
  Percent,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { promotionsAPI } from '@/services/api';

// Mock promotion data (fallback)
const promotionsData = {
  1: {
    id: 1,
    title: 'ลดสูงสุด 30% สินค้าอลูมิเนียมทุกชนิด',
    description: 'โปรโมชั่นพิเศษสำหรับการติดตั้งอลูมิเนียมทั้งหมด รวมบานประตู หน้าต่าง และอื่นๆ',
    fullDescription: `
      <p>โปรโมชั่นพิเศษสำหรับลูกค้าทุกท่าน! ลดสูงสุด 30% สำหรับสินค้าอลูมิเนียมทุกชนิด</p>
      <p class="mt-4">รายละเอียดโปรโมชั่น:</p>
      <ul class="list-disc list-inside space-y-2 mt-2">
        <li>ลด 30% สำหรับบานประตูอลูมิเนียมทุกแบบ</li>
        <li>ลด 25% สำหรับหน้าต่างอลูมิเนียม</li>
        <li>ลด 20% สำหรับอุปกรณ์เสริมและอะไหล่</li>
        <li>ฟรีค่าติดตั้งสำหรับออเดอร์เกิน 50,000 บาท</li>
        <li>รับประกันคุณภาพ 5 ปี</li>
      </ul>
      <p class="mt-4"><strong>เงื่อนไข:</strong></p>
      <ul class="list-disc list-inside space-y-2 mt-2">
        <li>โปรโมชั่นนี้ใช้ได้เฉพาะสินค้าที่มีสต็อก</li>
        <li>ไม่สามารถใช้ร่วมกับโปรโมชั่นอื่นได้</li>
        <li>ต้องชำระเงินภายใน 7 วันหลังจากยืนยันออเดอร์</li>
      </ul>
    `,
    discount: '30%',
    discountPercent: 30,
    badge: 'ยอดนิยม',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=600&fit=crop',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    validUntil: '31 ธันวาคม 2567',
    terms: [
      'โปรโมชั่นนี้ใช้ได้เฉพาะสินค้าที่มีสต็อก',
      'ไม่สามารถใช้ร่วมกับโปรโมชั่นอื่นได้',
      'ต้องชำระเงินภายใน 7 วันหลังจากยืนยันออเดอร์',
      'ราคารวมค่าติดตั้งแล้ว (เฉพาะพื้นที่กรุงเทพและปริมณฑล)'
    ],
    benefits: [
      'ประหยัดสูงสุด 30% จากราคาปกติ',
      'ฟรีค่าติดตั้งสำหรับออเดอร์เกิน 50,000 บาท',
      'รับประกันคุณภาพ 5 ปี',
      'บริการหลังการขายตลอดอายุการใช้งาน',
      'ทีมช่างมืออาชีพติดตั้งให้'
    ]
  },
  2: {
    id: 2,
    title: 'ฟรี! ค่าติดตั้งตาข่ายกันยุง',
    description: 'สั่งซื้อตาข่ายกันยุงตั้งแต่ 5 บาน ขึ้นไป รับฟรีค่าติดตั้งทันที',
    fullDescription: `
      <p>โปรโมชั่นพิเศษสำหรับตาข่ายกันยุง! สั่งซื้อตั้งแต่ 5 บานขึ้นไป รับฟรีค่าติดตั้งทันที</p>
      <p class="mt-4">รายละเอียดโปรโมชั่น:</p>
      <ul class="list-disc list-inside space-y-2 mt-2">
        <li>ฟรีค่าติดตั้งสำหรับออเดอร์ 5 บานขึ้นไป</li>
        <li>ตาข่ายคุณภาพสูง รับประกัน 3 ปี</li>
        <li>ติดตั้งโดยทีมช่างมืออาชีพ</li>
        <li>บริการหลังการขายตลอดอายุการใช้งาน</li>
      </ul>
      <p class="mt-4"><strong>เงื่อนไข:</strong></p>
      <ul class="list-disc list-inside space-y-2 mt-2">
        <li>โปรโมชั่นนี้ใช้ได้เฉพาะตาข่ายกันยุง</li>
        <li>ต้องสั่งซื้อครบ 5 บานขึ้นไปในครั้งเดียว</li>
        <li>ฟรีค่าติดตั้งเฉพาะพื้นที่กรุงเทพและปริมณฑล</li>
      </ul>
    `,
    discount: 'ฟรี',
    discountPercent: 0,
    badge: 'โปรใหม่',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=600&fit=crop',
    startDate: '2024-12-01',
    endDate: '2025-01-15',
    validUntil: '15 มกราคม 2568',
    terms: [
      'โปรโมชั่นนี้ใช้ได้เฉพาะตาข่ายกันยุง',
      'ต้องสั่งซื้อครบ 5 บานขึ้นไปในครั้งเดียว',
      'ฟรีค่าติดตั้งเฉพาะพื้นที่กรุงเทพและปริมณฑล',
      'ไม่สามารถใช้ร่วมกับโปรโมชั่นอื่นได้'
    ],
    benefits: [
      'ประหยัดค่าติดตั้ง 100%',
      'ตาข่ายคุณภาพสูง รับประกัน 3 ปี',
      'ติดตั้งโดยทีมช่างมืออาชีพ',
      'บริการหลังการขายตลอดอายุการใช้งาน',
      'ป้องกันยุงและแมลงได้อย่างมีประสิทธิภาพ'
    ]
  },
  3: {
    id: 3,
    title: 'แพ็คเกจประหยัด บ้านใหม่',
    description: 'แพ็คเกจครบชุดสำหรับบ้านใหม่ ราคาพิเศษ เริ่มต้นเพียง 29,900 บาท',
    fullDescription: `
      <p>แพ็คเกจพิเศษสำหรับบ้านใหม่! ครบชุดในราคาพิเศษ เริ่มต้นเพียง 29,900 บาท</p>
      <p class="mt-4">แพ็คเกจนี้รวม:</p>
      <ul class="list-disc list-inside space-y-2 mt-2">
        <li>หน้าต่างอลูมิเนียม 4 บาน</li>
        <li>ประตูอลูมิเนียม 2 บาน</li>
        <li>ตาข่ายกันยุง 6 บาน</li>
        <li>อุปกรณ์เสริมและอะไหล่</li>
        <li>ฟรีค่าติดตั้งและปรับแต่ง</li>
      </ul>
      <p class="mt-4"><strong>เงื่อนไข:</strong></p>
      <ul class="list-disc list-inside space-y-2 mt-2">
        <li>แพ็คเกจนี้เหมาะสำหรับบ้านใหม่หรือรีโนเวท</li>
        <li>ราคาเริ่มต้น 29,900 บาท (อาจเพิ่มขึ้นตามขนาดและความต้องการ)</li>
        <li>ต้องชำระเงินมัดจำ 30% เพื่อจองแพ็คเกจ</li>
        <li>ฟรีค่าติดตั้งเฉพาะพื้นที่กรุงเทพและปริมณฑล</li>
      </ul>
    `,
    discount: '20%',
    discountPercent: 20,
    badge: 'แนะนำ',
    image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200&h=600&fit=crop',
    startDate: '2024-12-01',
    endDate: '2025-02-28',
    validUntil: '28 กุมภาพันธ์ 2568',
    terms: [
      'แพ็คเกจนี้เหมาะสำหรับบ้านใหม่หรือรีโนเวท',
      'ราคาเริ่มต้น 29,900 บาท (อาจเพิ่มขึ้นตามขนาดและความต้องการ)',
      'ต้องชำระเงินมัดจำ 30% เพื่อจองแพ็คเกจ',
      'ฟรีค่าติดตั้งเฉพาะพื้นที่กรุงเทพและปริมณฑล'
    ],
    benefits: [
      'ประหยัดสูงสุด 20% จากราคาปกติ',
      'แพ็คเกจครบชุดพร้อมติดตั้ง',
      'ฟรีค่าติดตั้งและปรับแต่ง',
      'รับประกันคุณภาพ 5 ปี',
      'บริการออกแบบและให้คำปรึกษาฟรี'
    ]
  }
};

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5
};

const PromotionDetail = () => {
  const { promotionId } = useParams();
  const navigate = useNavigate();
  const [promotion, setPromotion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchPromotion();
  }, [promotionId]);

  const fetchPromotion = async () => {
    try {
      setLoading(true);
      const response = await promotionsAPI.getById(promotionId);
      if (response.success && response.data) {
        const promo = response.data;
        // Parse JSON fields if needed
        const terms = Array.isArray(promo.terms) ? promo.terms : 
                     (typeof promo.terms === 'string' ? JSON.parse(promo.terms) : []);
        const benefits = Array.isArray(promo.benefits) ? promo.benefits : 
                        (typeof promo.benefits === 'string' ? JSON.parse(promo.benefits) : []);
        
        // Transform API data to component format
        setPromotion({
          id: promo.id,
          title: promo.title,
          description: promo.description || '',
          fullDescription: promo.full_description || promo.description || '',
          discount: promo.discount_percent > 0 ? `${promo.discount_percent}%` : 'ฟรี',
          discountPercent: promo.discount_percent || 0,
          badge: promo.badge || (promo.status === 'active' ? 'โปรโมชั่น' : 'หมดอายุ'),
          image: promo.image_url || '',
          startDate: promo.start_date,
          endDate: promo.end_date,
          validUntil: promo.end_date ? formatDateThai(promo.end_date) : '',
          terms: terms,
          benefits: benefits
        });
      } else {
        // Fallback to mock data
        const promoId = parseInt(promotionId);
        const promo = promotionsData[promoId] || promotionsData[1];
        setPromotion(promo);
      }
    } catch (error) {
      console.error('Error fetching promotion:', error);
      // Fallback to mock data
      const promoId = parseInt(promotionId);
      const promo = promotionsData[promoId] || promotionsData[1];
      setPromotion(promo);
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
    const year = date.getFullYear() + 543; // Convert to Buddhist era
    return `${day} ${month} ${year}`;
  };

  const handleCallClick = () => {
    window.location.href = 'tel:029067100';
  };

  const handleLineClick = () => {
    window.open('https://line.me/ti/p/~108alunet', '_blank');
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Check if promotion is still valid
  const isValid = (endDate) => {
    if (!endDate) return true;
    const today = new Date();
    const end = new Date(endDate);
    return today <= end;
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#1B5E20] animate-spin mx-auto mb-4" />
          <p className="text-gray-600">กำลังโหลดข้อมูลโปรโมชั่น...</p>
        </div>
      </div>
    );
  }

  if (!promotion) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">ไม่พบข้อมูลโปรโมชั่น</p>
          <Button
            onClick={() => navigate(-1)}
            className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            กลับ
          </Button>
        </div>
      </div>
    );
  }

  const isPromoValid = isValid(promotion.endDate);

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
        <title>{promotion.title} - 108 Alu-Net | โปรโมชั่น</title>
        <meta name="description" content={promotion.description} />
        <meta name="keywords" content={`${promotion.title}, โปรโมชั่น, 108 Alu-Net, อลูมิเนียม, ตาข่าย`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={promotion.image}
            alt={promotion.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/1200x600';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        </div>
        
        <div className="relative container mx-auto px-6 h-full flex items-center">
          <div className="max-w-3xl">
            {/* Badge */}
            {promotion.badge && (
              <div className="mb-4">
                <span className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-full">
                  {promotion.badge}
                </span>
              </div>
            )}

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              {promotion.title}
            </h1>
            
            <p className="text-lg text-white/90 mb-6">
              {promotion.description}
            </p>

            {/* Discount Badge */}
            <div className="flex items-center gap-4">
              <div className="bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <Percent className="w-6 h-6 text-[#1B5E20]" />
                  <span className="text-2xl font-bold text-[#1B5E20]">
                    {promotion.discount}
                  </span>
                </div>
              </div>
              
              {!isPromoValid && (
                <div className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  โปรโมชั่นหมดอายุแล้ว
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-[#1B5E20] transition-colors">หน้าแรก</Link>
            <span className="text-gray-400">/</span>
            <Link to="/#promotions" className="text-gray-600 hover:text-[#1B5E20] transition-colors">โปรโมชั่น</Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#1B5E20] font-medium line-clamp-1">{promotion.title}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-[#1B5E20] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับ</span>
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Full Description */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">รายละเอียดโปรโมชั่น</h2>
                <div className="prose prose-sm max-w-none text-gray-700">
                  {promotion.fullDescription ? (
                    <div dangerouslySetInnerHTML={{ __html: promotion.fullDescription }} />
                  ) : (
                    <p>{promotion.description || 'ไม่มีรายละเอียดเพิ่มเติม'}</p>
                  )}
                </div>
              </div>

              {/* Benefits */}
              {promotion.benefits && promotion.benefits.length > 0 && (
                <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 border border-green-100 mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Gift className="w-6 h-6 text-[#1B5E20]" />
                    สิทธิประโยชน์
                  </h3>
                  <ul className="space-y-3">
                    {promotion.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-700">
                        <CheckCircle2 className="w-5 h-5 text-[#1B5E20] flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Terms & Conditions */}
              {promotion.terms && promotion.terms.length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Tag className="w-6 h-6 text-gray-600" />
                    เงื่อนไขการใช้งาน
                  </h3>
                  <ul className="space-y-2">
                    {promotion.terms.map((term, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-gray-600">
                        <span className="text-gray-400 mt-1">•</span>
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Promotion Info Card */}
                <div className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] rounded-2xl p-6 text-white">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
                      <Percent className="w-10 h-10" />
                    </div>
                    <div className="text-4xl font-bold mb-2">
                      {promotion.discount}
                    </div>
                    <p className="text-white/90">ส่วนลดพิเศษ</p>
                  </div>

                  {/* Valid Until */}
                  <div className="bg-white/10 rounded-xl p-4 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-5 h-5" />
                      <span className="text-sm font-semibold">ใช้ได้ถึง</span>
                    </div>
                    <p className="text-lg font-bold">
                      {promotion.validUntil || formatDate(promotion.endDate)}
                    </p>
                    {promotion.startDate && (
                      <p className="text-xs text-white/80 mt-1">
                        เริ่มต้น: {formatDate(promotion.startDate)}
                      </p>
                    )}
                  </div>

                  {/* Status */}
                  <div className={`rounded-xl p-3 mb-6 text-center ${
                    isPromoValid ? 'bg-green-500/30' : 'bg-red-500/30'
                  }`}>
                    <div className="flex items-center justify-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-semibold">
                        {isPromoValid ? 'โปรโมชั่นยังใช้ได้' : 'โปรโมชั่นหมดอายุแล้ว'}
                      </span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-3">
                    <Button
                      onClick={handleCallClick}
                      className="w-full bg-white text-[#1B5E20] hover:bg-gray-100 py-6 text-base font-semibold rounded-xl"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      โทรสอบถาม
                    </Button>
                    <Button
                      onClick={handleLineClick}
                      variant="outline"
                      className="w-full border-2 border-white text-white hover:bg-white/20 py-6 text-base font-semibold rounded-xl"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      แชท LINE
                    </Button>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">ข้อมูลโปรโมชั่น</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-sm text-gray-600">ประเภท</span>
                      <span className="text-sm font-semibold text-gray-900">โปรโมชั่นพิเศษ</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-sm text-gray-600">ส่วนลด</span>
                      <span className="text-sm font-semibold text-[#1B5E20]">{promotion.discount}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">สถานะ</span>
                      <span className={`text-sm font-semibold ${
                        isPromoValid ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {isPromoValid ? 'ใช้งานได้' : 'หมดอายุ'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default PromotionDetail;

