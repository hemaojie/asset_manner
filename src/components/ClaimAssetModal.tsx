import React, { useState } from 'react';
import { Asset } from '../types';
import { Search, CheckCircle2, Lock, Sparkles, AlertCircle, Share2, Clipboard } from 'lucide-react';

interface ClaimAssetModalProps {
  assets: Asset[];
  claimedAssetIds: string[];
  onClaimAsset: (assetId: string) => void;
  onClose: () => void;
  onOpenReportModal: (asset: Asset) => void;
  onOpenPosterModal: (asset: Asset) => void;
}

export default function ClaimAssetModal({
  assets,
  claimedAssetIds,
  onClaimAsset,
  onClose,
  onOpenReportModal,
  onOpenPosterModal
}: ClaimAssetModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'pool' | 'mine'>('pool');

  // Claimable assets are those that are NOT self-run by default OR are public, AND not yet claimed by me
  const poolAssets = assets.filter(
    asset => !asset.isSelfRun && !claimedAssetIds.includes(asset.id)
  );

  // My claimed assets
  const myClaimedAssets = assets.filter(
    asset => claimedAssetIds.includes(asset.id) || (asset.isSelfRun && asset.id.startsWith('asset-')) // also include manually uploaded ones
  );

  const filteredPool = poolAssets.filter(asset =>
    asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.community.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMine = myClaimedAssets.filter(asset =>
    asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.community.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="absolute inset-0 bg-[#f7f8fa] z-40 flex flex-col animate-slide-up">
      {/* Top Banner Info Block */}
      <div className="bg-[#101929] text-white p-4 flex items-center gap-2.5 shrink-0 shadow-xs">
        <Sparkles className="w-4.5 h-4.5 text-amber-400 animate-pulse shrink-0" />
        <div className="flex-1">
          <p className="text-xs font-bold text-amber-400">公海资产一键认领锁盘</p>
          <p className="text-[10px] text-slate-300 font-light mt-0.5">认领后即升级为您的独家自营房源，尊享带佣推介、客户锁盘等全套分派特权。</p>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="bg-white border-b border-slate-200 shrink-0 grid grid-cols-2">
        <button
          onClick={() => setActiveTab('pool')}
          className={`py-3 text-center text-xs font-bold transition-all relative ${
            activeTab === 'pool' ? 'text-[#101929]' : 'text-slate-400'
          }`}
        >
          公海资产池 ({poolAssets.length})
          {activeTab === 'pool' && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-emerald-500 rounded-full" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('mine')}
          className={`py-3 text-center text-xs font-bold transition-all relative ${
            activeTab === 'mine' ? 'text-[#101929]' : 'text-slate-400'
          }`}
        >
          我已认领 ({myClaimedAssets.length})
          {activeTab === 'mine' && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-emerald-500 rounded-full" />
          )}
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-3 bg-white border-b border-slate-100 shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="搜索区域/地段/小区名称..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-slate-100 text-xs text-slate-800 pl-9 pr-4 py-2.5 rounded-xl border border-transparent focus:outline-none focus:border-slate-300"
          />
        </div>
      </div>

      {/* Dynamic Instruction Alert */}
      <div className="px-4 pt-3 shrink-0">
        <div className="bg-amber-50 border border-amber-200/50 rounded-xl p-3 flex gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-[10px] text-amber-800 leading-normal font-light">
            {activeTab === 'pool' ? (
              <span><strong>认领规则：</strong>店员可对公海爬虫资产点击【立即认领】。认领成功后，该资产将升级为您的<strong>独家自营房源</strong>，可生成去除返利的水印海报推广，其他人成交需经您分账。</span>
            ) : (
              <span><strong>锁盘保护：</strong>您已认领的资产享有7天优先保护期。在此期间，您可以直接<strong>报备买方客户</strong>或<strong>生成获客海报</strong>分享私域。</span>
            )}
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {activeTab === 'pool' ? (
          <>
            {filteredPool.map(asset => (
              <div key={asset.id} className="bg-white rounded-2xl border border-slate-100 p-3 shadow-xs flex gap-3 relative">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-50 shrink-0">
                  <img src={asset.imageUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  <span className="absolute bottom-1 right-1 bg-slate-900/80 text-white text-[8px] px-1 rounded">
                    {asset.discount}折
                  </span>
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{asset.title}</h4>
                    <p className="text-[10px] text-slate-400 mt-1">{asset.region} · 建面 {asset.area}㎡</p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span className="text-[11px] font-black text-rose-600">¥{asset.currentPrice}万</span>
                      <span className="text-[9px] text-slate-400 line-through">评估 ¥{asset.evalPrice}万</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-2 pt-1.5 border-t border-slate-50">
                    <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
                      预计佣金 {(asset.commissionRate || 3.0)}%
                    </span>
                    <button
                      onClick={() => onClaimAsset(asset.id)}
                      className="bg-[#101929] hover:bg-slate-800 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <Lock className="w-3 h-3" /> 一键认领
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filteredPool.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
                <p className="text-xs text-slate-400">暂无符合条件的公海待认领资产</p>
              </div>
            )}
          </>
        ) : (
          <>
            {filteredMine.map(asset => (
              <div key={asset.id} className="bg-white rounded-2xl border border-slate-150 p-3 shadow-sm flex gap-3 relative ring-1 ring-emerald-500/10">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-50 shrink-0">
                  <img src={asset.imageUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  <span className="absolute top-1 left-1 bg-emerald-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-xs">
                    ★ 独家自营
                  </span>
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-850 line-clamp-1">{asset.title}</h4>
                    <p className="text-[10px] text-slate-400 mt-1">{asset.region} · {asset.community}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-[11px] font-black text-rose-600">¥{asset.currentPrice}万</span>
                      <span className="text-[9px] text-[#101929] font-semibold bg-slate-100 px-1.5 py-0.2 rounded">
                        返佣 {(asset.commissionRate || 3.0)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-2 pt-1.5 border-t border-slate-50 justify-end">
                    <button
                      onClick={() => onOpenPosterModal(asset)}
                      className="bg-slate-100 hover:bg-slate-200 text-[#101929] text-[10px] font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <Share2 className="w-3 h-3" /> 获客海报
                    </button>
                    <button
                      onClick={() => onOpenReportModal(asset)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <Clipboard className="w-3 h-3" /> 报备买家
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filteredMine.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
                <p className="text-xs text-slate-400 font-light">您还没有认领过任何专属房源资产</p>
                <button
                  onClick={() => setActiveTab('pool')}
                  className="mt-3 text-xs text-[#101929] font-bold underline"
                >
                  去资产大厅看看
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer Return */}
      <div className="p-4 bg-white border-t border-slate-200 shrink-0">
        <button
          onClick={onClose}
          className="w-full bg-[#101929] hover:bg-slate-800 text-white text-xs font-bold py-3.5 rounded-2xl text-center shadow-md cursor-pointer"
        >
          返回大厅首页
        </button>
      </div>
    </div>
  );
}
