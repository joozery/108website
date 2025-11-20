import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  MoreHorizontal,
  Filter,
  X,
  Save,
  Upload,
  Loader2,
  Trash,
  Image as ImageIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast';
import { productsAPI, uploadAPI } from '@/services/api';

const Products = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    category: '',
    description: '',
    price: '',
    original_price: '',
    discount: 0,
    rating: 0,
    reviews: 0,
    image_url: '',
    images: [],
    specifications: {},
    features: [],
    badge: '',
    status: 'active'
  });

  const categories = ['ทั้งหมด', 'หน้าต่าง', 'ประตู', 'ตาข่าย', 'อลูมิเนียม', 'อื่นๆ'];

  // Fetch products from API
  useEffect(() => {
    fetchProducts();
  }, [currentPage, selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {
        status: 'active',
        limit: 20,
        offset: (currentPage - 1) * 20
      };
      
      if (selectedCategory !== 'ทั้งหมด') {
        params.category = selectedCategory;
      }

      const response = await productsAPI.getAll(params);
      if (response.success && response.data) {
        setProducts(response.data);
        // Calculate total pages (assuming 20 items per page)
        setTotalPages(Math.ceil(response.data.length / 20) || 1);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถโหลดข้อมูลสินค้าได้",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      slug: '',
      category: '',
      description: '',
      price: '',
      original_price: '',
      discount: 0,
      rating: 0,
      reviews: 0,
      image_url: '',
      images: [],
      specifications: {},
      features: [],
      badge: '',
      status: 'active'
    });
    setIsModalOpen(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      slug: product.slug || '',
      category: product.category || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      original_price: product.original_price?.toString() || '',
      discount: product.discount || 0,
      rating: product.rating || 0,
      reviews: product.reviews || 0,
      image_url: product.image_url || (Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : ''),
      images: Array.isArray(product.images) ? product.images : [],
      specifications: product.specifications || {},
      features: Array.isArray(product.features) ? product.features : [],
      badge: product.badge || '',
      status: product.status || 'active'
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('คุณต้องการลบสินค้านี้หรือไม่?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await productsAPI.delete(id);
      if (response.success) {
        setProducts(products.filter(p => p.id !== id));
        toast({
          title: "ลบสำเร็จ",
          description: "ลบสินค้าเรียบร้อยแล้ว",
        });
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: error.message || "ไม่สามารถลบสินค้าได้",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleView = (product) => {
    navigate(`/product/${product.slug || product.id}`);
  };

  const handleImageUpload = async (event, isMultiple = false) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!file.type.startsWith('image/')) {
      toast({
        title: "ไฟล์ไม่ถูกต้อง",
        description: "กรุณาเลือกไฟล์รูปภาพเท่านั้น",
        variant: "destructive"
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "ไฟล์ใหญ่เกินไป",
        description: "กรุณาเลือกไฟล์ที่มีขนาดไม่เกิน 10MB",
        variant: "destructive"
      });
      return;
    }

    try {
      setUploading(true);
      const response = await uploadAPI.uploadImage(file);
      if (response.success && response.data) {
        if (isMultiple) {
          // Add to images array
          setFormData({ 
            ...formData, 
            images: [...formData.images, response.data.url]
          });
        } else {
          // Set as main image
          setFormData({ 
            ...formData, 
            image_url: response.data.url,
            images: formData.images.length === 0 ? [response.data.url] : [response.data.url, ...formData.images.filter(img => img !== formData.image_url)]
          });
        }
        toast({
          title: "อัพโหลดสำเร็จ",
          description: "อัพโหลดรูปภาพเรียบร้อยแล้ว",
        });
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "อัพโหลดไม่สำเร็จ",
        description: error.message || "เกิดข้อผิดพลาดในการอัพโหลด",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      images: newImages,
      image_url: index === 0 && newImages.length > 0 ? newImages[0] : formData.image_url
    });
  };

  const handleAddFeature = () => {
    setFormData({
      ...formData,
      features: [...formData.features, '']
    });
  };

  const handleUpdateFeature = (index, value) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({
      ...formData,
      features: newFeatures
    });
  };

  const handleRemoveFeature = (index) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index)
    });
  };

  const handleAddSpecification = () => {
    setFormData({
      ...formData,
      specifications: { ...formData.specifications, '': '' }
    });
  };

  const handleUpdateSpecification = (oldKey, newKey, value) => {
    const newSpecs = { ...formData.specifications };
    if (oldKey !== newKey) {
      delete newSpecs[oldKey];
    }
    newSpecs[newKey] = value;
    setFormData({
      ...formData,
      specifications: newSpecs
    });
  };

  const handleRemoveSpecification = (key) => {
    const newSpecs = { ...formData.specifications };
    delete newSpecs[key];
    setFormData({
      ...formData,
      specifications: newSpecs
    });
  };

  const handleSave = async () => {
    if (!formData.name || !formData.category) {
      toast({
        title: "กรุณากรอกข้อมูลให้ครบ",
        description: "กรุณากรอกชื่อสินค้าและหมวดหมู่",
        variant: "destructive"
      });
      return;
    }

    // Generate slug from name if not provided
    let slug = formData.slug?.trim() || formData.name.toLowerCase()
      .replace(/[^a-z0-9ก-๙]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    // Ensure slug is not empty
    if (!slug || slug.length === 0) {
      slug = `product-${Date.now()}`;
    }
    
    // If editing, keep original slug if unchanged
    if (editingProduct && editingProduct.slug === slug) {
      // Slug hasn't changed, keep original
      slug = editingProduct.slug;
    } else if (!editingProduct) {
      // For new products, append random string to make it unique
      const randomStr = Math.random().toString(36).substring(2, 8);
      slug = `${slug}-${randomStr}`;
    }

    try {
      setLoading(true);
      const apiData = {
        name: formData.name.trim(),
        slug: slug,
        category: formData.category,
        description: formData.description,
        price: parseFloat(formData.price) || 0,
        original_price: parseFloat(formData.original_price) || 0,
        discount: parseInt(formData.discount) || 0,
        rating: parseFloat(formData.rating) || 0,
        reviews: parseInt(formData.reviews) || 0,
        image_url: formData.image_url,
        images: formData.images.filter(f => f && f.trim() !== ''),
        specifications: Object.fromEntries(
          Object.entries(formData.specifications).filter(([k, v]) => k && k.trim() !== '' && v && v.trim() !== '')
        ),
        features: formData.features.filter(f => f && f.trim() !== ''),
        badge: formData.badge || null,
        status: formData.status
      };

      if (editingProduct) {
        const response = await productsAPI.update(editingProduct.id, apiData);
        if (response.success) {
          await fetchProducts();
          toast({
            title: "อัพเดทสำเร็จ",
            description: "อัพเดทสินค้าเรียบร้อยแล้ว",
          });
          setIsModalOpen(false);
        }
      } else {
        const response = await productsAPI.create(apiData);
        if (response.success) {
          await fetchProducts();
          toast({
            title: "เพิ่มสำเร็จ",
            description: "เพิ่มสินค้าใหม่เรียบร้อยแล้ว",
          });
          setIsModalOpen(false);
        }
      }
    } catch (error) {
      console.error('Save error:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: error.message || "ไม่สามารถบันทึกข้อมูลได้",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ทั้งหมด' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Format price for display
  const formatPrice = (price) => {
    if (!price) return '0';
    return parseFloat(price).toLocaleString('th-TH');
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">จัดการสินค้า</h1>
          <p className="text-sm text-gray-600">จัดการข้อมูลสินค้าทั้งหมดในระบบ</p>
        </div>
        <Button 
          onClick={handleAddNew}
          size="sm" 
          className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20] shadow-lg hover:shadow-xl transition-all"
        >
          <Plus className="w-4 h-4 mr-2" />
          เพิ่มสินค้าใหม่
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200/80">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="ค้นหาสินค้า..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 text-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20]"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && products.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200/80 p-12 text-center">
          <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin mx-auto mb-3" />
          <p className="text-gray-600">กำลังโหลดข้อมูลสินค้า...</p>
        </div>
      )}

      {/* Products Table */}
      {!loading && (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  สินค้า
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  หมวดหมู่
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  ราคา
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  สถานะ
                </th>
                <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">
                  จัดการ
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-4 py-12 text-center text-gray-500">
                    ไม่พบข้อมูลสินค้า
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image_url || (Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : 'https://via.placeholder.com/100')}
                          alt={product.name}
                          className="w-10 h-10 rounded-lg object-cover border border-gray-200 shadow-sm"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/100';
                          }}
                        />
                        <span className="font-semibold text-sm text-gray-900">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium">{product.category || '-'}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="font-bold text-base text-[#1B5E20]">฿{formatPrice(product.price)}</span>
                      {product.original_price && product.original_price > product.price && (
                        <span className="text-xs text-gray-400 line-through ml-2">฿{formatPrice(product.original_price)}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        product.status === 'active' 
                          ? 'bg-green-100 text-green-700 border border-green-200' 
                          : 'bg-red-100 text-red-700 border border-red-200'
                      }`}>
                        {product.status === 'active' ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleView(product)}
                          className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:scale-110"
                          title="ดูรายละเอียด"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-1.5 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 hover:scale-110"
                          title="แก้ไข"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110"
                          title="ลบ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
          <p className="text-xs text-gray-600">
            แสดง <span className="font-medium">{filteredProducts.length}</span> จาก <span className="font-medium">{products.length}</span> รายการ
          </p>
          <div className="flex gap-1.5">
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-xs"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              ก่อนหน้า
            </Button>
            <Button variant="outline" size="sm" className="h-8 text-xs bg-[#1B5E20] text-white border-[#1B5E20]">
              {currentPage}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-xs"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage >= totalPages}
            >
              ถัดไป
            </Button>
          </div>
        </div>
      </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setIsModalOpen(false)}>
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between z-10">
              <h2 className="text-xl font-bold text-gray-900">
                {editingProduct ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  รูปภาพสินค้า <span className="text-red-500">*</span>
                </label>
                <label 
                  htmlFor="product-image-upload"
                  className="block cursor-pointer"
                >
                  <div className="flex items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#1B5E20] hover:bg-gray-50 transition-all duration-200 relative overflow-hidden">
                    {uploading ? (
                      <div className="flex flex-col items-center gap-2 z-10">
                        <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
                        <span className="text-sm font-medium text-gray-700">กำลังอัพโหลด...</span>
                      </div>
                    ) : formData.image_url ? (
                      <div className="relative w-full h-full group">
                        <img 
                          src={formData.image_url} 
                          alt="Preview" 
                          className="w-full h-full object-cover" 
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="text-white text-center">
                            <Upload className="w-6 h-6 mx-auto mb-2" />
                            <span className="text-sm font-medium">คลิกเพื่อเปลี่ยนรูป</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-[#1B5E20]/10 rounded-full flex items-center justify-center">
                          <Upload className="w-8 h-8 text-[#1B5E20]" />
                        </div>
                        <div className="text-center">
                          <span className="text-sm font-semibold text-[#1B5E20] block mb-1">
                            คลิกเพื่ออัพโหลดรูปภาพ
                          </span>
                          <p className="text-xs text-gray-500">
                            PNG, JPG, GIF หรือ WebP สูงสุด 10MB
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  <input
                    id="product-image-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
                    onChange={(e) => handleImageUpload(e, false)}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  ชื่อสินค้า <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="เช่น: หน้าต่างอลูมิเนียม"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  URL Slug (อัตโนมัติ)
                </label>
                <Input
                  type="text"
                  placeholder="จะสร้างอัตโนมัติจากชื่อสินค้า"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  หมวดหมู่ <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20]"
                >
                  <option value="">เลือกหมวดหมู่</option>
                  {categories.filter(cat => cat !== 'ทั้งหมด').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  คำอธิบาย
                </label>
                <textarea
                  placeholder="อธิบายรายละเอียดสินค้า..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20] min-h-[80px]"
                  rows="3"
                />
              </div>

              {/* Price */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    ราคา (฿) <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="h-9 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    ราคาเดิม (฿)
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.original_price}
                    onChange={(e) => setFormData({ ...formData, original_price: e.target.value })}
                    className="h-9 text-sm"
                  />
                </div>
              </div>

              {/* Discount */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  ส่วนลด (%)
                </label>
                <Input
                  type="number"
                  placeholder="0"
                  value={formData.discount}
                  onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                  className="h-9 text-sm"
                  min="0"
                  max="100"
                />
              </div>

              {/* Rating & Reviews */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    คะแนน (0-5)
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                    className="h-9 text-sm"
                    min="0"
                    max="5"
                    step="0.1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    จำนวนรีวิว
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.reviews}
                    onChange={(e) => setFormData({ ...formData, reviews: e.target.value })}
                    className="h-9 text-sm"
                    min="0"
                  />
                </div>
              </div>

              {/* Additional Images */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  รูปภาพเพิ่มเติม
                </label>
                <label 
                  htmlFor="product-images-upload"
                  className="block cursor-pointer"
                >
                  <div className="flex items-center justify-center w-full h-24 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#1B5E20] hover:bg-gray-50 transition-all duration-200">
                    {uploading ? (
                      <div className="flex flex-col items-center gap-2">
                        <Loader2 className="w-6 h-6 text-[#1B5E20] animate-spin" />
                        <span className="text-xs text-gray-700">กำลังอัพโหลด...</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1">
                        <ImageIcon className="w-5 h-5 text-[#1B5E20]" />
                        <span className="text-xs font-medium text-[#1B5E20]">คลิกเพื่อเพิ่มรูปภาพ</span>
                      </div>
                    )}
                  </div>
                  <input
                    id="product-images-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
                    onChange={(e) => handleImageUpload(e, true)}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
                {formData.images.length > 0 && (
                  <div className="mt-3 grid grid-cols-4 gap-2">
                    {formData.images.map((img, index) => (
                      <div key={index} className="relative group">
                        <img 
                          src={img} 
                          alt={`Image ${index + 1}`}
                          className="w-full h-20 object-cover rounded-lg border border-gray-200"
                        />
                        <button
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Features */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-gray-700">
                    คุณสมบัติเด่น
                  </label>
                  <Button
                    type="button"
                    onClick={handleAddFeature}
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    เพิ่ม
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.features.map((feature, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        type="text"
                        placeholder="เช่น: วัสดุคุณภาพสูง"
                        value={feature}
                        onChange={(e) => handleUpdateFeature(index, e.target.value)}
                        className="h-9 text-sm flex-1"
                      />
                      <button
                        onClick={() => handleRemoveFeature(index)}
                        className="px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {formData.features.length === 0 && (
                    <p className="text-xs text-gray-500 text-center py-2">ยังไม่มีคุณสมบัติ</p>
                  )}
                </div>
              </div>

              {/* Specifications */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-gray-700">
                    ข้อมูลจำเพาะ
                  </label>
                  <Button
                    type="button"
                    onClick={handleAddSpecification}
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    เพิ่ม
                  </Button>
                </div>
                <div className="space-y-2">
                  {Object.entries(formData.specifications).map(([key, value], index) => (
                    <div key={index} className="grid grid-cols-[1fr,1fr,auto] gap-2">
                      <Input
                        type="text"
                        placeholder="ชื่อ (เช่น: วัสดุ)"
                        value={key}
                        onChange={(e) => handleUpdateSpecification(key, e.target.value, value)}
                        className="h-9 text-sm"
                      />
                      <Input
                        type="text"
                        placeholder="ค่า (เช่น: อลูมิเนียม)"
                        value={value}
                        onChange={(e) => handleUpdateSpecification(key, key, e.target.value)}
                        className="h-9 text-sm"
                      />
                      <button
                        onClick={() => handleRemoveSpecification(key)}
                        className="px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {Object.keys(formData.specifications).length === 0 && (
                    <p className="text-xs text-gray-500 text-center py-2">ยังไม่มีข้อมูลจำเพาะ</p>
                  )}
                </div>
              </div>

              {/* Badge */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  ป้ายสินค้า (Badge)
                </label>
                <select
                  value={formData.badge}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20]"
                >
                  <option value="">ไม่มีป้าย</option>
                  <option value="สินค้ายอดนิยม">สินค้ายอดนิยม</option>
                  <option value="แนะนำ">แนะนำ</option>
                  <option value="โปรโมชั่น">โปรโมชั่น</option>
                  <option value="ใหม่">ใหม่</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">เลือกป้ายที่จะแสดงบนรูปภาพสินค้า</p>
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  สถานะ
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20]"
                >
                  <option value="active">เปิดใช้งาน</option>
                  <option value="inactive">ปิดใช้งาน</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-3 border-t border-gray-200">
                <Button
                  onClick={() => setIsModalOpen(false)}
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  ยกเลิก
                </Button>
                <Button
                  onClick={handleSave}
                  size="sm"
                  className="flex-1 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20]"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                      กำลังบันทึก...
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5 mr-1.5" />
                      บันทึก
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;

