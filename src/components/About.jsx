
import React from 'react';
import { motion } from 'framer-motion';
const About = () => {
  return <section id="about" className="py-8 sm:py-12 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true,
          amount: 0.3
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}>
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gray-200">
              <img className="w-full h-full object-cover" alt="โรงงานผลิตมุ้งลวดและอลูมิเนียม 108 Alu-Net" src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop&q=80" loading="lazy" />
            </div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true,
          amount: 0.3
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 leading-tight text-gray-900">
              มุ่งมั่นในคุณภาพ<span className="text-accent-green">พรีเมี่ยม</span>
            </h2>

            <div className="space-y-3 sm:space-y-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">คุณภาพมาตรฐานสูงสุด</h3>
                <p className="text-xs sm:text-sm text-gray-600">ทุกผลิตภัณฑ์ผ่านการคัดสรรวัสดุพรีเมี่ยม พร้อมมาตรฐานการผลิตที่เข้มงวด เพื่อความทนทานและคุณภาพที่เหนือกว่า</p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">รับประกันความพึงพอใจ</h3>
                <p className="text-xs sm:text-sm text-gray-600">เรามุ่งเน้นการส่งมอบผลลัพธ์ที่เป็นรูปธรรม พร้อมรับประกันคุณภาพและบริการหลังการขายที่ดีเยี่ยม</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 items-center mt-8 sm:mt-12">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true,
          amount: 0.3
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }} className="lg:order-last">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gray-200">
              <img className="w-full h-full object-cover" alt="ทีมงานติดตั้งมืออาชีพ 108 Alu-Net" src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop&q=80" loading="lazy" />
            </div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true,
          amount: 0.3
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 leading-tight text-gray-900">
              ความต้องการของคุณ <span className="text-accent-green">ความชำนาญของเรา</span>
            </h2>

            <div className="space-y-3 sm:space-y-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">ปรึกษาและวางแผน</h3>
                <p className="text-xs sm:text-sm text-gray-600">เราเริ่มต้นด้วยการรับฟังความต้องการของคุณอย่างละเอียด เพื่อออกแบบและวางแผนงานที่ตอบโจทย์ทุกการใช้งาน</p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">ติดตั้งมืออาชีพ</h3>
                <p className="text-xs sm:text-sm text-gray-600">ทีมช่างผู้เชี่ยวชาญของเราจะดูแลทุกขั้นตอนด้วยความพิถีพิถัน จนกว่าคุณจะพึงพอใจในผลงานอย่างสมบูรณ์</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default About;
