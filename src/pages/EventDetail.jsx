import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Phone, 
  MessageCircle, 
  Calendar,
  MapPin,
  Clock,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { eventsAPI } from '@/services/api';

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

const EventDetail = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchEvent();
  }, [eventId]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getById(eventId);
      if (response.success && response.data) {
        setEvent(response.data);
      } else {
        setEvent(null);
      }
    } catch (error) {
      console.error('Error fetching event:', error);
      setEvent(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCallClick = () => {
    window.location.href = 'tel:029067100';
  };

  const handleLineClick = () => {
    window.open('https://line.me/ti/p/~108alunet', '_blank');
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '';
    return dateString;
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#1B5E20] animate-spin mx-auto mb-4" />
          <p className="text-gray-600">กำลังโหลดข้อมูลงานแสดงสินค้า...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">ไม่พบข้อมูลงานแสดงสินค้า</p>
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
        <title>{event.title} - 108 Alu-Net | งานแสดงสินค้า</title>
        <meta name="description" content={event.description} />
        <meta name="keywords" content={`${event.title}, งานแสดงสินค้า, 108 Alu-Net, อลูมิเนียม, ตาข่าย`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0">
          {event.image_url ? (
            <img
              src={event.image_url}
              alt={event.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/1200x600';
              }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1B5E20] to-[#2E7D32]"></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        </div>
        
        <div className="relative container mx-auto px-6 h-full flex items-center">
          <div className="max-w-3xl">
            {/* Status Badge */}
            {event.status && (
              <div className="mb-4">
                <span className="px-4 py-2 bg-[#1B5E20] text-white text-sm font-semibold rounded-full">
                  {event.status}
                </span>
              </div>
            )}

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              {event.title}
            </h1>
            
            {event.description && (
              <p className="text-lg text-white/90 mb-6">
                {event.description}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-[#1B5E20] transition-colors">หน้าแรก</Link>
            <span className="text-gray-400">/</span>
            <Link to="/#events" className="text-gray-600 hover:text-[#1B5E20] transition-colors">งานแสดงสินค้า</Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#1B5E20] font-medium line-clamp-1">{event.title}</span>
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
              {/* Description */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">รายละเอียดงานแสดงสินค้า</h2>
                <div className="prose prose-sm max-w-none text-gray-700">
                  {event.description ? (
                    <p>{event.description}</p>
                  ) : (
                    <p>ไม่มีรายละเอียดเพิ่มเติม</p>
                  )}
                </div>
              </div>

              {/* Event Information */}
              <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 border border-green-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">ข้อมูลงานแสดงสินค้า</h3>
                <div className="space-y-4">
                  {event.date && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#1B5E20] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-500 mb-1">วันที่จัดงาน</p>
                        <p className="text-lg font-bold text-gray-900">{formatDate(event.date)}</p>
                      </div>
                    </div>
                  )}

                  {event.location && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#1B5E20] rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-500 mb-1">สถานที่จัดงาน</p>
                        <p className="text-lg font-bold text-gray-900">{event.location}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Event Info Card */}
                <div className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] rounded-2xl p-6 text-white">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
                      <Calendar className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">งานแสดงสินค้า</h3>
                    {event.status && (
                      <p className="text-white/90 text-sm">{event.status}</p>
                    )}
                  </div>

                  {/* Event Details */}
                  <div className="bg-white/10 rounded-xl p-4 space-y-4 mb-6">
                    {event.date && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-5 h-5" />
                          <span className="text-sm font-semibold">วันที่</span>
                        </div>
                        <p className="text-lg font-bold">
                          {formatDate(event.date)}
                        </p>
                      </div>
                    )}

                    {event.location && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-5 h-5" />
                          <span className="text-sm font-semibold">สถานที่</span>
                        </div>
                        <p className="text-lg font-bold">
                          {event.location}
                        </p>
                      </div>
                    )}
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
                  <h3 className="text-lg font-bold text-gray-900 mb-4">ข้อมูลงานแสดงสินค้า</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-sm text-gray-600">ประเภท</span>
                      <span className="text-sm font-semibold text-gray-900">งานแสดงสินค้า</span>
                    </div>
                    {event.status && (
                      <div className="flex items-center justify-between py-2 border-b border-gray-200">
                        <span className="text-sm text-gray-600">สถานะ</span>
                        <span className="text-sm font-semibold text-[#1B5E20]">{event.status}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">สถานะการใช้งาน</span>
                      <span className={`text-sm font-semibold ${
                        event.status_type === 'active' ? 'text-green-600' : 
                        event.status_type === 'expired' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {event.status_type === 'active' ? 'ใช้งาน' : 
                         event.status_type === 'expired' ? 'หมดอายุ' : 'ไม่ใช้งาน'}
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

export default EventDetail;

