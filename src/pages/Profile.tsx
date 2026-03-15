import React from 'react';
import { Settings, ChevronRight, Wallet, UserPlus, ShieldCheck, MessageSquare, Headset } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  return (
    <div className="flex flex-col bg-[#F7F8FA] min-h-screen">
      {/* Header */}
      <div className="bg-white px-3 pt-4 pb-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-blue-50 shadow-sm">
            <img src="https://picsum.photos/seed/user/200/200" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-[15px] font-bold text-gray-800 tracking-tight">小猪猪</h2>
            <div className="flex items-center space-x-1 mt-0.5">
              <div className="bg-[#2196F3] text-white text-[7px] px-1 py-0.5 rounded flex items-center space-x-1 font-bold">
                <UserPlus size={7} />
                <span>u09742368</span>
              </div>
            </div>
          </div>
        </div>
        <Link to="/settings" className="text-gray-300 hover:text-gray-500 transition-colors">
          <Settings size={16} />
        </Link>
      </div>

      {/* Balance Card */}
      <div className="px-2 mt-0.5">
        <div className="bg-gradient-to-br from-[#FF5E00] to-[#FFB400] rounded-xl p-3.5 shadow-lg relative overflow-hidden">
          {/* Geometric Pattern Background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="flex items-center space-x-1.5 text-white/90 text-[10px] mb-0.5 font-medium">
            <span>我的余额</span>
            <button className="p-0.5">
              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
          <div className="text-white text-[24px] font-bold mb-2.5 tracking-tight">0.00</div>
          
          <Link to="/recharge" className="block w-full bg-[#00B26A] hover:bg-[#009E5E] text-white text-center py-2 rounded-lg font-bold text-[14px] transition-all active:scale-[0.98] shadow-md">
            充 值
          </Link>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="px-2 mt-2.5">
        <div className="bg-white rounded-xl p-3.5 shadow-sm grid grid-cols-3 gap-y-5 border border-gray-50">
          <Link to="/wallet-details" className="flex flex-col items-center space-y-1">
            <div className="w-9 h-9 bg-[#FFF3E0] rounded-full flex items-center justify-center text-[#FF9800] shadow-sm">
              <Wallet size={18} />
            </div>
            <span className="text-[10px] text-gray-600 font-semibold">资金明细</span>
          </Link>
          <Link to="/merchant-apply" className="flex flex-col items-center space-y-1">
            <div className="w-9 h-9 bg-[#E3F2FD] rounded-full flex items-center justify-center text-[#2196F3] shadow-sm">
              <UserPlus size={18} />
            </div>
            <span className="text-[10px] text-gray-600 font-semibold">申请商家</span>
          </Link>
          <Link to="/privacy" className="flex flex-col items-center space-y-1">
            <div className="w-9 h-9 bg-[#FFF3E0] rounded-full flex items-center justify-center text-[#FFB74D] shadow-sm">
              <ShieldCheck size={18} />
            </div>
            <span className="text-[10px] text-gray-600 font-semibold">隐私协议</span>
          </Link>
          <Link to="/feedback" className="flex flex-col items-center space-y-1">
            <div className="w-9 h-9 bg-[#F3E5F5] rounded-full flex items-center justify-center text-[#9C27B0] shadow-sm">
              <MessageSquare size={18} />
            </div>
            <span className="text-[10px] text-gray-600 font-semibold">反馈建议</span>
          </Link>
          <Link to="/customer-service" className="flex flex-col items-center space-y-1">
            <div className="w-9 h-9 bg-[#E1F5FE] rounded-full flex items-center justify-center text-[#03A9F4] shadow-sm">
              <Headset size={18} />
            </div>
            <span className="text-[10px] text-gray-600 font-semibold">联系客服</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
