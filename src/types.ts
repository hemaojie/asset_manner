/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Asset Categories and Platforms
export type AssetSource = '全网在拍' | '高佣资产' | '大打折扣' | '无底价捡漏';
export type AssetType = '住宅' | '商业' | '工业' | '设备' | '其他';
export type AssetSubType = '别墅' | '豪宅' | '商铺' | '商业综合体' | '酒店' | '厂房' | '其他';

export interface Asset {
  id: string;
  title: string;
  source: AssetSource;
  type: AssetType;
  subType: AssetSubType;
  isSelfRun: boolean; // 自营资产 vs 爬虫资产 (自营展示更尊贵、排序更高)
  commissionRate?: number; // 佣金比例, e.g. 3.5 (表示3.5%)
  hasImmediateReward?: boolean; // 举牌即奖
  immediateRewardSoldOut?: boolean; // 举牌即奖是否抢完
  isInstantSettlement?: boolean; // 秒结佣
  currentPrice: number; // 万元
  evalPrice: number; // 万元
  discount: number; // 折
  area: number; // 建筑面积, 平方米
  layout: string; // 户型, e.g. "5室2厅3卫"
  direction: string; // 朝向
  builtYear: number; // 建成年代
  region: string; // 所在区域, e.g. "杭州市·西湖区"
  community: string; // 小区/具体位置
  usage: string; // 房屋用途
  propertyType: string; // 产权类型
  highlights: string[]; // 亮点优势
  tags: string[]; // 标签, e.g. ["法拍", "住宅", "别墅"]
  imageUrl: string; // 资产首图
  endTime?: string; // 拍卖/流拍倒计时
  bidsCount?: number; // 出价次数
  viewCount?: number; // 围观次数
}

// Buyer Customer (C端客户)
export interface Customer {
  id: string;
  name: string;
  phone: string;
  bindingDate: string;
  status: '跟进中' | '已成交' | '无意向';
  intendedTypes: string[]; // 意向类别
  forwardingLogs: ForwardingLog[]; // 转发浏览记录
  subscriptions: SubscriptionFilter[]; // 帮其订阅的资产条件
}

// Forwarding and browsing tracking for C-end buyer protection
export interface ForwardingLog {
  id: string;
  assetId: string;
  assetTitle: string;
  sharedAt: string;
  viewsCount: number;
  lastViewedAt?: string;
  buyerName?: string; // 如果确定了买家姓名
}

// Asset claim / reporting workflow (买家客户报备)
export type ReportStep = '客户报备' | '跟进/看样' | '报名' | '出价' | '成交' | '结算申请' | '已分佣';

export interface AssetReport {
  id: string;
  assetId: string;
  assetTitle: string;
  assetImage: string;
  commissionRate: number;
  dealPrice?: number; // 实际成交价 (万元)
  estimatedCommission?: number; // 预计佣金 (元)
  actualCommission?: number; // 实际到账 (元)
  customerName: string;
  customerPhone: string;
  customerSource: string; // 客户来源 (平台派单, 自获客户, 转介绍等)
  currentStep: ReportStep;
  createdAt: string;
  updatedAt: string;
  remarks?: string;
  logs: { step: ReportStep; date: string; note: string }[];
  // Value-added services linked to this deal
  services?: string[]; // e.g. ["贷款配资", "尽调报告"]
}

// Asset Subscription (替自己的客户圈子订阅资产)
export interface SubscriptionFilter {
  id: string;
  customerName?: string; // 客户名称 (可为空表示匿名圈子)
  region: string; // e.g. "杭州" 或 "不限"
  types: AssetType[];
  sources?: AssetSource[]; // 订阅的在拍资产类型 (e.g. ['全网在拍', '高佣资产', '大打折扣', '无底价捡漏'])
  priceRange: [number, number]; // 万元 [min, max]
  minCommissionRate?: number; // 最低佣金率
  createdAt: string;
  matchCount: number; // 匹配到的资产数
}

// Value-added services (上架服务 - 贷款配资等)
export interface ValueAddedService {
  id: string;
  name: string;
  priceDesc: string;
  desc: string;
  icon: string;
  status: 'active' | 'coming_soon';
}

// User Role and Hierarchy Sandbox
export type MemberRole = '经纪人' | '店长' | '集团品牌';

export interface UserProfile {
  name: string;
  phone: string;
  avatar: string;
  role: MemberRole;
  storeName: string;
  companyName: string;
  superiorName?: string; // 上级主管 (例如店长)
  subordinatesCount?: number; // 下属人数
}
