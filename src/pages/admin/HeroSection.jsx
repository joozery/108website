import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Image as ImageIcon,
  Link as LinkIcon,
  ArrowUp,
  ArrowDown,
  Save,
  X,
  Upload,
  Search,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast';
import { heroAPI, uploadAPI } from '@/services/api';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  // Hero slides from API
  const [slides, setSlides] = useState([
    {
      id: 1,
      image: 'https://horizons-cdn.hostinger.com/8a9e0fa3-4410-4ec3-8807-384461b35677/hero-banner-1.jpg',
      title: 'ผลิตภัณฑ์อลูมิเนียมคุณภาพสูง',
      subtitle: 'หลากหลายรูปแบบ ตอบโจทย์ทุกการใช้งาน ทนทาน สวยงาม',
      link: '/#services',
      type: 'internal',
      order: 1,
      status: 'active'
    },
    {
      id: 2,
      image: 'https://horizons-cdn.hostinger.com/8a9e0fa3-4410-4ec3-8807-384461b35677/hero-banner-2.jpg',
      title: 'ตาข่ายกันยุง กันแมลง',
      subtitle: 'ปกป้องบ้านคุณจากยุงและแมลงร้าย ด้วยตาข่ายคุณภาพดี',
      link: '/#portfolio',
      type: 'internal',
      order: 2,
      status: 'active'
    },
    {
      id: 3,
      image: 'https://horizons-cdn.hostinger.com/8a9e0fa3-4410-4ec3-8807-384461b35677/hero-banner-3.jpg',
      title: 'โปรโมชั่นพิเศษประจำเดือน',
      subtitle: 'ส่วนลดและข้อเสนอสุดคุ้ม ห้ามพลาด!',
      link: '/contact',
      type: 'internal',
      order: 3,
      status: 'active'
    },
    {
      id: 4,
      image: 'https://horizons-cdn.hostinger.com/8a9e0fa3-4410-4ec3-8807-384461b35677/hero-banner-4.jpg',
      title: 'บริการติดตั้งมืออาชีพ',
      subtitle: 'ทีมช่างผู้เชี่ยวชาญ ติดตั้งรวดเร็ว ได้มาตรฐาน',
      link: '/#about',
      type: 'internal',
      order: 4,
      status: 'inactive'
    },
    {
      id: 5,
      image: 'https://horizons-cdn.hostinger.com/8a9e0fa3-4410-4ec3-8807-384461b35677/hero-banner-5.jpg',
      title: 'ปรึกษาฟรี ออกแบบตามความต้องการ',
      subtitle: 'ให้เราช่วยสร้างสรรค์งานอลูมิเนียมที่ลงตัวสำหรับคุณ',
      link: '/contact',
      type: 'internal',
      order: 5,
      status: 'active'
    },
  ]);

  const [formData, setFormData] = useState({
    image_url: '',
    title: '',
    subtitle: '',
    button_link: '',
    button_text: 'ดูรายละเอียด',
    order_index: 0,
    status: 'active'
  });

  // Fetch hero sections from API
  useEffect(() => {
    const fetchHeroSections = async () => {
      try {
        setLoading(true);
        const response = await heroAPI.getAll();
        if (response.success && response.data) {
          // Map API data to component format
          const mappedSlides = response.data.map((section, index) => ({
            id: section.id,
            image: section.image_url || '',
            title: section.title || '',
            subtitle: section.subtitle || '',
            link: section.button_link || '',
            button_text: section.button_text || 'ดูรายละเอียด',
            type: section.button_link?.startsWith('http') ? 'external' : 'internal',
            order: section.order_index || index + 1,
            status: section.status || 'active'
          }));
          setSlides(mappedSlides);
        }
      } catch (error) {
        console.error('Error fetching hero sections:', error);
        toast({
          title: "เกิดข้อผิดพลาด",
          description: "ไม่สามารถโหลดข้อมูล Hero Section ได้",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchHeroSections();
  }, []);

  const filteredSlides = slides.filter(slide => 
    slide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    slide.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle image upload
  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      console.log('No file selected');
      return;
    }

    console.log('File selected:', file.name, file.type, file.size);

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "ไฟล์ไม่ถูกต้อง",
        description: "กรุณาเลือกไฟล์รูปภาพเท่านั้น (JPG, PNG, GIF)",
        variant: "destructive"
      });
      event.target.value = '';
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "ไฟล์ใหญ่เกินไป",
        description: "กรุณาเลือกไฟล์ที่มีขนาดไม่เกิน 10MB",
        variant: "destructive"
      });
      event.target.value = '';
      return;
    }

    try {
      setUploading(true);
      console.log('Uploading file to Cloudinary...');
      const response = await uploadAPI.uploadImage(file);
      console.log('Upload response:', response);
      
      if (response.success && response.data) {
        setFormData({ ...formData, image_url: response.data.url });
        toast({
          title: "อัพโหลดสำเร็จ",
          description: "อัพโหลดรูปภาพเรียบร้อยแล้ว",
        });
      } else {
        throw new Error('Upload failed: No data returned');
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "อัพโหลดไม่สำเร็จ",
        description: error.message || "เกิดข้อผิดพลาดในการอัพโหลด กรุณาลองใหม่อีกครั้ง",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
      // Reset file input
      if (event.target) {
        event.target.value = '';
      }
    }
  };

  const handleAddNew = () => {
    setEditingSlide(null);
    setFormData({
      image_url: '',
      title: '',
      subtitle: '',
      button_link: '',
      button_text: 'ดูรายละเอียด',
      order_index: slides.length + 1,
      status: 'active'
    });
    setIsModalOpen(true);
  };

  const handleEdit = (slide) => {
    setEditingSlide(slide);
    setFormData({
      image_url: slide.image || '',
      title: slide.title || '',
      subtitle: slide.subtitle || '',
      button_link: slide.link || '',
      button_text: slide.button_text || 'ดูรายละเอียด',
      order_index: slide.order || slide.order_index || 0,
      status: slide.status || 'active'
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.image_url || !formData.title || !formData.subtitle) {
      toast({
        title: "กรุณากรอกข้อมูลให้ครบ",
        description: "กรุณากรอกรูปภาพ, หัวข้อ และคำอธิบาย",
        variant: "destructive"
      });
      return;
    }

    try {
      setLoading(true);
      const apiData = {
        title: formData.title,
        subtitle: formData.subtitle,
        image_url: formData.image_url,
        button_link: formData.button_link,
        button_text: formData.button_text || 'ดูรายละเอียด',
        order_index: formData.order_index || (editingSlide ? editingSlide.order : slides.length + 1),
        status: formData.status
      };

      if (editingSlide) {
        // Update existing
        const response = await heroAPI.update(editingSlide.id, apiData);
        if (response.success) {
          // Update local state
          setSlides(slides.map(slide => 
            slide.id === editingSlide.id 
              ? { 
                  ...slide, 
                  image: response.data.image_url,
                  title: response.data.title,
                  subtitle: response.data.subtitle,
                  link: response.data.button_link,
                  button_text: response.data.button_text,
                  order: response.data.order_index,
                  status: response.data.status
                }
              : slide
          ));
          toast({
            title: "อัพเดทสำเร็จ",
            description: "อัพเดทสไลด์เรียบร้อยแล้ว",
          });
        }
      } else {
        // Add new
        const response = await heroAPI.create(apiData);
        if (response.success) {
          const newSlide = {
            id: response.data.id,
            image: response.data.image_url,
            title: response.data.title,
            subtitle: response.data.subtitle,
            link: response.data.button_link,
            button_text: response.data.button_text,
            type: response.data.button_link?.startsWith('http') ? 'external' : 'internal',
            order: response.data.order_index,
            status: response.data.status
          };
          setSlides([...slides, newSlide]);
          toast({
            title: "เพิ่มสำเร็จ",
            description: "เพิ่มสไลด์ใหม่เรียบร้อยแล้ว",
          });
        }
      }
      setIsModalOpen(false);
      setFormData({
        image_url: '',
        title: '',
        subtitle: '',
        button_link: '',
        button_text: 'ดูรายละเอียด',
        order_index: 0,
        status: 'active'
      });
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

  const handleDelete = async (id) => {
    if (!window.confirm('คุณต้องการลบสไลด์นี้หรือไม่?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await heroAPI.delete(id);
      if (response.success) {
        setSlides(slides.filter(slide => slide.id !== id));
        toast({
          title: "ลบสำเร็จ",
          description: "ลบสไลด์เรียบร้อยแล้ว",
        });
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: error.message || "ไม่สามารถลบข้อมูลได้",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMoveUp = async (index) => {
    if (index > 0) {
      const slide = slides[index];
      const prevSlide = slides[index - 1];
      
      try {
        setLoading(true);
        // Update order_index in API
        await Promise.all([
          heroAPI.update(slide.id, { order_index: prevSlide.order }),
          heroAPI.update(prevSlide.id, { order_index: slide.order })
        ]);
        
        // Update local state
        const newSlides = [...slides];
        [newSlides[index], newSlides[index - 1]] = [newSlides[index - 1], newSlides[index]];
        setSlides(newSlides);
      } catch (error) {
        console.error('Move error:', error);
        toast({
          title: "เกิดข้อผิดพลาด",
          description: "ไม่สามารถเปลี่ยนลำดับได้",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleMoveDown = async (index) => {
    if (index < slides.length - 1) {
      const slide = slides[index];
      const nextSlide = slides[index + 1];
      
      try {
        setLoading(true);
        // Update order_index in API
        await Promise.all([
          heroAPI.update(slide.id, { order_index: nextSlide.order }),
          heroAPI.update(nextSlide.id, { order_index: slide.order })
        ]);
        
        // Update local state
        const newSlides = [...slides];
        [newSlides[index], newSlides[index + 1]] = [newSlides[index + 1], newSlides[index]];
        setSlides(newSlides);
      } catch (error) {
        console.error('Move error:', error);
        toast({
          title: "เกิดข้อผิดพลาด",
          description: "ไม่สามารถเปลี่ยนลำดับได้",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handlePreview = (index) => {
    setPreviewIndex(index);
    setIsPreviewOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">จัดการ Hero Section</h1>
          <p className="text-sm text-gray-600">จัดการสไลด์แบนเนอร์หลักของเว็บไซต์ (สูงสุด 5 สไลด์)</p>
        </div>
        <Button 
          onClick={handleAddNew}
          size="sm"
          className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20] shadow-lg hover:shadow-xl transition-all"
        >
          <Plus className="w-4 h-4 mr-2" />
          เพิ่มสไลด์ใหม่
        </Button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200/80">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="ค้นหาสไลด์..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 text-sm"
          />
        </div>
      </div>

      {/* Loading State */}
      {loading && slides.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Loader2 className="w-8 h-8 text-gray-400 mx-auto mb-3 animate-spin" />
          <p className="text-gray-500 text-sm">กำลังโหลดข้อมูล...</p>
        </div>
      )}

      {/* Slides Grid */}
      {!loading && (
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredSlides.map((slide, index) => (
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200/80 overflow-hidden hover:shadow-lg transition-all duration-300 group"
          >
            {/* Image */}
            <div className="relative h-32 overflow-hidden bg-gray-100">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              {/* Status Badge */}
              <div className="absolute top-2 left-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  slide.status === 'active' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-500 text-white'
                }`}>
                  {slide.status === 'active' ? 'เปิด' : 'ปิด'}
                </span>
              </div>

              {/* Order Badge */}
              <div className="absolute top-2 right-2">
                <span className="px-2 py-0.5 bg-white/90 backdrop-blur-sm text-gray-900 rounded-full text-xs font-bold">
                  #{slide.order}
                </span>
              </div>

              {/* Action Buttons Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                <button
                  onClick={() => handlePreview(index)}
                  className="p-1.5 bg-white/90 hover:bg-white rounded-lg transition-colors"
                  title="ดูตัวอย่าง"
                >
                  <Eye className="w-4 h-4 text-gray-900" />
                </button>
                <button
                  onClick={() => handleEdit(slide)}
                  className="p-1.5 bg-white/90 hover:bg-white rounded-lg transition-colors"
                  title="แก้ไข"
                >
                  <Edit className="w-4 h-4 text-gray-900" />
                </button>
                <button
                  onClick={() => handleDelete(slide.id)}
                  className="p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                  title="ลบ"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="text-sm font-bold text-gray-900 mb-1.5 line-clamp-1">{slide.title}</h3>
              <p className="text-xs text-gray-600 mb-3 line-clamp-2">{slide.subtitle}</p>
              
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <LinkIcon className="w-3 h-3" />
                  <span className="capitalize">{slide.type}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleMoveUp(index)}
                    disabled={index === 0}
                    className="p-1 text-gray-500 hover:text-[#1B5E20] hover:bg-gray-100 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    title="เลื่อนขึ้น"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleMoveDown(index)}
                    disabled={index === slides.length - 1}
                    className="p-1 text-gray-500 hover:text-[#1B5E20] hover:bg-gray-100 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    title="เลื่อนลง"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      )}

      {/* Empty State */}
      {filteredSlides.length === 0 && (
        <div className="text-center py-8 bg-white rounded-xl border border-gray-200">
          <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">ไม่พบสไลด์ที่ตรงกับการค้นหา</p>
        </div>
      )}

      {/* Info Card */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <ImageIcon className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-1.5">คำแนะนำ</h3>
            <ul className="text-xs text-gray-700 space-y-0.5">
              <li>• Hero Section รองรับสูงสุด 5 สไลด์</li>
              <li>• สไลด์จะแสดงตามลำดับ (Order) ที่กำหนด</li>
              <li>• ใช้ปุ่มลูกศรเพื่อเปลี่ยนลำดับสไลด์</li>
              <li>• สไลด์ที่ปิดใช้งานจะไม่แสดงบนหน้าเว็บ</li>
              <li>• รูปภาพแนะนำขนาด 1920x1080 px</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Edit/Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setIsModalOpen(false)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between z-10">
              <h2 className="text-xl font-bold text-gray-900">
                {editingSlide ? 'แก้ไขสไลด์' : 'เพิ่มสไลด์ใหม่'}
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
                  รูปภาพ <span className="text-red-500">*</span>
                </label>
                
                {/* Upload Area */}
                <label 
                  htmlFor="hero-image-upload"
                  className="block cursor-pointer"
                >
                  <div className="flex items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#1B5E20] hover:bg-gray-50 transition-all duration-200 relative overflow-hidden">
                    {uploading ? (
                      <div className="flex flex-col items-center gap-2 z-10">
                        <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
                        <span className="text-sm font-medium text-gray-700">กำลังอัพโหลด...</span>
                        <span className="text-xs text-gray-500">กรุณารอสักครู่</span>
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
                            PNG, JPG, GIF หรือ WebP
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            ขนาดสูงสุด 10MB
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  <input
                    id="hero-image-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>

                {/* Show image URL if uploaded */}
                {formData.image_url && !uploading && (
                  <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-xs text-green-700">
                      <span className="font-medium">✓ อัพโหลดสำเร็จ:</span> รูปภาพพร้อมใช้งาน
                    </p>
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  หัวข้อ <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="เช่น: ผลิตภัณฑ์อลูมิเนียมคุณภาพสูง"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>

              {/* Subtitle */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  คำอธิบาย <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="เช่น: หลากหลายรูปแบบ ตอบโจทย์ทุกการใช้งาน"
                  value={formData.subtitle || ''}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>

              {/* Button Link */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  ลิงก์ปุ่ม
                </label>
                <Input
                  type="text"
                  placeholder="/#services หรือ https://example.com"
                  value={formData.button_link || ''}
                  onChange={(e) => setFormData({ ...formData, button_link: e.target.value })}
                  className="h-9 text-sm"
                />
              </div>

              {/* Button Text */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  ข้อความปุ่ม
                </label>
                <Input
                  type="text"
                  placeholder="เช่น: ดูรายละเอียด"
                  value={formData.button_text || ''}
                  onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                  className="h-9 text-sm"
                />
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

      {/* Preview Modal */}
      {isPreviewOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setIsPreviewOpen(false)}>
          <div className="max-w-4xl w-full relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsPreviewOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative h-[60vh] rounded-2xl overflow-hidden">
              <img
                src={filteredSlides[previewIndex]?.image}
                alt={filteredSlides[previewIndex]?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h2 className="text-3xl font-bold mb-2">{filteredSlides[previewIndex]?.title}</h2>
                <p className="text-lg text-white/90">{filteredSlides[previewIndex]?.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;

