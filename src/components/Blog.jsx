
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { blogAPI } from '@/services/api';

const blogPosts = [
  {
    id: 1,
    title: '5 เคล็ดลับการเลือกอลูมิเนียมสำหรับบ้านที่ทนทานและสวยงาม',
    excerpt: 'การเลือกอลูมิเนียมที่เหมาะสมจะช่วยให้บ้านของคุณดูสวยงามและทนทานยิ่งขึ้น มาดูเคล็ดลับกันว่าควรเลือกอย่างไร...',
    category: 'คู่มือซื้อสินค้า',
    readTime: '5 นาที',
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&h=400&fit=crop',
    date: '15 ม.ค. 2568',
    views: '2.5K',
    featured: true
  },
  {
    id: 2,
    title: 'ตาข่ายกันยุงแบบไหนดีที่สุด? เปรียบเทียบ 3 ประเภทยอดนิยม',
    excerpt: 'รีวิวตาข่ายกันยุงแบบต่างๆ พร้อมข้อดี-ข้อเสียของแต่ละแบบ เพื่อให้คุณเลือกได้ตรงใจที่สุด...',
    category: 'รีวิวสินค้า',
    readTime: '7 นาที',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop',
    date: '12 ม.ค. 2568',
    views: '3.2K',
    featured: false
  },
  {
    id: 3,
    title: 'ดูแลรักษาบานประตูอลูมิเนียมให้อยู่ได้นาน',
    excerpt: 'เคล็ดลับการดูแลรักษาบานประตูอลูมิเนียมให้คงความสวยงามและทนทาน พร้อมวิธีทำความสะอาดที่ถูกต้อง...',
    category: 'การบำรุงรักษา',
    readTime: '4 นาที',
    image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=600&h=400&fit=crop',
    date: '10 ม.ค. 2568',
    views: '1.8K',
    featured: false
  },
  {
    id: 4,
    title: 'เทรนด์การออกแบบหน้าต่างอลูมิเนียมในปี 2568',
    excerpt: 'อัพเดทเทรนด์ล่าสุดของการออกแบบหน้าต่างอลูมิเนียม ที่กำลังมาแรงและได้รับความนิยม...',
    category: 'แนวโน้ม',
    readTime: '6 นาที',
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&h=400&fit=crop',
    date: '8 ม.ค. 2568',
    views: '4.1K',
    featured: true
  }
];

const Blog = () => {
  const navigate = useNavigate();
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setLoading(true);
        const response = await blogAPI.getAll({ limit: 4 });
        if (response.success) {
          setBlogPosts(response.data);
        }
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        // Fallback to default posts if API fails
        setBlogPosts([
          {
            id: 1,
            title: '5 เคล็ดลับการเลือกอลูมิเนียมสำหรับบ้านที่ทนทานและสวยงาม',
            excerpt: 'การเลือกอลูมิเนียมที่เหมาะสมจะช่วยให้บ้านของคุณดูสวยงามและทนทานยิ่งขึ้น มาดูเคล็ดลับกันว่าควรเลือกอย่างไร...',
            category: 'คู่มือซื้อสินค้า',
            readTime: '5 นาที',
            image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&h=400&fit=crop',
            date: '15 ม.ค. 2568',
            views: '2.5K',
            featured: true
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  const handlePostClick = (postId) => {
    navigate(`/blog/${postId}`);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Format views
  const formatViews = (views) => {
    if (!views) return '0';
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  return (
    <section id="blog" className="py-8 sm:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 sm:mb-10 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 rounded-full mb-3">
              <BookOpen className="w-3.5 h-3.5 text-purple-600" />
              <span className="text-xs font-medium text-purple-700">บทความและแนะนำ</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              บทความ<span className="text-[#1B5E20]">และเคล็ดลับ</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              ความรู้และเทคนิคที่มีประโยชน์สำหรับคุณ
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onClick={() => navigate('/contact')}
            className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 border-2 border-[#1B5E20] text-[#1B5E20] rounded-full font-medium hover:bg-[#1B5E20] hover:text-white transition-all duration-300 text-sm sm:text-base"
          >
            ดูทั้งหมด
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">กำลังโหลดบทความ...</p>
          </div>
        ) : (
          <>
            {/* Featured Post (First Post) */}
            {blogPosts[0] && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-6 sm:mb-8"
              >
                <div
                  onClick={() => handlePostClick(blogPosts[0].id)}
                  className="group bg-gradient-to-r from-green-50 to-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    {/* Image */}
                    <div className="relative h-64 sm:h-80 md:h-auto overflow-hidden">
                      <img
                        src={blogPosts[0].image_url || blogPosts[0].image || 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&h=400&fit=crop'}
                        alt={blogPosts[0].title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {blogPosts[0].featured && (
                        <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                          <span className="px-2 sm:px-3 py-1 bg-[#1B5E20] text-white text-xs font-semibold rounded-full">
                            บทความเด่น
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-6 md:p-8 flex flex-col justify-center">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-3 sm:mb-4">
                        {blogPosts[0].category && (
                          <span className="px-2 sm:px-3 py-1 bg-green-100 text-[#1B5E20] text-xs font-medium rounded-full">
                            {blogPosts[0].category}
                          </span>
                        )}
                        {blogPosts[0].read_time && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>{blogPosts[0].read_time}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1 text-xs sm:text-sm text-gray-500">
                          <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>{formatViews(blogPosts[0].views)} views</span>
                        </div>
                      </div>

                      <h3 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 group-hover:text-[#1B5E20] transition-colors">
                        {blogPosts[0].title}
                      </h3>

                      <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed line-clamp-3 sm:line-clamp-none">
                        {blogPosts[0].excerpt}
                      </p>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                        <span className="text-xs sm:text-sm text-gray-500">
                          {formatDate(blogPosts[0].created_at) || blogPosts[0].date}
                        </span>
                        <button className="flex items-center gap-2 text-[#1B5E20] font-medium text-sm sm:text-base group-hover:gap-3 transition-all">
                          อ่านต่อ
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Other Posts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {blogPosts.slice(1).map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => handlePostClick(post.id)}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
            >
                {/* Image */}
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <img
                    src={post.image_url || post.image || 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&h=400&fit=crop'}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {post.featured && (
                    <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                      <span className="px-2 py-1 bg-[#1B5E20] text-white text-xs font-semibold rounded-full">
                        เด่น
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    {post.category && (
                      <span className="px-2 py-1 bg-green-50 text-[#1B5E20] text-xs font-medium rounded">
                        {post.category}
                      </span>
                    )}
                    {post.read_time && (
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{post.read_time}</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#1B5E20] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{formatDate(post.created_at) || post.date}</span>
                    <span>{formatViews(post.views)} views</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Blog;

