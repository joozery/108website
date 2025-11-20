import React, { useState, useEffect } from 'react';
import { 
  User, 
  Lock, 
  Mail, 
  Bell, 
  Globe, 
  Save, 
  Eye, 
  EyeOff,
  Shield,
  Database,
  Server,
  Info,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast';
import { authAPI } from '@/services/api';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [generalSettings, setGeneralSettings] = useState({
    language: 'th',
    timezone: 'Asia/Bangkok',
    dateFormat: 'DD/MM/YYYY',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    productUpdates: true,
    systemAlerts: true,
  });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const response = await authAPI.getMe();
      if (response.success && response.user) {
        setProfileData({
          name: response.user.name || '',
          email: response.user.email || '',
        });
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      // Try to get from localStorage
      const storedUser = localStorage.getItem('adminUser');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          setProfileData({
            name: user.name || '',
            email: user.email || '',
          });
        } catch (e) {
          console.error('Error parsing stored user:', e);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      setSaving(true);
      // TODO: Implement API call to update profile
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      
      toast({
        title: "บันทึกสำเร็จ",
        description: "อัพเดทข้อมูลโปรไฟล์เรียบร้อยแล้ว",
      });
    } catch (error) {
      console.error('Error saving profile:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถบันทึกข้อมูลได้",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      toast({
        title: "กรุณากรอกข้อมูล",
        description: "กรุณากรอกข้อมูลให้ครบถ้วน",
        variant: "destructive"
      });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast({
        title: "รหัสผ่านไม่ถูกต้อง",
        description: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",
        variant: "destructive"
      });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: "รหัสผ่านไม่ตรงกัน",
        description: "รหัสผ่านใหม่และยืนยันรหัสผ่านไม่ตรงกัน",
        variant: "destructive"
      });
      return;
    }

    try {
      setSaving(true);
      // TODO: Implement API call to change password
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });

      toast({
        title: "เปลี่ยนรหัสผ่านสำเร็จ",
        description: "รหัสผ่านของคุณได้รับการอัพเดทแล้ว",
      });
    } catch (error) {
      console.error('Error changing password:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถเปลี่ยนรหัสผ่านได้",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGeneral = async () => {
    try {
      setSaving(true);
      // Save to localStorage
      localStorage.setItem('adminSettings', JSON.stringify(generalSettings));
      await new Promise(resolve => setTimeout(resolve, 300));
      
      toast({
        title: "บันทึกสำเร็จ",
        description: "อัพเดทการตั้งค่าทั่วไปเรียบร้อยแล้ว",
      });
    } catch (error) {
      console.error('Error saving general settings:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถบันทึกการตั้งค่าได้",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveNotifications = async () => {
    try {
      setSaving(true);
      // Save to localStorage
      localStorage.setItem('adminNotifications', JSON.stringify(notificationSettings));
      await new Promise(resolve => setTimeout(resolve, 300));
      
      toast({
        title: "บันทึกสำเร็จ",
        description: "อัพเดทการตั้งค่าการแจ้งเตือนเรียบร้อยแล้ว",
      });
    } catch (error) {
      console.error('Error saving notification settings:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถบันทึกการตั้งค่าได้",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'โปรไฟล์', icon: User },
    { id: 'password', label: 'รหัสผ่าน', icon: Lock },
    { id: 'general', label: 'ทั่วไป', icon: Globe },
    { id: 'notifications', label: 'การแจ้งเตือน', icon: Bell },
    { id: 'system', label: 'ข้อมูลระบบ', icon: Info },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">ตั้งค่า</h1>
        <p className="text-sm text-gray-600">จัดการการตั้งค่าและข้อมูลส่วนตัวของคุณ</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200/80 p-2">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-left
                      ${isActive 
                        ? 'bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white shadow-md' 
                        : 'text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200/80 p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <User className="w-5 h-5 text-[#1B5E20]" />
                    ข้อมูลโปรไฟล์
                  </h2>
                  <p className="text-sm text-gray-600">อัพเดทข้อมูลส่วนตัวของคุณ</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ชื่อผู้ใช้ *
                    </label>
                    <Input
                      type="text"
                      value={profileData.name || ''}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      placeholder="ชื่อผู้ใช้"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-1" />
                      อีเมล *
                    </label>
                    <Input
                      type="email"
                      value={profileData.email || ''}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      placeholder="อีเมล"
                      className="border-gray-300"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end pt-4 border-t border-gray-200">
                  <Button
                    onClick={handleSaveProfile}
                    disabled={saving}
                    className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20] text-white"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        กำลังบันทึก...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        บันทึกการเปลี่ยนแปลง
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Password Tab */}
            {activeTab === 'password' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-[#1B5E20]" />
                    เปลี่ยนรหัสผ่าน
                  </h2>
                  <p className="text-sm text-gray-600">เปลี่ยนรหัสผ่านของคุณเพื่อความปลอดภัย</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      รหัสผ่านปัจจุบัน *
                    </label>
                    <div className="relative">
                      <Input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={passwordData.currentPassword || ''}
                        onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                        placeholder="รหัสผ่านปัจจุบัน"
                        className="border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      รหัสผ่านใหม่ *
                    </label>
                    <div className="relative">
                      <Input
                        type={showNewPassword ? 'text' : 'password'}
                        value={passwordData.newPassword || ''}
                        onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                        placeholder="รหัสผ่านใหม่ (อย่างน้อย 6 ตัวอักษร)"
                        className="border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ยืนยันรหัสผ่านใหม่ *
                    </label>
                    <div className="relative">
                      <Input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={passwordData.confirmPassword || ''}
                        onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                        placeholder="ยืนยันรหัสผ่านใหม่"
                        className="border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-4 border-t border-gray-200">
                  <Button
                    onClick={handleChangePassword}
                    disabled={saving}
                    className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20] text-white"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        กำลังเปลี่ยน...
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        เปลี่ยนรหัสผ่าน
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* General Settings Tab */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[#1B5E20]" />
                    การตั้งค่าทั่วไป
                  </h2>
                  <p className="text-sm text-gray-600">กำหนดค่าการแสดงผลและภาษา</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ภาษา
                    </label>
                    <select
                      value={generalSettings.language}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, language: e.target.value })}
                      className="w-full h-12 px-4 py-2 border-2 border-gray-300 rounded-lg bg-white focus:outline-none focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 transition-all text-md"
                    >
                      <option value="th">ไทย</option>
                      <option value="en">English</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      โซนเวลา
                    </label>
                    <select
                      value={generalSettings.timezone}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, timezone: e.target.value })}
                      className="w-full h-12 px-4 py-2 border-2 border-gray-300 rounded-lg bg-white focus:outline-none focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 transition-all text-md"
                    >
                      <option value="Asia/Bangkok">Asia/Bangkok (GMT+7)</option>
                      <option value="UTC">UTC (GMT+0)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      รูปแบบวันที่
                    </label>
                    <select
                      value={generalSettings.dateFormat}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, dateFormat: e.target.value })}
                      className="w-full h-12 px-4 py-2 border-2 border-gray-300 rounded-lg bg-white focus:outline-none focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 transition-all text-md"
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-4 border-t border-gray-200">
                  <Button
                    onClick={handleSaveGeneral}
                    disabled={saving}
                    className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20] text-white"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        กำลังบันทึก...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        บันทึกการตั้งค่า
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-[#1B5E20]" />
                    การแจ้งเตือน
                  </h2>
                  <p className="text-sm text-gray-600">จัดการการแจ้งเตือนที่คุณต้องการรับ</p>
                </div>

                <div className="space-y-4">
                  {[
                    { key: 'emailNotifications', label: 'การแจ้งเตือนทางอีเมล', description: 'รับการแจ้งเตือนผ่านอีเมล' },
                    { key: 'pushNotifications', label: 'การแจ้งเตือนแบบ Push', description: 'รับการแจ้งเตือนแบบ Push' },
                    { key: 'productUpdates', label: 'อัพเดทสินค้า', description: 'รับการแจ้งเตือนเมื่อมีสินค้าใหม่หรืออัพเดท' },
                    { key: 'systemAlerts', label: 'แจ้งเตือนระบบ', description: 'รับการแจ้งเตือนเกี่ยวกับระบบ' },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.label}</p>
                        <p className="text-sm text-gray-500">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notificationSettings[item.key]}
                          onChange={(e) => setNotificationSettings({ ...notificationSettings, [item.key]: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#1B5E20]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1B5E20]"></div>
                      </label>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-end pt-4 border-t border-gray-200">
                  <Button
                    onClick={handleSaveNotifications}
                    disabled={saving}
                    className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20] text-white"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        กำลังบันทึก...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        บันทึกการตั้งค่า
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* System Info Tab */}
            {activeTab === 'system' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Info className="w-5 h-5 text-[#1B5E20]" />
                    ข้อมูลระบบ
                  </h2>
                  <p className="text-sm text-gray-600">ข้อมูลเกี่ยวกับระบบและเวอร์ชัน</p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Server className="w-5 h-5 text-[#1B5E20]" />
                      <span className="font-semibold text-gray-900">เวอร์ชันระบบ</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-8">v1.0.0</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Database className="w-5 h-5 text-[#1B5E20]" />
                      <span className="font-semibold text-gray-900">ฐานข้อมูล</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-8">MySQL 8.0</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield className="w-5 h-5 text-[#1B5E20]" />
                      <span className="font-semibold text-gray-900">สถานะระบบ</span>
                    </div>
                    <div className="flex items-center gap-2 ml-8">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-600">ระบบทำงานปกติ</span>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-semibold text-blue-900 mb-1">หมายเหตุ</p>
                        <p className="text-sm text-blue-700">
                          ระบบนี้ใช้สำหรับจัดการเนื้อหาและข้อมูลของเว็บไซต์ 108 Alu-Net 
                          กรุณาติดต่อผู้ดูแลระบบหากพบปัญหาหรือต้องการความช่วยเหลือ
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

