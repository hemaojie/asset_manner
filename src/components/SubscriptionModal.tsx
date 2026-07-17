import React, { useState } from 'react';
import { X, Bell, ShieldCheck, Filter, Coins, Check } from 'lucide-react';
import { AssetType, AssetSource } from '../types';

interface SubscriptionModalProps {
  initialCustomerName?: string;
  initialAssetTitle?: string;
  onClose: () => void;
  onSubmitSubscription: (subscription: {
    customerName: string;
    region: string;
    types: AssetType[];
    sources: AssetSource[];
    priceRange: [number, number];
    minCommissionRate: number;
  }) => void;
}

export default function SubscriptionModal({
  initialCustomerName = '',
  initialAssetTitle = '',
  onClose,
  onSubmitSubscription
}: SubscriptionModalProps) {
  const [customerName, setCustomerName] = useState(initialCustomerName);
  const [region, setRegion] = useState('杭州市·西湖区');
  const [selectedTypes, setSelectedTypes] = useState<AssetType[]>(['住宅']);
  const [selectedSources, setSelectedSources] = useState<AssetSource[]>(['全网在拍', '高佣资产', '大打折扣', '无底价捡漏']);
  const [minPrice, setMinPrice] = useState('500');
  const [maxPrice, setMaxPrice] = useState('2000');
  const [minCommission, setMinCommission] = useState('3.0');

  const assetTypes: AssetType[] = ['住宅', '商业', '工业', '设备', '其他'];
  const assetSources: AssetSource[] = ['全网在拍', '高佣资产', '大打折扣', '无底价捡漏'];

  const toggleType = (type: AssetType) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter(t => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const toggleSource = (source: AssetSource) => {
    if (selectedSources.includes(source)) {
      setSelectedSources(selectedSources.filter(s => s !== source));
    } else {
      setSelectedSources([...selectedSources, source]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitSubscription({
      customerName: customerName || '私域客户群组',
      region,
      types: selectedTypes,
      sources: selectedSources,
      priceRange: [Number(minPrice) || 0, Number(maxPrice) || 99999],
      minCommissionRate: Number(minCommission) || 0
    });
  };

  return (
    <div className="absolute inset-0 bg-white z-50 flex flex-col animate-slide-up">
      
      {/* Sticky Header */}
      <div className="bg-[#101929] text-white p-4 flex justify-between items-center shrink-0 shadow-md">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-indigo-400" />
          <h2 className="text-sm font-bold tracking-wide">
            替客户圈子订阅资产
          </h2>
        </div>
      </div>

      {/* Body scrollarea */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-8">
        
        {/* Context Hint */}
        {initialAssetTitle && (
          <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-xs text-slate-600 leading-normal font-light">
            正在根据资产：<strong className="text-slate-900 font-bold">【{initialAssetTitle}】</strong> 的类似属性，为您的潜在买家群组设置订阅通知阈值。
          </div>
        )}

        {/* Security Statement */}
        <div className="bg-indigo-50 border border-indigo-150 p-4 rounded-2xl flex items-start gap-2 text-slate-600 text-xs">
          <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-indigo-800">100% 匿名隐私圈子订阅</p>
            <p className="text-[10px] text-indigo-600/90 leading-relaxed font-light">
              无需录入买家手机号或身份证。仅使用内部代号（例如: <em>“城西别墅群”、“金华重资产群”</em>），后台匹配最新爬虫抓取、破产重组或自营受托房源后，将仅向<strong>您的经纪人小程序</strong>发送告警，保护案源不外流。
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Subscribing circle name */}
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1">
              订阅客户代号 / 群组备注 <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="例如: 张总住宅意向 / 临平厂房配置群"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-white text-xs border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-[#101929]"
            />
          </div>

          {/* Region */}
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1">
              目标地理区域
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full bg-white text-xs border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-[#101929]"
            >
              <option value="不限区域">不限区域</option>
              <option value="杭州市·西湖区">杭州市 · 西湖区</option>
              <option value="杭州市·滨江区">杭州市 · 滨江区</option>
              <option value="杭州市·拱墅区">杭州市 · 拱墅区</option>
              <option value="宁波市·鄞州区">宁波市 · 鄞州区</option>
              <option value="温州市·鹿城区">温州市 · 鹿城区</option>
              <option value="苏州市·工业园区">苏州市 · 工业园区</option>
            </select>
          </div>

          {/* Asset Categories Multiple Checkbox */}
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1.5">
              订阅资产类目 (可多选)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {assetTypes.map(type => {
                const isSelected = selectedTypes.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleType(type)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1 transition-all ${
                      isSelected 
                        ? 'bg-[#101929] text-white border-[#101929]' 
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {type}
                    {isSelected && <Check className="w-3 h-3" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asset Sources (在拍资产类型) Multiple Checkbox */}
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1.5">
              在拍资产类型 (可多选) <span className="text-rose-500">*</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {assetSources.map(source => {
                const isSelected = selectedSources.includes(source);
                return (
                  <button
                    key={source}
                    type="button"
                    onClick={() => toggleSource(source)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1 transition-all ${
                      isSelected 
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' 
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {source}
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Range Inputs */}
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1">
              意向出资价格区间 (万元)
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="number"
                  placeholder="最低价格"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl pl-3 pr-7 py-2.5 focus:outline-none focus:border-[#101929]"
                />
                <span className="absolute right-2.5 top-3 text-[10px] text-slate-400">万</span>
              </div>
              <span className="text-slate-400 text-xs">至</span>
              <div className="relative flex-1">
                <input
                  type="number"
                  placeholder="最高价格"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl pl-3 pr-7 py-2.5 focus:outline-none focus:border-[#101929]"
                />
                <span className="absolute right-2.5 top-3 text-[10px] text-slate-400">万</span>
              </div>
            </div>
          </div>

          {/* Commission Rate threshold */}
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1">
              要求返佣比例最低阀值
            </label>
            <select
              value={minCommission}
              onChange={(e) => setMinCommission(e.target.value)}
              className="w-full bg-white text-xs border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-[#101929]"
            >
              <option value="0">不限 (包含全网无返佣在拍)</option>
              <option value="1.5">大于 1.5%</option>
              <option value="2.5">大于 2.5% (中高佣金房源)</option>
              <option value="3.5">大于 3.5% (秒结受托清盘资产)</option>
            </select>
          </div>

          {/* Floating Save Button */}
          <div className="pt-4">
            <button
              type="submit"
              id="btn-save-subscription"
              className="w-full bg-[#101929] hover:bg-slate-800 text-white text-xs font-bold py-3.5 rounded-2xl transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
            >
              确认订阅 · 开启全网大数据锁定
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
