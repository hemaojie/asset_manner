import React, { useState } from 'react';
import { UserProfile, MemberRole, ValueAddedService, Asset } from '../types';
import { mockServices } from '../data';
import { 
  User, Shield, Layers, Award, Percent, ChevronRight, 
  Settings, Briefcase, PlusCircle, Check, UploadCloud, Users, HelpCircle,
  TrendingUp, BarChart2, PieChart, Clock
} from 'lucide-react';

interface MyTabProps {
  userProfile: UserProfile;
  onChangeRole: (role: MemberRole) => void;
  onOpenUploadModal: () => void;
}

export default function MyTab({ userProfile, onChangeRole, onOpenUploadModal }: MyTabProps) {
  const [activeServicesTab, setActiveServicesTab] = useState<'all' | 'purchased'>('all');
  const [statsMetric, setStatsMetric] = useState<'liquidation' | 'settlement' | 'regional'>('liquidation');

  return (
    <div className="flex-1 flex flex-col pb-20">
      
      {/* Broker Profile Header */}
      <div className="bg-gradient-to-r from-[#0B192C] to-[#1E3E62] text-white p-6 shrink-0 flex items-center gap-4 relative overflow-hidden border-b border-blue-900/20">
        <div className="w-14 h-14 rounded-full border-2 border-cyan-500/30 overflow-hidden bg-slate-800 shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
          <img 
            src={userProfile.avatar} 
            alt={userProfile.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white truncate">{userProfile.name}</h3>
            <span className="bg-cyan-500 text-slate-950 text-[9px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm">
              <Shield className="w-2.5 h-2.5 shrink-0" fill="currentColor" /> {userProfile.role}
            </span>
          </div>
          <p className="text-xs text-blue-200 mt-1 truncate">{userProfile.companyName} · {userProfile.storeName}</p>
          <p className="text-[10px] text-blue-300 mt-0.5 font-mono">所属上级：{userProfile.superiorName || '无'}</p>
        </div>
      </div>

      {/* Institutional Asset Liquidation & Distribution Analytics Panel */}
      <div className="mx-4 mt-4 bg-gradient-to-br from-[#0B192C] via-[#0f2544] to-[#1E3E62] text-white rounded-3xl p-4 shadow-md border border-blue-900/40 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-5 pointer-events-none transform translate-x-4 -translate-y-4">
          <TrendingUp className="w-32 h-32 text-cyan-400" />
        </div>

        <div className="flex justify-between items-center pb-2.5 border-b border-blue-900/40">
          <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 shrink-0" />
            机构级资产去化与分账统计
          </span>
          <span className="text-[9px] text-blue-300 bg-slate-950 px-2 py-0.5 rounded-full border border-blue-950/40">
            实时分析中
          </span>
        </div>

        {/* Highlight Stats Grid */}
        <div className="grid grid-cols-3 gap-2 mt-3 text-center">
          <div className="bg-slate-950/40 p-2 rounded-xl border border-blue-950/20">
            <p className="text-[9px] text-blue-300">机构分店数</p>
            <p className="text-xs font-black text-slate-200 mt-0.5">12 家</p>
          </div>
          <div className="bg-slate-950/40 p-2 rounded-xl border border-blue-950/20">
            <p className="text-[9px] text-blue-300">全网总存量</p>
            <p className="text-xs font-black text-slate-200 mt-0.5">4,829 宗</p>
          </div>
          <div className="bg-slate-950/40 p-2 rounded-xl border border-blue-950/20">
            <p className="text-[9px] text-blue-300">平均佣金率</p>
            <p className="text-xs font-black text-cyan-400 mt-0.5">3.24 %</p>
          </div>
        </div>

        {/* Statistic dimension switch */}
        <div className="grid grid-cols-3 gap-1 mt-3 bg-slate-950 p-1 rounded-xl border border-blue-950/30">
          <button
            onClick={() => setStatsMetric('liquidation')}
            className={`py-1.5 px-1 text-[10px] font-bold rounded-lg text-center transition-all cursor-pointer ${
              statsMetric === 'liquidation'
                ? 'bg-cyan-400 text-slate-950 font-extrabold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            去化占比分析
          </button>
          <button
            onClick={() => setStatsMetric('settlement')}
            className={`py-1.5 px-1 text-[10px] font-bold rounded-lg text-center transition-all cursor-pointer ${
              statsMetric === 'settlement'
                ? 'bg-cyan-400 text-slate-950 font-extrabold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            佣金到账时效
          </button>
          <button
            onClick={() => setStatsMetric('regional')}
            className={`py-1.5 px-1 text-[10px] font-bold rounded-lg text-center transition-all cursor-pointer ${
              statsMetric === 'regional'
                ? 'bg-cyan-400 text-slate-950 font-extrabold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            区域业绩分布
          </button>
        </div>

        {/* Metric Display Section */}
        <div className="mt-3.5 bg-slate-900/60 rounded-xl p-3 border border-slate-800/40 space-y-3">
          {statsMetric === 'liquidation' && (
            <div className="space-y-2.5">
              <p className="text-[10px] text-slate-400 leading-normal flex items-center gap-1">
                <BarChart2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                各品类资产成交去化总额及占比：
              </p>
              
              <div className="space-y-2">
                {/* Item 1 */}
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-300 font-medium">住宅别墅</span>
                    <span className="text-slate-400 font-mono">¥3,490万 (72.4%)</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full rounded-full" style={{ width: '72.4%' }}></div>
                  </div>
                </div>

                {/* Item 2 */}
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-300 font-medium">商业写字楼 / 商铺</span>
                    <span className="text-slate-400 font-mono">¥2,120万 (48.1%)</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden">
                    <div className="bg-sky-400 h-full rounded-full" style={{ width: '48.1%' }}></div>
                  </div>
                </div>

                {/* Item 3 */}
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-300 font-medium">工业厂房 / 土地</span>
                    <span className="text-slate-400 font-mono">¥1,580万 (35.8%)</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full" style={{ width: '35.8%' }}></div>
                  </div>
                </div>

                {/* Item 4 */}
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-300 font-medium">重组债权 / 特定设备</span>
                    <span className="text-slate-400 font-mono">¥1,230万 (22.5%)</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden">
                    <div className="bg-purple-400 h-full rounded-full" style={{ width: '22.5%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {statsMetric === 'settlement' && (
            <div className="space-y-2.5">
              <p className="text-[10px] text-slate-400 leading-normal flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                报备成交后佣金拨付到账时效：
              </p>

              <div className="grid grid-cols-3 gap-1.5">
                <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-850 text-center">
                  <p className="text-[9px] text-slate-500">24h内结算</p>
                  <p className="text-[11px] font-black text-emerald-400 mt-1">84.5%</p>
                </div>
                <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-850 text-center">
                  <p className="text-[9px] text-slate-500">3天内到账</p>
                  <p className="text-[11px] font-black text-sky-400 mt-1">12.0%</p>
                </div>
                <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-850 text-center">
                  <p className="text-[9px] text-slate-500">超7天过渡</p>
                  <p className="text-[11px] font-black text-slate-400 mt-1">3.5%</p>
                </div>
              </div>

              <div className="text-[10px] text-sky-100 font-light bg-sky-500/10 p-2 rounded-lg border border-sky-500/20 leading-relaxed">
                📢 <strong className="font-bold text-sky-300">秒结秒付优势</strong>：直连电子签约账户，支持在报备终审通过后24小时内极速自动清算，秒级到账。
              </div>
            </div>
          )}

          {statsMetric === 'regional' && (
            <div className="space-y-2.5">
              <p className="text-[10px] text-slate-400 leading-normal flex items-center gap-1">
                <PieChart className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                核心店面及分销网络业绩占比：
              </p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-300">杭州市 · 西湖区 (核心大盘)</span>
                  <div className="flex items-center gap-2">
                    <span className="w-16 bg-slate-950 h-1.5 rounded-full overflow-hidden block">
                      <span className="bg-amber-400 h-full block rounded-full" style={{ width: '38%' }}></span>
                    </span>
                    <span className="text-slate-400 font-mono w-8 text-right">38%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-300">杭州市 · 滨江区</span>
                  <div className="flex items-center gap-2">
                    <span className="w-16 bg-slate-950 h-1.5 rounded-full overflow-hidden block">
                      <span className="bg-amber-400 h-full block rounded-full" style={{ width: '26%' }}></span>
                    </span>
                    <span className="text-slate-400 font-mono w-8 text-right">26%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-300">杭州市 · 拱墅区</span>
                  <div className="flex items-center gap-2">
                    <span className="w-16 bg-slate-950 h-1.5 rounded-full overflow-hidden block">
                      <span className="bg-amber-400 h-full block rounded-full" style={{ width: '19%' }}></span>
                    </span>
                    <span className="text-slate-400 font-mono w-8 text-right">19%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-300">其他及联动分店</span>
                  <div className="flex items-center gap-2">
                    <span className="w-16 bg-slate-950 h-1.5 rounded-full overflow-hidden block">
                      <span className="bg-amber-400 h-full block rounded-full" style={{ width: '17%' }}></span>
                    </span>
                    <span className="text-slate-400 font-mono w-8 text-right">17%</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Upload Property Portal (上架专属房源/资产) */}
      <div className="mx-4 mt-4 bg-white border border-slate-100 rounded-3xl p-4 shadow-xs">
        <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
          <UploadCloud className="w-4 h-4 text-emerald-600" />
          上架店面专属独家资产
        </h4>
        <p className="text-[10px] text-slate-400 mt-1 font-light leading-relaxed">
          将独家委托房源录入本等级以下，可配置“仅限店面内部内部转发”或“授权公开去化”，通过矩阵网络协同去化，佣金安全受法律保障。
        </p>

        <button
          onClick={onOpenUploadModal}
          id="btn-upload-asset"
          className="w-full mt-3.5 bg-[#101929] hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" /> 录入并上架我的资产
        </button>
      </div>

      {/* Auxiliary Services Shelf (上架服务) */}
      <div className="mx-4 mt-4 bg-white border border-slate-100 rounded-3xl p-4 shadow-xs">
        <div className="flex justify-between items-baseline mb-3">
          <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
            <Briefcase className="w-4 h-4 text-blue-600" />
            特定区域资产附加增值服务架
          </h4>
        </div>
        <p className="text-[10px] text-slate-400 mb-3.5 font-light leading-relaxed">
          为买家打通大宗交易最后一公里。付费解锁特定区域资产的专场律师执笔尽调、司法过桥配资、强力清场交割及一站式过户。
        </p>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {mockServices.map((srv) => (
            <div 
              key={srv.id} 
              className="bg-slate-50 border border-slate-150 p-3 rounded-2xl flex flex-col justify-between hover:bg-white hover:border-blue-200 hover:shadow-xs transition-all cursor-pointer"
              onClick={() => alert(`【${srv.name}】附加增值服务：可供您在提报“客户报备流程”时一键为买家勾选加购。该项费用可在佣金返利里直接扣减或单独核算结算，支持店长配资审批。`)}
            >
              <div>
                <span className="text-[11px] font-bold text-slate-800 block">{srv.name}</span>
                <span className="text-[9px] font-mono text-blue-600 bg-blue-50/70 border border-blue-100 px-1.5 py-0.2 rounded-md mt-1 inline-block">
                  {srv.priceDesc}
                </span>
                <p className="text-[9px] text-slate-400 font-light leading-normal mt-1.5 line-clamp-2">
                  {srv.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
