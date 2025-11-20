
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Facebook, Send } from 'lucide-react';

const ContactChannels = () => {
  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'โทรศัพท์',
      detail: '02-9067100',
      link: 'tel:029067100',
      color: 'from-blue-500 to-blue-600',
      description: 'โทรติดต่อได้ทันที'
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'LINE Official',
      detail: '@108alunet',
      link: 'https://line.me/R/ti/p/@108alunet',
      color: 'from-green-500 to-green-600',
      description: 'แชทสอบถามได้ตลอด 24 ชม.'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'อีเมล',
      detail: '108alunett@gmail.com',
      link: 'mailto:108alunett@gmail.com',
      color: 'from-red-500 to-red-600',
      description: 'ส่งข้อความหาเรา'
    },
    {
      icon: <Facebook className="w-6 h-6" />,
      title: 'Facebook',
      detail: '108 Alu-Net',
      link: 'https://facebook.com',
      color: 'from-blue-600 to-blue-700',
      description: 'ติดตามเราได้ที่นี่'
    }
  ];

  return (
    <section id="contact-channels" className="py-12 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 rounded-full mb-3">
              <Send className="w-3.5 h-3.5 text-[#1B5E20]" />
              <span className="text-xs font-medium text-[#1B5E20]">ติดต่อเรา</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              ช่องทาง<span className="text-[#1B5E20]">การติดต่อ</span>
            </h2>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto">
              เลือกช่องทางที่สะดวกสำหรับคุณ พร้อมให้บริการทุกวัน
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Methods */}
          <div>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={index}
                  href={method.link}
                  target={method.link.startsWith('http') ? '_blank' : '_self'}
                  rel={method.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  <div className="relative">
                    <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      {method.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {method.title}
                    </h3>
                    <p className="text-sm font-medium text-[#1B5E20] mb-2">
                      {method.detail}
                    </p>
                    <p className="text-xs text-gray-500">
                      {method.description}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] rounded-2xl p-6 text-white shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">เวลาทำการ</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-green-100">จันทร์ - ศุกร์</span>
                  <span className="font-semibold">08:00 - 17:00 น.</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-green-100">เสาร์</span>
                  <span className="font-semibold">08:00 - 12:00 น.</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-green-100">อาทิตย์</span>
                  <span className="font-semibold">ปิดทำการ</span>
                </div>
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-md mt-6 border border-gray-100"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#1B5E20]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">ที่อยู่สำนักงาน</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    49/290 หทัยราษฎร์ 37 ถ.หทัยราษฎร์<br />
                    หมู่บ้านเมืองประชา แขวงสามวาตะวันตก<br />
                    เขตคลองสามวา กรุงเทพมหานคร 10510
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-full min-h-[500px]"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl h-full border border-gray-100">
              <iframe
                src="https://maps.google.com/maps?q=49%2F290+%E0%B8%AB%E0%B8%97%E0%B8%B1%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%90%E0%B8%A3%E0%B9%8C+37+%E0%B8%96.+%E0%B8%AB%E0%B8%97%E0%B8%B1%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%90%E0%B8%A3%E0%B9%8C+%E0%B8%AB%E0%B8%A1%E0%B9%88%E0%B8%AD%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%8A%E0%B8%B2+%E0%B9%81%E0%B8%82%E0%B8%A7%E0%B8%87%E0%B8%AA%E0%B8%B2%E0%B8%A1%E0%B8%A7%E0%B8%B2%E0%B8%95%E0%B8%B0%E0%B8%A7%E0%B8%B1%E0%B8%99%E0%B8%95%E0%B8%81+%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%84%E0%B8%A5%E0%B8%AD%E0%B8%87%E0%B8%AA%E0%B8%B2%E0%B8%A1%E0%B8%A7%E0%B8%B2+%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3+10510&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="108 Alu-Net Location"
                className="w-full h-full"
              ></iframe>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <a
              href="https://line.me/R/ti/p/@108alunet"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-[#06C755] text-white rounded-full font-medium hover:bg-[#05b34b] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              <span>แชทผ่าน LINE</span>
            </a>
            <a
              href="tel:029067100"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white rounded-full font-medium hover:shadow-lg transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              <span>โทร 02-9067100</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactChannels;

