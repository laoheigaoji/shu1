import React, { useState } from 'react';
import { Search, Users, MessageCircle, Edit3, ChevronRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const HomePage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('全部文章');
  const [activeSort, setActiveSort] = useState('默认排序');

  const filterOptions = ['全部文章', '已上架', '已公开'];
  const sortOptions = ['默认排序', '价格从高到低', '价格从低到高'];

  const predictions = [
    {
      id: '074-1',
      title: '新澳074期【精选⑨肖】二元体验🧧',
      price: '2.0',
      time: '2026-03-15 15:30:00',
      status: '公开',
      tags: [
        { text: '超级大师强烈推荐', color: 'bg-[#FF3D00]' },
        { text: '新人推荐一马中特', color: 'bg-[#2196F3]' },
        { text: '玄机解码一码中特', color: 'bg-[#00C853]' }
      ],
      stamp: '红'
    },
    {
      id: '074-2',
      title: '新澳074期【澳门皇上】二码中特',
      price: '2580.0',
      time: '2026-03-15 15:30:00',
      status: '公开',
      tags: [
        { text: '人才引进超级大师', color: 'bg-[#FF3D00]' }
      ],
      icons: ['中'],
      stamp: '黑'
    },
    {
      id: '074-3',
      title: '新澳074期【好运来】精选四码',
      price: '1188.0',
      time: '2026-03-15 15:30:00',
      status: '公开',
      tags: [
        { text: '推荐新入驻大师', color: 'bg-[#FF3D00]' }
      ],
      icons: ['🎆']
    },
    {
      id: '074-4',
      title: '新澳074期【奖王】一肖一码',
      price: '8899.0',
      time: '2026-03-15 15:30:00',
      status: '公开',
      icons: ['💯', '💯', '💯']
    },
    {
      id: '074-5',
      title: '新澳074期【神算子】六肖中特',
      price: '500.0',
      time: '2026-03-15 15:30:00',
      status: '公开',
      tags: [
        { text: '玄机解码一码中特', color: 'bg-[#00C853]' }
      ],
      icons: ['中']
    }
  ];

  return (
    <div className="flex flex-col bg-[#F7F8FA] min-h-screen relative">
      {/* Dimmed Overlay */}
      {(isFilterOpen || isSortOpen) && (
        <div 
          className="fixed inset-0 bg-black/40 z-30 transition-opacity"
          onClick={() => { setIsFilterOpen(false); setIsSortOpen(false); }}
        />
      )}

      {/* Header Banner */}
      <div className="p-2 bg-gradient-to-b from-[#FF5E00] to-[#FFB400] rounded-b-[1.2rem] shadow-lg m-1 z-10">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden border-2 border-white/30">
              <img src="https://picsum.photos/seed/lottery/100/100" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-white font-bold text-[14px] tracking-tight">新澳门-六叔公精选</h1>
          </div>
          <Link to="/merchants" className="bg-white/20 hover:bg-white/30 text-white px-2 py-0.5 rounded-md text-[9px] backdrop-blur-md transition-colors border border-white/10">
            切换商家
          </Link>
        </div>
        <p className="text-white/95 text-[10px] leading-[1.3] mb-2.5 font-medium">
          欢迎各位彩友关注（新澳门-六叔公精选）团队百位专家联盟、专业研究数据、所有数据真实可靠，可查看历史记录，所有数据更新后无法更改，请认准（新澳门-六叔公精选）
        </p>
        <div className="grid grid-cols-3 gap-1">
          <button className="flex items-center justify-center space-x-1 bg-white/20 hover:bg-white/30 py-1 rounded-lg text-white text-[11px] backdrop-blur-md border border-white/10">
            <Users size={11} />
            <span className="font-medium">公众号</span>
          </button>
          <button className="flex items-center justify-center space-x-1 bg-white/20 hover:bg-white/30 py-1 rounded-lg text-white text-[11px] backdrop-blur-md border border-white/10">
            <MessageCircle size={11} />
            <span className="font-medium">微信</span>
          </button>
          <Link to="/feedback" className="flex items-center justify-center space-x-1 bg-white/20 hover:bg-white/30 py-1 rounded-lg text-white text-[11px] backdrop-blur-md border border-white/10">
            <Edit3 size={11} />
            <span className="font-medium">反馈</span>
          </Link>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-2 py-0.5 z-10">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={11} />
          <input
            type="text"
            placeholder="请输入搜索关键词"
            className="w-full bg-[#F0F1F5] border-none rounded-lg py-1.5 pl-8 pr-3 text-[11px] focus:ring-1 focus:ring-blue-400/50 shadow-inner placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Filters Section */}
      <div className="sticky top-0 z-40">
        <div className="bg-white flex justify-between px-6 py-1.5 text-[11px] text-gray-600 font-bold border-b border-gray-50 shadow-sm">
          <button 
            className={cn("flex items-center space-x-1 transition-colors", activeFilter !== '全部文章' ? "text-[#2196F3]" : "text-gray-600")}
            onClick={() => { setIsFilterOpen(!isFilterOpen); setIsSortOpen(false); }}
          >
            <span>{activeFilter}</span>
            <ChevronRight size={11} className={cn("transition-transform text-gray-400", isFilterOpen ? "-rotate-90" : "rotate-90")} />
          </button>
          <button 
            className={cn("flex items-center space-x-1 transition-colors", activeSort !== '默认排序' ? "text-[#2196F3]" : "text-gray-600")}
            onClick={() => { setIsSortOpen(!isSortOpen); setIsFilterOpen(false); }}
          >
            <span>{activeSort}</span>
            <ChevronRight size={11} className={cn("transition-transform text-gray-400", isSortOpen ? "-rotate-90" : "rotate-90")} />
          </button>
        </div>

        {/* Filter Dropdown */}
        {isFilterOpen && (
          <div className="absolute top-full left-0 w-full bg-white z-40 shadow-2xl animate-in slide-in-from-top duration-200 border-t border-gray-50">
            <div className="py-0.5">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  className="w-full px-5 py-3 flex items-center justify-between text-[13px] font-bold text-gray-700 border-b border-gray-50 last:border-none active:bg-gray-50 transition-colors"
                  onClick={() => { setActiveFilter(option); setIsFilterOpen(false); }}
                >
                  <span className={cn(activeFilter === option ? "text-[#2196F3]" : "text-gray-700")}>{option}</span>
                  {activeFilter === option && <Check size={16} className="text-[#2196F3]" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sort Dropdown */}
        {isSortOpen && (
          <div className="absolute top-full left-0 w-full bg-white z-40 shadow-2xl animate-in slide-in-from-top duration-200 border-t border-gray-50">
            <div className="py-0.5">
              {sortOptions.map((option) => (
                <button
                  key={option}
                  className="w-full px-5 py-3 flex items-center justify-between text-[13px] font-bold text-gray-700 border-b border-gray-50 last:border-none active:bg-gray-50 transition-colors"
                  onClick={() => { setActiveSort(option); setIsSortOpen(false); }}
                >
                  <span className={cn(activeSort === option ? "text-[#2196F3]" : "text-gray-700")}>{option}</span>
                  {activeSort === option && <Check size={16} className="text-[#2196F3]" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* List */}
      <div className="px-2 space-y-1 mt-1 pb-24">
        {/* Announcement Card */}
        <Link to="/announcement/1" className="block bg-white rounded-lg p-1.5 shadow-sm relative overflow-hidden border border-gray-50 active:scale-[0.99] transition-transform">
          <div className="absolute top-0 left-0 bg-[#00C853] text-white text-[7px] px-1 py-0.5 rounded-br-lg font-bold">
            公告
          </div>
          <h3 className="text-gray-800 font-bold text-[12px] mb-1 mt-0.5">平台公告</h3>
          <div className="text-right text-gray-400 text-[8px] font-medium">2026-01-30 19:28:33</div>
        </Link>

        {predictions.map((item) => (
          <Link key={item.id} to={`/detail/${item.id}`} className="block bg-white rounded-lg p-1.5 shadow-sm relative overflow-hidden border border-gray-50 active:scale-[0.99] transition-transform">
            <div className="absolute top-0 left-0 bg-[#FF6D00] text-white text-[7px] px-1 py-0.5 rounded-br-lg font-bold">
              {item.status}
            </div>
            
            <div className="mt-1.5 mb-1.5">
              {item.tags && (
                <div className="flex flex-wrap gap-1 mb-1">
                  {item.tags.map((tag, idx) => (
                    <span key={idx} className={cn("text-white text-[7px] px-1 py-0.5 rounded font-bold shadow-sm", tag.color)}>
                      {tag.text}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-gray-800 font-bold text-[12px] leading-tight flex items-center flex-wrap gap-1">
                    {item.title}
                    {item.icons && item.icons.map((icon, idx) => (
                      <span key={idx} className={cn(
                        icon === '中' 
                          ? "bg-[#FF0000] text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold shadow-md ring-1 ring-white/50" 
                          : "text-[11px]"
                      )}>
                        {icon}
                      </span>
                    ))}
                  </h3>
                </div>
                <span className="text-[#FF3D00] font-bold text-[13px] ml-1">¥ {item.price}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-1 border-t border-gray-50">
              <span className="text-gray-400 text-[8px] font-medium">发布时间</span>
              <span className="text-gray-400 text-[8px] font-medium">{item.time}</span>
            </div>

            {/* Stamps */}
            {item.stamp && (
              <div className={cn(
                "absolute right-6 bottom-5 w-10 h-10 border-2 rounded-full flex items-center justify-center pointer-events-none opacity-50",
                item.stamp === '红' ? "border-red-600 rotate-[15deg]" : "border-gray-500 -rotate-[15deg]"
              )}>
                <div className={cn(
                  "w-8 h-8 border rounded-full flex items-center justify-center",
                  item.stamp === '红' ? "border-red-600" : "border-gray-500"
                )}>
                  <span className={cn(
                    "font-bold text-[10px]",
                    item.stamp === '红' ? "text-red-600" : "text-gray-500"
                  )}>{item.stamp}</span>
                </div>
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
