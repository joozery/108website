import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Phone, 
  MessageCircle, 
  CheckCircle2,
  Shield,
  Truck,
  Award,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { productsAPI } from '@/services/api';
import { toast } from '@/components/ui/use-toast';

// Fallback product data if API fails
const fallbackProduct = {
  id: 'fallback',
  name: 'สินค้า',
  category: 'สินค้า',
  price: 0,
  originalPrice: 0,
  discount: 0,
  rating: 0,
  reviews: 0,
  description: 'กำลังโหลดข้อมูลสินค้า...',
  features: [],
  specifications: {},
  images: ['https://via.placeholder.com/800'],
  stock: 'ไม่มีสินค้า',
  badge: null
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

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      // Decode URL-encoded productId (slug)
      const decodedSlug = decodeURIComponent(productId);
      const response = await productsAPI.getById(decodedSlug);
      
      if (response.success && response.data) {
        // Transform API data to match component structure
        const apiProduct = response.data;
        const transformedProduct = {
          id: apiProduct.id,
          name: apiProduct.name || '',
          category: apiProduct.category || '',
          price: apiProduct.price || 0,
          originalPrice: apiProduct.original_price || apiProduct.price || 0,
          discount: apiProduct.discount || 0,
          rating: apiProduct.rating || 0,
          reviews: apiProduct.reviews || 0,
          description: apiProduct.description || '',
          features: Array.isArray(apiProduct.features) ? apiProduct.features : [],
          specifications: apiProduct.specifications || {},
          images: Array.isArray(apiProduct.images) && apiProduct.images.length > 0 
            ? apiProduct.images 
            : apiProduct.image_url 
              ? [apiProduct.image_url] 
              : ['https://via.placeholder.com/800'],
          stock: apiProduct.status === 'active' ? 'มีสินค้า' : 'ไม่มีสินค้า',
          badge: apiProduct.badge || (apiProduct.discount > 0 ? 'โปรโมชั่น' : apiProduct.rating >= 4.5 ? 'สินค้ายอดนิยม' : null)
        };
        setProduct(transformedProduct);
      } else {
        setError('ไม่พบข้อมูลสินค้า');
        setProduct(fallbackProduct);
      }
    } catch (err) {
      console.error('Error fetching product:', err);
      setError(err.message || 'ไม่สามารถโหลดข้อมูลสินค้าได้');
      setProduct(fallbackProduct);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: err.message || 'ไม่สามารถโหลดข้อมูลสินค้าได้',
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePrevImage = () => {
    if (!product || !product.images) return;
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleNextImage = () => {
    if (!product || !product.images) return;
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const handleCallClick = () => {
    window.location.href = 'tel:029067100';
  };

  const handleLineClick = () => {
    window.open('https://line.me/ti/p/~108alunet', '_blank');
  };

  // Loading state
  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#1B5E20] animate-spin mx-auto mb-4" />
          <p className="text-gray-600">กำลังโหลดข้อมูลสินค้า...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !product) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'ไม่พบข้อมูลสินค้า'}</p>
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

  // Ensure we have at least one image
  const displayImages = product && product.images && product.images.length > 0 
    ? product.images 
    : product && product.image_url 
      ? [product.image_url] 
      : ['https://via.placeholder.com/800'];

  if (!product) {
    return null;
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
        <title>{product.name} - 108 Alu-Net | {product.category}</title>
        <meta name="description" content={product.description} />
        <meta name="keywords" content={`${product.name}, ${product.category}, 108 Alu-Net, อลูมิเนียม, ตาข่าย`} />
      </Helmet>

      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-[#1B5E20] transition-colors">หน้าแรก</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">{product.category}</span>
            <span className="text-gray-400">/</span>
            <span className="text-[#1B5E20] font-medium">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-[#1B5E20] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับ</span>
          </button>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Images Gallery */}
            <div>
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-square mb-4 group cursor-pointer"
                   onClick={() => displayImages.length > 0 && setIsImageModalOpen(true)}>
                <img
                  src={displayImages[currentImageIndex] || displayImages[0]}
                  alt={`${product.name} - รูปที่ ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800';
                  }}
                />
                
                {/* Navigation Arrows */}
                {displayImages.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-800" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-800" />
                    </button>
                  </>
                )}

                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-[#1B5E20] text-white text-sm font-semibold rounded-full shadow-lg">
                      {product.badge}
                    </span>
                  </div>
                )}

                {product.discount > 0 && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-2 bg-red-500 text-white text-sm font-bold rounded-full shadow-lg">
                      -{product.discount}%
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {displayImages.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {displayImages.map((image, index) => (
                    <div
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative rounded-lg overflow-hidden bg-gray-100 aspect-square cursor-pointer border-2 transition-all ${
                        currentImageIndex === index ? 'border-[#1B5E20] scale-95' : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <img 
                        src={image} 
                        alt={`Thumbnail ${index + 1}`} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/200';
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{product.name}</h1>
              
              {/* Stock Status */}
              <div className="flex items-center gap-3 mb-6">
                <span className={`text-sm px-4 py-2 rounded-full font-medium ${product.stock === 'มีสินค้า' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {product.stock}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

              {/* CTA Buttons */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <Button
                  onClick={handleCallClick}
                  className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white hover:from-[#2E7D32] hover:to-[#1B5E20] py-6 text-base font-semibold rounded-xl"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  โทรสอบถาม
                </Button>
                <Button
                  onClick={handleLineClick}
                  variant="outline"
                  className="border-2 border-[#1B5E20] text-[#1B5E20] hover:bg-[#1B5E20] hover:text-white py-6 text-base font-semibold rounded-xl"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  แชท LINE
                </Button>
              </div>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 border border-green-100 mb-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#1B5E20]" />
                    คุณสมบัติเด่น
                  </h3>
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-[#1B5E20] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Shield className="w-8 h-8 text-[#1B5E20] mx-auto mb-2" />
                  <p className="text-xs font-semibold text-gray-900">รับประกัน</p>
                  <p className="text-xs text-gray-600">{product.specifications?.['การรับประกัน'] || 'ตามเงื่อนไข'}</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Truck className="w-8 h-8 text-[#1B5E20] mx-auto mb-2" />
                  <p className="text-xs font-semibold text-gray-900">ติดตั้งฟรี</p>
                  <p className="text-xs text-gray-600">กทม.และปริมณฑล</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Award className="w-8 h-8 text-[#1B5E20] mx-auto mb-2" />
                  <p className="text-xs font-semibold text-gray-900">คุณภาพ</p>
                  <p className="text-xs text-gray-600">มาตรฐานสูง</p>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">ข้อมูลจำเพาะ</h2>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                      <span className="text-sm font-semibold text-gray-700">{key}</span>
                      <span className="text-sm text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {isImageModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setIsImageModalOpen(false)}>
          <button
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"
            onClick={() => setIsImageModalOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
          
          <img
            src={displayImages[currentImageIndex] || displayImages[0]}
            alt={product.name}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/800';
            }}
          />

          <button
            onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default ProductDetail;
