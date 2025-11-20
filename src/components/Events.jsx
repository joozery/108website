
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { eventsAPI } from '@/services/api';

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getAll({ status_type: 'active' });
      if (response.success && response.data) {
        // Show only first 3 active events
        setEvents(response.data.slice(0, 3));
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      // Keep empty array on error
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="events" className="py-8 sm:py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full mb-3">
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-xs font-medium text-blue-700">กิจกรรม & งานแสดงสินค้า</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">
              งานแสดงสินค้า<span className="text-[#1B5E20]">ประจำเดือน</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
              พบเราได้ในงานแสดงสินค้าต่างๆ พร้อมโปรโมชั่นพิเศษและบริการที่ปรึกษาฟรี
            </p>
          </motion.div>
        </div>

        {/* Events Grid - 3 Columns */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">ไม่มีงานแสดงสินค้าในขณะนี้</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col cursor-pointer"
                onClick={() => navigate(`/event/${event.id}`)}
              >
                {/* Image */}
                <div className="relative h-40 sm:h-48 overflow-hidden bg-gray-200">
                  {event.image_url ? (
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/800x500';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                      <Calendar className="w-12 h-12 text-gray-400" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Status Badge */}
                  {event.status && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-[#1B5E20] text-white text-xs font-semibold rounded-full shadow-lg">
                        {event.status}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 group-hover:text-[#1B5E20] transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-xs text-gray-600 mb-3 sm:mb-4 leading-relaxed line-clamp-2">
                      {event.description || 'ไม่มีคำอธิบาย'}
                    </p>

                    {/* Event Details Grid */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4">
                      {event.date && (
                        <div className="flex items-start gap-2">
                          <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-4 h-4 text-[#1B5E20]" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">วันที่</p>
                            <p className="text-xs font-semibold text-gray-900">{event.date}</p>
                          </div>
                        </div>
                      )}

                      {event.location && (
                        <div className="flex items-start gap-2">
                          <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-4 h-4 text-[#1B5E20]" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">สถานที่</p>
                            <p className="text-xs font-semibold text-gray-900 line-clamp-1">{event.location}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;

