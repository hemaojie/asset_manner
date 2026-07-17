import React, { useState } from 'react';
import { AssetReport } from '../types';
import { Coins, CheckCircle, Clock, FileText, ChevronRight, AlertCircle } from 'lucide-react';

interface CommissionTabProps {
  reports: AssetReport[];
  onApplySettlement: (reportId: string) => void;
  userRole?: string;
}

export default function CommissionTab({ reports, onApplySettlement, userRole = '经纪人' }: CommissionTabProps) {
  const [selectedSubTab, setSelectedSubTab] = useState<'全部' | '待结算' | '已结算'>('全部');
  const [payoutLoadingId, setPayoutLoadingId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState(false);

  const isManager = userRole === '店长' || userRole === '集团品牌';

  // Subordinate reporting mock records for Manager view
  const managerReports: AssetReport[] = [
    ...reports,
    {
      id: 'report-extra-1',
      assetId: 'asset-3',
      assetTitle: '苏州市工业园区独栋办公楼',
      assetImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80',
      commissionRate: 4.0,
      dealPrice: 2680,
      estimatedCommission: 1072000,
      actualCommission: 1072000,
      customerName: '苏商科技集团',
      customerPhone: '137****1111',
      customerSource: '店长派单',
      currentStep: '已分佣',
      createdAt: '2024-05-01 08:30',
      updatedAt: '2024-05-12 16:00',
      remarks: '大宗交易佣金全部到账，店长线上审批一键分发秒结完毕。',
      services: ['尽调报告'],
      logs: [{ step: '已分佣', date: '2024-05-12', note: '佣金到账成功' }]
    },
    {
      id: 'report-extra-2',
      assetId: 'asset-2',
      assetTitle: '宁波市鄞州区万达广场商铺',
      assetImage: 'https://images.unsplash.com/photo-1555503771-460982630259?auto=format&fit=crop&w=300&q=80',
      commissionRate: 2.8,
      dealPrice: 498,
      estimatedCommission: 139440,
      customerName: '李女士',
      customerPhone: '139****6666',
      customerSource: '自获客',
      currentStep: '成交',
      createdAt: '2024-05-10 09:00',
      updatedAt: '2024-05-15 10:00',
      remarks: '正在等待店长线上直审佣金。',
      services: ['产权过户'],
      logs: [{ step: '成交', date: '2024-05-15', note: '客户签约成交' }]
    }
  ];

  const activeReportsList = isManager ? managerReports : reports;

  // Helper to determine reporter name
  const getReporterClerk = (id: string) => {
    if (id === 'report-1') return '您自己 (本账号)';
    if (id === 'report-2') return '李娜 (资深法拍顾问)';
    if (id === 'report-3') return '张伟 (高级经纪人)';
    if (id === 'report-extra-1') return '陈静 (商办主管)';
    if (id === 'report-extra-2') return '李娜 (资深法拍顾问)';
    return '店员经纪人';
  };

  // Filter reports
  const filteredReports = activeReportsList.filter(r => {
    const hasCommission = r.estimatedCommission || r.actualCommission || r.dealPrice;
    if (!hasCommission) return false;

    if (selectedSubTab === '全部') return true;
    if (selectedSubTab === '待结算') return r.currentStep === '结算申请' || r.currentStep === '成交';
    if (selectedSubTab === '已结算') return r.currentStep === '已分佣';
    return true;
  });

  // Calculate statistics from reports
  const pendingAmount = isManager 
    ? 48200 + 139440 + 107200 
    : reports
      .filter(r => r.currentStep === '成交' || r.currentStep === '结算申请')
      .reduce((sum, r) => sum + (r.estimatedCommission || 0), 0);

  const settledAmount = isManager
    ? 870000 
    : reports
      .filter(r => r.currentStep === '已分佣')
      .reduce((sum, r) => sum + (r.actualCommission || 0), 0);

  // Available to cashout (simulated)
  const [availableCashout, setAvailableCashout] = useState(isManager ? 328650 : 28650);

  const triggerCashout = (reportId?: string) => {
    setPayoutLoadingId(reportId || 'global');
    setTimeout(() => {
      setPayoutLoadingId(null);
      if (reportId) {
        onApplySettlement(reportId);
      } else {
        setAvailableCashout(0);
      }
      setSuccessToast(true);
      setTimeout(() => setSuccessToast(false), 4000);
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col pb-20">
      
      {/* Commission Header Card (我的佣金) */}
      <div className="bg-gradient-to-br from-[#0B192C] via-[#0f2544] to-[#1E3E62] text-white p-4 pb-6 shrink-0 relative overflow-hidden border-b border-blue-900/20">
        {isManager && (
          <div className="flex items-center gap-1.5 mb-2 mr-4">
            <span className="text-[9px] bg-cyan-500 text-slate-950 px-1 rounded font-black tracking-wide shadow-sm">
              店长初审权已开启
            </span>
            <span className="text-[10px] text-blue-200">以下金额汇总全店5位经纪人业绩</span>
          </div>
        )}
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-xs text-blue-100 font-medium">{isManager ? '全店待核发结佣 (元)' : '我的可结佣金 (元)'}</span>
          <button 
            onClick={() => alert("佣金到账透明，线上实时发起店长直审。秒结佣款线下在24小时内汇付完毕。")}
            className="text-[10px] text-blue-300 hover:text-white flex items-center gap-0.5"
          >
            佣金规则 <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="flex justify-between items-center mt-2.5">
          <p className="text-3xl font-extrabold font-mono tracking-tight text-cyan-400">
            ¥{availableCashout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          
          <button
            onClick={() => triggerCashout()}
            id="btn-apply-settlement"
            disabled={availableCashout === 0 || payoutLoadingId !== null}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
              availableCashout === 0
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
                : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 font-bold hover:scale-[1.02] cursor-pointer shadow-[0_4px_15px_rgba(59,130,246,0.3)]'
            }`}
          >
            {payoutLoadingId === 'global' ? '审核分账中...' : isManager ? '一键全部核发' : '申请结算'}
          </button>
        </div>

        {/* Sub-Ledger Splits */}
        <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-blue-900/40">
          <div>
            <p className="text-[10px] text-blue-200">{isManager ? '全店待结算挂账' : '待结佣金 (元)'}</p>
            <p className="text-sm font-bold text-slate-200 font-mono mt-1">
              ¥{pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="border-l border-blue-950/40 pl-4">
            <p className="text-[10px] text-blue-200">{isManager ? '全店累计到账/发放' : '已结到账 (元)'}</p>
            <p className="text-sm font-bold text-slate-200 font-mono mt-1">
              ¥{settledAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>

      {/* Success Payout Toast Notification */}
      {successToast && (
        <div className="mx-4 mt-3 bg-emerald-50 border border-emerald-100 text-emerald-800 p-3 rounded-2xl flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <p className="text-xs font-medium">
            {isManager 
              ? '全店秒结初审成功！已一键触发集团财务系统下发。下属经纪人将收到秒结通知。' 
              : '结算请求已发送！店长正在线上直审，财务将在审核后线下打款并秒结。'}
          </p>
        </div>
      )}

      {/* Secondary Sub-Tabs: 全部, 待结算, 已结算 */}
      <div className="bg-white border-b border-slate-100 flex p-1 shrink-0 select-none z-10">
        {(['全部', '待结算', '已结算'] as const).map((tab) => {
          const isActive = selectedSubTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setSelectedSubTab(tab)}
              className={`flex-1 py-3 text-xs font-semibold text-center relative transition-colors cursor-pointer ${
                isActive ? 'text-blue-600 font-bold' : 'text-slate-500'
              }`}
            >
              {tab}
              {isActive && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.75 bg-blue-600 rounded-full"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Settlement Rules Box */}
      <div className="mx-4 mt-4 p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-2 text-slate-600 text-xs">
        <AlertCircle className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold text-slate-700">结算佣金保障政策</p>
          <p className="text-[10px] text-slate-400 font-light leading-normal">
            带佣资产在客户成交后，线上可实时查询分佣比率与账期。佣金结算流程为：[店员发起结算] ➜ [店长线上复核] ➜ [公司财务秒出金线下结算]。
          </p>
        </div>
      </div>

      {/* Commission Log Cards */}
      <div className="flex-1 p-4 space-y-3">
        {filteredReports.map((report) => {
          const isSettled = report.currentStep === '已分佣';
          const canSubmitPayout = report.currentStep === '成交';
          const commissionAmount = report.actualCommission || report.estimatedCommission || 0;

          return (
            <div
              key={report.id}
              className="bg-white rounded-2xl border border-slate-100 p-3.5 shadow-xs flex flex-col justify-between hover:shadow-sm"
            >
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-md ${
                      isSettled 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' 
                        : 'bg-amber-50 text-amber-700 border border-amber-200/50 animate-pulse'
                    }`}>
                      {isSettled ? '已到账' : '待结算'}
                    </span>
                    {isManager && (
                      <span className="bg-slate-100 text-slate-700 text-[9px] px-1.5 py-0.2 rounded font-medium">
                        报备人: {getReporterClerk(report.id)}
                      </span>
                    )}
                  </div>
                  
                  <span className="text-[10px] text-slate-400 font-mono">
                    时间: {report.updatedAt.split(' ')[0]}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 leading-snug truncate">
                  {report.assetTitle}
                </h4>

                <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-slate-50 text-[11px] text-slate-500">
                  <div>
                    <span className="text-[10px] text-slate-400 block">成交价格</span>
                    <span className="font-bold text-slate-800 mt-0.5 block">¥{report.dealPrice}万</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">分佣比例</span>
                    <span className="font-bold text-slate-800 mt-0.5 block">{report.commissionRate}%</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">佣金金额</span>
                    <span className="font-extrabold text-rose-600 mt-0.5 block font-mono">
                      ¥{commissionAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action specific to this report */}
              {canSubmitPayout && (
                <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => triggerCashout(report.id)}
                    disabled={payoutLoadingId !== null}
                    id={`btn-cashout-${report.id}`}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    {payoutLoadingId === report.id ? '提交中...' : '申请本单秒结'}
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {filteredReports.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
            <Coins className="w-10 h-10 text-slate-300 mx-auto stroke-1" />
            <p className="text-xs text-slate-500 mt-2">暂无对应的佣金财务记录</p>
          </div>
        )}
      </div>
    </div>
  );
}
