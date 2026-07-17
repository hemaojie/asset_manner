import React, { useState } from 'react';
import { 
  Asset, Customer, AssetReport, UserProfile, MemberRole, ReportStep, AssetType, SubscriptionFilter, AssetSource
} from './types';
import { 
  mockAssets, mockCustomers, mockReports, defaultUserProfile 
} from './data';

import WeChatSimulator from './components/WeChatSimulator';
import HomeTab from './components/HomeTab';
import AssetsTab, { MainTab } from './components/AssetsTab';
import CustomersTab from './components/CustomersTab';
import CommissionTab from './components/CommissionTab';
import MyTab from './components/MyTab';

// Modal Layers
import AssetDetailModal from './components/AssetDetailModal';
import ReportModal from './components/ReportModal';
import PosterModal from './components/PosterModal';
import SubscriptionModal from './components/SubscriptionModal';
import UploadAssetModal from './components/UploadAssetModal';
import ClaimAssetModal from './components/ClaimAssetModal';
import SubscriptionManager from './components/SubscriptionManager';

// Lucide Icons for Bottom WeChat Tab Bar
import { Home, Compass, Users, Coins, User } from 'lucide-react';

export default function App() {
  // Navigation State (0: Home, 1: Assets, 2: Customers, 3: Commission, 4: My Profile)
  const [activeTab, setActiveTab] = useState<number>(0);

  // In-Memory Database States
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [reports, setReports] = useState<AssetReport[]>(mockReports);
  const [userProfile, setUserProfile] = useState<UserProfile>(defaultUserProfile);

  const handleUpdateAssetImage = (assetId: string, newImageUrl: string) => {
    setAssets(prev => prev.map(a => a.id === assetId ? { ...a, imageUrl: newImageUrl } : a));
    setSelectedAsset(prev => prev && prev.id === assetId ? { ...prev, imageUrl: newImageUrl } : prev);
  };

  // Active Selected / Modal Item States
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [reportingAsset, setReportingAsset] = useState<Asset | null>(null);
  const [viewingReport, setViewingReport] = useState<AssetReport | null>(null);
  const [sharingAsset, setSharingAsset] = useState<Asset | null>(null);
  
  // Subscription Setup Context
  const [subscribingCustomerName, setSubscribingCustomerName] = useState<string>('');
  const [subscribingAssetTitle, setSubscribingAssetTitle] = useState<string>('');
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  // Claim states
  const [claimedAssetIds, setClaimedAssetIds] = useState<string[]>(['asset-2']); 
  const [showClaimModal, setShowClaimModal] = useState(false);

  // Subscription states
  const [subscriptions, setSubscriptions] = useState(() => 
    mockCustomers.flatMap(c => 
      c.subscriptions.map(sub => ({
        ...sub,
        customerName: c.name
      }))
    )
  );
  const [showSubscriptionManager, setShowSubscriptionManager] = useState(false);

  // Controlled Assets Tab states
  const [assetsSearchQuery, setAssetsSearchQuery] = useState('');
  const [assetsMainTab, setAssetsMainTab] = useState<MainTab>('高佣资产');
  const [isFromHome, setIsFromHome] = useState(false);
  const [customersTabInitialTab, setCustomersTabInitialTab] = useState<'private' | 'reported'>('private');

  const handleViewMatchedAssets = (sub: SubscriptionFilter) => {
    setShowSubscriptionManager(false);
    setSubscribingCustomerName('');
    setSubscribingAssetTitle('');
    
    let query = '';
    if (sub.region && sub.region !== '不限区域' && sub.region !== '不限') {
      const parts = sub.region.split('·');
      query = parts[1] || parts[0] || '';
    }
    
    if (!query && sub.types && sub.types.length > 0) {
      query = sub.types[0];
    }

    setAssetsSearchQuery(query);
    setAssetsMainTab(sub.sources && sub.sources.length > 0 ? sub.sources[0] : '全网在拍');
    setActiveTab(1); // Set tab to 在拍资产 (Tab 1)
  };

  // Upload Asset Setup Context
  const [showUploadModal, setShowUploadModal] = useState(false);

  // State Updates & Form Submissions
  const handleAddCustomer = (name: string, phone: string) => {
    const newCustomer: Customer = {
      id: `cust-${Date.now()}`,
      name,
      phone: phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'), // Anonymous secure masking
      status: '跟进中',
      bindingDate: new Date().toISOString().split('T')[0],
      intendedTypes: ['住宅'],
      subscriptions: [],
      forwardingLogs: []
    };
    setCustomers([newCustomer, ...customers]);
  };

  const handleUploadAsset = (newAsset: Omit<Asset, 'id' | 'discount' | 'bidsCount' | 'viewCount'>) => {
    const calculatedDiscount = newAsset.evalPrice > 0 
      ? Math.round((newAsset.currentPrice / newAsset.evalPrice) * 100) / 10 
      : 10;
    const assetWithMeta: Asset = {
      ...newAsset,
      id: `asset-${Date.now()}`,
      discount: calculatedDiscount,
      bidsCount: 0,
      viewCount: 1
    };
    setAssets([assetWithMeta, ...assets]);
    setShowUploadModal(false);
  };

  const handleNewReportSubmit = (data: {
    customerName: string;
    customerPhone: string;
    customerSource: string;
    assetId: string;
    assetTitle: string;
    assetImage: string;
    commissionRate: number;
    remarks: string;
    services: string[];
  }) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newReport: AssetReport = {
      id: `rep-${Date.now()}`,
      customerName: data.customerName,
      customerPhone: data.customerPhone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'),
      customerSource: data.customerSource,
      assetId: data.assetId,
      assetTitle: data.assetTitle,
      assetImage: data.assetImage,
      commissionRate: data.commissionRate,
      currentStep: '客户报备',
      dealPrice: undefined,
      estimatedCommission: Math.round(data.commissionRate * 15), // Mock estimation
      createdAt: timestamp,
      updatedAt: timestamp,
      remarks: data.remarks,
      services: data.services,
      logs: [
        { 
          step: '客户报备', 
          date: timestamp, 
          note: '完成客户报备录入，抢佣锁盘期限已生效，全网客户防盗护栏开启。' 
        }
      ]
    };

    setReports([newReport, ...reports]);
    setReportingAsset(null);
  };

  const handleProgressReportStep = (reportId: string, nextStep: ReportStep) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    setReports(prev => prev.map(rep => {
      if (rep.id !== reportId) return rep;
      
      const isDealt = nextStep === '成交' || nextStep === '结算申请' || nextStep === '已分佣';
      const dealPrice = isDealt ? 1680 : undefined; // Simulated villa deal price
      const actualComm = isDealt ? Math.round(1680 * (rep.commissionRate / 100) * 10000) / 10000 : undefined;
      const stepLog = {
        step: nextStep,
        date: timestamp,
        note: `自动记录: 状态变更为 [${nextStep}]`
      };

      return {
        ...rep,
        currentStep: nextStep,
        dealPrice,
        actualCommission: actualComm,
        updatedAt: timestamp,
        logs: [...rep.logs, stepLog]
      };
    }));

    // Synchronize modal state if open
    setViewingReport(prev => {
      if (!prev || prev.id !== reportId) return prev;
      const isDealt = nextStep === '成交' || nextStep === '结算申请' || nextStep === '已分佣';
      const stepLog = {
        step: nextStep,
        date: timestamp,
        note: `自动记录: 状态变更为 [${nextStep}]`
      };
      return {
        ...prev,
        currentStep: nextStep,
        dealPrice: isDealt ? 1680 : undefined,
        actualCommission: isDealt ? Math.round(1680 * (prev.commissionRate / 100) * 10000) / 10000 : undefined,
        updatedAt: timestamp,
        logs: [...prev.logs, stepLog]
      };
    });
  };

  const handleApplySettlement = (reportId: string) => {
    handleProgressReportStep(reportId, '已分佣');
  };

  const handleNewSubscription = (subData: {
    customerName: string;
    region: string;
    types: AssetType[];
    sources: AssetSource[];
    priceRange: [number, number];
    minCommissionRate: number;
  }) => {
    const timestampDate = new Date().toISOString().split('T')[0];
    const newSubId = `sub-${Date.now()}`;

    const newSubItem: SubscriptionFilter = {
      id: newSubId,
      customerName: subData.customerName,
      region: subData.region,
      types: subData.types,
      sources: subData.sources,
      priceRange: subData.priceRange,
      minCommissionRate: subData.minCommissionRate,
      createdAt: timestampDate,
      matchCount: 3
    };

    // Keep the core subscriptions list in sync
    setSubscriptions([newSubItem, ...subscriptions]);
    
    // Attempt to bind to existing customer by name match, or add to list
    const matchedCustomer = customers.find(c => c.name === subData.customerName);
    if (matchedCustomer) {
      setCustomers(prev => prev.map(c => {
        if (c.id !== matchedCustomer.id) return c;
        return {
          ...c,
          subscriptions: [
            ...c.subscriptions,
            newSubItem
          ]
        };
      }));
    } else {
      // Create a transient customer just to hold subscription
      const newC: Customer = {
        id: `cust-${Date.now()}`,
        name: subData.customerName,
        phone: '138****0000',
        status: '跟进中',
        bindingDate: timestampDate,
        intendedTypes: subData.types,
        subscriptions: [newSubItem],
        forwardingLogs: []
      };
      setCustomers([newC, ...customers]);
    }
    setShowSubscriptionModal(false);
    alert(`替【${subData.customerName}】配置的订阅条件已保存！后台大盘已检索到 3 盘高合规资产，最新匹配消息将秒推至本端。`);
  };

  const handleClaimAsset = (assetId: string) => {
    setClaimedAssetIds(prev => [...prev, assetId]);
    setAssets(prev => prev.map(a => {
      if (a.id === assetId) {
        return { ...a, isSelfRun: true };
      }
      return a;
    }));
    alert('该公海房源资产已成功认领为您的独家自营房源！您可以使用带佣保护海报对外获客，或直接进行买方客户线上报备锁佣。');
  };

  const handleAddSubscription = (newSub: Omit<SubscriptionFilter, 'id' | 'createdAt' | 'matchCount'>) => {
    const timestamp = new Date().toISOString().split('T')[0];
    const sub: SubscriptionFilter = {
      ...newSub,
      id: `sub-${Date.now()}`,
      createdAt: timestamp,
      matchCount: 3
    };
    setSubscriptions([sub, ...subscriptions]);
    alert(`AI监控已开启！替客户【${newSub.customerName}】圈选的订阅大盘已建立，最新合规资产有价格变动或新增时，将为您实时秒推。`);
  };

  const handleUpdateSubscription = (id: string, updatedSub: Omit<SubscriptionFilter, 'id' | 'createdAt' | 'matchCount'>) => {
    setSubscriptions(prev => prev.map(s => {
      if (s.id !== id) return s;
      return {
        ...s,
        ...updatedSub
      };
    }));
    alert('订阅条件更新成功！后台大盘监控已重新部署。');
  };

  const handleDeleteSubscription = (id: string) => {
    setSubscriptions(prev => prev.filter(s => s.id !== id));
  };

  const handleChangeRole = (role: MemberRole) => {
    setUserProfile(prev => ({
      ...prev,
      role
    }));
  };

  // Determine WeChat Header Title based on active screen tab
  const getWeChatHeaderTitle = () => {
    if (showUploadModal) return '录入自营专属资产';
    if (showClaimModal) return '独家资产认领大厅';
    if (showSubscriptionManager) return '全网资产订阅大盘';
    if (selectedAsset) return '资产交易详情';
    if (reportingAsset) return '意向买家报备登记';
    if (viewingReport) return '报备进度跟踪';
    if (sharingAsset) return 'AI推广海报/分享';
    switch (activeTab) {
      case 0: return '矩石阵机构版';
      case 1: return '在拍 / 高佣资产库';
      case 2: return '私域客户锁盘管理';
      case 3: return '我的佣金分账';
      case 4: return '矩石阵机构版';
      default: return '矩石阵机构版';
    }
  };

  const isManager = userProfile.role === '店长' || userProfile.role === '集团品牌';
  const displayReportsCount = isManager ? 58 : reports.length;
  const displayActiveReportsCount = isManager ? 15 : reports.filter(r => r.currentStep !== '已分佣').length;
  const displayEstimatedCommissionSum = isManager 
    ? 1425800 
    : reports.reduce((sum, r) => sum + (r.estimatedCommission || r.actualCommission || 0), 0);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center py-6 px-4 no-scrollbar">
      <WeChatSimulator 
        title={getWeChatHeaderTitle()}
        showBackButton={
          showUploadModal || 
          showClaimModal || 
          showSubscriptionManager || 
          !!selectedAsset || 
          !!reportingAsset || 
          !!viewingReport || 
          !!sharingAsset || 
          (activeTab === 1 && isFromHome)
        }
        onBack={() => {
          if (showUploadModal) setShowUploadModal(false);
          else if (showClaimModal) setShowClaimModal(false);
          else if (showSubscriptionManager) {
            setShowSubscriptionManager(false);
            setSubscribingCustomerName('');
            setSubscribingAssetTitle('');
          } else if (selectedAsset) {
            setSelectedAsset(null);
          } else if (reportingAsset) {
            setReportingAsset(null);
          } else if (viewingReport) {
            setViewingReport(null);
          } else if (sharingAsset) {
            setSharingAsset(null);
          } else if (activeTab === 1 && isFromHome) {
            setActiveTab(0);
            setIsFromHome(false);
          }
        }}
      >
        
        {/* Render Active Tab Screen Content */}
        <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar pb-16">
          {showUploadModal ? (
            <UploadAssetModal
              onClose={() => setShowUploadModal(false)}
              onUploadAsset={handleUploadAsset}
            />
          ) : showClaimModal ? (
            <ClaimAssetModal
              assets={assets}
              claimedAssetIds={claimedAssetIds}
              onClaimAsset={handleClaimAsset}
              onClose={() => setShowClaimModal(false)}
              onOpenReportModal={(asset) => {
                setReportingAsset(asset);
                setShowClaimModal(false);
              }}
              onOpenPosterModal={(asset) => {
                setSharingAsset(asset);
                setShowClaimModal(false);
              }}
            />
          ) : showSubscriptionManager ? (
            <SubscriptionManager
              subscriptions={subscriptions}
              assets={assets}
              initialCustomerName={subscribingCustomerName}
              initialAssetTitle={subscribingAssetTitle}
              onClose={() => {
                setShowSubscriptionManager(false);
                setSubscribingCustomerName('');
                setSubscribingAssetTitle('');
              }}
              onAddSubscription={handleAddSubscription}
              onUpdateSubscription={handleUpdateSubscription}
              onDeleteSubscription={handleDeleteSubscription}
              onViewMatchedAssets={handleViewMatchedAssets}
            />
          ) : (
            <>
              {activeTab === 0 && (
                <HomeTab 
                  assets={assets} 
                  reportsCount={displayReportsCount}
                  activeReportsCount={displayActiveReportsCount}
                  estimatedCommissionSum={displayEstimatedCommissionSum}
                  onNavigateTab={(idx) => {
                    if (idx === 1) {
                      setAssetsMainTab('全网在拍');
                      setIsFromHome(true);
                    } else {
                      setIsFromHome(false);
                    }
                    setActiveTab(idx);
                  }}
                  onSelectAsset={setSelectedAsset}
                  onOpenReportModal={(asset) => {
                    if (asset) {
                      setReportingAsset(asset);
                    } else {
                      setShowClaimModal(true);
                    }
                  }}
                  onOpenSubscriptionModal={() => {
                    setSubscribingAssetTitle('');
                    setSubscribingCustomerName('');
                    setShowSubscriptionManager(true);
                  }}
                  onNavigateToReportedCustomers={() => {
                    setCustomersTabInitialTab('reported');
                    setActiveTab(2);
                  }}
                />
              )}

              {activeTab === 1 && (
                <AssetsTab 
                  assets={assets} 
                  onSelectAsset={setSelectedAsset}
                  onOpenReportModal={(asset) => setReportingAsset(asset)}
                  searchQuery={assetsSearchQuery}
                  onSearchQueryChange={setAssetsSearchQuery}
                  activeMainTab={assetsMainTab}
                  onActiveMainTabChange={setAssetsMainTab}
                />
              )}

              {activeTab === 2 && (
                <CustomersTab 
                  customers={customers} 
                  reports={reports}
                  assets={assets}
                  onOpenSubscriptionModal={(custName) => {
                    setSubscribingCustomerName(custName || '');
                    setShowSubscriptionManager(true);
                  }}
                  onAddCustomer={handleAddCustomer}
                  onAddReport={handleNewReportSubmit}
                  onViewReportDetail={(report) => setViewingReport(report)}
                  initialTab={customersTabInitialTab}
                />
              )}

              {activeTab === 3 && (
                <CommissionTab 
                  reports={reports} 
                  onApplySettlement={handleApplySettlement}
                  userRole={userProfile.role}
                />
              )}

              {activeTab === 4 && (
                <MyTab 
                  userProfile={userProfile} 
                  onChangeRole={handleChangeRole}
                  onOpenUploadModal={() => setShowUploadModal(true)}
                />
              )}
            </>
          )}
        </div>

        {/* WeChat Sticky Bottom Tab Navigation Bar */}
        {!showUploadModal && !showClaimModal && !showSubscriptionManager && (
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200/80 grid grid-cols-5 py-1 z-30 select-none shadow-lg">
          <button
            onClick={() => {
              setActiveTab(0);
              setIsFromHome(false);
            }}
            id="tab-btn-home"
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeTab === 0 ? 'text-[#101929]' : 'text-slate-400'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[9px] mt-1 font-medium">首页</span>
          </button>

          <button
            onClick={() => {
              setActiveTab(1);
              setAssetsMainTab('全网在拍');
              setIsFromHome(false);
            }}
            id="tab-btn-assets"
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeTab === 1 ? 'text-[#101929]' : 'text-slate-400'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[9px] mt-1 font-medium">在拍资产</span>
          </button>

          <button
            onClick={() => {
              setCustomersTabInitialTab('private');
              setActiveTab(2);
              setIsFromHome(false);
            }}
            id="tab-btn-customers"
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeTab === 2 ? 'text-[#101929]' : 'text-slate-400'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[9px] mt-1 font-medium">客户管理</span>
          </button>

          <button
            onClick={() => {
              setActiveTab(3);
              setIsFromHome(false);
            }}
            id="tab-btn-commission"
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeTab === 3 ? 'text-[#101929]' : 'text-slate-400'
            }`}
          >
            <Coins className="w-5 h-5" />
            <span className="text-[9px] mt-1 font-medium">我的佣金</span>
          </button>

          <button
            onClick={() => {
              setActiveTab(4);
              setIsFromHome(false);
            }}
            id="tab-btn-mine"
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeTab === 4 ? 'text-[#101929]' : 'text-slate-400'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[9px] mt-1 font-medium">我的</span>
          </button>
        </div>
        )}

        {/* --- OVERLAY MODALS --- */}
        
        {/* 1. Asset Details Drawer Overlay */}
        {selectedAsset && (
          <AssetDetailModal
            asset={selectedAsset}
            onClose={() => setSelectedAsset(null)}
            onOpenReportModal={() => {
              setReportingAsset(selectedAsset);
              setSelectedAsset(null);
            }}
            onOpenPosterModal={() => {
              setSharingAsset(selectedAsset);
              setSelectedAsset(null);
            }}
            onOpenSubscriptionModal={(title) => {
              setSubscribingAssetTitle(title);
              setShowSubscriptionManager(true);
              setSelectedAsset(null);
            }}
            onUpdateAssetImage={handleUpdateAssetImage}
          />
        )}

        {/* 2. Customer Reporting & Stepper Overlay */}
        {(reportingAsset || viewingReport) && (
          <ReportModal
            asset={reportingAsset || undefined}
            existingReport={viewingReport || undefined}
            onClose={() => {
              setReportingAsset(null);
              setViewingReport(null);
            }}
            onSubmitReport={handleNewReportSubmit}
            onProgressReportStep={handleProgressReportStep}
          />
        )}

        {/* 3. Sharing & AI Copywriter Poster Overlay */}
        {sharingAsset && (
          <PosterModal
            asset={sharingAsset}
            userProfile={userProfile}
            onClose={() => setSharingAsset(null)}
          />
        )}

      </WeChatSimulator>

    </div>
  );
}
