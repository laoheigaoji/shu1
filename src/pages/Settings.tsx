import React from 'react';
import { ChevronLeft, ChevronRight, Shield, Bell, Trash2, Info, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
  const navigate = useNavigate();

  const settingsItems = [
    { icon: <Shield size={20} className="text-blue-500" />, label: '账号与安全', path: '/security' },
    { icon: <Bell size={20} className="text-orange-500" />, label: '消息通知', path: '/notifications' },
    { icon: <Trash2 size={20} className="text-red-500" />, label: '清除缓存', action: () => alert('缓存已清除') },
    { icon: <Info size={20} className="text-gray-500" />, label: '关于我们', path: '/about' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <div className="bg-white px-3 py-2.5 flex items-center border-b border-gray-50 sticky top-0 z-20">
        <h1 className="flex-1 text-center font-bold text-gray-800 text-[14px]">设置</h1>
      </div>

      <div className="p-2.5 space-y-2.5">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-50">
          {settingsItems.map((item, index) => (
            <button
              key={index}
              onClick={() => item.path ? navigate(item.path) : item.action?.()}
              className="w-full px-3.5 py-2.5 flex items-center justify-between border-b border-gray-50 last:border-none hover:bg-gray-50 transition-all active:bg-gray-100"
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 16 })}
                </div>
                <span className="text-gray-700 font-bold text-[13px]">{item.label}</span>
              </div>
              <ChevronRight size={14} className="text-gray-300" />
            </button>
          ))}
        </div>

        <button className="w-full bg-white text-[#FF5252] py-3 rounded-xl font-bold text-[14px] shadow-sm border border-gray-50 flex items-center justify-center space-x-2 active:bg-red-50 transition-all mt-3">
          <LogOut size={16} />
          <span>退出登录</span>
        </button>
        
        <div className="text-center py-4">
          <p className="text-gray-300 text-[10px] font-medium">当前版本 v1.0.2</p>
        </div>
      </div>

      {/* Floating Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-2.5 left-2.5 w-8 h-8 bg-white/80 backdrop-blur-md text-gray-600 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-30 border border-gray-100"
      >
        <ChevronLeft size={20} />
      </button>
    </div>
  );
};

export default SettingsPage;
