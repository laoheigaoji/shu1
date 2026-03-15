import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AnnouncementPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <div className="bg-white px-3 py-2 flex items-center border-b border-gray-50 sticky top-0 z-20">
        <h1 className="flex-1 text-center font-bold text-gray-800 text-[13px]">公告内容</h1>
      </div>

      {/* Content */}
      <div className="bg-white m-2 rounded-xl p-3.5 shadow-sm min-h-[50vh] border border-gray-50">
        <h2 className="text-[16px] font-bold text-gray-800 mb-0.5 tracking-tight">平台公告</h2>
        <div className="text-gray-400 text-[9px] mb-3 font-medium">发布于：2026-01-30 19:28:33</div>

        <div className="relative flex items-center justify-center mb-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-50"></div>
          </div>
          <span className="relative bg-white px-2 text-gray-300 text-[8px] font-bold tracking-[0.2em] uppercase">正文内容</span>
        </div>

        <div className="text-gray-600 text-[11px] leading-[1.5] space-y-2.5 font-medium">
          <p>为维护平台绿色运营秩序，保障用户合法权益，现就相关事项郑重声明：</p>
          <p>1. 本平台不提供任何形式的“包中”“必中”类结果担保，此类承诺均为相关方个人行为，与平台无关；</p>
          <p>2. 平台不参与用户间或用户与商家达成的“不中包退”等约定，因该类约定引发的纠纷，平台不承担责任；</p>
          <p>3. 用户在使用过程中遇问题，可通过官方指定渠道联系平台反馈，平台将依法依规处理；</p>
          <p>4. 严禁商家以“不中包退”等承诺诱导用户，一经发现，平台将对违规商家采取永久封号处罚并追究其责任。</p>
          <p>5. 平台仅提供绿色交流场所，不介入用户与商家间的具体交易或纠纷问题。</p>
          <p className="mt-4 font-bold text-gray-800">请用户提高风险意识，理性甄别各类服务承诺，避免权益受损。</p>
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

export default AnnouncementPage;
