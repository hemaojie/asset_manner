import React, { useState, useEffect } from 'react';
import { Customer, SubscriptionFilter, AssetReport, Asset } from '../types';
import { Search, ShieldCheck, Share2, Clipboard, Plus, Eye, CheckCircle, TrendingUp, ChevronDown, ChevronUp, Bell, Users, Filter, Layers, FileText, ArrowUpRight, Check } from 'lucide-react';

interface CustomersTabProps {
  customers: Customer[];
  reports: AssetReport[];
  onOpenSubscriptionModal: (customerName?: string) => void;
  onAddCustomer: (name: string, phone: string) => void;
  onViewReportDetail?: (report: AssetReport) => void;
  userRole?: string;
  assets?: Asset[];
  onAddReport?: (data: {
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
  initialTab?: 'private' | 'reported';
}

export default function CustomersTab({ 
  customers, 
  reports = [], 
  onOpenSubscriptionModal, 
  onAddCustomer, 
  onViewReportDetail,
  userRole = '经纪人',
  assets = [],
  onAddReport,
  initialTab = 'private'
}: CustomersTabProps) {
  const [customerTab, setCustomerTab] = useState<'private' | 'reported'>(initialTab);
  
  useEffect(() => {
    if (initialTab) {
      setCustomerTab(initialTab);
    }
  }, [initialTab]);

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCustomerId, setExpandedCustomerId] = useState<string | null>('cust-1');
  const [expandedReportId, setExpandedReportId] = useState<string | null>('report-1');
  const [selectedClerkFilter, setSelectedClerkFilter] = useState('全部');

  // Add customer simple form
  const [showAddForm, setShowAddForm] = useState(false);
  const [formType, setFormType] = useState<'private' | 'reported'>('private');
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  
  // Reported specific form states
  const [selectedAssetId, setSelectedAssetId] = useState('');
  const [customerSource, setCustomerSource] = useState('微信分享获客');
  const [remarks, setRemarks] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName || !newCustPhone) return;
    
    if (formType === 'private') {
      onAddCustomer(newCustName, newCustPhone);
    } else {
      if (!selectedAssetId) {
        alert('请选择报备的在拍标的项目！');
        return;
      }
      const selected = assets.find(a => a.id === selectedAssetId);
      if (!selected) return;
      
      onAddReport?.({
        customerName: newCustName,
        customerPhone: newCustPhone,
        customerSource,
        assetId: selected.id,
        assetTitle: selected.title,
        assetImage: selected.imageUrl,
        commissionRate: selected.commissionRate || 3.5,
        remarks,
        services: ['法院竞拍代理', '全流程合规保障']
      });
    }

    setNewCustName('');
    setNewCustPhone('');
    setSelectedAssetId('');
    setCustomerSource('微信分享获客');
    setRemarks('');
    setShowAddForm(false);
  };

  const isManager = userRole === '店长' || userRole === '集团品牌';

  // Subordinate clerks' additional mock customers
  const extraCustomers: Customer[] = [
    {
      id: 'cust-extra-1',
      name: '赵先生',
      phone: '135****4444',
      bindingDate: '2024-05-15',
      status: '跟进中',
      intendedTypes: ['住宅', '别墅'],
      forwardingLogs: [
        {
          id: 'flog-extra-1',
          assetId: 'asset-1',
          assetTitle: '杭州市西湖区绿城桂花城别墅',
          sharedAt: '2024-05-15 11:30:00',
          viewsCount: 14,
          lastViewedAt: '2024-05-15 14:20:00'
        }
      ],
      subscriptions: []
    },
    {
      id: 'cust-extra-2',
      name: '孙女士',
      phone: '189****2222',
      bindingDate: '2024-05-16',
      status: '已成交',
      intendedTypes: ['商铺'],
      forwardingLogs: [
        {
          id: 'flog-extra-2',
          assetId: 'asset-2',
          assetTitle: '宁波市鄞州区万达广场商铺',
          sharedAt: '2024-05-16 09:10:00',
          viewsCount: 22,
          lastViewedAt: '2024-05-17 10:45:00'
        }
      ],
      subscriptions: []
    },
    {
      id: 'cust-extra-3',
      name: '钱老板',
      phone: '133****1111',
      bindingDate: '2024-05-18',
      status: '跟进中',
      intendedTypes: ['工业厂房', '仓库'],
      forwardingLogs: [],
      subscriptions: []
    }
  ];

  // Helper to determine responsible clerk
  const getOwnerClerk = (id: string) => {
    if (id === 'cust-1' || id === 'report-1') return '您自己 (本账号)';
    if (id === 'cust-2' || id === 'report-2') return '李娜 (资深法拍顾问)';
    if (id === 'cust-3' || id === 'report-3') return '张伟 (高级经纪人)';
    if (id === 'cust-4') return '陈静 (商办主管)';
    if (id === 'cust-extra-1') return '李娜 (资深法拍顾问)';
    if (id === 'cust-extra-2') return '张伟 (高级经纪人)';
    if (id === 'cust-extra-3') return '陈静 (商办主管)';
    return '您自己 (本账号)';
  };

  // Base lists
  const allAvailableCustomers = isManager 
    ? [...customers, ...extraCustomers] 
    : customers;

  const allAvailableReports = reports;

  // Mask Phone number helper
  const maskPhone = (phoneStr: string) => {
    if (!phoneStr) return '';
    if (phoneStr.includes('****')) return phoneStr;
    return phoneStr.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
  };

  // Filter based on Tab & Search Query & Clerk filter
  const filteredCustomers = allAvailableCustomers.filter(c => {
    const matchesSearch = c.name.includes(searchQuery) || c.phone.includes(searchQuery);
    if (!matchesSearch) return false;

    if (isManager && selectedClerkFilter !== '全部') {
      const owner = getOwnerClerk(c.id);
      return owner.includes(selectedClerkFilter);
    }
    return true;
  });

  const filteredReports = allAvailableReports.filter(r => {
    const matchesSearch = r.customerName.includes(searchQuery) || r.customerPhone.includes(searchQuery) || r.assetTitle.includes(searchQuery);
    if (!matchesSearch) return false;

    if (isManager && selectedClerkFilter !== '全部') {
      const owner = getOwnerClerk(r.id);
      return owner.includes(selectedClerkFilter);
    }
    return true;
  });

  // Calculate dynamic stats
  const totalPrivateCount = allAvailableCustomers.length;
  const totalReportedCount = allAvailableReports.length;
  const followingReportedCount = allAvailableReports.filter(r => r.currentStep !== '已分佣').length;
  const closedReportedCount = allAvailableReports.filter(r => r.currentStep === '已分佣').length;

  return (
    <div className="flex-1 flex flex-col pb-20">
      
      {/* Top Banner Stats */}
      <div className="bg-[#0B192C] px-4 pb-4 pt-2 text-white shrink-0 border-b border-blue-900/20">
        {isManager && (
          <div className="flex items-center gap-1.5 mb-2.5">
            <span className="text-[10px] bg-cyan-500 text-slate-950 px-1.5 py-0.5 rounded font-black tracking-wider shadow-sm">
              店长视角
            </span>
            <span className="text-[11px] text-blue-200">正在监控全店经纪人的私域及报备买方资源</span>
          </div>
        )}
        
        {/* Visual Multi-tab Stats */}
        <div className="grid grid-cols-3 gap-2 bg-[#1E3E62]/45 border border-blue-500/25 p-3 rounded-2xl text-center shadow-[0_0_15px_rgba(34,211,238,0.12)]">
          <div>
            <p className="text-[10px] text-blue-200">私域锁盘客户</p>
            <p className="text-sm font-bold text-white mt-0.5">{totalPrivateCount} 人</p>
          </div>
          <div className="border-l border-blue-900/40">
            <p className="text-[10px] text-blue-200">在报备客户</p>
            <p className="text-sm font-bold text-cyan-400 mt-0.5">{totalReportedCount} 人</p>
          </div>
          <div className="border-l border-blue-900/40">
            <p className="text-[10px] text-blue-200">报备已成交佣</p>
            <p className="text-sm font-bold text-cyan-300 mt-0.5">{closedReportedCount} 笔</p>
          </div>
        </div>
      </div>

      {/* Segmented Sub-tab Switch for Private vs Reported */}
      <div className="bg-slate-50 border-b border-slate-150 flex p-1 shrink-0">
        <button
          onClick={() => {
            setCustomerTab('private');
            setSearchQuery('');
          }}
          className={`flex-1 py-2.5 text-xs font-bold text-center rounded-xl transition-all flex items-center justify-center gap-1.5 ${
            customerTab === 'private' 
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50' 
              : 'text-slate-500 hover:text-slate-850'
          }`}
        >
          <Users className="w-4 h-4 text-blue-500" />
          <span>私域锁定买家 ({totalPrivateCount})</span>
        </button>
        <button
          onClick={() => {
            setCustomerTab('reported');
            setSearchQuery('');
          }}
          className={`flex-1 py-2.5 text-xs font-bold text-center rounded-xl transition-all flex items-center justify-center gap-1.5 ${
            customerTab === 'reported' 
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50' 
              : 'text-slate-500 hover:text-slate-850'
          }`}
        >
          <Layers className="w-4 h-4 text-cyan-500" />
          <span>报备买家跟踪 ({totalReportedCount})</span>
        </button>
      </div>

      {/* Control Actions & Search */}
      <div className="p-4 space-y-2.5 bg-white border-b border-slate-100 shrink-0">
        <div className="flex gap-2 items-center">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={customerTab === 'private' ? "搜索私域买家姓名/手机号..." : "搜索报备客户/项目标的名称..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-xs text-slate-800 placeholder-slate-400 rounded-xl pl-9 pr-4 py-2.5 border border-slate-200 focus:outline-none focus:border-blue-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          <button
            onClick={() => {
              if (!showAddForm) {
                setFormType(customerTab);
              }
              setShowAddForm(!showAddForm);
            }}
            id="btn-trigger-add-customer"
            className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition-colors cursor-pointer flex items-center justify-center shrink-0"
            title="新增客户/报备项目"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Manager Filter */}
        {isManager && (
          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-150">
            <span className="text-[10px] text-slate-500 font-bold flex items-center gap-0.5 shrink-0">
              <Filter className="w-3 h-3 text-slate-400" /> 按所属经纪筛选:
            </span>
            <div className="flex gap-1 overflow-x-auto no-scrollbar py-0.5">
              {['全部', '您自己', '李娜', '张伟'].map(name => {
                const isSelected = (name === '全部' && selectedClerkFilter === '全部') || 
                                   (name !== '全部' && selectedClerkFilter.includes(name));
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedClerkFilter(name === '全部' ? '全部' : name)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap cursor-pointer ${
                      isSelected 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Add Customer / Report Form */}
      {showAddForm && (
        <form onSubmit={handleAddSubmit} className="mx-4 mb-4 mt-3 bg-white border border-slate-200 p-4 rounded-2xl shadow-md space-y-3">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
            <h4 className="text-xs font-black text-slate-800 flex items-center gap-1">
              <Plus className="w-4 h-4 text-blue-600" />
              <span>新增客户登记与交易报备</span>
            </h4>
            <span className="text-[9px] text-slate-400">一房一客 · 锁客防跳</span>
          </div>

          {/* Form Type Segmented Selector */}
          <div className="flex p-1 bg-slate-50 border border-slate-150 rounded-xl">
            <button
              type="button"
              onClick={() => setFormType('private')}
              className={`flex-1 py-1.5 text-[10px] font-bold text-center rounded-lg transition-all flex items-center justify-center gap-1 border-none cursor-pointer ${
                formType === 'private' 
                  ? 'bg-white text-blue-600 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-800 bg-transparent'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>私域锁定买家 (B2C)</span>
            </button>
            <button
              type="button"
              onClick={() => setFormType('reported')}
              className={`flex-1 py-1.5 text-[10px] font-bold text-center rounded-lg transition-all flex items-center justify-center gap-1 border-none cursor-pointer ${
                formType === 'reported' 
                  ? 'bg-white text-cyan-600 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-800 bg-transparent'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>项目交易报备 (B2B/B2C)</span>
            </button>
          </div>

          {formType === 'private' ? (
            <div className="bg-blue-50/50 p-2.5 rounded-xl text-[10px] text-blue-800 leading-normal border border-blue-100/40">
              💡 <strong>私域锁定买家</strong> 适用于登记您自己的新意向买方客户。不针对特定标的，系统全方位加密保护并智能追踪微信分享路径。
            </div>
          ) : (
            <div className="bg-cyan-50/50 p-2.5 rounded-xl text-[10px] text-cyan-800 leading-normal border border-cyan-100/40">
              💡 <strong>特定项目交易报备</strong> 适用于针对<strong>某一个具体的拍卖标的</strong>锁定买方备案，作为法院竞拍与平台提成分账的核心确权依据。
            </div>
          )}

          {/* Core contact fields */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">买家姓名</label>
              <input
                type="text"
                placeholder="例如: 张先生"
                required
                value={newCustName}
                onChange={(e) => setNewCustName(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-blue-500 bg-white"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">手机号码 (自动掩码加密)</label>
              <input
                type="tel"
                placeholder="输入联系手机"
                required
                value={newCustPhone}
                onChange={(e) => setNewCustPhone(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-blue-500 bg-white"
              />
            </div>
          </div>

          {/* Conditional Fields for Project Report */}
          {formType === 'reported' && (
            <div className="space-y-3 pt-1 border-t border-dashed border-slate-100">
              <div>
                <label className="text-[10px] text-slate-500 block mb-1">关联报备的在拍标的项目</label>
                <select
                  required={formType === 'reported'}
                  value={selectedAssetId}
                  onChange={(e) => setSelectedAssetId(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-cyan-500 bg-white text-slate-800"
                >
                  <option value="">-- 请选择关联报备的房源标的 --</option>
                  {assets.map(asset => (
                    <option key={asset.id} value={asset.id}>
                      [{asset.subType}] {asset.title.slice(0, 24)}... (¥{asset.currentPrice}万)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-500 block mb-1">客户来源渠道</label>
                <select
                  value={customerSource}
                  onChange={(e) => setCustomerSource(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-cyan-500 bg-white text-slate-800"
                >
                  <option value="微信分享获客">微信分享获客 (私域锁定裂变)</option>
                  <option value="线下自主开发">线下自主开发 (传统获客登记)</option>
                  <option value="平台精准分发">平台精准分发 (店长指派案源)</option>
                  <option value="渠道同行转介">渠道同行转介 (B2B 同行合作)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-500 block mb-1">报备备注 / 客户意向 (选填)</label>
                <textarea
                  placeholder="可在此备注客户购买偏好、可接受的最高价格，带看跟进安排等（100字内）"
                  maxLength={100}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={2}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-cyan-500 bg-white text-slate-800 resize-none"
                />
              </div>
            </div>
          )}

          {/* Form Action Buttons */}
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-xs text-slate-500 bg-slate-100 hover:bg-slate-200 px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer border-none"
            >
              取消
            </button>
            <button
              type="submit"
              className={`text-xs text-white px-4 py-1.5 rounded-lg font-bold transition-colors cursor-pointer border-none ${
                formType === 'private' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-cyan-600 hover:bg-cyan-700'
              }`}
            >
              {formType === 'private' ? '登记锁定私域' : '确认登记报备'}
            </button>
          </div>
        </form>
      )}

      {/* Security Privacy Notice */}
      <div className="mx-4 mb-3 mt-3 bg-emerald-50/50 border border-emerald-100 p-3 rounded-2xl flex items-start gap-2 shrink-0">
        <ShieldCheck className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-[11px] text-emerald-800 font-medium">
            {customerTab === 'private' ? '经纪人私域买家隐私保护锁已启用' : '在拍项目交易报备锁保护生效中'}
          </p>
          <p className="text-[10px] text-emerald-600/90 leading-normal mt-0.5 font-light">
            {customerTab === 'private' 
              ? '私域买家号码实施掩码脱敏。转发专属推广链接后，买家授权即永久锁定绑定锁，防止同行恶意截盘。'
              : '一房一客独立备案。成功报备的客户将在法院竞价及成交分账环节锁死提成，确保返佣秒结安全到账。'}
          </p>
        </div>
      </div>

      {/* Main Lists Section */}
      <div className="flex-1 px-4 space-y-3 overflow-y-auto">
        
        {/* TAB 1: PRIVATE CUSTOMERS LIST */}
        {customerTab === 'private' && (
          <>
            {filteredCustomers.map((cust) => {
              const isExpanded = expandedCustomerId === cust.id;
              const ownerClerk = getOwnerClerk(cust.id);
              return (
                <div
                  key={cust.id}
                  className={`bg-white rounded-2xl border border-slate-150 overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'shadow-sm border-slate-300/40 ring-1 ring-slate-100/10' : 'hover:shadow-xs'
                  }`}
                >
                  {/* Card Header */}
                  <div
                    onClick={() => setExpandedCustomerId(isExpanded ? null : cust.id)}
                    className="p-3.5 flex justify-between items-center cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-100 flex justify-center items-center font-bold text-slate-700 text-sm">
                        {cust.name[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{cust.name}</span>
                          <span className={`text-[9px] px-1.5 py-0.2 rounded-md font-medium ${
                            cust.status === '已成交'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/40'
                              : 'bg-amber-50 text-amber-700 border border-amber-200/40'
                          }`}>
                            {cust.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <p className="text-[10px] text-slate-400 font-mono">{maskPhone(cust.phone)}</p>
                          {isManager && (
                            <span className="text-[8px] bg-slate-100 border border-slate-200 text-slate-600 px-1 py-0.2 rounded font-medium">
                              负责人: {ownerClerk}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] text-slate-400 font-light">
                        绑定于 {cust.bindingDate}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </div>

                  {/* Expanded block */}
                  {isExpanded && (
                    <div className="bg-slate-50/70 border-t border-slate-50 p-4 space-y-4">
                      
                      {/* Tracking logs */}
                      <div>
                        <h5 className="text-xs font-bold text-slate-800 flex items-center gap-1 mb-2.5">
                          <Eye className="w-4 h-4 text-slate-500" /> 微信分享浏览日志
                        </h5>

                        {cust.forwardingLogs.length > 0 ? (
                          <div className="space-y-2">
                            {cust.forwardingLogs.map((log) => (
                              <div key={log.id} className="bg-white border border-slate-200/60 p-2.5 rounded-xl text-xs flex justify-between items-center">
                                <div className="min-w-0 pr-3">
                                  <p className="font-bold text-slate-800 truncate leading-snug">{log.assetTitle}</p>
                                  <p className="text-[10px] text-slate-400 mt-1 font-light">分享时间: {log.sharedAt}</p>
                                </div>
                                <div className="shrink-0 text-right">
                                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 whitespace-nowrap">
                                    浏览 {log.viewsCount} 次
                                  </span>
                                  {log.lastViewedAt && (
                                    <p className="text-[9px] text-slate-400 mt-1">
                                      最后: {log.lastViewedAt.split(' ')[1]}
                                    </p>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="bg-white rounded-xl p-3 text-center border border-dashed border-slate-200">
                            <p className="text-[11px] text-slate-400">暂无浏览痕迹，点击资产库一键分享触发意向锁定</p>
                          </div>
                        )}
                      </div>

                      {/* Subscription preference */}
                      <div>
                        <div className="flex justify-between items-baseline mb-2">
                          <h5 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                            <Bell className="w-4 h-4 text-slate-500" /> 意向类目与自动订阅推送
                          </h5>
                          <button
                            type="button"
                            onClick={() => onOpenSubscriptionModal(cust.name)}
                            className="text-[10px] text-[#101929] hover:underline flex items-center gap-0.5"
                          >
                            + 增设订阅条件
                          </button>
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {cust.intendedTypes.map((type) => (
                              <span key={type} className="bg-slate-200/60 text-slate-700 text-[10px] px-2 py-0.5 rounded-md">
                                意向: {type}
                              </span>
                            ))}
                          </div>

                          {cust.subscriptions.length > 0 ? (
                            cust.subscriptions.map((sub) => (
                              <div key={sub.id} className="bg-white border border-slate-200/60 p-2.5 rounded-xl text-xs space-y-1">
                                <div className="flex justify-between font-medium">
                                  <span className="text-slate-800">订阅区域: {sub.region}</span>
                                  <span className="text-emerald-700 font-bold">已匹配锁盘: {sub.matchCount} 盘</span>
                                </div>
                                <p className="text-[10px] text-slate-400">
                                  价格预算: ¥{sub.priceRange[0]}万 - ¥{sub.priceRange[1]}万
                                </p>
                              </div>
                            ))
                          ) : (
                            <div className="bg-white rounded-xl p-3 text-center border border-dashed border-slate-200">
                              <p className="text-[11px] text-slate-400">暂未替该客户设立长期订阅</p>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              );
            })}

            {filteredCustomers.length === 0 && (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
                <Search className="w-10 h-10 text-slate-300 mx-auto stroke-1" />
                <p className="text-xs text-slate-500 mt-2">未找到对应的私域锁盘客户</p>
              </div>
            )}
          </>
        )}

        {/* TAB 2: REPORTED CUSTOMERS LIST */}
        {customerTab === 'reported' && (
          <>
            {filteredReports.map((report) => {
              const isExpanded = expandedReportId === report.id;
              const ownerClerk = getOwnerClerk(report.id);
              
              // Get style classes based on progress
              const getStepStyle = (step: string) => {
                if (step === '已分佣') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
                if (step === '结算申请') return 'bg-indigo-50 text-indigo-700 border-indigo-200';
                if (step === '成交') return 'bg-rose-50 text-rose-700 border-rose-200';
                return 'bg-blue-50 text-blue-700 border-blue-200';
              };

              return (
                <div
                  key={report.id}
                  className={`bg-white rounded-2xl border border-slate-150 overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'shadow-sm border-slate-300/40 ring-1 ring-slate-100/10' : 'hover:shadow-xs'
                  }`}
                >
                  {/* Card Header clickable */}
                  <div
                    onClick={() => setExpandedReportId(isExpanded ? null : report.id)}
                    className="p-3.5 flex justify-between items-center cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-100 flex justify-center items-center font-bold text-slate-700 text-sm">
                        {report.customerName[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{report.customerName}</span>
                          <span className={`text-[9px] px-2 py-0.5 rounded-md font-bold border ${getStepStyle(report.currentStep)}`}>
                            {report.currentStep}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <p className="text-[10px] text-slate-400 font-mono">{maskPhone(report.customerPhone)}</p>
                          <span className="text-[8px] bg-slate-50 border border-slate-200 text-slate-500 px-1 py-0.2 rounded font-medium">
                            负责人: {ownerClerk}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] text-slate-400 font-light">
                        报备于 {report.createdAt.split(' ')[0]}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </div>

                  {/* Card Body Expanded */}
                  {isExpanded && (
                    <div className="bg-slate-50/70 border-t border-slate-50 p-4 space-y-3.5">
                      
                      {/* Targeted Asset block */}
                      <div className="bg-white p-3 rounded-xl border border-slate-200/60 flex gap-3 shadow-xs">
                        <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                          <img
                            src={report.assetImage}
                            alt={report.assetTitle}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0 flex-1 flex flex-col justify-between">
                          <p className="text-[11px] font-bold text-slate-800 line-clamp-1">{report.assetTitle}</p>
                          <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1">
                            <span>报备渠道: {report.customerSource}</span>
                            <span className="font-bold text-rose-600 font-mono">返佣比例: {report.commissionRate}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Financial info if any */}
                      <div className="grid grid-cols-2 gap-2 text-center text-xs">
                        <div className="bg-white border border-slate-200/50 p-2 rounded-xl">
                          <span className="text-slate-400 text-[10px] block">预计返佣 (元)</span>
                          <span className="font-bold text-slate-800 text-[11px] font-mono mt-0.5 block">
                            ¥{report.estimatedCommission ? report.estimatedCommission.toLocaleString() : '待核定'}
                          </span>
                        </div>
                        <div className="bg-white border border-slate-200/50 p-2 rounded-xl">
                          <span className="text-slate-400 text-[10px] block">实际到账 (元)</span>
                          <span className="font-bold text-emerald-600 text-[11px] font-mono mt-0.5 block">
                            ¥{report.actualCommission ? report.actualCommission.toLocaleString() : '0'}
                          </span>
                        </div>
                      </div>

                      {/* Brief timeline state snippet */}
                      <div className="bg-white p-3 rounded-xl border border-slate-200/50 space-y-2">
                        <h6 className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-indigo-400" /> 
                          最新跟进记录备注
                        </h6>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-light">
                          {report.remarks || '完成意向客户的报备录入，保护期自即日起生效，已进入平台审核池。'}
                        </p>
                      </div>

                      {/* Standalone detail window portal action */}
                      {onViewReportDetail && (
                        <div className="flex justify-end pt-1">
                          <button
                            type="button"
                            onClick={() => onViewReportDetail(report)}
                            className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold py-2 px-3.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer border-none shadow-xs"
                          >
                            <span>在新开独立页管理进程</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                          </button>
                        </div>
                      )}

                    </div>
                  )}
                </div>
              );
            })}

            {filteredReports.length === 0 && (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
                <Search className="w-10 h-10 text-slate-300 mx-auto stroke-1" />
                <p className="text-xs text-slate-500 mt-2">未找到对应的交易报备买家</p>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}
