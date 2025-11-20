import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  Save,
  X,
  Upload,
  Loader2,
  Image as ImageIcon,
  Calendar,
  Percent,
  Tag,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast';
import { promotionsAPI, uploadAPI } from '@/services/api';
import { useNavigate } from 'react-router-dom';

const Promotions = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    full_description: '',
    image_url: '',
    discount_percent: 0,
    badge: '',
    start_date: '',
    end_date: '',
    terms: [],
    benefits: [],
    status: 'active'
  });

  const [newTerm, setNewTerm] = useState('');
  const [newBenefit, setNewBenefit] = useState('');

  // Fetch promotions from API
  useEffect(() => {
    fetchPromotions();
  }, []);

  const fetchPromotions = async () => {
    try {
      setLoading(true);
      const response = await promotionsAPI.getAll({ status: 'all' });
      if (response.success && response.data) {
        setPromotions(response.data);
      }
    } catch (error) {
      console.error('Error fetching promotions:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถโหลดข้อมูลโปรโมชั่นได้",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredPromotions = promotions.filter(promo => 
    promo.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    promo.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle image upload
  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "ไฟล์ไม่ถูกต้อง",
        description: "กรุณาอัพโหลดไฟล์รูปภาพเท่านั้น",
        variant: "destructive"
      });
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "ไฟล์ใหญ่เกินไป",
        description: "กรุณาอัพโหลดไฟล์ขนาดไม่เกิน 10MB",
        variant: "destructive"
      });
      return;
    }

    try {
      setUploading(true);
      console.log('Uploading file:', file.name, file.type, file.size);
      
      const response = await uploadAPI.uploadImage(file);
      console.log('Upload response:', response);
      
      if (response.success && response.data?.url) {
        setFormData(prev => ({
          ...prev,
          image_url: response.data.url
        }));
        toast({
          title: "อัพโหลดสำเร็จ",
          description: "อัพโหลดรูปภาพเรียบร้อยแล้ว",
        });
      } else {
        throw new Error(response.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      console.error('Error details:', error.message, error.stack);
      toast({
        title: "อัพโหลดล้มเหลว",
        description: error.message || "ไม่สามารถอัพโหลดรูปภาพได้ กรุณาลองใหม่อีกครั้ง",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  const handleAddNew = () => {
    setEditingPromotion(null);
    setFormData({
      title: '',
      description: '',
      full_description: '',
      image_url: '',
      discount_percent: 0,
      badge: '',
      start_date: '',
      end_date: '',
      terms: [],
      benefits: [],
      status: 'active'
    });
    setNewTerm('');
    setNewBenefit('');
    setIsModalOpen(true);
  };

  const handleAddTerm = () => {
    if (newTerm.trim()) {
      setFormData({
        ...formData,
        terms: [...formData.terms, newTerm.trim()]
      });
      setNewTerm('');
    }
  };

  const handleRemoveTerm = (index) => {
    setFormData({
      ...formData,
      terms: formData.terms.filter((_, i) => i !== index)
    });
  };

  const handleAddBenefit = () => {
    if (newBenefit.trim()) {
      setFormData({
        ...formData,
        benefits: [...formData.benefits, newBenefit.trim()]
      });
      setNewBenefit('');
    }
  };

  const handleRemoveBenefit = (index) => {
    setFormData({
      ...formData,
      benefits: formData.benefits.filter((_, i) => i !== index)
    });
  };

  const handleEdit = (promo) => {
    setEditingPromotion(promo);
    setFormData({
      title: promo.title || '',
      description: promo.description || '',
      full_description: promo.full_description || '',
      image_url: promo.image_url || '',
      discount_percent: promo.discount_percent || 0,
      badge: promo.badge || '',
      start_date: promo.start_date ? promo.start_date.split('T')[0] : '',
      end_date: promo.end_date ? promo.end_date.split('T')[0] : '',
      terms: Array.isArray(promo.terms) ? promo.terms : [],
      benefits: Array.isArray(promo.benefits) ? promo.benefits : [],
      status: promo.status || 'active'
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบโปรโมชั่นนี้?')) {
      return;
    }

    try {
      const response = await promotionsAPI.delete(id);
      if (response.success) {
        toast({
          title: "ลบสำเร็จ",
          description: "ลบโปรโมชั่นเรียบร้อยแล้ว",
        });
        fetchPromotions();
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast({
        title: "ลบล้มเหลว",
        description: "ไม่สามารถลบโปรโมชั่นได้",
        variant: "destructive"
      });
    }
  };

  const handleSave = async () => {
    // Validation
    if (!formData.title.trim()) {
      toast({
        title: "กรุณากรอกข้อมูล",
        description: "กรุณากรอกชื่อโปรโมชั่น",
        variant: "destructive"
      });
      return;
    }

    try {
      if (editingPromotion) {
        // Update existing
        const response = await promotionsAPI.update(editingPromotion.id, formData);
        if (response.success) {
          toast({
            title: "อัพเดทสำเร็จ",
            description: "อัพเดทโปรโมชั่นเรียบร้อยแล้ว",
          });
          setIsModalOpen(false);
          fetchPromotions();
        }
      } else {
        // Create new
        const response = await promotionsAPI.create(formData);
        if (response.success) {
          toast({
            title: "สร้างสำเร็จ",
            description: "สร้างโปรโมชั่นใหม่เรียบร้อยแล้ว",
          });
          setIsModalOpen(false);
          fetchPromotions();
        }
      }
    } catch (error) {
      console.error('Save error:', error);
      toast({
        title: "บันทึกล้มเหลว",
        description: error.message || "ไม่สามารถบันทึกโปรโมชั่นได้",
        variant: "destructive"
      });
    }
  };

  const handleView = (promo) => {
    navigate(`/promotion/${promo.id}`);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Check if promotion is expired
  const isExpired = (endDate) => {
    if (!endDate) return false;
    const today = new Date();
    const end = new Date(endDate);
    return today > end;
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">จัดการโปรโมชั่น</h1>
        <p className="text-gray-600">เพิ่ม แก้ไข และลบโปรโมชั่น</p>
      </div>

      {/* Search and Add Button */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="ค้นหาโปรโมชั่น..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          onClick={handleAddNew}
          className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20]"
        >
          <Plus className="w-4 h-4 mr-2" />
          เพิ่มโปรโมชั่นใหม่
        </Button>
      </div>

      {/* Promotions List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
        </div>
      ) : filteredPromotions.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Tag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">ไม่พบโปรโมชั่น</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPromotions.map((promo) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
            >
              {/* Image */}
              <div className="relative h-48 bg-gray-200">
                {promo.image_url ? (
                  <img
                    src={promo.image_url}
                    alt={promo.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x200';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-gray-400" />
                  </div>
                )}
                {/* Discount Badge */}
                {promo.discount_percent > 0 && (
                  <div className="absolute top-3 right-3 bg-[#1B5E20] text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{promo.discount_percent}%
                  </div>
                )}
                {/* Status Badge */}
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold ${
                  isExpired(promo.end_date) 
                    ? 'bg-red-500 text-white' 
                    : promo.status === 'active' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-500 text-white'
                }`}>
                  {isExpired(promo.end_date) ? 'หมดอายุ' : promo.status === 'active' ? 'ใช้งาน' : 'ไม่ใช้งาน'}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                  {promo.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {promo.description || '-'}
                </p>

                {/* Date Info */}
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>ถึง: {formatDate(promo.end_date)}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleView(promo)}
                    className="flex-1"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    ดู
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(promo)}
                    className="flex-1"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    แก้ไข
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(promo.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingPromotion ? 'แก้ไขโปรโมชั่น' : 'เพิ่มโปรโมชั่นใหม่'}
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsModalOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ชื่อโปรโมชั่น *
                  </label>
                  <Input
                    type="text"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="เช่น ลดสูงสุด 30% สินค้าอลูมิเนียมทุกชนิด"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    คำอธิบายสั้น
                  </label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="อธิบายรายละเอียดโปรโมชั่นสั้นๆ..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent"
                  />
                </div>

                {/* Full Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    รายละเอียดเต็ม (HTML)
                  </label>
                  <textarea
                    value={formData.full_description || ''}
                    onChange={(e) => setFormData({ ...formData, full_description: e.target.value })}
                    placeholder="รายละเอียดเต็มของโปรโมชั่น (สามารถใช้ HTML ได้)"
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent font-mono text-sm"
                  />
                  <p className="text-xs text-gray-500 mt-1">ตัวอย่าง: &lt;p&gt;ข้อความ&lt;/p&gt; หรือ &lt;ul&gt;&lt;li&gt;รายการ&lt;/li&gt;&lt;/ul&gt;</p>
                </div>

                {/* Badge */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Badge (ป้ายกำกับ)
                  </label>
                  <Input
                    type="text"
                    value={formData.badge || ''}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    placeholder="เช่น ยอดนิยม, โปรใหม่, แนะนำ"
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    รูปภาพโปรโมชั่น
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#1B5E20] transition-colors">
                    {formData.image_url ? (
                      <div className="relative">
                        <img
                          src={formData.image_url}
                          alt="Preview"
                          className="max-h-48 mx-auto rounded-lg mb-4"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setFormData({ ...formData, image_url: '' })}
                          className="absolute top-2 right-2"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-sm text-gray-600 mb-2">
                          คลิกเพื่ออัพโหลดรูปภาพ
                        </p>
                        <p className="text-xs text-gray-500 mb-4">
                          PNG, JPG, GIF สูงสุด 10MB
                        </p>
                      </div>
                    )}
                    <div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={uploading}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        disabled={uploading}
                        onClick={() => fileInputRef.current?.click()}
                        className="cursor-pointer"
                      >
                        {uploading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            กำลังอัพโหลด...
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4 mr-2" />
                            อัพโหลดรูปภาพ
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Discount Percent */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Percent className="w-4 h-4 inline mr-1" />
                    ส่วนลด (%)
                  </label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.discount_percent || 0}
                    onChange={(e) => setFormData({ ...formData, discount_percent: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>

                {/* Date Range */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      วันที่เริ่มต้น
                    </label>
                    <Input
                      type="date"
                      value={formData.start_date || ''}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      วันที่สิ้นสุด
                    </label>
                    <Input
                      type="date"
                      value={formData.end_date || ''}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    />
                  </div>
                </div>

                {/* Terms */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    เงื่อนไขการใช้งาน
                  </label>
                  <div className="space-y-2">
                    {formData.terms.map((term, index) => (
                      <div key={index} className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                        <span className="flex-1 text-sm">{term}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveTerm(index)}
                        >
                          <X className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        value={newTerm}
                        onChange={(e) => setNewTerm(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddTerm()}
                        placeholder="เพิ่มเงื่อนไข..."
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleAddTerm}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    สิทธิประโยชน์
                  </label>
                  <div className="space-y-2">
                    {formData.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center gap-2 bg-green-50 p-2 rounded">
                        <span className="flex-1 text-sm">{benefit}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveBenefit(index)}
                        >
                          <X className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        value={newBenefit}
                        onChange={(e) => setNewBenefit(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddBenefit()}
                        placeholder="เพิ่มสิทธิประโยชน์..."
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleAddBenefit}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    สถานะ
                  </label>
                  <select
                    value={formData.status || 'active'}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent"
                  >
                    <option value="active">ใช้งาน</option>
                    <option value="inactive">ไม่ใช้งาน</option>
                    <option value="expired">หมดอายุ</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1"
                >
                  ยกเลิก
                </Button>
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20]"
                >
                  <Save className="w-4 h-4 mr-2" />
                  บันทึก
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Promotions;

