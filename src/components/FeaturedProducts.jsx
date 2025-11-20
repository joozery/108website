
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Eye, TrendingUp, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { productsAPI } from '@/services/api';

// Fallback products if API fails
const fallbackProducts = [
  {
    id: 1,
    slug: 'sliding-door',
    name: 'บานเลื่อนอลูมิเนียม Premium',
    category: 'ประตู-หน้าต่าง',
    price: '12,500',
    rating: 4.9,
    reviews: 127,
    image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=500&h=400&fit=crop',
    badge: 'ขายดี',
    features: ['กันน้ำ 100%', 'ทนทาน', 'รับประกัน 5 ปี']
  }
];

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll({ 
        status: 'active', 
        limit: 4,
        offset: 0 
      });
      
      if (response.success && response.data && response.data.length > 0) {
        // Transform API data to match component structure
        const formattedProducts = response.data.map(product => ({
          id: product.id,
          slug: product.slug || product.id.toString(),
          name: product.name || '',
          category: product.category || '',
          price: product.price ? product.price.toLocaleString('th-TH') : '0',
          rating: product.rating || 0,
          reviews: product.reviews || 0,
          image: product.image_url || (Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : 'https://via.placeholder.com/500'),
          badge: product.badge || null,
          features: Array.isArray(product.features) ? product.features : []
        }));
        setProducts(formattedProducts);
      } else {
        // Use fallback if no products
        setProducts(fallbackProducts);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      // Use fallback on error
      setProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (productSlug) => {
    navigate(`/product/${productSlug}`);
  };

  // Format price for display
  const formatPrice = (price) => {
    if (typeof price === 'number') {
      return price.toLocaleString('th-TH');
    }
    return price;
  };

  return (
    <section id="featured-products" className="py-8 sm:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-full mb-3">
              <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-xs font-medium text-amber-700">สินค้ายอดนิยม</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">
              สินค้า<span className="text-[#1B5E20]">แนะนำ</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
              สินค้าคุณภาพสูงที่ลูกค้าของเราเลือกซื้อมากที่สุด พร้อมรับประกันคุณภาพ
            </p>
          </motion.div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
          </div>
        )}

        {/* Products Grid */}
        {!loading && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer"
              onClick={() => handleProductClick(product.slug)}
            >
              {/* Image Container */}
              <div className="relative h-44 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/500';
                  }}
                />
                
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-[#1B5E20] text-white text-xs font-semibold rounded-full shadow-lg">
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Quick View Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleProductClick(product.slug); }}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1B5E20] hover:text-white transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4">
                {/* Category */}
                <span className="text-xs text-gray-500 uppercase tracking-wide">
                  {product.category}
                </span>

                {/* Product Name */}
                <h3 className="text-sm sm:text-base font-bold text-gray-900 mt-2 mb-2 line-clamp-2 group-hover:text-[#1B5E20] transition-colors">
                  {product.name}
                </h3>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-2 sm:mb-3">
                  {product.features.slice(0, 2).map((feature, idx) => (
                    <span key={idx} className="text-xs px-2 py-0.5 sm:py-1 bg-green-50 text-[#1B5E20] rounded">
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                    <span className="text-xs sm:text-sm font-semibold text-gray-900">{product.rating}</span>
                  </div>
                  <span className="text-xs text-gray-500">({product.reviews} รีวิว)</span>
                </div>

                {/* Price */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-gray-500">เริ่มต้น</span>
                    <p className="text-lg sm:text-xl font-bold text-[#1B5E20]">
                      ฿{formatPrice(product.price)}
                    </p>
                  </div>
                  <button className="w-full sm:w-auto px-3 sm:px-4 py-1.5 sm:py-2 bg-[#1B5E20] text-white text-xs sm:text-sm rounded-lg hover:bg-[#2E7D32] transition-colors">
                    สอบถาม
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        )}

        {/* Empty State */}
        {!loading && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">ยังไม่มีสินค้า</p>
          </div>
        )}

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-10"
        >
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white rounded-full font-medium hover:shadow-lg transition-all duration-300"
          >
            ดูสินค้าทั้งหมด
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

