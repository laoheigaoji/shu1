import React, { useState } from 'react';
import { ChevronLeft, Camera, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const FeedbackPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('submit');

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <div className="bg-white px-3 py-2 flex items-center border-b border-gray-50 sticky top-0 z-20">
        <h1 className="flex-1 text-center font-bold text-gray-800 text-[13px]">意见反馈</h1>
      </div>

      {/* Tabs */}
      <div className="bg-white flex border-b border-gray-50">
        <button
          onClick={() => setActiveTab('submit')}
          className={cn(
            'flex-1 py-2 text-[12px] font-bold transition-all relative',
            activeTab === 'submit' ? 'text-[#2196F3]' : 'text-gray-400'
          )}
        >
          提交反馈
          {activeTab === 'submit' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#2196F3] rounded-full"></div>}
        </button>
        <button
          onClick={() => setActiveTab('records')}
          className={cn(
            'flex-1 py-2 text-[12px] font-bold transition-all relative',
            activeTab === 'records' ? 'text-[#2196F3]' : 'text-gray-400'
          )}
        >
          反馈记录
          {activeTab === 'records' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#2196F3] rounded-full"></div>}
        </button>
      </div>

      {activeTab === 'submit' ? (
        <div className="p-2 space-y-2 pb-10">
          <div className="bg-white rounded-xl p-3.5 shadow-sm space-y-3 border border-gray-50">
            <div className="space-y-1.5">
              <label className="text-gray-500 text-[10px] font-bold px-1">反馈类型</label>
              <div className="grid grid-cols-3 gap-1">
                {['功能建议', '内容错误', '其他问题'].map((type) => (
                  <button
                    key={type}
                    className="py-1 rounded-lg border border-gray-100 bg-[#F7F8FA] text-gray-600 text-[10px] font-medium active:bg-blue-50 active:text-[#2196F3] active:border-blue-200 transition-all"
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-gray-500 text-[10px] font-bold px-1">联系方式</label>
              <input
                type="text"
                placeholder="请输入手机号或微信号"
                className="w-full bg-[#F7F8FA] border-none rounded-lg py-2 px-3 text-[12px] font-medium focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300"
              />
            </div>

            <div className="space-y-1">
              <label className="text-gray-500 text-[10px] font-bold px-1">反馈内容</label>
              <textarea
                placeholder="请详细描述您遇到的问题 or 建议..."
                rows={3}
                className="w-full bg-[#F7F8FA] border-none rounded-lg py-2 px-3 text-[12px] font-medium focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300 resize-none"
              ></textarea>
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-500 text-[10px] font-bold px-1">上传图片 (选填)</label>
              <button className="w-14 h-14 bg-[#F7F8FA] rounded-xl flex flex-col items-center justify-center text-gray-300 border-2 border-dashed border-gray-100 hover:border-blue-200 hover:text-blue-300 transition-all">
                <Camera size={20} />
                <span className="text-[8px] mt-0.5 font-bold">添加图片</span>
              </button>
            </div>

            <button className="w-full bg-[#2196F3] hover:bg-[#1E88E5] text-white py-2.5 rounded-xl font-bold text-[14px] shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98]">
              提交反馈
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm border border-gray-50">
            <Info size={28} className="text-gray-200" />
          </div>
          <p className="text-[11px] font-medium">暂无反馈记录</p>
        </div>
      )}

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

export default FeedbackPage;
