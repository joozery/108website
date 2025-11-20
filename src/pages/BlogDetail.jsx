import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, TrendingUp, BookOpen, Share2, Facebook, Twitter, MessageCircle } from 'lucide-react';
import { blogAPI } from '@/services/api';

// Blog posts data with full content
const blogPostsData = {
  1: {
    id: 1,
    title: '5 เคล็ดลับการเลือกอลูมิเนียมสำหรับบ้านที่ทนทานและสวยงาม',
    excerpt: 'การเลือกอลูมิเนียมที่เหมาะสมจะช่วยให้บ้านของคุณดูสวยงามและทนทานยิ่งขึ้น มาดูเคล็ดลับกันว่าควรเลือกอย่างไร...',
    category: 'คู่มือซื้อสินค้า',
    readTime: '5 นาที',
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&h=600&fit=crop',
    date: '15 ม.ค. 2568',
    views: '2.5K',
    featured: true,
    content: `
      <p class="text-lg text-gray-700 leading-relaxed mb-6">
        การเลือกอลูมิเนียมสำหรับบ้านเป็นเรื่องสำคัญที่ต้องพิจารณาอย่างละเอียด เพราะอลูมิเนียมเป็นวัสดุหลักที่ใช้ในการสร้างหน้าต่าง ประตู และโครงสร้างต่างๆ ของบ้าน การเลือกที่ถูกต้องจะช่วยให้บ้านของคุณดูสวยงาม ทนทาน และใช้งานได้ยาวนาน
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">1. เลือกเกรดอลูมิเนียมที่เหมาะสม</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        อลูมิเนียมมีหลายเกรด แต่สำหรับงานก่อสร้างบ้าน ควรเลือกอลูมิเนียมเกรด 6061 หรือ 6063 ซึ่งเป็นเกรดที่ทนทานต่อสภาพอากาศ มีความแข็งแรงสูง และไม่ผุกร่อนง่าย เกรดเหล่านี้เหมาะสำหรับการใช้งานในประเทศไทยที่มีอากาศร้อนชื้น
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        นอกจากนี้ควรตรวจสอบความหนาของอลูมิเนียมด้วย โดยทั่วไปควรมีความหนาอย่างน้อย 1.2-1.4 มม. สำหรับงานหน้าต่างและประตู เพื่อให้มีความแข็งแรงเพียงพอ
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">2. ตรวจสอบระบบสีและเคลือบผิว</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        การเคลือบสีอลูมิเนียมมีหลายแบบ เช่น การพ่นสี การเคลือบด้วยผงสี (Powder Coating) และการเคลือบด้วยฟิล์ม (Anodizing) สำหรับบ้านควรเลือกการเคลือบด้วยผงสีเพราะทนทานต่อแสงแดดและฝน ไม่ลอก ไม่ซีดจางง่าย
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        ควรเลือกสีที่เข้ากับสไตล์บ้านของคุณ และตรวจสอบว่ามีการรับประกันสีอย่างน้อย 5-10 ปี
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">3. พิจารณาระบบการเปิด-ปิด</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        ระบบการเปิด-ปิดของหน้าต่างและประตูอลูมิเนียมมีหลายแบบ เช่น บานเลื่อน บานเปิด บานพับ และบานหมุน แต่ละแบบมีข้อดีข้อเสียต่างกัน
      </p>
      <ul class="list-disc list-inside text-gray-700 mb-6 space-y-2">
        <li><strong>บานเลื่อน:</strong> ประหยัดพื้นที่ เหมาะสำหรับพื้นที่จำกัด แต่กันลมและฝนได้ไม่ดีเท่าบานเปิด</li>
        <li><strong>บานเปิด:</strong> กันลม กันฝนได้ดี ระบายอากาศได้ดี แต่ใช้พื้นที่มากกว่า</li>
        <li><strong>บานพับ:</strong> เปิดได้กว้าง ระบายอากาศได้ดีมาก เหมาะสำหรับห้องที่ต้องการอากาศถ่ายเท</li>
      </ul>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">4. ตรวจสอบอุปกรณ์และชิ้นส่วน</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        อุปกรณ์ที่ใช้กับอลูมิเนียม เช่น บานพาน ลูกบิด ล็อค ควรเป็นอุปกรณ์คุณภาพดี ทนทาน ไม่เป็นสนิม และใช้งานได้ลื่นไหล ไม่ติดขัด
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        ควรเลือกอุปกรณ์จากแบรนด์ที่มีชื่อเสียงและมีการรับประกัน เพื่อให้มั่นใจในคุณภาพและความทนทาน
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">5. เลือกผู้ผลิตและผู้ติดตั้งที่เชื่อถือได้</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        การเลือกผู้ผลิตและผู้ติดตั้งที่เชื่อถือได้เป็นสิ่งสำคัญมาก เพราะจะช่วยให้คุณมั่นใจได้ว่าอลูมิเนียมที่คุณซื้อมีคุณภาพดี และการติดตั้งถูกต้องตามมาตรฐาน
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        ควรเลือกบริษัทที่มีประสบการณ์ มีทีมช่างมืออาชีพ และมีการรับประกันงานติดตั้ง เพื่อให้คุณมั่นใจในคุณภาพงาน
      </p>

      <div class="bg-green-50 border-l-4 border-[#1B5E20] p-6 my-8 rounded-r-lg">
        <p class="text-gray-800 font-medium">
          <strong>สรุป:</strong> การเลือกอลูมิเนียมสำหรับบ้านต้องพิจารณาหลายปัจจัย ทั้งเกรดอลูมิเนียม ระบบสี ระบบการเปิด-ปิด อุปกรณ์ และผู้ผลิต หากเลือกอย่างถูกต้องจะช่วยให้บ้านของคุณสวยงาม ทนทาน และใช้งานได้ยาวนาน
        </p>
      </div>
    `
  },
  2: {
    id: 2,
    title: 'ตาข่ายกันยุงแบบไหนดีที่สุด? เปรียบเทียบ 3 ประเภทยอดนิยม',
    excerpt: 'รีวิวตาข่ายกันยุงแบบต่างๆ พร้อมข้อดี-ข้อเสียของแต่ละแบบ เพื่อให้คุณเลือกได้ตรงใจที่สุด...',
    category: 'รีวิวสินค้า',
    readTime: '7 นาที',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200&h=600&fit=crop',
    date: '12 ม.ค. 2568',
    views: '3.2K',
    featured: false,
    content: `
      <p class="text-lg text-gray-700 leading-relaxed mb-6">
        ตาข่ายกันยุงเป็นอุปกรณ์สำคัญที่ช่วยป้องกันยุงและแมลงต่างๆ เข้ามาในบ้าน แต่ตาข่ายกันยุงมีหลายแบบ แต่ละแบบมีข้อดีข้อเสียต่างกัน วันนี้เราจะมาเปรียบเทียบ 3 ประเภทยอดนิยมให้คุณได้เลือกกัน
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">1. ตาข่ายกันยุงแบบ Fiber</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        ตาข่ายกันยุงแบบ Fiber เป็นตาข่ายที่ทำจากเส้นใยสังเคราะห์ มีความยืดหยุ่นสูง ทนทาน และไม่เป็นสนิม เหมาะสำหรับการใช้งานในประเทศไทยที่มีอากาศร้อนชื้น
      </p>
      <div class="bg-blue-50 p-4 rounded-lg mb-6">
        <p class="font-semibold text-gray-900 mb-2">ข้อดี:</p>
        <ul class="list-disc list-inside text-gray-700 space-y-1">
          <li>ทนทาน ไม่ขาดง่าย</li>
          <li>ไม่เป็นสนิม แม้ในสภาพอากาศชื้น</li>
          <li>ล้างทำความสะอาดง่าย</li>
          <li>ราคาไม่แพง</li>
        </ul>
        <p class="font-semibold text-gray-900 mt-4 mb-2">ข้อเสีย:</p>
        <ul class="list-disc list-inside text-gray-700 space-y-1">
          <li>อาจจะดูไม่สวยงามเท่าตาข่ายโลหะ</li>
          <li>อาจจะยืดหยุ่นมากเกินไปในบางกรณี</li>
        </ul>
      </div>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">2. ตาข่ายกันยุงแบบสแตนเลส</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        ตาข่ายกันยุงแบบสแตนเลสเป็นตาข่ายที่ทำจากลวดสแตนเลส มีความแข็งแรงสูง ทนทานมาก และไม่เป็นสนิม เหมาะสำหรับการใช้งานที่ต้องการความแข็งแรงสูง
      </p>
      <div class="bg-blue-50 p-4 rounded-lg mb-6">
        <p class="font-semibold text-gray-900 mb-2">ข้อดี:</p>
        <ul class="list-disc list-inside text-gray-700 space-y-1">
          <li>แข็งแรงมาก ทนทานต่อการกระแทก</li>
          <li>ไม่เป็นสนิมเลย</li>
          <li>ดูสวยงาม มีความทันสมัย</li>
          <li>ใช้งานได้ยาวนานมาก</li>
        </ul>
        <p class="font-semibold text-gray-900 mt-4 mb-2">ข้อเสีย:</p>
        <ul class="list-disc list-inside text-gray-700 space-y-1">
          <li>ราคาสูงกว่าแบบ Fiber</li>
          <li>น้ำหนักมากกว่า</li>
        </ul>
      </div>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">3. ตาข่ายกันยุงแบบอลูมิเนียม</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        ตาข่ายกันยุงแบบอลูมิเนียมเป็นตาข่ายที่ทำจากลวดอลูมิเนียม มีน้ำหนักเบา ไม่เป็นสนิม และทนทาน เหมาะสำหรับการใช้งานทั่วไป
      </p>
      <div class="bg-blue-50 p-4 rounded-lg mb-6">
        <p class="font-semibold text-gray-900 mb-2">ข้อดี:</p>
        <ul class="list-disc list-inside text-gray-700 space-y-1">
          <li>น้ำหนักเบา ติดตั้งง่าย</li>
          <li>ไม่เป็นสนิม</li>
          <li>ราคาปานกลาง</li>
          <li>ทนทานดี</li>
        </ul>
        <p class="font-semibold text-gray-900 mt-4 mb-2">ข้อเสีย:</p>
        <ul class="list-disc list-inside text-gray-700 space-y-1">
          <li>อาจจะไม่แข็งแรงเท่าแบบสแตนเลส</li>
          <li>อาจจะโค้งงอได้ง่ายกว่า</li>
        </ul>
      </div>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">สรุปการเปรียบเทียบ</h2>
      <div class="overflow-x-auto mb-6">
        <table class="w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-gray-100">
              <th class="border border-gray-300 p-3 text-left">ประเภท</th>
              <th class="border border-gray-300 p-3 text-left">ราคา</th>
              <th class="border border-gray-300 p-3 text-left">ความทนทาน</th>
              <th class="border border-gray-300 p-3 text-left">เหมาะสำหรับ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-gray-300 p-3">Fiber</td>
              <td class="border border-gray-300 p-3">ต่ำ</td>
              <td class="border border-gray-300 p-3">ดี</td>
              <td class="border border-gray-300 p-3">ใช้งานทั่วไป</td>
            </tr>
            <tr>
              <td class="border border-gray-300 p-3">สแตนเลส</td>
              <td class="border border-gray-300 p-3">สูง</td>
              <td class="border border-gray-300 p-3">ดีมาก</td>
              <td class="border border-gray-300 p-3">ต้องการความแข็งแรงสูง</td>
            </tr>
            <tr>
              <td class="border border-gray-300 p-3">อลูมิเนียม</td>
              <td class="border border-gray-300 p-3">ปานกลาง</td>
              <td class="border border-gray-300 p-3">ดี</td>
              <td class="border border-gray-300 p-3">ใช้งานทั่วไป</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="bg-green-50 border-l-4 border-[#1B5E20] p-6 my-8 rounded-r-lg">
        <p class="text-gray-800 font-medium">
          <strong>คำแนะนำ:</strong> สำหรับการใช้งานทั่วไป แนะนำให้เลือกตาข่ายกันยุงแบบ Fiber เพราะมีราคาที่เหมาะสมและทนทานดี แต่หากต้องการความแข็งแรงสูงและไม่สนเรื่องราคา แนะนำให้เลือกแบบสแตนเลส
        </p>
      </div>
    `
  },
  3: {
    id: 3,
    title: 'ดูแลรักษาบานประตูอลูมิเนียมให้อยู่ได้นาน',
    excerpt: 'เคล็ดลับการดูแลรักษาบานประตูอลูมิเนียมให้คงความสวยงามและทนทาน พร้อมวิธีทำความสะอาดที่ถูกต้อง...',
    category: 'การบำรุงรักษา',
    readTime: '4 นาที',
    image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=1200&h=600&fit=crop',
    date: '10 ม.ค. 2568',
    views: '1.8K',
    featured: false,
    content: `
      <p class="text-lg text-gray-700 leading-relaxed mb-6">
        บานประตูอลูมิเนียมเป็นส่วนสำคัญของบ้านที่ต้องดูแลรักษาให้ดี เพื่อให้คงความสวยงามและทนทานใช้งานได้ยาวนาน วันนี้เรามีเคล็ดลับการดูแลรักษาบานประตูอลูมิเนียมมาฝากกัน
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">1. การทำความสะอาดเป็นประจำ</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        การทำความสะอาดบานประตูอลูมิเนียมเป็นประจำจะช่วยป้องกันการสะสมของฝุ่นและสิ่งสกปรกที่อาจทำให้สีซีดจางหรือเกิดรอยขีดข่วน
      </p>
      <ul class="list-disc list-inside text-gray-700 mb-6 space-y-2">
        <li>ใช้ผ้าชุบน้ำสะอาดเช็ดทำความสะอาดอย่างน้อยสัปดาห์ละครั้ง</li>
        <li>หลีกเลี่ยงการใช้ผงขัดหรือสารเคมีที่แรงเกินไป</li>
        <li>เช็ดให้แห้งด้วยผ้าแห้งหลังทำความสะอาดเสร็จ</li>
      </ul>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">2. ตรวจสอบอุปกรณ์เป็นประจำ</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        อุปกรณ์ต่างๆ เช่น บานพาน ลูกบิด ล็อค ควรตรวจสอบเป็นประจำเพื่อให้แน่ใจว่ายังใช้งานได้ดี
      </p>
      <ul class="list-disc list-inside text-gray-700 mb-6 space-y-2">
        <li>ตรวจสอบว่าลูกบิดและล็อคยังทำงานได้ลื่นไหล</li>
        <li>หล่อลื่นบานพานด้วยน้ำมันหล่อลื่นเป็นประจำ</li>
        <li>ตรวจสอบว่ามีชิ้นส่วนใดชำรุดหรือต้องเปลี่ยนหรือไม่</li>
      </ul>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">3. ป้องกันการเกิดสนิม</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        แม้อลูมิเนียมจะไม่เป็นสนิมง่าย แต่ก็ควรดูแลรักษาให้ดีเพื่อป้องกันการเกิดสนิมในชิ้นส่วนอื่นๆ
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        ควรตรวจสอบว่ามีรอยขีดข่วนหรือรอยชำรุดที่อาจทำให้เกิดสนิมหรือไม่ หากพบควรรีบแก้ไขทันที
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">4. ดูแลรักษาระบบการเปิด-ปิด</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        ระบบการเปิด-ปิดของบานประตูควรได้รับการดูแลรักษาเป็นประจำ เพื่อให้ใช้งานได้ลื่นไหลและไม่ติดขัด
      </p>
      <ul class="list-disc list-inside text-gray-700 mb-6 space-y-2">
        <li>หล่อลื่นรางเลื่อนเป็นประจำ</li>
        <li>ตรวจสอบว่าบานประตูยังเปิด-ปิดได้ลื่นไหล</li>
        <li>ปรับแต่งบานพานหากบานประตูไม่ตรง</li>
      </ul>

      <div class="bg-green-50 border-l-4 border-[#1B5E20] p-6 my-8 rounded-r-lg">
        <p class="text-gray-800 font-medium">
          <strong>สรุป:</strong> การดูแลรักษาบานประตูอลูมิเนียมเป็นประจำจะช่วยให้บานประตูคงความสวยงามและทนทานใช้งานได้ยาวนาน ควรทำความสะอาดเป็นประจำ ตรวจสอบอุปกรณ์ และดูแลรักษาระบบการเปิด-ปิดอย่างสม่ำเสมอ
        </p>
      </div>
    `
  },
  4: {
    id: 4,
    title: 'เทรนด์การออกแบบหน้าต่างอลูมิเนียมในปี 2568',
    excerpt: 'อัพเดทเทรนด์ล่าสุดของการออกแบบหน้าต่างอลูมิเนียม ที่กำลังมาแรงและได้รับความนิยม...',
    category: 'แนวโน้ม',
    readTime: '6 นาที',
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&h=600&fit=crop',
    date: '8 ม.ค. 2568',
    views: '4.1K',
    featured: true,
    content: `
      <p class="text-lg text-gray-700 leading-relaxed mb-6">
        การออกแบบหน้าต่างอลูมิเนียมในปี 2568 มีเทรนด์ใหม่ๆ ที่น่าสนใจและได้รับความนิยมมากขึ้น วันนี้เรามาดูเทรนด์ที่กำลังมาแรงกัน
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">1. หน้าต่างบานใหญ่ (Large Windows)</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        เทรนด์การใช้หน้าต่างบานใหญ่กำลังได้รับความนิยมมากขึ้น เพราะช่วยให้แสงธรรมชาติเข้ามาในบ้านได้มากขึ้น ทำให้บ้านดูสว่างและโปร่งสบาย
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        หน้าต่างบานใหญ่ยังช่วยให้มองเห็นวิวภายนอกได้ชัดเจนขึ้น และทำให้บ้านดูทันสมัยมากขึ้น
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">2. หน้าต่างสีดำ (Black Windows)</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        หน้าต่างสีดำกำลังได้รับความนิยมมากขึ้น เพราะดูทันสมัย สวยงาม และเข้ากับสไตล์บ้านสมัยใหม่ได้ดี
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        หน้าต่างสีดำยังช่วยให้บ้านดูมีสไตล์และโดดเด่นมากขึ้น และเข้ากับการตกแต่งภายในได้หลากหลายสไตล์
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">3. หน้าต่างแบบบานพับ (Casement Windows)</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        หน้าต่างแบบบานพับกำลังได้รับความนิยมมากขึ้น เพราะเปิดได้กว้าง ระบายอากาศได้ดี และดูสวยงาม
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        หน้าต่างแบบบานพับยังช่วยให้บ้านดูทันสมัยและมีสไตล์มากขึ้น เหมาะสำหรับบ้านที่ต้องการอากาศถ่ายเทดี
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">4. หน้าต่างแบบ Fixed (Fixed Windows)</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        หน้าต่างแบบ Fixed กำลังได้รับความนิยมมากขึ้น เพราะช่วยให้แสงธรรมชาติเข้ามาในบ้านได้มากขึ้น และไม่ต้องกังวลเรื่องการเปิด-ปิด
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        หน้าต่างแบบ Fixed ยังช่วยให้บ้านดูทันสมัยและมีสไตล์มากขึ้น เหมาะสำหรับบ้านที่ต้องการแสงธรรมชาติมาก
      </p>

      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">5. หน้าต่างแบบ Smart (Smart Windows)</h2>
      <p class="text-gray-700 leading-relaxed mb-4">
        หน้าต่างแบบ Smart ที่สามารถควบคุมด้วยแอปพลิเคชันหรือระบบอัตโนมัติกำลังได้รับความนิยมมากขึ้น
      </p>
      <p class="text-gray-700 leading-relaxed mb-6">
        หน้าต่างแบบ Smart ช่วยให้การใช้งานสะดวกขึ้น และสามารถควบคุมได้จากที่ไหนก็ได้
      </p>

      <div class="bg-green-50 border-l-4 border-[#1B5E20] p-6 my-8 rounded-r-lg">
        <p class="text-gray-800 font-medium">
          <strong>สรุป:</strong> เทรนด์การออกแบบหน้าต่างอลูมิเนียมในปี 2568 มีความหลากหลายและทันสมัยมากขึ้น ทั้งหน้าต่างบานใหญ่ หน้าต่างสีดำ หน้าต่างแบบบานพับ หน้าต่างแบบ Fixed และหน้าต่างแบบ Smart ซึ่งแต่ละแบบมีข้อดีและเหมาะกับการใช้งานที่แตกต่างกัน
        </p>
      </div>
    `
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

const BlogDetail = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const response = await blogAPI.getById(blogId);
        if (response.success) {
          setPost(response.data);
        } else {
          // Fallback to default data
          setPost(blogPostsData[Number(blogId)] || blogPostsData[1]);
        }
      } catch (error) {
        console.error('Error fetching blog post:', error);
        // Fallback to default data
        setPost(blogPostsData[Number(blogId)] || blogPostsData[1]);
      } finally {
        setLoading(false);
        window.scrollTo(0, 0);
      }
    };

    fetchPost();
  }, [blogId]);

  if (loading || !post) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <p className="text-gray-600">กำลังโหลดบทความ...</p>
      </div>
    );
  }

  const handleShare = (platform) => {
    const url = window.location.href;
    const title = post.title;
    
    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
    } else if (platform === 'line') {
      window.open(`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`, '_blank');
    }
  };

  return (
    <motion.div 
      initial="initial" 
      animate="in" 
      exit="out" 
      variants={pageVariants} 
      transition={pageTransition}
      class="pt-16 bg-white"
    >
      <Helmet>
        <title>{post.title} - 108 Alu-Net</title>
        <meta name="description" content={post.excerpt} />
        <meta name="keywords" content={`${post.title}, ${post.category}, 108 Alu-Net, บทความ`} />
      </Helmet>

      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-[#1B5E20] transition-colors">หน้าแรก</Link>
            <span className="text-gray-400">/</span>
            <Link to="/#blog" className="text-gray-600 hover:text-[#1B5E20] transition-colors">บทความ</Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#1B5E20] font-medium line-clamp-1">{post.title}</span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-[#1B5E20] transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>กลับ</span>
          </button>

          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-green-100 text-[#1B5E20] text-sm font-medium rounded-full">
                {post.category}
              </span>
              {post.featured && (
                <span className="px-3 py-1 bg-[#1B5E20] text-white text-sm font-semibold rounded-full">
                  บทความเด่น
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.read_time || post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>{post.views || 0} views</span>
              </div>
              <span>{new Date(post.created_at || post.date).toLocaleDateString('th-TH', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
              })}</span>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
              <span className="text-sm text-gray-600">แชร์:</span>
              <button
                onClick={() => handleShare('facebook')}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </button>
              <button
                onClick={() => handleShare('twitter')}
                className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
              >
                <Twitter className="w-4 h-4" />
                <span>Twitter</span>
              </button>
              <button
                onClick={() => handleShare('line')}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>LINE</span>
              </button>
            </div>
          </header>

          {/* Featured Image */}
          <div className="mb-8 rounded-2xl overflow-hidden">
            <img
              src={post.image_url || post.image || 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&h=600&fit=crop'}
              alt={post.title}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Article Content */}
          <div 
            className="prose prose-lg max-w-none preserve-whitespace"
            dangerouslySetInnerHTML={{ __html: post.content || post.excerpt }}
            style={{
              fontSize: '1.125rem',
              lineHeight: '1.75rem',
              color: '#374151',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word'
            }}
          />

          {/* Call to Action */}
          <div className="mt-12 p-8 bg-gradient-to-r from-green-50 to-white rounded-2xl border border-green-100">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                สนใจสินค้าของเรา?
              </h3>
              <p className="text-gray-600 mb-6">
                ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรีและใบเสนอราคา
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => navigate('/contact')}
                  className="px-6 py-3 bg-[#1B5E20] text-white rounded-full font-medium hover:bg-[#2E7D32] transition-colors"
                >
                  ติดต่อเรา
                </button>
                <button
                  onClick={() => window.location.href = 'tel:029067100'}
                  className="px-6 py-3 border-2 border-[#1B5E20] text-[#1B5E20] rounded-full font-medium hover:bg-[#1B5E20] hover:text-white transition-colors"
                >
                  โทรเลย: 02-906-7100
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
};

export default BlogDetail;

