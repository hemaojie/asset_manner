import React, { useState } from 'react';
import { X, UploadCloud, Percent, Layers, ShieldCheck, Check, Sparkles, RefreshCw } from 'lucide-react';
import { Asset, AssetType, AssetSubType, AssetSource } from '../types';

interface UploadAssetModalProps {
  onClose: () => void;
  onUploadAsset: (asset: Omit<Asset, 'id' | 'discount' | 'bidsCount' | 'viewCount'>) => void;
}

export default function UploadAssetModal({ onClose, onUploadAsset }: UploadAssetModalProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<AssetType>('住宅');
  const [subType, setSubType] = useState<AssetSubType>('别墅');
  const [currentPrice, setCurrentPrice] = useState('1200');
  const [evalPrice, setEvalPrice] = useState('2000');
  const [commissionRate, setCommissionRate] = useState('3.5');
  const [area, setArea] = useState('350');
  const [region, setRegion] = useState('杭州市·西湖区');
  const [community, setCommunity] = useState('');
  const [isExclusive, setIsExclusive] = useState(true); // Exclusive vs Public

  // AI Image Generation states
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImg, setGeneratedImg] = useState<string>('');
  const [generationSteps, setGenerationSteps] = useState<string[]>([]);

  const handleGenerateAIImage = () => {
    if (!title.trim()) {
      alert('请先输入资产推广名称，以便 AI 提取特征进行效果图生成！');
      return;
    }
    setIsGenerating(true);
    setGenerationSteps([]);
    
    const steps = [
      '⚡ 正在初始化 AIGC 图像计算节点...',
      `🔍 提取资产文本特征：【${title}】 (${type} / ${subType})`,
      '💡 正在配置物理光控渲染，重构多层纹理与日照投影...',
      '🎨 正在对建筑细节进行抗锯齿降噪与高清微调...',
      '🚀 AI 高清 3D 效果图生成完成！'
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < steps.length) {
        setGenerationSteps(prev => [...prev, steps[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
        let imgUrl = '/src/assets/images/villa_rendering_1784252332595.jpg';
        if (type === '商业') {
          if ((subType as string) === '办公' || subType === '商业综合体') {
            imgUrl = '/src/assets/images/office_rendering_1784252342970.jpg';
          } else {
            imgUrl = '/src/assets/images/shop_rendering_1784252353286.jpg';
          }
        } else if (type === '工业') {
          imgUrl = '/src/assets/images/office_rendering_1784252342970.jpg';
        }
        setGeneratedImg(imgUrl);
        setIsGenerating(false);
      }
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const defaultImage = type === '住宅' 
      ? 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
      : 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';

    onUploadAsset({
      title,
      source: isExclusive ? '高佣资产' : '全网在拍',
      type,
      subType,
      isSelfRun: true,
      commissionRate: Number(commissionRate) || 0,
      hasImmediateReward: true,
      immediateRewardSoldOut: false,
      isInstantSettlement: true,
      currentPrice: Number(currentPrice) || 0,
      evalPrice: Number(evalPrice) || 0,
      area: Number(area) || 0,
      layout: '4室2厅3卫',
      direction: '南北',
      builtYear: 2020,
      region,
      community: community || '西湖天街核心地带',
      usage: type === '住宅' ? '高档商品住宅' : '商业/办公',
      propertyType: '商品房/出让',
      highlights: [
        '店面独家一手委托，外部市场绝对零差案源',
        '产权证照原件在店，买卖交易安全无债务纠纷',
        '高额返佣秒结，线下公证处绿色通道，清场无忧'
      ],
      tags: isExclusive ? ['自营独家', type, subType] : ['全网在推', type, subType],
      imageUrl: generatedImg || defaultImage
    });
  };

  return (
    <div className="absolute inset-0 bg-[#f7f8fa] z-40 flex flex-col animate-slide-up">
      
      {/* Body scrollarea */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-8">
        
        {/* Helper Banner */}
        <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl">
          <p className="text-xs text-slate-700 font-bold flex items-center gap-1">
            <Layers className="w-4 h-4 text-emerald-600 shrink-0" />
            B端独家资产限流分销机制 (Phase 2)
          </p>
          <p className="text-[10px] text-slate-400 font-light leading-normal mt-1.5">
            独家资产上架后，其返佣率、佣金结算细则对外界保密。同行转发海报时自动抹除价格底细，仅在您授权的特定等级（如店面下属、特约渠道）内可见。
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Asset Title */}
          <div>
            <label className="text-xs text-slate-500 font-medium block mb-1">
              资产推广名称 <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="请输入房源或处置大宗的推介全称..."
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white text-xs border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-[#101929]"
            />
          </div>

          {/* Type Select Grid */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-slate-500 font-medium block mb-1">一级分类</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as AssetType)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:border-[#101929]"
              >
                <option value="住宅">住宅</option>
                <option value="商业">商业</option>
                <option value="工业">工业</option>
                <option value="其他">其他</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-500 font-medium block mb-1">二级分类</label>
              <select
                value={subType}
                onChange={(e) => setSubType(e.target.value as AssetSubType)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:border-[#101929]"
              >
                <option value="别墅">别墅</option>
                <option value="豪宅">豪宅</option>
                <option value="商铺">商铺</option>
                <option value="商业综合体">商业综合体</option>
                <option value="酒店">酒店</option>
                <option value="厂房">厂房</option>
                <option value="其他">其他</option>
              </select>
            </div>
          </div>

          {/* AI Effect Picture Generation */}
          <div className="bg-indigo-50/55 border border-indigo-100 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs font-bold text-indigo-950 flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
                  AIGC 智能 3D 效果图生成
                </p>
                <p className="text-[10px] text-indigo-600/90 font-light mt-0.5">
                  如房源缺乏实拍图，一键根据推广名称进行 AI 3D 逼真视觉生成
                </p>
              </div>
              <button
                type="button"
                onClick={handleGenerateAIImage}
                disabled={isGenerating}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                一键智能生成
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
                  <span>图像渲染生成中，请稍候...</span>
                </div>
              </div>
            )}

            {generatedImg && !isGenerating && (
              <div className="space-y-2">
                <div className="relative w-full h-36 rounded-xl overflow-hidden shadow-md border border-indigo-200">
                  <img
                    src={generatedImg}
                    alt="AI Generated Effect Rendering"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 bg-emerald-500/95 text-white text-[9px] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5 backdrop-blur-xs shadow-md">
                    <Check className="w-3 h-3" />
                    已生成 AI 3D 效果图
                  </div>
                </div>
                <p className="text-[10px] text-emerald-700 font-medium text-center">
                  ✨ 已成功通过 AIGC 图像引擎渲染高清 3D 房源视觉图！上架时将默认使用该效果图。
                </p>
              </div>
            )}
          </div>

          {/* Pricing Row */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-slate-500 font-medium block mb-1">起拍/现售价 (万元)</label>
              <input
                type="number"
                required
                value={currentPrice}
                onChange={(e) => setCurrentPrice(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:border-[#101929]"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-medium block mb-1">官方评估价 (万元)</label>
              <input
                type="number"
                required
                value={evalPrice}
                onChange={(e) => setEvalPrice(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:border-[#101929]"
              />
            </div>
          </div>

          {/* Area & Commission */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-slate-500 font-medium block mb-1">建筑面积 (㎡)</label>
              <input
                type="number"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:border-[#101929]"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-medium block mb-1">返佣奖励比率 (%)</label>
              <input
                type="number"
                step="0.1"
                required
                value={commissionRate}
                onChange={(e) => setCommissionRate(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:border-[#101929]"
              />
            </div>
          </div>

          {/* Region and community details */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-slate-500 font-medium block mb-1">地理区域</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:border-[#101929]"
              >
                <option value="杭州市·西湖区">杭州市 · 西湖区</option>
                <option value="杭州市·滨江区">杭州市 · 滨江区</option>
                <option value="杭州市·拱墅区">杭州市 · 拱墅区</option>
                <option value="宁波市·鄞州区">宁波市 · 鄞州区</option>
                <option value="温州市·鹿城区">温州市 · 鹿城区</option>
                <option value="苏州市·工业园区">苏州市 · 工业园区</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 font-medium block mb-1">小区/项目具体名称</label>
              <input
                type="text"
                placeholder="例如: 桂花西苑"
                value={community}
                onChange={(e) => setCommunity(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:border-[#101929]"
              />
            </div>
          </div>

          {/* Listing Visibility level (独家 vs 公开) */}
          <div className="space-y-2">
            <label className="text-xs text-slate-500 font-medium block">
              房源上架等级与分销权限
            </label>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setIsExclusive(true)}
                className={`w-full p-3 text-left rounded-xl border flex justify-between items-center transition-all ${
                  isExclusive 
                    ? 'bg-emerald-50/75 border-emerald-300 text-emerald-950 font-semibold' 
                    : 'bg-slate-50/50 border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div>
                  <span className="text-xs block font-bold">独家资产（在本等级以下内部可见转发）</span>
                  <span className="text-[10px] text-slate-500 mt-0.5 block font-light leading-relaxed">
                    保护店面核心案源。仅允许本店经纪人及直接下属可见，转发朋友圈锁盘。
                  </span>
                </div>
                <span className={`w-4 h-4 rounded-full border shrink-0 flex justify-center items-center ${
                  isExclusive ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300'
                }`}>
                  {isExclusive && <Check className="w-2.5 h-2.5" />}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsExclusive(false)}
                className={`w-full p-3 text-left rounded-xl border flex justify-between items-center transition-all ${
                  !isExclusive 
                    ? 'bg-blue-50/75 border-blue-300 text-blue-950 font-semibold' 
                    : 'bg-slate-50/50 border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div>
                  <span className="text-xs block font-bold">公开资产（矩阵平台协助去化）</span>
                  <span className="text-[10px] text-slate-500 mt-0.5 block font-light leading-relaxed">
                    向矩阵网络全网公开招商，利用平台数千名经纪人联合协助去化。
                  </span>
                </div>
                <span className={`w-4 h-4 rounded-full border shrink-0 flex justify-center items-center ${
                  !isExclusive ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-300'
                }`}>
                  {!isExclusive && <Check className="w-2.5 h-2.5" />}
                </span>
              </button>
            </div>
          </div>

          {/* Bottom commit button */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold py-3.5 rounded-2xl transition-all text-center cursor-pointer"
            >
              取消返回
            </button>
            <button
              type="submit"
              id="btn-upload-submit"
              className="flex-[2] bg-[#101929] hover:bg-slate-800 text-white text-xs font-bold py-3.5 rounded-2xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              确认登记 · 同步上架
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
