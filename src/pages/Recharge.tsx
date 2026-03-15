import React, { useState } from 'react';
import { ChevronLeft, Info, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const RechargePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('recharge');
  const [amount, setAmount] = useState('10');
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('alipay');

  const amounts = ['10', '20', '50', '100', '200', '500'];

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <div className="bg-white px-3 py-2.5 flex items-center border-b border-gray-50 sticky top-0 z-20">
        <h1 className="flex-1 text-center font-bold text-gray-800 text-[14px]">账户充值</h1>
      </div>

      {/* Tabs */}
      <div className="bg-white flex border-b border-gray-50">
        <button
          onClick={() => setActiveTab('recharge')}
          className={cn(
            'flex-1 py-2.5 text-[13px] font-bold transition-all relative',
            activeTab === 'recharge' ? 'text-[#2196F3]' : 'text-gray-400'
          )}
        >
          余额充值
          {activeTab === 'recharge' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#2196F3] rounded-full"></div>}
        </button>
        <button
          onClick={() => setActiveTab('records')}
          className={cn(
            'flex-1 py-2.5 text-[13px] font-bold transition-all relative',
            activeTab === 'records' ? 'text-[#2196F3]' : 'text-gray-400'
          )}
        >
          充值记录
          {activeTab === 'records' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#2196F3] rounded-full"></div>}
        </button>
      </div>

      {activeTab === 'recharge' ? (
        <div className="p-2.5 space-y-3 pb-10">
          {/* Warning Box */}
          <div className="bg-[#FFF3E0] rounded-lg p-2.5 flex items-start space-x-2 border border-orange-100/50">
            <Info className="text-[#FF9800] shrink-0 mt-0.5" size={14} />
            <p className="text-[#FF9800] text-[10px] leading-[1.5] font-medium">
              温馨提示：充值金额仅用于打赏专家，不支持提现、转账等操作，请根据需求充值。
            </p>
          </div>

          {/* Amount Selection */}
          <div className="space-y-2">
            <h3 className="text-gray-800 font-bold text-[13px] px-1">选择充值金额</h3>
            <div className="grid grid-cols-3 gap-1.5">
              {amounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => {
                    setAmount(amt);
                    setCustomAmount('');
                  }}
                  className={cn(
                    'py-2.5 rounded-xl border-2 font-bold text-[14px] transition-all active:scale-[0.95]',
                    amount === amt && !customAmount
                      ? 'border-[#2196F3] bg-blue-50/30 text-[#2196F3]'
                      : 'border-white bg-white text-gray-600 shadow-sm'
                  )}
                >
                  {amt}元
                </button>
              ))}
            </div>
            <div className="relative mt-1">
              <input
                type="number"
                placeholder="自定义金额"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setAmount('');
                }}
                className="w-full bg-white border-none rounded-xl py-2.5 px-3.5 text-[13px] font-bold shadow-sm focus:ring-1 focus:ring-blue-400/50 placeholder:text-gray-300"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-[12px]">元</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-2">
            <h3 className="text-gray-800 font-bold text-[13px] px-1">选择支付方式</h3>
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-50">
              <button
                onClick={() => setPaymentMethod('alipay')}
                className="w-full flex items-center justify-between p-3.5 hover:bg-gray-50 transition-colors border-b border-gray-50"
              >
                <div className="flex items-center space-x-2.5">
                  <div className="w-7 h-7 bg-[#2196F3] rounded-full flex items-center justify-center text-white shadow-sm">
                    <span className="font-bold text-xs">支</span>
                  </div>
                  <span className="font-bold text-gray-800 text-[13px]">支付宝</span>
                </div>
                <div className={cn(
                  'w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-all',
                  paymentMethod === 'alipay' ? 'bg-[#2196F3] border-[#2196F3]' : 'border-gray-200'
                )}>
                  {paymentMethod === 'alipay' && <CheckCircle2 size={12} className="text-white" />}
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod('wechat')}
                className="w-full flex items-center justify-between p-3.5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <div className="w-7 h-7 bg-[#00C853] rounded-full flex items-center justify-center text-white shadow-sm">
                    <span className="font-bold text-xs">微</span>
                  </div>
                  <span className="font-bold text-gray-800 text-[13px]">微信支付</span>
                </div>
                <div className={cn(
                  'w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-all',
                  paymentMethod === 'wechat' ? 'bg-[#2196F3] border-[#2196F3]' : 'border-gray-200'
                )}>
                  {paymentMethod === 'wechat' && <CheckCircle2 size={12} className="text-white" />}
                </div>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-1">
            <button className="w-full bg-[#2196F3] hover:bg-[#1E88E5] text-white py-3 rounded-xl font-bold text-[15px] shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98]">
              立即充值
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm border border-gray-50">
            <Info size={28} className="text-gray-200" />
          </div>
          <p className="text-[12px] font-medium">暂无充值记录</p>
        </div>
      )}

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

export default RechargePage;
