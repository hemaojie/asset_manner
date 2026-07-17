import React, { useState } from 'react';
import { Asset, UserProfile } from '../types';
import { X, Sparkles, Share2, Clipboard, ShieldAlert, CheckCircle, Smartphone, ToggleLeft, ToggleRight, Download, Copy, RefreshCw, ArrowLeft, ArrowRight, Laptop, HelpCircle, Monitor } from 'lucide-react';

interface PosterModalProps {
  asset: Asset;
  userProfile: UserProfile;
  onClose: () => void;
}

export default function PosterModal({ asset, userProfile, onClose }: PosterModalProps) {
  const [activeTab, setActiveTab] = useState<'poster' | 'settings'>('poster');
  const [isB2BMode, setIsB2BMode] = useState(false); 
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{
    momentsText: string;
    highlights: string[];
    chatPitch: string;
  } | null>(null);

  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const generateAICopy = async () => {
    setAiLoading(true);
    try {
      const response = await fetch('/api/ai/generate-marketing-pitch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: asset.title,
          type: asset.type,
          source: asset.source,
          commission: `${asset.commissionRate || 3.0}%`,
          currentPrice: `¥${asset.currentPrice}万`,
          evalPrice: `¥${asset.evalPrice}万`,
          area: `${asset.area}㎡`,
          region: asset.region,
          brokerName: userProfile.name,
        }),
      });
      const data = await response.json();
      setAiResult(data);
    } catch (error) {
      console.error('AI copywriting generation failed:', error);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="absolute inset-0 bg-[#070b12] z-40 flex flex-col animate-slide-up overflow-hidden text-slate-300">
      
      {/* Mobile Page Header */}
      <div className="bg-[#0b1220] border-b border-slate-900 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-slate-200">
            获客推广海报与AI说辞
          </span>
        </div>
      </div>

      {/* Body scroll area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 no-scrollbar">
        
        {/* Live Poster Card Preview */}
        <div className="flex flex-col items-center justify-center p-1 bg-[#0b0f19] rounded-2xl border border-slate-900 py-4">
          <span className="text-[9px] text-slate-500 font-bold tracking-wider uppercase block mb-2">LIVE POSTER PREVIEW</span>
          
          {/* Smart Phone Frame Wrapper */}
          <div className="relative w-[240px] bg-[#101929] text-white rounded-[24px] overflow-hidden shadow-xl border border-slate-800 p-3 flex flex-col justify-between select-none">
            
            {/* Image with Tag Overlay */}
            <div className="relative w-full h-36 rounded-xl overflow-hidden bg-slate-850 shrink-0">
              <img
                src={asset.imageUrl}
                alt={asset.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating tags */}
              <div className="absolute top-2 left-2 flex flex-col gap-1 shrink-0">
                {!isB2BMode ? (
                  <span className="bg-slate-950/80 text-white text-[7px] font-bold px-1.5 py-0.5 rounded backdrop-blur-xs">
                    精选资产委托
                  </span>
                ) : (
                  <>
                    <span className="bg-rose-500 text-white text-[7px] font-bold px-1.5 py-0.5 rounded backdrop-blur-xs">
                      ★ 联销返佣 {asset.commissionRate || 3.5}%
                    </span>
                  </>
                )}
              </div>

              <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/60 backdrop-blur-xs text-[8px] px-1.5 py-0.5 rounded-md text-emerald-400 font-mono flex justify-between items-center">
                <span>评估价 ¥{asset.evalPrice}万</span>
                <span className="text-white font-bold">{asset.discount}折</span>
              </div>
            </div>

            {/* Title & Stats description */}
            <div className="mt-2.5">
              <span className="bg-slate-800 text-slate-300 text-[7px] font-semibold px-1.5 py-0.5 rounded inline-block">
                {asset.tags[0] || '热门'} | {asset.subType || '房产'}
              </span>
              <h4 className="text-[10px] font-bold text-white leading-snug line-clamp-2 mt-1">
                {asset.title}
              </h4>
              
              <div className="flex justify-between items-baseline mt-2 pt-2 border-t border-slate-800/60 text-white">
                <div>
                  <span className="text-[7px] text-slate-400 block">开拍底价</span>
                  <span className="text-xs font-extrabold text-rose-500 font-mono">¥{asset.currentPrice}万</span>
                </div>
                <span className="text-[8px] text-slate-400">建面 {asset.area}㎡</span>
              </div>
            </div>

            {/* QR & Avatar details footer */}
            <div className="mt-3 pt-2 border-t border-slate-800/80 flex justify-between items-center bg-slate-950/40 -mx-3 -mb-3 p-3">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 overflow-hidden shrink-0">
                  <img 
                    src={userProfile.avatar} 
                    alt="Broker" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[8px] font-bold text-slate-200 truncate leading-none">{userProfile.name}</p>
                  <p className="text-[7px] text-slate-400 font-mono mt-1 leading-none">{userProfile.phone.slice(0, 3)}****{userProfile.phone.slice(-4)}</p>
                </div>
              </div>

              {/* QR Code */}
              <div className="w-7 h-7 bg-white rounded p-0.5 shrink-0 flex items-center justify-center relative shadow">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://example.com/broker-claim-portal" 
                  alt="QR"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>

          {/* Quick share actions */}
          <div className="flex gap-2 w-[240px] pt-3">
            <button
              onClick={() => alert("【系统提示】海报高画质图片已准备完毕，已保存至您的手机相册！")}
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-slate-200 text-[10px] font-bold py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-slate-800"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" /> 保存海报
            </button>
            <button
              onClick={() => alert("专属推广卡片已成功配置！已复制到粘贴板，可立即去微信对话直接发送。")}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
            >
              <Share2 className="w-3.5 h-3.5 text-cyan-400" /> 直接转发
            </button>
          </div>
        </div>

        {/* Privacy Switcher */}
        <div className="bg-[#101726] border border-slate-800 p-3.5 rounded-2xl flex items-center justify-between gap-3 shadow-sm">
          <div className="flex-1 min-w-0">
            <span className="text-amber-400 text-[8px] font-bold tracking-wider bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded inline-block mb-1.5">
              分享安全隐私防护配置
            </span>
            <h2 className="text-xs font-extrabold text-white truncate flex items-center gap-1.5">
              {isB2BMode ? '🤝 同行带客分佣 (B2B)' : '👤 锁定私域买家 (B2C)'}
            </h2>
            <p className="text-[10px] text-slate-400 mt-0.5 leading-normal font-light">
              {isB2BMode 
                ? '公开分佣百分比，诚邀同行经纪人合推客，对半分佣。' 
                : '对客隐去平台和佣金敏感词，锁定客户手机号在您的名下。'}
            </p>
          </div>

          <button
            onClick={() => setIsB2BMode(!isB2BMode)}
            className="text-slate-400 focus:outline-none cursor-pointer shrink-0 bg-transparent border-none"
            aria-label="Toggle share mode"
          >
            {isB2BMode ? (
              <ToggleRight className="w-10 h-10 text-emerald-500" />
            ) : (
              <ToggleLeft className="w-10 h-10 text-slate-500" />
            )}
          </button>
        </div>

        {/* Split menu options */}
        <div className="border-b border-slate-900 flex p-1 bg-[#05070b] rounded-xl">
          <button
            onClick={() => setActiveTab('poster')}
            className={`flex-1 py-1.5 text-xs font-bold text-center rounded-lg transition-all ${
              activeTab === 'poster' ? 'bg-[#101726] text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🔮 Gemini AI 智能说辞
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-1.5 text-xs font-bold text-center rounded-lg transition-all ${
              activeTab === 'settings' ? 'bg-[#101726] text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🛡️ 隐私锁定防跳机制
          </button>
        </div>

        {activeTab === 'settings' ? (
          /* B2B / B2C Details formatted for mobile */
          <div className="space-y-3">
            <div className="bg-[#0c1220] border border-emerald-950 p-4 rounded-2xl space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                🔒 C端买家专属隐私防护 (B2C)
              </h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-light">
                海报与链接中彻底隐去 <strong>“返佣”</strong> 及平台自营价格等品牌字样，防止买方客户跳过您去全网比价。并于底部深度锁定您的 <strong>经纪人ID: {userProfile.name}</strong>，C端进入时只能联系您。
              </p>
            </div>

            <div className="bg-[#0c1220] border border-blue-950 p-4 rounded-2xl space-y-2">
              <h4 className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                🤝 同行合作共享机制 (B2B)
              </h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-light">
                完整展示分佣比率（当前为 <strong>{asset.commissionRate || 3.5}%</strong>），提供联合去化协议。支持同行在您的页面上一键报备他的客户，锁定对半分账。
              </p>
            </div>
          </div>
        ) : (
          /* Gemini AI Copywriting Panel */
          <div className="space-y-3">
            <div className="bg-[#05070c] border border-slate-900 rounded-2xl p-4 space-y-2.5">
              <h3 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                大模型极速智能撰写推荐话术
              </h3>
              <p className="text-[10px] text-slate-400 font-light leading-relaxed">
                根据房源的 <strong>建面 {asset.area}㎡、当前底价 ¥{asset.currentPrice}万、折让率 {asset.discount}折</strong> 深度推荐吸睛文案。
              </p>

              {!aiResult && !aiLoading && (
                <button
                  onClick={generateAICopy}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1 shadow-md cursor-pointer border-none"
                >
                  <Sparkles className="w-3.5 h-3.5" /> 免费调用 Gemini AI 生成文案
                </button>
              )}
            </div>

            {aiLoading && (
              <div className="py-10 text-center space-y-2.5 bg-[#05070c] border border-slate-900 rounded-2xl">
                <RefreshCw className="w-6 h-6 text-amber-400 animate-spin mx-auto" />
                <p className="text-[11px] text-slate-400">Gemini AI 正在智能精润沟通话术与文案...</p>
              </div>
            )}

            {aiResult && !aiLoading && (
              <div className="space-y-3">
                {/* Moments text */}
                <div className="bg-[#0c111e] border border-slate-900 p-3 rounded-xl space-y-1.5">
                  <div className="flex justify-between items-center pb-1.5 border-b border-slate-900">
                    <span className="text-[10px] font-bold text-amber-400">1. 朋友圈宣传文案</span>
                    <button
                      onClick={() => handleCopy(aiResult.momentsText, 'moments')}
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer bg-transparent border-none font-bold"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedField === 'moments' ? '已复制✓' : '复制'}
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed whitespace-pre-wrap font-light">
                    {aiResult.momentsText}
                  </p>
                </div>

                {/* Investment Highlights */}
                <div className="bg-[#0c111e] border border-slate-900 p-3 rounded-xl space-y-1.5">
                  <span className="text-[10px] font-bold text-amber-400 block pb-1.5 border-b border-slate-900">
                    2. 核心增值卖点
                  </span>
                  <ul className="space-y-1.5 text-[11px] text-slate-300 list-decimal list-inside pl-1 font-light">
                    {aiResult.highlights.map((hlt, i) => (
                      <li key={i} className="leading-relaxed">{hlt}</li>
                    ))}
                  </ul>
                </div>

                {/* Chat pitch */}
                <div className="bg-[#0c111e] border border-slate-900 p-3 rounded-xl space-y-1.5">
                  <div className="flex justify-between items-center pb-1.5 border-b border-slate-900">
                    <span className="text-[10px] font-bold text-amber-400">3. 客户一对一私聊说辞</span>
                    <button
                      onClick={() => handleCopy(aiResult.chatPitch, 'chat')}
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer bg-transparent border-none font-bold"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedField === 'chat' ? '已复制✓' : '复制'}
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-light">
                    {aiResult.chatPitch}
                  </p>
                </div>

                <button
                  onClick={generateAICopy}
                  className="w-full bg-[#101726] border border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-white text-[11px] py-2 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" /> 重新渲染 AI 润色说辞
                </button>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
