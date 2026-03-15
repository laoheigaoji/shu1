import React, { useState } from 'react';
import { ChevronLeft, Info, CheckCircle2, X } from 'lucide-react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const PredictionDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('balance');

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <div className="bg-white px-3 py-2 flex items-center border-b border-gray-50 sticky top-0 z-20">
        <div className="flex-1 flex items-center justify-center space-x-1.5">
          <div className="w-4 h-4 rounded-full overflow-hidden border border-gray-100">
            <img src="https://picsum.photos/seed/lottery/50/50" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="font-bold text-gray-800 text-[12px]">新澳门-六叔公精选</h1>
        </div>
        <button className="text-[#2196F3]">
          <Info size={14} />
        </button>
      </div>

      {/* Main Card */}
      <div className="p-2 space-y-1.5 pb-24">
        {/* Title Section */}
        <div className="bg-white rounded-xl p-3 shadow-sm relative overflow-hidden border border-gray-50">
          <h2 className="text-[14px] font-bold text-gray-800 mb-2.5 leading-snug pr-8">
            新澳{id}期【精选⑨肖】二元体验🧧
          </h2>
          <div className="space-y-1 text-[10px] font-medium">
            <div className="flex justify-between">
              <span className="text-gray-400">发布于</span>
              <span className="text-gray-500">2026-03-15 15:30</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#FF5E00]">公开于</span>
              <span className="text-[#FF5E00]">2026-03-15 21:39</span>
            </div>
          </div>
          {/* Red Stamp */}
          <div className="absolute right-2 top-4 w-11 h-11 border-2 border-red-600/60 rounded-full flex items-center justify-center rotate-[15deg] pointer-events-none opacity-80">
            <div className="w-9 h-9 border border-red-600/60 rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-[10px]">红</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-white rounded-xl p-3 shadow-sm relative overflow-hidden border border-gray-50">
          <div className="absolute top-0 left-0 bg-[#FF9800] text-white text-[7px] px-1 py-0.5 rounded-br-lg font-bold">
            免责声明
          </div>
          <p className="mt-2 text-gray-400 text-[9px] leading-[1.4] font-medium">
            本付费内容为电子虚拟物品，解锁后不支持退款，所有文字、图片仅供参考，不保证连续性及任何承诺，自愿付费谨慎购买下单，购买即接受协议，本声明具有法律效力依据，请悉知！
          </p>
        </div>

        {/* Locked Content */}
        <div className="bg-white rounded-xl p-3 shadow-sm relative overflow-hidden min-h-[100px] flex flex-col items-center justify-center border border-gray-50">
          <div className="absolute top-0 left-0 bg-[#FF3D00] text-white text-[7px] px-1 py-0.5 rounded-br-lg font-bold">
            付费内容
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 bg-[#FFF3E0] rounded-2xl flex items-center justify-center text-[#FFB74D] shadow-inner">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 5a3 3 0 015-2.236A3 3 0 0114.83 6H16a2 2 0 110 4h-5V9a1 1 0 10-2 0v1H4a2 2 0 110-4h1.17C5.06 5.687 5 5.35 5 5zm4 8H5v2a2 2 0 002 2h2v-4zm2 4h2a2 2 0 002-2v-2h-4v4z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-[#FF5E00] text-[12px] font-bold tracking-wide">打赏解锁付费内容</span>
          </div>
        </div>

        {/* History */}
        <div className="bg-white rounded-xl p-2.5 shadow-sm relative overflow-hidden border border-gray-50">
          <div className="absolute top-0 left-0 bg-[#2196F3] text-white text-[7px] px-1 py-0.5 rounded-br-lg font-bold">
            往期记录
          </div>
          
          <div className="mt-2.5 space-y-2">
            <div className="space-y-0.5 pb-2 border-b border-gray-50">
              <h4 className="text-gray-700 font-bold text-[11px] leading-tight">新澳073期【精选⑨肖】二元体验🧧</h4>
              <p className="text-[#FF5E00] font-bold text-[13px] tracking-[0.1em]">蛇 龙 鼠 猪 牛 狗 鸡 马 虎</p>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-[8px] font-medium">发布于：2026-03-14 15:30</span>
                <div className="w-7 h-7 border-2 border-red-600 rounded-full flex items-center justify-center rotate-[15deg] opacity-90 shadow-sm">
                  <span className="text-red-600 font-bold text-[8px]">红</span>
                </div>
              </div>
            </div>

            <div className="space-y-0.5">
              <h4 className="text-gray-700 font-bold text-[11px] leading-tight">新澳072期【精选⑨肖】二元体验🧧</h4>
              <p className="text-[#FF5E00] font-bold text-[13px] tracking-[0.1em]">猴 蛇 牛 狗 鼠 猪 兔 龙 鸡</p>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-[8px] font-medium">发布于：2026-03-13 15:30</span>
                <div className="w-7 h-7 border-2 border-red-600/40 rounded-full flex items-center justify-center rotate-[15deg]">
                  <span className="text-red-600/40 font-bold text-[8px]">红</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-3 py-1.5 flex items-center space-x-3 z-30">
        <div className="flex-1">
          <span className="text-gray-500 text-[11px] font-medium">付费解锁：</span>
          <span className="text-[#FF3D00] font-bold text-[16px]">2元</span>
        </div>
        <button
          onClick={() => setShowPayment(true)}
          className="bg-[#FF3D00] hover:bg-[#E63600] text-white px-6 py-2 rounded-xl font-bold text-[13px] transition-all active:scale-[0.98] shadow-lg shadow-red-500/20"
        >
          打 赏 解 锁
        </button>
      </div>

      {/* Floating Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-2 left-2 w-7 h-7 bg-white/80 backdrop-blur-md text-gray-600 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-30 border border-gray-100"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-[2px]">
          <div className="w-full max-w-md bg-white rounded-t-[1.5rem] p-5 animate-in slide-in-from-bottom duration-300 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[18px] font-bold text-gray-800 flex-1 text-center pl-8">支付金额：¥ 2</h3>
              <button onClick={() => setShowPayment(false)} className="text-gray-300 hover:text-gray-500 transition-colors">
                <X size={22} />
              </button>
            </div>

            <div className="space-y-3 mb-8">
              <button
                onClick={() => setPaymentMethod('balance')}
                className={cn(
                  'w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all',
                  paymentMethod === 'balance' ? 'border-blue-500 bg-blue-50/30' : 'border-gray-50 bg-gray-50/50'
                )}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#FF9800] rounded-full flex items-center justify-center text-white shadow-sm">
                    <span className="font-bold text-base">¥</span>
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800 text-[14px]">余额支付</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">账户余额：0.00 <Link to="/recharge" className="text-[#2196F3] font-bold">充值</Link></div>
                  </div>
                </div>
                <div className={cn(
                  'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                  paymentMethod === 'balance' ? 'bg-[#2196F3] border-[#2196F3]' : 'border-gray-200'
                )}>
                  {paymentMethod === 'balance' && <CheckCircle2 size={14} className="text-white" />}
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod('alipay')}
                className={cn(
                  'w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all',
                  paymentMethod === 'alipay' ? 'border-blue-500 bg-blue-50/30' : 'border-gray-50 bg-gray-50/50'
                )}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#2196F3] rounded-full flex items-center justify-center text-white shadow-sm">
                    <span className="font-bold text-base">支</span>
                  </div>
                  <div className="font-bold text-gray-800 text-[14px]">支付宝</div>
                </div>
                <div className={cn(
                  'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                  paymentMethod === 'alipay' ? 'bg-[#2196F3] border-[#2196F3]' : 'border-gray-200'
                )}>
                  {paymentMethod === 'alipay' && <CheckCircle2 size={14} className="text-white" />}
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod('wechat')}
                className={cn(
                  'w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all',
                  paymentMethod === 'wechat' ? 'border-blue-500 bg-blue-50/30' : 'border-gray-50 bg-gray-50/50'
                )}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#00C853] rounded-full flex items-center justify-center text-white shadow-sm">
                    <span className="font-bold text-base">微</span>
                  </div>
                  <div className="font-bold text-gray-800 text-[14px]">微信支付</div>
                </div>
                <div className={cn(
                  'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                  paymentMethod === 'wechat' ? 'bg-[#2196F3] border-[#2196F3]' : 'border-gray-200'
                )}>
                  {paymentMethod === 'wechat' && <CheckCircle2 size={14} className="text-white" />}
                </div>
              </button>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowPayment(false)}
                className="flex-1 py-3 rounded-2xl bg-gray-100 text-gray-500 font-bold text-[15px] hover:bg-gray-200 transition-colors"
              >
                取 消
              </button>
              <button className="flex-1 py-3 rounded-2xl bg-[#FF3D00] text-white font-bold text-[15px] hover:bg-[#E63600] transition-all shadow-lg shadow-red-500/20 active:scale-[0.98]">
                立 即 付 款
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictionDetailPage;
