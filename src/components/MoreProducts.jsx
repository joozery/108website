
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Grid, List, Search, SlidersHorizontal, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { productsAPI } from '@/services/api';

// Fallback products if API fails
const fallbackProducts = [
  {
    id: 1,
    slug: 'sliding-door',
    name: 'บานเลื่อนอลูมิเนียมสีขาว',
    category: 'บานเลื่อน',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=400&h=300&fit=crop'
  }
];

const categories = ['ทั้งหมด', 'บานเลื่อน', 'หน้าต่าง', 'ประตู', 'ตาข่าย', 'บานเกล็ด', 'อุปกรณ์เสริม'];

const MoreProducts = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allCategories, setAllCategories] = useState(categories);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll({ 
        status: 'active',
        limit: 100,
        offset: 0 
      });
      
      if (response.success && response.data) {
        // Transform API data to match component structure
        const formattedProducts = response.data.map(product => ({
          id: product.id,
          slug: product.slug || product.id.toString(),
          name: product.name || '',
          category: product.category || 'อื่นๆ',
          price: product.price || 0,
          image: product.image_url || (Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : 'https://via.placeholder.com/400')
        }));
        setProducts(formattedProducts);
        
        // Extract unique categories from products
        const uniqueCategories = ['ทั้งหมด', ...new Set(formattedProducts.map(p => p.category).filter(Boolean))];
        setAllCategories(uniqueCategories);
      } else {
        setProducts(fallbackProducts);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'ทั้งหมด' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Format price for display
  const formatPrice = (price) => {
    if (typeof price === 'number') {
      return price.toLocaleString('th-TH');
    }
    return price;
  };

  return (
    <section id="more-products" className="py-8 sm:py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">
              สินค้า<span className="text-[#1B5E20]">อื่นๆ</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
              สินค้าหลากหลายประเภท เลือกได้ตามความต้องการ
            </p>
          </motion.div>
        </div>

        {/* Filters & Controls */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 justify-between items-start lg:items-center">
            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
              <input
                type="text"
                placeholder="ค้นหาสินค้า..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent text-sm sm:text-base"
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 sm:gap-3 w-full lg:w-auto justify-end">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 sm:p-2.5 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#1B5E20] text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 sm:p-2.5 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#1B5E20] text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                <List className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base">
                <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">ตัวกรอง</span>
              </button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mt-4 sm:mt-6">
            {allCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#1B5E20] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
          </div>
        )}

        {/* Products Display */}
        {!loading && viewMode === 'grid' ? (
          // Grid View
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => navigate(`/product/${product.slug}`)}
              >
                <div className="relative h-40 overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400';
                    }}
                  />
                </div>
                <div className="p-4">
                  <span className="text-xs text-gray-500 uppercase">{product.category}</span>
                  <h3 className="text-base font-semibold text-gray-900 mt-1 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-[#1B5E20]">฿{formatPrice(product.price)}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.slug}`); }}
                      className="px-3 py-1.5 bg-[#1B5E20] text-white text-xs rounded-lg hover:bg-[#2E7D32] transition-colors"
                    >
                      สอบถาม
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          // List View
          <div className="space-y-3 sm:space-y-4">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => navigate(`/product/${product.slug}`)}
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-40 md:w-48 h-40 sm:h-48 overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400';
                      }}
                    />
                  </div>
                  <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-xs text-gray-500 uppercase">{product.category}</span>
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mt-1 mb-2">
                        {product.name}
                      </h3>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mt-3 sm:mt-4">
                      <span className="text-xl sm:text-2xl font-bold text-[#1B5E20]">฿{formatPrice(product.price)}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.slug}`); }}
                        className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 bg-[#1B5E20] text-white text-sm sm:text-base rounded-lg hover:bg-[#2E7D32] transition-colors"
                      >
                        สอบถามสินค้า
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">ไม่พบสินค้าที่ตรงกับการค้นหา</p>
          </div>
        )}

        {/* Load More Button - Can be implemented later with pagination */}
        {!loading && filteredProducts.length > 0 && filteredProducts.length >= 8 && (
          <div className="text-center mt-10">
            <button 
              onClick={() => navigate('/contact')}
              className="px-8 py-3 border-2 border-[#1B5E20] text-[#1B5E20] rounded-full font-medium hover:bg-[#1B5E20] hover:text-white transition-all duration-300"
            >
              ดูสินค้าเพิ่มเติม
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default MoreProducts;

