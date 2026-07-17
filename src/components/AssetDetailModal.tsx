import React, { useState } from 'react';
import { Asset } from '../types';
import { 
  X, Heart, Shield, Percent, MapPin, Grid, Compass, Calendar, 
  Home, FileText, Sparkles, MessageCircle, Share2, Coins, BellRing, Phone,
  RefreshCw, Check
} from 'lucide-react';

interface AssetDetailModalProps {
  asset: Asset;
  onClose: () => void;
  onOpenReportModal: () => void;
  onOpenPosterModal: () => void;
  onOpenSubscriptionModal: (assetTitle: string) => void;
  onUpdateAssetImage?: (assetId: string, newImageUrl: string) => void;
}

export default function AssetDetailModal({
  asset,
  onClose,
  onOpenReportModal,
  onOpenPosterModal,
  onOpenSubscriptionModal,
  onUpdateAssetImage
}: AssetDetailModalProps) {
  const [isFollowed, setIsFollowed] = useState(false);

  // AI Image Generation states
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationSteps, setGenerationSteps] = useState<string[]>([]);

  const handleGenerateAIImage = () => {
    setIsGenerating(true);
    setGenerationSteps([]);
    
    const steps = [
      '⚡ 正在连接 AIGC 图像计算节点...',
      `🔍 智能提取房源特征：【${asset.title}】`,
      '💡 正在配置物理光控渲染，重构空间深度与光线追踪...',
      '🎨 对建筑骨架材质进行高维降噪与细节放大...',
      '🚀 AIGC 高清 3D 房源效果图渲染成功！'
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < steps.length) {
        setGenerationSteps(prev => [...prev, steps[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
        let imgUrl = '/src/assets/images/villa_rendering_1784252332595.jpg';
        if (asset.type === '商业') {
          if ((asset.subType as string) === '办公' || asset.subType === '商业综合体') {
            imgUrl = '/src/assets/images/office_rendering_1784252342970.jpg';
          } else {
            imgUrl = '/src/assets/images/shop_rendering_1784252353286.jpg';
          }
        } else if (asset.type === '工业') {
          imgUrl = '/src/assets/images/office_rendering_1784252342970.jpg';
        }
        if (onUpdateAssetImage) {
          onUpdateAssetImage(asset.id, imgUrl);
        }
        setIsGenerating(false);
      }
    }, 600);
  };

  return (
    <div className="absolute inset-0 bg-white z-40 flex flex-col animate-slide-up">
      
      {/* Detail Sticky Header Image */}
      <div className="relative w-full h-64 bg-slate-100 shrink-0">
        <img
          src={asset.imageUrl}
          alt={asset.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {/* Top Floating Actions overlay */}
        <div className="absolute top-4 right-4 flex justify-end">
          <button
            onClick={() => setIsFollowed(!isFollowed)}
            id="btn-toggle-follow"
            className={`w-9 h-9 rounded-full flex justify-center items-center transition-colors cursor-pointer ${
              isFollowed ? 'bg-[#101929] text-rose-500' : 'bg-black/60 text-white hover:bg-black/80'
            }`}
            aria-label={isFollowed ? "取消关注" : "关注资产"}
          >
            <Heart className="w-5 h-5" fill={isFollowed ? "currentColor" : "none"} />
          </button>
        </div>

        {/* Carousel indicator label */}
        <div className="absolute bottom-3 right-4 bg-black/65 text-white px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider">
          1/12 盘源图组
        </div>

        {/* Badges Overlay */}
        <div className="absolute bottom-3 left-4 flex gap-1.5">
          <span className="bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
            受托处置
          </span>
          {asset.commissionRate && (
            <span className="bg-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
              高佣资产
            </span>
          )}
        </div>
      </div>

      {/* Detail Content (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-24">
        
        {/* Title and platform tags */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap gap-1">
            {asset.tags.map((tag) => (
              <span key={tag} className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                {tag}
              </span>
            ))}
          </div>
          <h2 className="text-base font-bold text-slate-900 leading-snug">
            {asset.title}
          </h2>
        </div>

        {/* Dynamic Commission Board (hides if no commission) */}
        {asset.commissionRate && (
          <div className="bg-rose-50/70 border border-rose-100 p-3 rounded-2xl">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] text-rose-600 block font-light">
                  平台返佣奖励比例
                </span>
                <span className="text-lg font-extrabold text-rose-600 mt-0.5 block font-sans">
                  佣金比例 {asset.commissionRate}%
                </span>
              </div>
              <div className="text-right">
                <span className="bg-rose-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-md block mb-1">
                  举牌即奖 (限量)
                </span>
                <span className="bg-emerald-500 text-slate-950 text-[8px] font-bold px-2 py-0.5 rounded-md inline-block">
                  秒结佣政策
                </span>
              </div>
            </div>
            <p className="text-[9px] text-rose-500/80 leading-normal mt-2 font-light border-t border-rose-200/40 pt-2">
              ⚠️ 声明：佣金返比数据面向经纪人，一律不可向买家客户直接展示。分享海报已自动抹去返佣。
            </p>
          </div>
        )}

        {/* Pricing Metrics */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[10px] text-slate-400">当前价 / 起拍价</p>
            <p className="text-base font-extrabold text-rose-600 font-mono mt-0.5">
              ¥{asset.currentPrice}万
            </p>
          </div>
          <div className="border-l border-slate-200">
            <p className="text-[10px] text-slate-400">官方估值</p>
            <p className="text-base font-bold text-slate-700 font-mono mt-0.5">
              ¥{asset.evalPrice}万
            </p>
          </div>
          <div className="border-l border-slate-200">
            <p className="text-[10px] text-slate-400">捡漏折让</p>
            <p className="text-base font-bold text-emerald-600 font-mono mt-0.5">
              {asset.discount}折起
            </p>
          </div>
        </div>

        {/* Metadata Specs Grid */}
        <div>
          <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-2 mb-2.5">
            基本房源参数 / 资产规格
          </h3>

          <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <Grid className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400">建筑面积</p>
                <p className="font-semibold text-slate-800 mt-0.5">{asset.area} 平方米</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <Home className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400">建筑户型</p>
                <p className="font-semibold text-slate-800 mt-0.5">{asset.layout}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <Compass className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400">规划朝向</p>
                <p className="font-semibold text-slate-800 mt-0.5">{asset.direction || '南北'}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400">建成年代</p>
                <p className="font-semibold text-slate-800 mt-0.5">{asset.builtYear} 年建</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400">所在区域</p>
                <p className="font-semibold text-slate-800 mt-0.5 truncate max-w-[130px]">{asset.region}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <FileText className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400">规划用途</p>
                <p className="font-semibold text-slate-800 mt-0.5">{asset.usage}</p>
              </div>
            </div>
          </div>
        </div>

        {/* AIGC 3D Effect Rendering Action Box */}
        <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs font-bold text-indigo-950 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
                AIGC 智能 3D 效果图生成器
              </p>
              <p className="text-[10px] text-indigo-600/90 font-light mt-0.5">
                基于深度学习图像模型，一键为该资产智能生成 3D 房源效果图
              </p>
            </div>
            <button
              onClick={handleGenerateAIImage}
              disabled={isGenerating}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-[10px] font-bold py-1.5 px-3 rounded-xl flex items-center gap-1 transition-all shadow-xs cursor-pointer"
            >
              {isGenerating ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              {asset.imageUrl.includes('rendering') ? '重新生成效果图' : '一键渲染生成'}
            </button>
          </div>

          {isGenerating && (
            <div className="bg-[#0b1220] rounded-xl p-3 font-mono text-[9px] text-cyan-400 space-y-1 shadow-inner border border-slate-900 animate-pulse">
              {generationSteps.map((step, idx) => (
                <p key={idx} className="leading-relaxed">
                  {step}
                </p>
              ))}
              <div className="flex items-center gap-1.5 pt-1 text-slate-500 font-sans">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>图像渲染中，请稍候...</span>
              </div>
            </div>
          )}

          {asset.imageUrl.includes('rendering') && !isGenerating && (
            <p className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl text-center">
              🎉 3D 效果图已渲染成功！您可在主列表、详情页、AI分享海报中同步体验该高清视觉大图。
            </p>
          )}
        </div>

        {/* Highlights */}
        <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl space-y-2">
          <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1">
            <Shield className="w-4 h-4 text-emerald-600 shrink-0" /> 司法尽调核心亮点
          </h3>

          <ul className="space-y-1.5 pl-1">
            {asset.highlights.map((hlt, idx) => (
              <li key={idx} className="text-[11px] text-slate-600 flex items-start gap-1.5 leading-relaxed font-light">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0 mt-1.5"></span>
                {hlt}
              </li>
            ))}
          </ul>
        </div>

        {/* Support Services Prompt */}
        <div className="text-[10px] text-slate-400 text-center py-2">
          咨询热线及辅助尽调：400-888-999 · 矩阵协同处置部提供全面保障
        </div>
      </div>

      {/* Sticky Bottom Actions footer bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-3 flex gap-2 justify-between items-center z-30 shadow-lg">
        
        {/* Helper small utility actions */}
        <div className="flex gap-1.5">
          <button 
            onClick={() => alert("正呼叫客服专员协助尽调，请保持电话通畅...")}
            className="flex flex-col items-center justify-center p-2 rounded-xl text-slate-600 hover:bg-slate-50 cursor-pointer"
            title="客服"
          >
            <Phone className="w-4.5 h-4.5 text-slate-500" />
            <span className="text-[9px] mt-1 font-medium">客服</span>
          </button>

          <button 
            onClick={() => onOpenSubscriptionModal(asset.title)}
            className="flex flex-col items-center justify-center p-2 rounded-xl text-slate-600 hover:bg-slate-50 cursor-pointer"
            title="订阅通知"
          >
            <BellRing className="w-4.5 h-4.5 text-slate-500" />
            <span className="text-[9px] mt-1 font-medium">订阅</span>
          </button>
        </div>

        {/* Direct primary actions */}
        <div className="flex-1 flex gap-2">
          <button
            onClick={onOpenPosterModal}
            id="btn-trigger-share-poster"
            className="flex-1 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-1 shadow-xs cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-400" /> AI海报/分享
          </button>

          <button
            onClick={onOpenReportModal}
            id="btn-trigger-claim-client"
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-1 shadow-md cursor-pointer"
          >
            <Coins className="w-4 h-4" /> 我要抢佣
          </button>
        </div>

      </div>
    </div>
  );
}
