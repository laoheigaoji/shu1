import React, { useState } from 'react';
import { ChevronLeft, Info, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const MerchantApplyPage = () => {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <div className="bg-white px-3 py-2 flex items-center border-b border-gray-50 sticky top-0 z-20">
        <h1 className="flex-1 text-center font-bold text-gray-800 text-[13px]">商家入驻</h1>
      </div>

      <div className="p-2 space-y-2 pb-10">
        {/* Warning Box */}
        <div className="bg-[#FFF3E0] rounded-lg p-2 flex items-start space-x-2 border border-orange-100/50">
          <Info className="text-[#FF9800] shrink-0 mt-0.5" size={12} />
          <p className="text-[#FF9800] text-[9px] leading-[1.4] font-medium">
            温馨提示：请如实填写申请信息，我们将在1-3个工作日内完成审核。
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl p-3.5 shadow-sm space-y-3 border border-gray-50">
          <div className="space-y-1">
            <label className="text-gray-500 text-[10px] font-bold px-1">真实姓名</label>
            <input
              type="text"
              placeholder="请输入您的真实姓名"
              className="w-full bg-[#F7F8FA] border-none rounded-lg py-2 px-3 text-[12px] font-medium focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300"
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-500 text-[10px] font-bold px-1">手机号码</label>
            <div className="flex space-x-1">
              <input
                type="tel"
                placeholder="请输入手机号"
                className="flex-1 bg-[#F7F8FA] border-none rounded-lg py-2 px-3 text-[12px] font-medium focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300"
              />
              <button className="bg-[#2196F3] text-white px-2 py-2 rounded-lg text-[10px] font-bold whitespace-nowrap active:scale-[0.95] transition-all shadow-md shadow-blue-500/10">
                获取验证码
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-gray-500 text-[10px] font-bold px-1">验证码</label>
            <input
              type="text"
              placeholder="请输入验证码"
              className="w-full bg-[#F7F8FA] border-none rounded-lg py-2 px-3 text-[12px] font-medium focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300"
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-500 text-[10px] font-bold px-1">微信号</label>
            <input
              type="text"
              placeholder="请输入您的微信号"
              className="w-full bg-[#F7F8FA] border-none rounded-lg py-2 px-3 text-[12px] font-medium focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300"
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-500 text-[10px] font-bold px-1">粉丝数量</label>
            <input
              type="number"
              placeholder="请输入您的粉丝数量"
              className="w-full bg-[#F7F8FA] border-none rounded-lg py-2 px-3 text-[12px] font-medium focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300"
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-500 text-[10px] font-bold px-1">申请说明</label>
            <textarea
              placeholder="请简单描述您的优势和入驻原因"
              rows={2}
              className="w-full bg-[#F7F8FA] border-none rounded-lg py-2 px-3 text-[12px] font-medium focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300 resize-none"
            ></textarea>
          </div>

          <div className="flex items-start space-x-2 pt-0.5">
            <button
              onClick={() => setAgreed(!agreed)}
              className={cn(
                'w-3.5 h-3.5 rounded border-2 flex items-center justify-center transition-all mt-0.5',
                agreed ? 'bg-[#2196F3] border-[#2196F3]' : 'border-gray-200'
              )}
            >
              {agreed && <CheckCircle2 size={8} className="text-white" />}
            </button>
            <p className="text-[9px] text-gray-400 leading-relaxed font-medium">
              我已阅读并同意 <span className="text-[#2196F3] font-bold">《商家入驻协议》</span> 和 <span className="text-[#2196F3] font-bold">《隐私政策》</span>
            </p>
          </div>

          <button className="w-full bg-[#2196F3] hover:bg-[#1E88E5] text-white py-2.5 rounded-xl font-bold text-[14px] shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98]">
            提交申请
          </button>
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

export default MerchantApplyPage;
