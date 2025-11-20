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
  MapPin,
  Tag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast';
import { eventsAPI, uploadAPI } from '@/services/api';

const Events = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image_url: '',
    date: '',
    location: '',
    status: 'กำลังมาถึง',
    status_type: 'active'
  });

  // Fetch events from API
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getAll({ status_type: 'all' });
      if (response.success && response.data) {
        setEvents(response.data);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถโหลดข้อมูลงานแสดงสินค้าได้",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => 
    event.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description?.toLowerCase().includes(searchQuery.toLowerCase())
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
    setEditingEvent(null);
    setFormData({
      title: '',
      description: '',
      image_url: '',
      date: '',
      location: '',
      status: 'กำลังมาถึง',
      status_type: 'active'
    });
    setIsModalOpen(true);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title || '',
      description: event.description || '',
      image_url: event.image_url || '',
      date: event.date || '',
      location: event.location || '',
      status: event.status || 'กำลังมาถึง',
      status_type: event.status_type || 'active'
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบงานแสดงสินค้านี้?')) {
      return;
    }

    try {
      const response = await eventsAPI.delete(id);
      if (response.success) {
        toast({
          title: "ลบสำเร็จ",
          description: "ลบงานแสดงสินค้าเรียบร้อยแล้ว",
        });
        fetchEvents();
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast({
        title: "ลบล้มเหลว",
        description: "ไม่สามารถลบงานแสดงสินค้าได้",
        variant: "destructive"
      });
    }
  };

  const handleSave = async () => {
    // Validation
    if (!formData.title.trim()) {
      toast({
        title: "กรุณากรอกข้อมูล",
        description: "กรุณากรอกชื่องานแสดงสินค้า",
        variant: "destructive"
      });
      return;
    }

    try {
      if (editingEvent) {
        // Update existing
        const response = await eventsAPI.update(editingEvent.id, formData);
        if (response.success) {
          toast({
            title: "อัพเดทสำเร็จ",
            description: "อัพเดทงานแสดงสินค้าเรียบร้อยแล้ว",
          });
          setIsModalOpen(false);
          fetchEvents();
        }
      } else {
        // Create new
        const response = await eventsAPI.create(formData);
        if (response.success) {
          toast({
            title: "สร้างสำเร็จ",
            description: "สร้างงานแสดงสินค้าใหม่เรียบร้อยแล้ว",
          });
          setIsModalOpen(false);
          fetchEvents();
        }
      }
    } catch (error) {
      console.error('Save error:', error);
      toast({
        title: "บันทึกล้มเหลว",
        description: error.message || "ไม่สามารถบันทึกงานแสดงสินค้าได้",
        variant: "destructive"
      });
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return dateString;
  };

  const statusOptions = ['กำลังมาถึง', 'เร็วๆ นี้', 'เปิดรับสมัคร', 'กำลังจัดงาน', 'สิ้นสุดแล้ว'];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">จัดการงานแสดงสินค้า</h1>
        <p className="text-gray-600">เพิ่ม แก้ไข และลบงานแสดงสินค้า</p>
      </div>

      {/* Search and Add Button */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="ค้นหางานแสดงสินค้า..."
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
          เพิ่มงานแสดงสินค้าใหม่
        </Button>
      </div>

      {/* Events List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">ไม่พบงานแสดงสินค้า</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
            >
              {/* Image */}
              <div className="relative h-48 bg-gray-200">
                {event.image_url ? (
                  <img
                    src={event.image_url}
                    alt={event.title}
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
                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1.5 bg-[#1B5E20] text-white text-xs font-semibold rounded-full shadow-lg">
                    {event.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                  {event.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {event.description || '-'}
                </p>

                {/* Date and Location */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-[#1B5E20]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">วันที่</p>
                      <p className="text-xs font-semibold text-gray-900">{formatDate(event.date)}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-[#1B5E20]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">สถานที่</p>
                      <p className="text-xs font-semibold text-gray-900 line-clamp-1">{event.location || '-'}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(event)}
                    className="flex-1"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    แก้ไข
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(event.id)}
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
                  {editingEvent ? 'แก้ไขงานแสดงสินค้า' : 'เพิ่มงานแสดงสินค้าใหม่'}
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
                    ชื่องานแสดงสินค้า *
                  </label>
                  <Input
                    type="text"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="เช่น งานแสดงสินค้าอลูมิเนียมและตาข่าย 2568"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    คำอธิบาย
                  </label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="อธิบายรายละเอียดงานแสดงสินค้า..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent"
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    รูปภาพงานแสดงสินค้า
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

                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    วันที่
                  </label>
                  <Input
                    type="text"
                    value={formData.date || ''}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    placeholder="เช่น 15-17 กุมภาพันธ์ 2568"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    สถานที่
                  </label>
                  <Input
                    type="text"
                    value={formData.location || ''}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="เช่น ศูนย์ประชุมแห่งชาติสิริกิติ์"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    สถานะ (Status Badge)
                  </label>
                  <select
                    value={formData.status || 'กำลังมาถึง'}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent"
                  >
                    {statusOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* Status Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ประเภทสถานะ
                  </label>
                  <select
                    value={formData.status_type || 'active'}
                    onChange={(e) => setFormData({ ...formData, status_type: e.target.value })}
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

export default Events;

