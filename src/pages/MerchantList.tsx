import React from 'react';
import { ChevronLeft, Search, Home } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const MerchantListPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <div className="bg-white px-3 py-2 flex items-center border-b border-gray-50 sticky top-0 z-20">
        <h1 className="flex-1 text-center font-bold text-gray-800 text-[13px]">商家列表</h1>
      </div>

      {/* Search Bar */}
      <div className="px-2.5 py-1.5 bg-white border-b border-gray-50">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
          <input
            type="text"
            placeholder="搜索商家名称可关注TA"
            className="w-full bg-[#F0F1F5] border-none rounded-lg py-1.5 pl-8 pr-3 text-[11px] focus:ring-1 focus:ring-blue-400/50 shadow-inner placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Merchant List */}
      <div className="p-2 space-y-1.5">
        <div className="bg-white rounded-xl p-2.5 shadow-sm border border-gray-50">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-100 shadow-sm">
                <img src="https://picsum.photos/seed/lottery/100/100" alt="Merchant" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-[12px]">新澳门-六叔公精选</h3>
                <div className="text-[8px] text-gray-400 mt-0.5 font-medium">粉丝：1.2k</div>
              </div>
            </div>
            <div className="flex space-x-1">
              <Link to="/" className="flex items-center space-x-1 bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded-lg text-[8px] font-bold border border-gray-100 active:scale-95 transition-transform">
                <Home size={8} />
                <span>主页</span>
              </Link>
              <button className="bg-blue-50 text-[#2196F3] px-1.5 py-0.5 rounded-lg text-[8px] font-bold border border-blue-100 active:scale-95 transition-transform">
                已关注
              </button>
            </div>
          </div>
          <p className="text-gray-400 text-[9px] leading-relaxed font-medium">
            欢迎各位彩友关注（新澳门-六叔公精选）团队百位专家联盟、专业研究数据、所有数据真实可靠，可查看历史记录，所有数据更新后无法更改，请认准（新澳门-六叔公精选）
          </p>
        </div>

        <div className="text-center py-6 text-gray-300 text-[11px] font-medium">
          没有更多了
        </div>
      </div>

      {/* Floating Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-2 left-2 w-7 h-7 bg-white/80 backdrop-blur-md text-gray-600 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-30 border border-gray-100"
      >
        <ChevronLeft size={18} />
      </button>
    </div>
  );
};

export default MerchantListPage;
