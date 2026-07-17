import React, { useState } from 'react';
import { Asset, AssetReport, ReportStep } from '../types';
import { X, Clipboard, Phone, ArrowRight, Check, Sparkles, Shield, Coins, ArrowLeft, RefreshCw, Layers } from 'lucide-react';

interface ReportModalProps {
  asset?: Asset; 
  existingReport?: AssetReport; 
  onClose: () => void;
  onSubmitReport: (reportData: {
    customerName: string;
    customerPhone: string;
    customerSource: string;
    assetId: string;
    assetTitle: string;
    assetImage: string;
    commissionRate: number;
    remarks: string;
    services: string[];
  }) => void;
  onProgressReportStep?: (reportId: string, currentStep: ReportStep) => void;
}

export default function ReportModal({
  asset,
  existingReport,
  onClose,
  onSubmitReport,
  onProgressReportStep
}: ReportModalProps) {
  const isViewingExisting = !!existingReport;

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerSource, setCustomerSource] = useState('自获私域客户');
  const [remarks, setRemarks] = useState('');
  
  // Auxiliary transactional services checkboxes
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const toggleService = (srv: string) => {
    if (selectedServices.includes(srv)) {
      setSelectedServices(selectedServices.filter(s => s !== srv));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const steps: ReportStep[] = ['客户报备', '跟进/看样', '报名', '出价', '成交', '结算申请', '已分佣'];

  const getStepIndex = (step: ReportStep) => steps.indexOf(step);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;
    
    const targetAsset = asset || {
      id: 'asset-1',
      title: '杭州市西湖区绿城桂花城别墅',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&q=80',
      commissionRate: 3.5
    };

    onSubmitReport({
      customerName,
      customerPhone,
      customerSource,
      assetId: targetAsset.id,
      assetTitle: targetAsset.title,
      assetImage: targetAsset.imageUrl,
      commissionRate: targetAsset.commissionRate || 3.0,
      remarks,
      services: selectedServices
    });
  };

  const serviceOptions = ['贷款配资', '尽调报告', '极速清场', '产权过户', '过桥担保', '公证代办'];

  const targetAsset = existingReport 
    ? { title: existingReport.assetTitle, imageUrl: existingReport.assetImage, commissionRate: existingReport.commissionRate, currentPrice: existingReport.dealPrice || 1200, evalPrice: 1500 }
    : (asset || { title: '未选择资产', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&q=80', commissionRate: 3.5, currentPrice: 1200, evalPrice: 1500 });

  return (
    <div className="absolute inset-0 bg-[#070b12] z-40 flex flex-col animate-slide-up overflow-hidden text-slate-300">
      
      {/* Mobile Page Header */}
      <div className="bg-[#0b1220] border-b border-slate-900 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Clipboard className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold text-slate-200">
            {isViewingExisting ? '报备进度查看' : '买家客户独立报备提交'}
          </span>
        </div>
      </div>

      {/* Body scroll area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 no-scrollbar">
        
        {/* Left Side Column contents (always on top on mobile) */}
        <div className="space-y-4">
          <div>
            <span className="text-[10px] text-slate-500 font-bold tracking-wider uppercase block">Target Property</span>
            <h3 className="text-xs font-semibold text-slate-300 mt-0.5">被报备在拍资产详情</h3>
          </div>

          {/* Target Property Card */}
          <div className="bg-[#0d1220] border border-slate-800 rounded-2xl p-4 space-y-3 shadow-md">
            <div className="relative w-full h-36 rounded-xl overflow-hidden bg-slate-950">
              <img
                src={targetAsset.imageUrl}
                alt={targetAsset.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 bg-rose-600 text-white font-mono font-bold text-[9px] px-2 py-0.5 rounded-md shadow">
                返佣 {targetAsset.commissionRate}%
              </div>
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-200 line-clamp-2 leading-snug">
                {targetAsset.title}
              </h4>
              <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] border-t border-slate-900">
                <div>
                  <span className="text-slate-500 block">开拍底价</span>
                  <span className="font-bold text-rose-500 font-mono">¥{targetAsset.currentPrice}万</span>
                </div>
                <div>
                  <span className="text-slate-500 block">参考评估价</span>
                  <span className="font-bold text-slate-300 font-mono">¥{targetAsset.evalPrice}万</span>
                </div>
              </div>
            </div>
          </div>

          {/* If viewing existing, render the stepper inside here! */}
          {isViewingExisting && existingReport && (
            <div className="bg-[#0a0d16] border border-slate-900 p-4 rounded-2xl space-y-3">
              <h4 className="text-xs font-bold text-slate-300 flex items-center gap-1">
                <Layers className="w-4 h-4 text-emerald-400" />
                资产认领状态推进链
              </h4>
              
              <div className="relative pl-5 space-y-4 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-900">
                {steps.map((step, idx) => {
                  const currentIdx = getStepIndex(existingReport.currentStep);
                  const isDone = idx < currentIdx;
                  const isActive = idx === currentIdx;
                  
                  return (
                    <div key={step} className="relative flex justify-between items-start text-xs">
                      {/* Step point */}
                      <span className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border flex justify-center items-center z-10 ${
                        isDone 
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : isActive
                            ? 'bg-indigo-500 border-indigo-500 text-white animate-pulse'
                            : 'bg-[#0b0f19] border-slate-800 text-slate-500'
                      }`}>
                        {isDone && <Check className="w-2 h-2 stroke-[3]" />}
                      </span>

                      <div className="min-w-0 pr-2">
                        <p className={`font-bold text-[11px] ${isActive ? 'text-indigo-400 font-black' : isDone ? 'text-slate-400' : 'text-slate-600'}`}>
                          {step}
                        </p>
                      </div>

                      <span className={`text-[9px] font-mono shrink-0 ${isActive ? 'text-indigo-400' : 'text-slate-600'}`}>
                        {isDone ? '已达成' : isActive ? '进行中' : '待激活'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Privacy note */}
          <div className="bg-[#0b151b] border border-emerald-950 p-3.5 rounded-2xl flex items-start gap-2 text-xs">
            <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-slate-400 font-light">
              <p className="font-bold text-slate-200">国密算法脱敏锁</p>
              <p className="text-[10px] text-slate-500">
                本单买家姓名与完整电话在提交后将实施最高级别信息加密。仅作为佣金核对锁定凭据，同行及其他网点无法查看。
              </p>
            </div>
          </div>
        </div>

        {/* Right Side Column (interaction form / steps detail) */}
        <div className="space-y-4 pt-4 border-t border-slate-900">
          {isViewingExisting && existingReport ? (
            /* PROGRESS TRACKER DETAILED VIEW */
            <div className="space-y-4">
              <div className="bg-[#101726] border border-slate-800 p-4 rounded-2xl space-y-2">
                <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">PIPELINE DETAILS</span>
                <h3 className="text-sm font-extrabold text-white">报备买家佣金核拨跟进详情</h3>
                <div className="grid grid-cols-2 gap-4 text-xs pt-2 text-slate-400 font-light">
                  <p>买家姓名：<strong className="text-slate-200">{existingReport.customerName}</strong></p>
                  <p>锁定电话：<strong className="text-slate-200">{existingReport.customerPhone}</strong></p>
                  <p>客源渠道：<strong className="text-slate-200">{existingReport.customerSource}</strong></p>
                  <p>创建时间：<strong className="text-slate-200 font-mono">{existingReport.createdAt}</strong></p>
                </div>
              </div>

              {/* Progress interactive bar */}
              <div className="bg-[#05070c] border border-slate-900 rounded-2xl p-4 space-y-4">
                <h4 className="text-xs font-bold text-slate-300">当前所处进程动作说明：</h4>
                <div className="bg-[#0d111d] border border-slate-900 p-4 rounded-xl text-xs text-slate-400 space-y-2 leading-relaxed">
                  <p className="font-bold text-indigo-400 text-xs">【{existingReport.currentStep}】</p>
                  <p className="text-[11px]">
                    {existingReport.currentStep === '客户报备' && '已成功在平台登记报备该名意向客户。专属保护期为15天，期间他人无法进行同款资产的重复报备，充分保障您的客源利益。'}
                    {existingReport.currentStep === '跟进/看样' && '已指派专业法拍协拍人员，正对接客户实地勘测、看样。法拍案卷尽调疑问同步解答，线下安全看房保障跟进中。'}
                    {existingReport.currentStep === '报名' && '客户已在阿里拍卖平台/产交所缴纳拍卖保证金，并顺利激活出价资格，平台系统已侦测到报名编码。'}
                    {existingReport.currentStep === '出价' && '司法拍卖竞价正在火热进行，我方服务团队同步协助客户出价策略，实时监控竞买动向。'}
                    {existingReport.currentStep === '成交' && '喜报！客户成功落槌击得该资产。待法院/委托方出具成交确认书并完成线下缴款过户后，即可触发分佣。'}
                    {existingReport.currentStep === '结算申请' && '成交尾款与交易手续已确认无误。已正式提报结算佣金核拨流程，正由总行财务审核，预计24小时内到账。'}
                    {existingReport.currentStep === '已分佣' && '恭喜！本单佣金分账已全额、安全拨付到您的银行账户中。请前往“我的佣金”板块查收电子结算回单。'}
                  </p>
                  {existingReport.remarks && (
                    <div className="border-t border-slate-900 pt-2 mt-2 text-slate-500 italic text-[11px]">
                      备注：{existingReport.remarks}
                    </div>
                  )}
                </div>

                {/* Stepper advancement simulation button */}
                {onProgressReportStep && existingReport.currentStep !== '已分佣' && (
                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const nextStep = steps[getStepIndex(existingReport.currentStep) + 1];
                        if (nextStep) onProgressReportStep(existingReport.id, nextStep);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-5 rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer border-none"
                    >
                      推进至下一进程步骤 <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Services list info */}
              {existingReport.services && existingReport.services.length > 0 && (
                <div className="bg-[#080d16] border border-slate-900 p-4 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-300">加购及办置协同的法拍增值服务</h4>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {existingReport.services.map(srv => (
                      <span key={srv} className="bg-slate-950 text-indigo-400 border border-slate-800 text-[11px] px-3 py-1 rounded-lg">
                        ✦ {srv}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* NEW REPORT FORM SUBMISSION */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-[#101726] border border-slate-800 p-4 rounded-2xl">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">NEW DISPOSAL CLAIM</h3>
                <h2 className="text-sm font-extrabold text-white">请录入要报备的意向买家信息</h2>
                <p className="text-[11px] text-slate-400 mt-1 font-light leading-relaxed">
                  成功录入后，系统将自动锁盘该名买家。凡此买家针对此特定资产进行的竞拍、成交和二次跟进，佣金分账将100%记入您的经纪名下。
                </p>
              </div>

              {/* Two Column Grid Inputs */}
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold block">
                    买家姓名 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="请输入买家客户真实姓名/称呼"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#05070c] border border-slate-900 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 placeholder-slate-700"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold block">
                    联系手机号码 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="请输入买家客户11位手机号码"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#05070c] border border-slate-900 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 placeholder-slate-700"
                  />
                </div>
              </div>

              {/* Customer source segment */}
              <div className="space-y-2">
                <label className="text-xs text-slate-400 font-bold block">客户获取渠道</label>
                <div className="grid grid-cols-3 gap-2">
                  {['自获私域客户', '矩阵平台推荐', '老客转介绍'].map(src => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setCustomerSource(src)}
                      className={`py-2 px-1 text-[11px] font-bold rounded-xl border text-center transition-all ${
                        customerSource === src
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg'
                          : 'bg-[#05070c] text-slate-400 border-slate-900 hover:bg-slate-900'
                      }`}
                    >
                      {src}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service checklist options */}
              <div className="space-y-2">
                <label className="text-xs text-slate-400 font-bold block">加购附加增值服务 (可选 · 支持佣金扣减)</label>
                <p className="text-[10px] text-slate-500 font-light">
                  特定司法重整或复杂不良资产，通过平台加购尽调及清场协拍，可最大化规避潜在交付瑕疵与拒不交付风险。
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {serviceOptions.map(srv => {
                    const isChecked = selectedServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        className={`p-2.5 text-left text-xs rounded-xl border flex items-center justify-between transition-all ${
                          isChecked 
                            ? 'bg-indigo-950/40 border-indigo-500 text-indigo-400 font-bold' 
                            : 'bg-[#05070c] border-slate-900 text-slate-400 hover:bg-[#0c0e16]'
                        }`}
                      >
                        <span>{srv}</span>
                        <span className={`w-3.5 h-3.5 rounded-full border flex justify-center items-center shrink-0 ${
                          isChecked ? 'bg-indigo-500 border-indigo-500 text-white' : 'bg-[#020408] border-slate-800'
                        }`}>
                          {isChecked && <Check className="w-2.5 h-2.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Remarks */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-bold block">补充配置备注 (选填)</label>
                <textarea
                  placeholder="请在此备注该买家客户的资金背景、配资意向、看房反馈及补充要求（200字内）"
                  maxLength={200}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={3}
                  className="w-full bg-[#05070c] border border-slate-900 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 placeholder-slate-700 resize-none font-light"
                />
              </div>

              {/* Submit button bar */}
              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-slate-950 text-xs font-bold py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer border-none"
                >
                  <Coins className="w-4 h-4" /> 确认登记报备 · 锁定该买家佣金分账
                </button>
              </div>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
