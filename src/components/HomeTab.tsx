import React, { useState } from 'react';
import { Asset, AssetType, ReportStep } from '../types';
import { mockAssets } from '../data';
import { TrendingUp, Coins, FileText, Share2, Clipboard, ShieldCheck, ChevronRight, ArrowUpRight } from 'lucide-react';

interface HomeTabProps {
  assets: Asset[];
  reportsCount: number;
  activeReportsCount: number;
  estimatedCommissionSum: number;
  onNavigateTab: (tabIndex: number) => void;
  onSelectAsset: (asset: Asset) => void;
  onOpenReportModal: (asset?: Asset) => void;
  onOpenSubscriptionModal: () => void;
  onNavigateToReportedCustomers?: () => void;
}

export default function HomeTab({
  assets,
  reportsCount,
  activeReportsCount,
  estimatedCommissionSum,
  onNavigateTab,
  onSelectAsset,
  onOpenReportModal,
  onOpenSubscriptionModal,
  onNavigateToReportedCustomers,
}: HomeTabProps) {
  const [selectedType, setSelectedType] = useState<AssetType | '全部'>('全部');

  // Filter "全网在拍" assets
  const wholeNetworkAssets = assets.filter(a => {
    const matchesTab = selectedType === '全部' || a.type === selectedType;
    return matchesTab;
  });

  // Sort: self-run (自营) first, then by viewCount
  const sortedWholeNetworkAssets = [...wholeNetworkAssets].sort((a, b) => {
    if (a.isSelfRun && !b.isSelfRun) return -1;
    if (!a.isSelfRun && b.isSelfRun) return 1;
    return (b.viewCount || 0) - (a.viewCount || 0);
  });

  const categories: (AssetType | '全部')[] = ['全部', '住宅', '商业', '工业', '其他'];

  return (
    <div className="flex-1 flex flex-col pb-20">
      
      {/* Top Banner Branding */}
      <div className="bg-gradient-to-b from-[#0B192C] via-[#0f2544] to-[#1E3E62] text-white px-4 pt-4 pb-6 relative overflow-hidden">
        {/* Subtle decorative mesh background */}
        <div className="absolute right-0 bottom-0 opacity-15 pointer-events-none transform translate-y-4">
          <svg className="w-48 h-48 text-cyan-400" fill="currentColor" viewBox="0 0 100 100">
            <polygon points="50,15 90,85 10,85" />
          </svg>
        </div>
        
        <h2 className="text-xl font-bold leading-snug tracking-wide bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent">
          链接优质资产 共赢处置收益
        </h2>
        <p className="text-xs text-blue-200 mt-1.5 font-light">
          一站式专业的资产处置、分佣与销售服务平台
        </p>

        {/* Today's Data Card (今日数据) */}
        <div className="mt-5 bg-[#0B192C]/75 border border-cyan-500/20 rounded-2xl p-4 shadow-[0_0_20px_rgba(34,211,238,0.15)] backdrop-blur-sm relative z-10">
          <div className="flex justify-between items-center pb-2.5 border-b border-blue-900/40">
            <span className="text-xs text-blue-100 font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
              今日核心数据
            </span>
            <span className="text-[10px] text-blue-300 font-mono">实时更新 2026-07-15</span>
          </div>

          <div className="grid grid-cols-4 gap-1 mt-3">
            <div className="text-center">
              <p className="text-[10px] text-blue-200">新增资产</p>
              <p className="text-base font-bold text-cyan-400 mt-0.5">128</p>
            </div>
            <div className="text-center border-l border-blue-900/40">
              <p className="text-[10px] text-blue-200">可认领资产</p>
              <p className="text-base font-bold text-sky-400 mt-0.5">36</p>
            </div>
            <button 
              type="button"
              onClick={() => onNavigateToReportedCustomers?.()}
              className="text-center border-l border-blue-900/40 bg-transparent cursor-pointer hover:opacity-85 transition-all focus:outline-none flex flex-col items-center justify-center p-0 w-full"
              title="查看待跟进资产与报备买家"
            >
              <p className="text-[10px] text-blue-200">待跟进资产</p>
              <p className="text-base font-bold text-blue-400 mt-0.5 flex items-center gap-0.5">
                {activeReportsCount || 15}
                <ArrowUpRight className="w-2.5 h-2.5 opacity-70" />
              </p>
            </button>
            <div className="text-center border-l border-blue-900/40">
              <p className="text-[10px] text-blue-200">预计佣金(元)</p>
              <p className="text-base font-bold text-cyan-300 mt-0.5 truncate px-0.5">
                {estimatedCommissionSum ? estimatedCommissionSum.toLocaleString() : '8,620'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Menu Links (4 Quick Actions) */}
      <div className="px-4 -mt-3.5 relative z-20">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 grid grid-cols-4 gap-2 text-center">
          <button 
            onClick={() => onOpenReportModal()}
            id="btn-quick-report"
            className="flex flex-col items-center group cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full bg-cyan-50 flex justify-center items-center group-hover:scale-105 transition-transform">
              <Clipboard className="w-5.5 h-5.5 text-cyan-600" />
            </div>
            <span className="text-[11px] text-slate-700 font-medium mt-1.5">资产认领</span>
          </button>

          <button 
            onClick={() => onNavigateTab(2)}
            id="btn-quick-customers"
            className="flex flex-col items-center group cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full bg-blue-50 flex justify-center items-center group-hover:scale-105 transition-transform">
              <Share2 className="w-5.5 h-5.5 text-blue-600" />
            </div>
            <span className="text-[11px] text-slate-700 font-medium mt-1.5">客户管理</span>
          </button>

          <button 
            onClick={onOpenSubscriptionModal}
            id="btn-quick-subscribe"
            className="flex flex-col items-center group cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full bg-indigo-50 flex justify-center items-center group-hover:scale-105 transition-transform">
              <FileText className="w-5.5 h-5.5 text-indigo-600" />
            </div>
            <span className="text-[11px] text-slate-700 font-medium mt-1.5">资产订阅</span>
          </button>

          <button 
            onClick={() => onNavigateTab(3)}
            id="btn-quick-commissions"
            className="flex flex-col items-center group cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full bg-amber-50 flex justify-center items-center group-hover:scale-105 transition-transform">
              <Coins className="w-5.5 h-5.5 text-amber-600" />
            </div>
            <span className="text-[11px] text-slate-700 font-medium mt-1.5">我的佣金</span>
          </button>
        </div>
      </div>

      {/* Whole Network Auction Assets Section */}
      <div className="mt-6 px-4">
        <div className="flex justify-between items-baseline mb-3">
          <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
            <span className="w-1 h-3.5 bg-blue-600 rounded-full"></span>
            全网在拍资产
          </h3>
          <button 
            onClick={() => onNavigateTab(1)}
            className="text-[10px] text-blue-600 font-semibold flex items-center hover:text-blue-800"
          >
            查看更多 <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Secondary Category Filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedType(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedType === cat
                  ? 'bg-blue-600 text-white border-blue-600 shadow-[0_2px_10px_rgba(37,99,235,0.25)]'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asset Cards List */}
        <div className="space-y-3 mt-1.5">
          {sortedWholeNetworkAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => onSelectAsset(asset)}
              className="bg-white rounded-2xl border border-slate-100 p-3 shadow-xs hover:shadow-sm cursor-pointer flex gap-3 transition-shadow relative overflow-hidden"
            >
              {/* Image with Tag Overlay */}
              <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <img
                  src={asset.imageUrl}
                  alt={asset.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Diagonal Ribbon for '法拍' / '受托处置' / '债权资产' */}
                <div className="absolute top-0 left-0 w-14 h-14 overflow-hidden pointer-events-none z-10">
                  <div className={`absolute top-[6px] left-[-22px] w-[68px] bg-gradient-to-r ${
                    (asset.tags[0] || '法拍') === '受托处置' 
                      ? 'from-purple-600 to-indigo-600' 
                      : (asset.tags[0] || '法拍') === '债权资产'
                        ? 'from-amber-600 to-orange-600'
                        : 'from-blue-600 to-indigo-600'
                  } text-white text-[7.5px] font-bold py-0.5 text-center transform -rotate-45 shadow-sm`}>
                    {asset.tags[0] || '法拍'}
                  </div>
                </div>
              </div>

              {/* Text Info */}
              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">
                    {asset.isSelfRun && (
                      <span className="inline-block bg-amber-500 text-slate-950 text-[9px] font-black px-1.5 py-0.2 rounded mr-1 align-middle shadow-xs">
                        自营
                      </span>
                    )}
                    <span className="align-middle">{asset.title}</span>
                  </h4>
                  
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 mt-1.5">
                    <span>建面: {asset.area}㎡</span>
                    <span className="text-slate-300">|</span>
                    <span>{asset.layout || '3室2厅'}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline mt-2 pt-1 border-t border-slate-50/80">
                  <div>
                    <span className="text-[10px] text-slate-400">当前价</span>
                    <span className="text-sm font-bold text-rose-600 ml-1">
                      ¥{asset.currentPrice}万
                    </span>
                    <span className="bg-rose-50 text-rose-600 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ml-2 border border-rose-100/80 inline-flex items-center gap-0.5">
                      {asset.discount}折
                    </span>
                  </div>
                  
                  <span className="text-[9px] text-slate-400 font-light truncate max-w-[100px]">
                    约 2026.07.28 结束
                  </span>
                </div>
              </div>
            </div>
          ))}

          {sortedWholeNetworkAssets.length === 0 && (
            <div className="text-center py-10 bg-white rounded-2xl border border-slate-100">
              <p className="text-xs text-slate-400">暂无此品类的在拍资产</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
