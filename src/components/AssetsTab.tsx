import React, { useState, useMemo } from 'react';
import { 
  Search, Coins, Percent, Clock, ArrowLeft, CheckCircle2 
} from 'lucide-react';
import { Asset } from '../types';

export type MainTab = '全网在拍' | '高佣资产' | '大打折扣' | '无底价捡漏';

export interface AssetsTabProps {
  assets: Asset[];
  onSelectAsset: (asset: Asset) => void;
  onOpenReportModal: (asset: Asset) => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  activeMainTab: MainTab;
  onActiveMainTabChange: (tab: MainTab) => void;
}

const mainTabs: MainTab[] = ['全网在拍', '高佣资产', '大打折扣', '无底价捡漏'];
const subCategories = ['全部', '住宅', '商业', '工业', '其他'];

export default function AssetsTab({
  assets,
  onSelectAsset,
  onOpenReportModal,
  searchQuery,
  onSearchQueryChange,
  activeMainTab,
  onActiveMainTabChange
}: AssetsTabProps) {
  const [selectedSubType, setSelectedSubType] = useState<string>('全部');
  const [quoteSubmitted, setQuoteSubmitted] = useState<string | null>(null);
  const [customQuote, setCustomQuote] = useState<string>('');

  // Filtering Logic
  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      // 1. Exclude '设备' type entirely from any public lists
      if (asset.type === '设备') return false;

      // 2. Filter by tab-specific conditions
      if (activeMainTab === '高佣资产') {
        // High commission: strictly is source '高佣资产' or has commissionRate >= 3.0
        if (asset.source !== '高佣资产' && (!asset.commissionRate || asset.commissionRate < 3.0)) {
          return false;
        }
      } else if (activeMainTab === '大打折扣') {
        // Deep discount: discount <= 5.0 (i.e. <= 5折)
        if (asset.discount > 5.0) return false;
      } else if (activeMainTab === '无底价捡漏') {
        // Bargain: source is '无底价捡漏' or discount <= 4.0
        if (asset.source !== '无底价捡漏' && asset.discount > 4.0) return false;
      } else {
        // '全网在拍' Tab - show standard listed assets
        if (asset.source !== '全网在拍' && asset.source !== '大打折扣') return false;
      }

      // 3. Subcategory Type Filter (住宅, 商业, etc.)
      if (selectedSubType !== '全部' && asset.type !== selectedSubType) {
        return false;
      }

      // 4. Keyword search (Title, Region, Community)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = asset.title.toLowerCase().includes(query);
        const matchesRegion = asset.region.toLowerCase().includes(query);
        const matchesCommunity = asset.community.toLowerCase().includes(query);
        if (!matchesTitle && !matchesRegion && !matchesCommunity) return false;
      }

      return true;
    });
  }, [assets, activeMainTab, selectedSubType, searchQuery]);

  const handleQuoteSubmit = (assetId: string) => {
    if (!customQuote.trim()) return;
    setQuoteSubmitted(assetId);
    setCustomQuote('');
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header Bar */}
      <div className="bg-[#0B192C] px-4 py-3 shrink-0 flex items-center gap-3 shadow-md z-20">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="搜索资产、地区、地区关键字..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="w-full bg-[#1e2e4a] text-xs text-white placeholder-slate-400 rounded-full pl-9 pr-4 py-2.5 border border-slate-700/50 focus:outline-none focus:border-blue-400"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Primary Four Tabs */}
      <div className="bg-white border-b border-slate-100 flex justify-between px-2 shrink-0 select-none z-10 shadow-xs">
        {mainTabs.map((tab) => {
          const isActive = activeMainTab === tab;
          return (
            <button
              key={tab}
              onClick={() => {
                onActiveMainTabChange(tab);
                setSelectedSubType('全部');
              }}
              className="py-3 px-1.5 text-xs font-semibold relative transition-colors focus:outline-none flex items-center gap-1 cursor-pointer"
            >
              <span className={isActive ? 'text-blue-600 font-bold' : 'text-slate-500'}>
                {tab}
              </span>
              {tab === '高佣资产' && (
                <span className="bg-rose-500 text-white text-[8px] scale-95 px-1 py-0.2 rounded-full font-bold">
                  荐
                </span>
              )}
              {tab === '无底价捡漏' && (
                <span className="bg-sky-500 text-white text-[8px] scale-95 px-1 py-0.2 rounded-full font-bold">
                  漏
                </span>
              )}
              {isActive && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-1 bg-blue-600 rounded-full"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Secondary Categories Filter */}
      <div className="bg-slate-50 py-2.5 px-4 flex gap-2 overflow-x-auto no-scrollbar border-b border-slate-100 shrink-0">
        {subCategories.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubType(sub)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              selectedSubType === sub
                ? 'bg-blue-600 text-white font-semibold shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Asset Grid / List Section */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto pb-24">
        {filteredAssets.map((asset) => {
          const isHighCommission = activeMainTab === '高佣资产' || (asset.commissionRate && asset.commissionRate >= 2.5);
          const isDiscountTab = activeMainTab === '大打折扣';
          const isNoReserve = activeMainTab === '无底价捡漏';

          return (
            <div 
              key={asset.id} 
              className="bg-white rounded-3xl border border-slate-150 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              {/* Card Header Media */}
              <div 
                className="relative w-full h-44 bg-slate-100 cursor-pointer"
                onClick={() => onSelectAsset(asset)}
              >
                <img
                  src={asset.imageUrl}
                  alt={asset.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Top-Right Prominent High Commission Badge */}
                {isHighCommission && activeMainTab === '高佣资产' && (
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-600 text-slate-950 font-black px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-1.5 z-10 border border-white/30 scale-105 animate-pulse">
                    <Coins className="w-4 h-4 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
                    <span className="text-xs font-bold text-white">佣金比例 <strong className="text-sm font-black text-yellow-300">{asset.commissionRate}%</strong></span>
                  </div>
                )}

                {/* Diagonal Ribbon for '法拍' / '受托处置' / '债权资产' / '平台协助' */}
                <div className="absolute top-0 left-0 w-16 h-16 overflow-hidden pointer-events-none z-10">
                  <div className={`absolute top-[8px] left-[-24px] w-[72px] bg-gradient-to-r ${
                    (asset.tags && asset.tags[0]) === '受托处置' || asset.isSelfRun
                      ? 'from-purple-600 to-indigo-600' 
                      : (asset.tags && asset.tags[0]) === '债权资产'
                        ? 'from-amber-600 to-orange-600'
                        : 'from-blue-600 to-indigo-600'
                  } text-white text-[7.5px] font-bold py-0.5 text-center transform -rotate-45 shadow-sm`}>
                    {(asset.tags && asset.tags[0]) || (asset.isSelfRun ? '受托处置' : '法拍')}
                  </div>
                </div>

                {/* Left Header Overlay Badge for Extra Info */}
                <div className="absolute top-3 left-14 flex flex-col gap-1.5 items-start">
                  {isHighCommission && activeMainTab !== '全网在拍' && activeMainTab !== '大打折扣' && activeMainTab !== '高佣资产' && (
                    <span className="bg-rose-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1 backdrop-blur-xs">
                      <Percent className="w-3 h-3 shrink-0" /> 佣金 {asset.commissionRate}%
                    </span>
                  )}
                </div>

                {/* Bottom stats overlay info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent p-3 pt-6 flex justify-between items-baseline text-white">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs opacity-75">当前</span>
                    <span className="text-lg font-bold font-mono">¥{asset.currentPrice}万</span>
                    <span className="text-[10px] opacity-75 ml-1 font-sans">评估价 ¥{asset.evalPrice}万</span>
                  </div>
                  {/* Avoid duplicated discount displays on discount tab */}
                  {!isDiscountTab && (
                    <span className="text-xs bg-emerald-500/90 text-white font-bold px-2.5 py-0.5 rounded-md backdrop-blur-xs text-[10px]">
                      {asset.discount}折
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 
                    onClick={() => onSelectAsset(asset)}
                    className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 hover:text-[#101929] cursor-pointer"
                  >
                    {asset.isSelfRun && (
                      <span className="inline-block bg-amber-500 text-slate-950 text-[9px] font-black px-1.5 py-0.2 rounded mr-1 align-middle shadow-xs">
                        自营
                      </span>
                    )}
                    <span className="align-middle">{asset.title}</span>
                  </h4>

                  {/* High Commission prominent banner highlight */}
                  {activeMainTab === '高佣资产' && (
                    <div className="mt-3 bg-gradient-to-r from-red-600 via-rose-600 to-orange-600 border border-red-500 rounded-2xl p-4 flex justify-between items-center shadow-lg text-white">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="bg-yellow-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-0.5 shadow-sm">
                            👑 极速分佣
                          </span>
                          <span className="text-xs font-black text-yellow-200">
                            预计佣金约 ¥{(asset.currentPrice * (asset.commissionRate || 3.0) / 100).toFixed(1)}万+
                          </span>
                        </div>
                        <p className="text-[10px] text-red-100 font-light">
                          合作跟单签约保障 · 佣金一秒结算拨付
                        </p>
                      </div>
                      <div className="text-right shrink-0 pl-3 border-l border-white/20">
                        <span className="text-2xl font-black text-yellow-300 font-mono tracking-tight">
                          {asset.commissionRate}%
                        </span>
                        <p className="text-[9px] text-red-100 font-bold">
                          高额提佣
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Price comparison / discount highlighting bar */}
                  {isDiscountTab && (
                    <div className="mt-3 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 border border-purple-800 rounded-2xl p-4 flex justify-between items-center shadow-lg text-white">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="bg-gradient-to-r from-red-600 to-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-sm">
                            折上折
                          </span>
                          <span className="text-xs font-black text-rose-300">
                            已省 ¥{(asset.evalPrice - asset.currentPrice).toFixed(0)}万
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-300 font-light">
                          评估价 ¥{asset.evalPrice}万 → 当前价 ¥{asset.currentPrice}万
                        </p>
                      </div>
                      <div className="flex flex-col items-center justify-center bg-gradient-to-br from-red-600 to-rose-600 text-white font-black px-4 py-2 rounded-2xl shadow-md border border-red-500 shrink-0 scale-110">
                        <span className="text-xs text-white/80 font-bold leading-none mb-0.5">折扣率</span>
                        <span className="text-xl font-black font-mono leading-none">{asset.discount} 折</span>
                      </div>
                    </div>
                  )}

                  {/* Badges and Stickers Row */}
                  {activeMainTab !== '全网在拍' && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {isDiscountTab && (
                        <span className="bg-rose-50 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-rose-200/50 flex items-center gap-0.5">
                          📉 降幅达 {Math.round((1 - (asset.currentPrice / asset.evalPrice)) * 100)}%
                        </span>
                      )}
                      {isDiscountTab && asset.commissionRate && (
                        <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-0.5 rounded-md border border-slate-200/60 font-light">
                          合作佣金 {asset.commissionRate}%
                        </span>
                      )}
                      {asset.hasImmediateReward && (
                        <span className="bg-amber-50 text-amber-700 text-[10px] px-2 py-0.5 rounded-md border border-amber-200/50 flex items-center gap-0.5">
                          🎁 举牌即奖 (限量)
                        </span>
                      )}
                      {asset.isInstantSettlement && (
                        <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-md border border-emerald-200/50 flex items-center gap-0.5">
                          ⚡ 秒结佣
                        </span>
                      )}
                    </div>
                  )}

                  {/* Spec Row */}
                  <div className="grid grid-cols-3 gap-1 py-2.5 my-2.5 border-y border-slate-50 text-slate-500 text-xs text-center">
                    <div>
                      <p className="text-[10px] text-slate-400">建筑面积</p>
                      <p className="font-semibold text-slate-800 mt-0.5">{asset.area}㎡</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">房屋用途</p>
                      <p className="font-semibold text-slate-800 mt-0.5 truncate px-1">{asset.usage || '住宅'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">所在区域</p>
                      <p className="font-semibold text-slate-800 mt-0.5 truncate px-1">{asset.region.split('·')[1] || '西湖区'}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Footer Custom Layout based on category */}
                {isNoReserve ? (
                  // No Reserve flow-auction offering box
                  <div className="mt-2.5 bg-sky-50/50 border border-sky-100 rounded-xl p-3">
                    <p className="text-[11px] text-sky-800 leading-relaxed font-light">
                      流拍再买：请替您的客户发起议价申请。缴纳费用后，大宗处置财务团队将在5个工作日内给与官方反馈。
                    </p>
                    
                    {quoteSubmitted === asset.id ? (
                      <div className="mt-3 bg-emerald-50 text-emerald-800 p-2 rounded-lg text-xs font-semibold text-center flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ✓ 议价申请提交成功！专人将在5日内接洽。
                      </div>
                    ) : (
                      <div className="mt-3 flex gap-2">
                        <div className="relative flex-1">
                          <input
                            type="number"
                            placeholder="输入意向报价(万)"
                            value={customQuote}
                            onChange={(e) => setCustomQuote(e.target.value)}
                            className="w-full bg-white text-xs border border-sky-200 rounded-lg pl-3 pr-8 py-1.5 focus:outline-none focus:border-sky-500"
                          />
                          <span className="absolute right-2.5 top-1.5 text-xs text-slate-400">万</span>
                        </div>
                        <button
                          onClick={() => handleQuoteSubmit(asset.id)}
                          className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shrink-0 transition-colors cursor-pointer"
                        >
                          提交报价
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  // Standard Call-to-action Row (我要报备)
                  <div className="flex justify-between items-center mt-3 pt-2">
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 2026.07.28 结束
                    </span>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => onSelectAsset(asset)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer"
                      >
                        详情
                      </button>
                      
                      <button
                        onClick={() => onOpenReportModal(asset)}
                        id={`btn-claim-${asset.id}`}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-1.5 rounded-xl transition-colors shadow-xs hover:shadow-md cursor-pointer flex items-center gap-1"
                      >
                        <Coins className="w-3.5 h-3.5" /> 
                        {isHighCommission ? '我要抢佣' : '我要报备'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {filteredAssets.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
            <Percent className="w-10 h-10 text-slate-300 mx-auto stroke-1" />
            <p className="text-xs text-slate-500 mt-2">暂无符合筛选条件的置顶房源/资产</p>
          </div>
        )}
      </div>
    </div>
  );
}
