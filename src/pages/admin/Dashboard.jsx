import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  Calendar, 
  Tag, 
  FileText, 
  TrendingUp, 
  Users, 
  MessageCircle,
  Eye,
  Loader2
} from 'lucide-react';
import { dashboardAPI } from '@/services/api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    fetchDashboardData();
    // Update last updated time
    const updateTime = () => {
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString('th-TH', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getStats();
      if (response.success && response.data) {
        const data = response.data;
        
        // Set stats
        setStats([
          {
            icon: Package,
            label: 'สินค้าทั้งหมด',
            value: data.stats.products.total.toString(),
            change: `${data.stats.products.active} ใช้งาน`,
            changeType: 'increase',
            color: 'from-blue-500 to-blue-600'
          },
          {
            icon: Calendar,
            label: 'งานแสดงสินค้า',
            value: data.stats.events.total.toString(),
            change: `${data.stats.events.active} ใช้งาน`,
            changeType: 'increase',
            color: 'from-green-500 to-green-600'
          },
          {
            icon: Tag,
            label: 'โปรโมชั่นที่ใช้งาน',
            value: data.stats.promotions.active.toString(),
            change: `ทั้งหมด ${data.stats.promotions.total}`,
            changeType: 'increase',
            color: 'from-orange-500 to-orange-600'
          },
          {
            icon: FileText,
            label: 'บทความ',
            value: data.stats.blog.published.toString(),
            change: `ทั้งหมด ${data.stats.blog.total}`,
            changeType: 'increase',
            color: 'from-purple-500 to-purple-600'
          }
        ]);

        // Set recent activities
        setRecentActivities(data.recentActivities || []);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Use default stats on error
      setStats([
        {
          icon: Package,
          label: 'สินค้าทั้งหมด',
          value: '0',
          change: '0 ใช้งาน',
          changeType: 'increase',
          color: 'from-blue-500 to-blue-600'
        },
        {
          icon: Calendar,
          label: 'งานแสดงสินค้า',
          value: '0',
          change: '0 ใช้งาน',
          changeType: 'increase',
          color: 'from-green-500 to-green-600'
        },
        {
          icon: Tag,
          label: 'โปรโมชั่นที่ใช้งาน',
          value: '0',
          change: 'ทั้งหมด 0',
          changeType: 'increase',
          color: 'from-orange-500 to-orange-600'
        },
        {
          icon: FileText,
          label: 'บทความ',
          value: '0',
          change: 'ทั้งหมด 0',
          changeType: 'increase',
          color: 'from-purple-500 to-purple-600'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    { icon: Package, label: 'เพิ่มสินค้า', link: '/admin/products', color: 'bg-blue-500' },
    { icon: Calendar, label: 'สร้างงานแสดง', link: '/admin/events', color: 'bg-green-500' },
    { icon: Tag, label: 'สร้างโปรโมชั่น', link: '/admin/promotions', color: 'bg-orange-500' },
    { icon: FileText, label: 'เขียนบทความ', link: '/admin/blog', color: 'bg-purple-500' },
  ];

  const handleQuickAction = (link) => {
    navigate(link);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard</h1>
          <p className="text-sm text-gray-600">ภาพรวมการจัดการระบบ 108 Alu-Net</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">อัพเดทล่าสุด</p>
          <p className="text-xs font-semibold text-gray-900">
            {loading ? 'กำลังโหลด...' : `วันนี้ เวลา ${lastUpdated || new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.`}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-[#1B5E20] animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group bg-white rounded-xl p-4 shadow-sm border border-gray-200/80 hover:shadow-lg hover:border-[#1B5E20]/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Gradient Accent */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                    stat.changeType === 'increase' 
                      ? 'bg-green-50 text-green-700' 
                      : 'bg-red-50 text-red-700'
                  }`}>
                    <TrendingUp className={`w-3 h-3 ${stat.changeType === 'decrease' ? 'rotate-180' : ''}`} />
                    {stat.change}
                  </div>
                </div>
                <p className="text-gray-600 text-xs mb-1 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </motion.div>
          );
        })}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200/80 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-gradient-to-b from-[#1B5E20] to-[#2E7D32] rounded-full"></div>
              <h2 className="text-base font-bold text-gray-900">Quick Actions</h2>
            </div>
            <div className="space-y-1.5">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onClick={() => handleQuickAction(action.link)}
                    className="w-full flex items-center gap-2.5 p-3 rounded-lg hover:bg-gradient-to-r hover:from-gray-50 hover:to-white transition-all duration-200 text-left group border border-transparent hover:border-gray-200"
                  >
                    <div className={`w-9 h-9 ${action.color} rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">{action.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200/80 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1 h-5 bg-gradient-to-b from-[#1B5E20] to-[#2E7D32] rounded-full"></div>
                <h2 className="text-base font-bold text-gray-900">กิจกรรมล่าสุด</h2>
              </div>
              <button className="text-xs text-[#1B5E20] hover:text-[#2E7D32] font-medium">ดูทั้งหมด</button>
            </div>
            <div className="space-y-2">
              {recentActivities.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">ยังไม่มีกิจกรรมล่าสุด</p>
              ) : (
                recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200"
                >
                  <div className="w-2 h-2 rounded-full bg-[#1B5E20] mt-1.5 shadow-sm"></div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-900">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5">{activity.item}</p>
                    <p className="text-xs text-gray-500 mt-1.5">{activity.time}</p>
                  </div>
                </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200/80 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-gradient-to-b from-[#1B5E20] to-[#2E7D32] rounded-full"></div>
            <h2 className="text-base font-bold text-gray-900">สถิติเว็บไซต์</h2>
          </div>
          <div className="space-y-2.5">
            {[
              { icon: Eye, label: 'Page Views', value: '12,458', change: '+23%', color: 'blue' },
              { icon: Users, label: 'Visitors', value: '3,847', change: '+18%', color: 'green' },
              { icon: MessageCircle, label: 'Inquiries', value: '156', change: '+31%', color: 'orange' }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-gray-50 to-white hover:shadow-sm transition-shadow border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 text-${stat.color}-600`} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">{stat.label}</p>
                      <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-2.5 py-1 rounded-full">{stat.change}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#388E3C] rounded-xl p-4 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-base font-bold mb-1.5">ระบบทำงานปกติ</h2>
            <p className="text-white/90 text-xs mb-4">
              ทุกระบบทำงานได้อย่างสมบูรณ์ ไม่พบปัญหา
            </p>
            <div className="space-y-2">
              {['Website Status', 'Database', 'API Services'].map((service, index) => (
                <div key={index} className="flex items-center justify-between p-2.5 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                  <span className="text-xs font-medium">{service}</span>
                  <span className="px-2.5 py-1 bg-green-500 rounded-full text-xs font-semibold shadow-lg">Online</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

