import React, { useState } from 'react';
import { Bell, ShieldCheck, Filter, Coins, Check, Trash2, Edit3, Plus, Search, Calendar, ChevronRight } from 'lucide-react';
import { AssetType, SubscriptionFilter, Asset, AssetSource } from '../types';

interface SubscriptionManagerProps {
  subscriptions: SubscriptionFilter[];
  assets: Asset[];
  initialCustomerName?: string;
  initialAssetTitle?: string;
  onClose: () => void;
  onAddSubscription: (sub: Omit<SubscriptionFilter, 'id' | 'createdAt' | 'matchCount'>) => void;
  onUpdateSubscription: (id: string, sub: Omit<SubscriptionFilter, 'id' | 'createdAt' | 'matchCount'>) => void;
  onDeleteSubscription: (id: string) => void;
  onViewMatchedAssets?: (sub: SubscriptionFilter) => void;
}

export default function SubscriptionManager({
  subscriptions,
  assets,
  initialCustomerName = '',
  initialAssetTitle = '',
  onClose,
  onAddSubscription,
  onUpdateSubscription,
  onDeleteSubscription,
  onViewMatchedAssets
}: SubscriptionManagerProps) {
  // Modes: 'list', 'create', 'edit'
  const [mode, setMode] = useState<'list' | 'create' | 'edit'>(initialCustomerName || initialAssetTitle ? 'create' : 'list');
  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);

  // Form states
  const [customerName, setCustomerName] = useState(initialCustomerName);
  const [region, setRegion] = useState('杭州市·西湖区');
  const [selectedTypes, setSelectedTypes] = useState<AssetType[]>(['住宅']);
  const [selectedSources, setSelectedSources] = useState<AssetSource[]>(['全网在拍', '高佣资产', '大打折扣', '无底价捡漏']);
  const [minPrice, setMinPrice] = useState('500');
  const [maxPrice, setMaxPrice] = useState('2000');
  const [minCommission, setMinCommission] = useState('3.0');

  const assetTypes: AssetType[] = ['住宅', '商业', '工业', '设备', '其他'];
  const assetSources: AssetSource[] = ['全网在拍', '高佣资产', '大打折扣', '无底价捡漏'];

  const toggleType = (type: AssetType) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter(t => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const toggleSource = (source: AssetSource) => {
    if (selectedSources.includes(source)) {
      setSelectedSources(selectedSources.filter(s => s !== source));
    } else {
      setSelectedSources([...selectedSources, source]);
    }
  };

  const handleCreateClick = () => {
    setCustomerName('');
    setRegion('杭州市·西湖区');
    setSelectedTypes(['住宅']);
    setSelectedSources(['全网在拍', '高佣资产', '大打折扣', '无底价捡漏']);
    setMinPrice('500');
    setMaxPrice('2000');
    setMinCommission('3.0');
    setMode('create');
  };

  const handleEditClick = (sub: SubscriptionFilter) => {
    setSelectedSubId(sub.id);
    setCustomerName(sub.customerName || '');
    setRegion(sub.region);
    setSelectedTypes(sub.types);
    setSelectedSources(sub.sources || ['全网在拍', '高佣资产', '大打折扣', '无底价捡漏']);
    setMinPrice(sub.priceRange[0]?.toString() || '0');
    setMaxPrice(sub.priceRange[1]?.toString() || '99999');
    setMinCommission(sub.minCommissionRate?.toString() || '0');
    setMode('edit');
  };

  const handleDeleteClick = (id: string) => {
    if (window.confirm('您确定要取消该客户群组的资产订阅吗？最新抓取消息将不再向您推送。')) {
      onDeleteSubscription(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      alert('请填写订阅名称！');
      return;
    }
    const data = {
      customerName: customerName,
      region,
      types: selectedTypes,
      sources: selectedSources,
      priceRange: [Number(minPrice) || 0, Number(maxPrice) || 99999] as [number, number],
      minCommissionRate: Number(minCommission) || 0
    };

    if (mode === 'create') {
      onAddSubscription(data);
    } else if (mode === 'edit' && selectedSubId) {
      onUpdateSubscription(selectedSubId, data);
    }
    setMode('list');
  };

  // Helper to count matched assets
  const getMatchCountForSubscription = (sub: SubscriptionFilter) => {
    return assets.filter(asset => {
      // Check region
      if (sub.region !== '不限区域' && sub.region !== '不限' && !asset.region.includes(sub.region.split('·')[0])) {
        return false;
      }
      // Check type
      if (sub.types.length > 0 && !sub.types.includes(asset.type)) {
        return false;
      }
      // Check asset sources / categories
      if (sub.sources && sub.sources.length > 0 && !sub.sources.includes(asset.source)) {
        return false;
      }
      // Check price
      if (asset.currentPrice < sub.priceRange[0] || asset.currentPrice > sub.priceRange[1]) {
        return false;
      }
      // Check commission
      if (sub.minCommissionRate && (asset.commissionRate || 0) < sub.minCommissionRate) {
        return false;
      }
      return true;
    }).length;
  };

  return (
    <div className="absolute inset-0 bg-[#f7f8fa] z-40 flex flex-col animate-slide-up">
      {/* Top Banner Info Block */}
      <div className="bg-[#101929] text-white p-4 flex items-center gap-2.5 shrink-0 shadow-xs">
        <Bell className="w-4.5 h-4.5 text-indigo-400 animate-pulse shrink-0" />
        <div className="flex-1">
          <p className="text-xs font-bold text-indigo-300">
            {mode === 'list' && '实时资产抓取与订阅大盘'}
            {mode === 'create' && '建立精准匹配订阅'}
            {mode === 'edit' && '修改匹配订阅规则'}
          </p>
          <p className="text-[10px] text-slate-300 font-light mt-0.5">
            {mode === 'list' && '自动抓取符合买方偏好的低价、拍卖、破产清算高佣房源资产，并向您实时秒推。'}
            {mode === 'create' && '配置买家的精准偏好特征，以便系统在全网资产大盘中进行自动盯盘。'}
            {mode === 'edit' && '实时修改过滤器条件，确保最新价格变动的合规变价资产精准抓取。'}
          </p>
        </div>
      </div>

      {mode === 'list' ? (
        // LIST VIEW
        <div className="flex-1 flex flex-col min-h-0">
          {/* Quick Stats Panel */}
          <div className="p-4 bg-white border-b border-slate-100 shrink-0 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 block font-light">有效监控中的买家需求</span>
              <span className="text-lg font-black text-slate-800">{subscriptions.length} <span className="text-xs font-normal text-slate-500">组</span></span>
            </div>
            <button
              onClick={handleCreateClick}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-3.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer shadow-sm shadow-emerald-600/10"
            >
              <Plus className="w-4 h-4" /> 新建资产订阅
            </button>
          </div>

          {/* Subscriptions List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {subscriptions.map(sub => {
              const matchedCount = getMatchCountForSubscription(sub);
              return (
                <div key={sub.id} className="bg-white rounded-2xl border border-slate-150 p-4 shadow-xs relative hover:border-slate-300 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-800">【{sub.customerName || '私域客户群'}】</span>
                        <span className="bg-slate-100 text-[9px] text-slate-600 font-medium px-2 py-0.5 rounded-md">
                          {sub.region}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 font-light">
                        <Calendar className="w-3 h-3 text-slate-300" />
                        创建于 {sub.createdAt}
                      </p>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleEditClick(sub)}
                        className="p-1.5 hover:bg-slate-50 text-slate-500 rounded-lg transition-colors cursor-pointer"
                        title="编辑条件"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(sub.id)}
                        className="p-1.5 hover:bg-rose-50 text-rose-500 rounded-lg transition-colors cursor-pointer"
                        title="取消订阅"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Filter criteria list */}
                  <div className="mt-3 bg-slate-50 rounded-xl p-3 grid grid-cols-2 gap-2 text-[10px] text-slate-600">
                    <div>
                      <span className="text-slate-400 block font-light">类别：</span>
                      <span className="font-medium">{sub.types.join(' | ') || '全部'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-light">估值空间：</span>
                      <span className="font-medium">{sub.priceRange[0]}万 - {sub.priceRange[1]}万</span>
                    </div>
                    <div className="col-span-2 border-t border-slate-100 pt-1.5 mt-1">
                      <span className="text-slate-400 block font-light">在拍资产类型：</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {sub.sources && sub.sources.length > 0 ? (
                          sub.sources.map((src, i) => (
                            <span key={i} className="bg-indigo-50 text-indigo-700 text-[8px] font-bold px-2 py-0.5 rounded-md border border-indigo-100">
                              {src}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 font-light">全部在拍类型</span>
                        )}
                      </div>
                    </div>
                    <div className="col-span-2 border-t border-slate-100 pt-1.5">
                      <span className="text-slate-400 block font-light">收益阀值：</span>
                      <span className="font-semibold text-emerald-600">返佣需高于 {(sub.minCommissionRate || 0)}%</span>
                    </div>
                  </div>

                  {/* Match alert strip */}
                  <div className="mt-3.5 pt-3 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50/75 px-2.5 py-1 rounded-lg border border-indigo-100/40 animate-pulse">
                      ⚡ 侦测到大盘 {matchedCount} 宗匹配资产
                    </span>
                    <button
                      onClick={() => {
                        if (onViewMatchedAssets) {
                          onViewMatchedAssets(sub);
                        } else {
                          alert(`已成功筛选出符合【${sub.customerName}】订阅要求的 ${matchedCount} 宗在拍房源资产，系统已启用24h价格变动和成交秒级监控！`);
                        }
                      }}
                      className="text-[10px] text-indigo-600 hover:text-[#101929] font-bold flex items-center gap-0.5 bg-indigo-50/50 hover:bg-indigo-50 px-2 py-1 rounded-lg transition-all"
                    >
                      查看匹配资产 <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}

            {subscriptions.length === 0 && (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 p-6">
                <Bell className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-xs text-slate-400 font-medium">您暂无任何大盘资产监控订阅</p>
                <p className="text-[10px] text-slate-400 font-light mt-1 max-w-[200px] mx-auto leading-relaxed">
                  订阅后系统会不间断扫网，一旦有符合您客户意向的高佣房源，将优先推送到本端。
                </p>
                <button
                  onClick={handleCreateClick}
                  className="mt-4 bg-[#101929] text-white text-xs font-bold py-2.5 px-6 rounded-xl cursor-pointer"
                >
                  添加第一笔订阅
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        // FORM VIEW (Create or Edit)
        <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-8">
          {initialAssetTitle && (
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-xs text-slate-600 leading-normal font-light">
              正在根据资产：<strong className="text-slate-900 font-bold">【{initialAssetTitle}】</strong> 的类似属性，为您的潜在买家群组设置订阅。
            </div>
          )}

          {/* Privacy Protection Banner */}
          <div className="bg-indigo-50 border border-indigo-150 p-4 rounded-2xl flex items-start gap-2.5 text-slate-600 text-xs">
            <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-indigo-800">100% 匿名隐私客户保护</p>
              <p className="text-[10px] text-indigo-600/90 leading-relaxed font-light">
                无需录入真实电话及名讳。仅限使用自定义订阅名称进行圈定。一旦扫网发现匹配的变价资产，信息将通过云端专属通道分发至您的移动终端。
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Circle Name */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-1">
              <label className="text-xs text-slate-500 font-medium block">
                订阅名称 <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="例如: 张总住宅投资群 / 西湖区挑高商铺群"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-[#101929]"
              />
            </div>

            {/* Region */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-1">
              <label className="text-xs text-slate-500 font-medium block">
                目标地理区域
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-[#101929]"
              >
                <option value="不限区域">不限区域</option>
                <option value="杭州市·西湖区">杭州市 · 西湖区</option>
                <option value="杭州市·滨江区">杭州市 · 滨江区</option>
                <option value="杭州市·拱墅区">杭州市 · 拱墅区</option>
                <option value="宁波市·鄞州区">宁波市 · 鄞州区</option>
                <option value="温州市·鹿城区">温州市 · 鹿城区</option>
                <option value="苏州市·工业园区">苏州市 · 工业园区</option>
              </select>
            </div>

            {/* Asset Categories */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-2">
              <label className="text-xs text-slate-500 font-medium block">
                订阅资产类目 (可多选)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {assetTypes.map(type => {
                  const isSelected = selectedTypes.includes(type);
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => toggleType(type)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1 transition-all ${
                        isSelected 
                          ? 'bg-[#101929] text-white border-[#101929]' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {type}
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asset Sources (在拍资产类型) */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-2">
              <label className="text-xs text-slate-500 font-medium block">
                在拍资产类型 (可多选) <span className="text-rose-500">*</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {assetSources.map(source => {
                  const isSelected = selectedSources.includes(source);
                  return (
                    <button
                      key={source}
                      type="button"
                      onClick={() => toggleSource(source)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1 transition-all ${
                        isSelected 
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {source}
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Range */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-2">
              <label className="text-xs text-slate-500 font-medium block">
                投资出价预算区间 (万元)
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="number"
                    placeholder="最低"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl pl-3 pr-7 py-2.5 focus:outline-none focus:border-[#101929]"
                  />
                  <span className="absolute right-2.5 top-3 text-[10px] text-slate-400">万</span>
                </div>
                <span className="text-slate-400 text-xs">至</span>
                <div className="relative flex-1">
                  <input
                    type="number"
                    placeholder="最高"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl pl-3 pr-7 py-2.5 focus:outline-none focus:border-[#101929]"
                  />
                  <span className="absolute right-2.5 top-3 text-[10px] text-slate-400">万</span>
                </div>
              </div>
            </div>

            {/* Commission Rate threshold */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-1">
              <label className="text-xs text-slate-500 font-medium block">
                期望佣金比例门槛
              </label>
              <select
                value={minCommission}
                onChange={(e) => setMinCommission(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-[#101929]"
              >
                <option value="0">全部价格变动监控</option>
                <option value="1.5">高于 1.5% 返佣</option>
                <option value="2.5">高于 2.5% 返佣 (中高端)</option>
                <option value="3.5">高于 3.5% 返佣 (秒结爆款)</option>
              </select>
            </div>

            {/* Form actions */}
            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setMode('list')}
                className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold py-3.5 rounded-2xl text-center cursor-pointer transition-all"
              >
                取消返回
              </button>
              <button
                type="submit"
                className="flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3.5 rounded-2xl shadow-md text-center cursor-pointer transition-all flex justify-center items-center gap-1"
              >
                <Check className="w-4 h-4" /> 
                {mode === 'create' ? '建立并启动订阅' : '保存修改'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
