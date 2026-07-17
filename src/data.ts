import { Asset, Customer, AssetReport, SubscriptionFilter, ValueAddedService, UserProfile } from './types';

// High-fidelity Mock Assets following the actual UI screenshots exactly
export const mockAssets: Asset[] = [
  {
    id: 'asset-1',
    title: '杭州市西湖区绿城桂花城别墅',
    source: '全网在拍',
    type: '住宅',
    subType: '别墅',
    isSelfRun: true,
    commissionRate: 3.5,
    hasImmediateReward: true,
    immediateRewardSoldOut: false,
    isInstantSettlement: true,
    currentPrice: 1680, // 万元
    evalPrice: 2800, // 万元
    discount: 6, // 6折
    area: 520.36,
    layout: '5室2厅3卫',
    direction: '南北',
    builtYear: 2015,
    region: '杭州市·西湖区',
    community: '绿城桂花城',
    usage: '住宅',
    propertyType: '商品房',
    highlights: [
      '绿城品质小区，环境优美，配套成熟',
      '低于市场价40%，性价比极高',
      '产权清晰，无抵押，无租赁，过户极速保障'
    ],
    tags: ['法拍', '住宅', '别墅'],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    endTime: '2026-07-28 10:00:00',
    bidsCount: 12,
    viewCount: 8620
  },
  {
    id: 'asset-2',
    title: '宁波市鄞州区万达广场商铺',
    source: '高佣资产',
    type: '商业',
    subType: '商铺',
    isSelfRun: true,
    commissionRate: 4.5,
    hasImmediateReward: true,
    immediateRewardSoldOut: false,
    isInstantSettlement: true,
    currentPrice: 498,
    evalPrice: 860,
    discount: 5.8,
    area: 120.5,
    layout: '单层商铺·挑高6米',
    direction: '东西',
    builtYear: 2018,
    region: '宁波市·鄞州区',
    community: '万达商业广场一楼',
    usage: '商业/商铺',
    propertyType: '商品房',
    highlights: [
      '万达核心商圈，常驻客流巨大，即买即收租',
      '挑高可隔两层，实际使用面积翻倍',
      '租客均为知名连锁品牌，租金收益率超6.5%'
    ],
    tags: ['受托处置', '商业', '商铺'],
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    endTime: '2026-07-25 10:00:00',
    bidsCount: 8,
    viewCount: 4210
  },
  {
    id: 'asset-3',
    title: '苏州市工业园区独栋办公楼',
    source: '大打折扣',
    type: '商业',
    subType: '商业综合体',
    isSelfRun: false,
    commissionRate: 4.0,
    hasImmediateReward: false,
    immediateRewardSoldOut: true,
    isInstantSettlement: true,
    currentPrice: 2680,
    evalPrice: 5600,
    discount: 4.8,
    area: 3200.0,
    layout: '独栋4层·带独立院落',
    direction: '南北',
    builtYear: 2012,
    region: '苏州市·工业园区',
    community: '创意产业园独栋',
    usage: '办公/科研',
    propertyType: '出让工业/办公',
    highlights: [
      '工业园区金鸡湖东核心板块，独立企业总部首选',
      '自带50个专属地面车位，内部装修气派奢华',
      '评估5600万，现不到半价处置，极富投资红利'
    ],
    tags: ['债权资产', '商业', '厂房'],
    imageUrl: '/src/assets/images/office_rendering_1784252342970.jpg',
    endTime: '2026-07-29 15:00:00',
    bidsCount: 4,
    viewCount: 3120
  },
  {
    id: 'asset-4',
    title: '温州市鹿城区沿街商铺',
    source: '高佣资产',
    type: '商业',
    subType: '商铺',
    isSelfRun: true,
    commissionRate: 3.5,
    hasImmediateReward: true,
    immediateRewardSoldOut: false,
    isInstantSettlement: true,
    currentPrice: 380,
    evalPrice: 680,
    discount: 5.6,
    area: 260.0,
    layout: '双层沿街重餐饮商铺',
    direction: '南',
    builtYear: 2014,
    region: '温州市·鹿城区',
    community: '庙街商业步行街',
    usage: '商业商铺',
    propertyType: '商品房',
    highlights: [
      '通燃气重餐饮旺铺，沿街面宽超过12米',
      '租约稳定，排队品牌承租中，极强现金流',
      '秒结佣+举牌奖双重加持，去化佣金高额及时'
    ],
    tags: ['受托处置', '商铺', '高佣'],
    imageUrl: '/src/assets/images/shop_rendering_1784252353286.jpg',
    endTime: '2026-07-20 18:00:00',
    bidsCount: 15,
    viewCount: 5210
  },
  {
    id: 'asset-5',
    title: '杭州市拱墅区远洋商务中心写字楼',
    source: '大打折扣',
    type: '商业',
    subType: '酒店',
    isSelfRun: false,
    commissionRate: 1.5,
    currentPrice: 850,
    evalPrice: 2000,
    discount: 4.2,
    area: 450.0,
    layout: '高层整层LOFT写字楼',
    direction: '北',
    builtYear: 2016,
    region: '杭州市·拱墅区',
    community: '远洋商务中心B座',
    usage: '商务办公',
    propertyType: '商品房',
    highlights: [
      '京杭大运河畔地标写字楼，精装现房，双地铁直达',
      '特价低至4.2折拍卖，投资自用两相宜',
      '产权无纠纷，无积欠物业费，立即交付'
    ],
    tags: ['破产拍卖', '办公', '写字楼'],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    endTime: '2026-07-19 10:00:00',
    bidsCount: 3,
    viewCount: 1280
  },
  {
    id: 'asset-6',
    title: '湖州市南浔区现代化大型厂房及工业用地',
    source: '无底价捡漏',
    type: '工业',
    subType: '厂房',
    isSelfRun: true,
    commissionRate: 5.0,
    hasImmediateReward: true,
    immediateRewardSoldOut: false,
    isInstantSettlement: true,
    currentPrice: 1280,
    evalPrice: 3200,
    discount: 3.8,
    area: 12800.0,
    layout: '钢结构标准双层厂房+独立办公楼',
    direction: '南北',
    builtYear: 2019,
    region: '湖州市·南浔区',
    community: '南浔工业集中区',
    usage: '工业生产/仓储',
    propertyType: '出让工业用地',
    highlights: [
      '带双向10吨吊车行，车间高度达12米',
      '土地使用权剩余42年，环评手续一应俱全',
      '无底价捡漏流拍再买！客回报价，低价承接极速复产'
    ],
    tags: ['流拍再买', '工业', '厂房'],
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    endTime: '2026-07-31 17:00:00',
    bidsCount: 0,
    viewCount: 1980
  },
  {
    id: 'asset-7',
    title: '杭州市滨江区中兴花园住宅及车位',
    source: '全网在拍',
    type: '住宅',
    subType: '豪宅',
    isSelfRun: false,
    currentPrice: 620,
    evalPrice: 980,
    discount: 6.3,
    area: 142.5,
    layout: '3室2厅2卫',
    direction: '南北',
    builtYear: 2008,
    region: '杭州市·滨江区',
    community: '中兴花园21幢',
    usage: '住宅',
    propertyType: '商品房',
    highlights: [
      '滨江核心学区，紧邻地铁，教育资源优越',
      '司法一拍流拍，二拍低价入场，性价比极高',
      '协助免费尽调清场交付，一站式全程无忧'
    ],
    tags: ['法拍', '住宅', '学区'],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    endTime: '2026-07-22 09:30:00',
    bidsCount: 6,
    viewCount: 2450
  },
  {
    id: 'asset-8',
    title: '绍兴市柯桥区轻纺城临街旺铺',
    source: '无底价捡漏',
    type: '商业',
    subType: '商铺',
    isSelfRun: true,
    commissionRate: 4.8,
    hasImmediateReward: true,
    immediateRewardSoldOut: false,
    isInstantSettlement: true,
    currentPrice: 280,
    evalPrice: 750,
    discount: 3.7,
    area: 185.0,
    layout: '独立两层临街重餐饮旺铺',
    direction: '南',
    builtYear: 2017,
    region: '绍兴市·柯桥区',
    community: '轻纺城北商业步行街',
    usage: '商业商铺',
    propertyType: '商品房',
    highlights: [
      '轻纺城北极佳沿街地段，原业主债务危机被法院一拍重整',
      '佣金高额返点，随配绿色尽调及极速出单流程',
      '现房即时空置交付，商业价值高，过户办理仅需3天'
    ],
    tags: ['流拍重拍', '受托处置', '商铺'],
    imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80',
    endTime: '2026-07-27 11:00:00',
    bidsCount: 2,
    viewCount: 2860
  }
];

// Preloaded C-End Customers with interaction trails (私域C端客户)
export const mockCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: '张先生',
    phone: '138****8888',
    bindingDate: '2024-05-18',
    status: '跟进中',
    intendedTypes: ['住宅', '别墅'],
    forwardingLogs: [
      {
        id: 'flog-1',
        assetId: 'asset-1',
        assetTitle: '杭州市西湖区绿城桂花城别墅',
        sharedAt: '2024-05-18 10:15:32',
        viewsCount: 12,
        lastViewedAt: '2024-05-18 20:44:12'
      },
      {
        id: 'flog-2',
        assetId: 'asset-7',
        assetTitle: '杭州市滨江区中兴花园住宅及车位',
        sharedAt: '2024-05-14 15:20:00',
        viewsCount: 5,
        lastViewedAt: '2024-05-15 09:12:30'
      }
    ],
    subscriptions: [
      {
        id: 'sub-1',
        region: '杭州市·西湖区',
        types: ['住宅'],
        priceRange: [1200, 2500],
        createdAt: '2024-05-18',
        matchCount: 2
      }
    ]
  },
  {
    id: 'cust-2',
    name: '李女士',
    phone: '139****6666',
    bindingDate: '2024-05-14',
    status: '跟进中',
    intendedTypes: ['商铺', '写字楼'],
    forwardingLogs: [
      {
        id: 'flog-3',
        assetId: 'asset-2',
        assetTitle: '宁波市鄞州区万达广场商铺',
        sharedAt: '2024-05-14 09:00:00',
        viewsCount: 8,
        lastViewedAt: '2024-05-14 18:30:25'
      }
    ],
    subscriptions: [
      {
        id: 'sub-2',
        region: '宁波市',
        types: ['商业'],
        priceRange: [300, 800],
        createdAt: '2024-05-14',
        matchCount: 1
      }
    ]
  },
  {
    id: 'cust-3',
    name: '王先生',
    phone: '137****9999',
    bindingDate: '2024-05-10',
    status: '已成交',
    intendedTypes: ['工业厂房'],
    forwardingLogs: [
      {
        id: 'flog-4',
        assetId: 'asset-6',
        assetTitle: '湖州市南浔区现代化大型厂房及工业用地',
        sharedAt: '2024-05-10 11:30:00',
        viewsCount: 15,
        lastViewedAt: '2024-05-11 14:20:00'
      }
    ],
    subscriptions: []
  },
  {
    id: 'cust-4',
    name: '陈先生',
    phone: '136****5555',
    bindingDate: '2024-05-12',
    status: '跟进中',
    intendedTypes: ['商业综合体'],
    forwardingLogs: [],
    subscriptions: []
  }
];

// Preloaded Claiming/Reporting database (报备记录)
export const mockReports: AssetReport[] = [
  {
    id: 'report-1',
    assetId: 'asset-1',
    assetTitle: '杭州市西湖区绿城桂花城别墅',
    assetImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&q=80',
    commissionRate: 3.5,
    customerName: '张先生',
    customerPhone: '13812348888',
    customerSource: '自获私域客户',
    currentStep: '跟进/看样',
    createdAt: '2024-05-18 10:30',
    updatedAt: '2024-05-19 14:22',
    remarks: '客户对桂花城别墅有极高意向，昨日已完成带看，对精装成色比较满意，正在筹措报名保证金。',
    services: ['尽调报告', '公证'],
    logs: [
      { step: '客户报备', date: '2024-05-18 10:30', note: '完成客户报备录入，保护期自即日起生效' },
      { step: '跟进/看样', date: '2024-05-19 14:22', note: '带看完成，买家反馈极其正面，准备跟进报名流程' }
    ]
  },
  {
    id: 'report-2',
    assetId: 'asset-2',
    assetTitle: '宁波市鄞州区万达广场商铺',
    assetImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=300&q=80',
    commissionRate: 4.5,
    dealPrice: 498,
    estimatedCommission: 224100, // 498万 * 4.5%
    actualCommission: 224100,
    customerName: '李女士',
    customerPhone: '13912346666',
    customerSource: '矩阵平台推荐',
    currentStep: '已分佣',
    createdAt: '2024-05-10 09:00',
    updatedAt: '2024-05-15 10:00',
    remarks: '在拍卖会第二轮成功举牌竞得，已于14号线下完成尾款缴纳与过户交割，今日佣金结算到账。',
    services: ['过户', '担保'],
    logs: [
      { step: '客户报备', date: '2024-05-10 09:00', note: '经纪人线上报备买家意向商铺' },
      { step: '跟进/看样', date: '2024-05-11 11:30', note: '实地带看商铺一楼挑高情况' },
      { step: '报名', date: '2024-05-12 15:00', note: '完成阿里法拍保证金缴纳并激活出价资格' },
      { step: '出价', date: '2024-05-13 10:15', note: '买家出价498万元，竞价成功落槌' },
      { step: '成交', date: '2024-05-14 17:30', note: '线下交割完毕，产权过户成功，佣金触发' },
      { step: '已分佣', date: '2024-05-15 10:00', note: '店员申请，店长审核，平台线上划款线下秒结佣金发放成功' }
    ]
  },
  {
    id: 'report-3',
    assetId: 'asset-3',
    assetTitle: '苏州市工业园区独栋办公楼',
    assetImage: '/src/assets/images/office_rendering_1784252342970.jpg',
    commissionRate: 4.0,
    dealPrice: 2680,
    estimatedCommission: 1072000, // 2680万 * 4%
    customerName: '苏商科技集团',
    customerPhone: '13700001111',
    customerSource: '店长分派下属',
    currentStep: '结算申请',
    createdAt: '2024-05-01 08:30',
    updatedAt: '2024-05-12 16:00',
    remarks: '独栋写字楼整栋交易完毕，买家已入场进驻。佣金申请已由店长审核，目前正等待财务打款。',
    services: ['贷款配资', '尽调报告', '清场'],
    logs: [
      { step: '客户报备', date: '2024-05-01 08:30', note: '录入企业购买总部报备信息' },
      { step: '跟进/看样', date: '2024-05-03 14:00', note: '组织看样并对接开发区管委会' },
      { step: '报名', date: '2024-05-08 10:00', note: '企业提交全额资金信用证担保报名' },
      { step: '出价', date: '2024-05-10 11:00', note: '底价2680万元竞得' },
      { step: '成交', date: '2024-05-12 16:00', note: '合同签订完成，正式交付钥匙。申请佣金10.72万结算。' }
    ]
  }
];

// Value added services shelf (上架服务 - 贷款配资等)
export const mockServices: ValueAddedService[] = [
  {
    id: 'srv-1',
    name: '贷款配资',
    priceDesc: '年化4.2%起 · 随借随还',
    desc: '为不良资产买家提供极速过桥资金、司法拍卖专属配资信贷，最高可贷评估价7成，解决资金占用痛点。',
    icon: 'Percent',
    status: 'active'
  },
  {
    id: 'srv-2',
    name: '尽调报告',
    priceDesc: '¥2,999 / 例 · 专业律师执笔',
    desc: '深度梳理目标资产的诉讼风险、抵押查封链条、历史租赁占用纠纷、潜在税费测算，出具100%兜底责任尽调。',
    icon: 'FileText',
    status: 'active'
  },
  {
    id: 'srv-3',
    name: '极速清场',
    priceDesc: '按平米计费 · 承诺限时交付',
    desc: '法拍、破产资产交割后，专业法务团队及清场团队依法依规接管，限期完成强清与清账，杜绝老赖滞留。',
    icon: 'Home',
    status: 'active'
  },
  {
    id: 'srv-4',
    name: '产权过户',
    priceDesc: '¥1,500 / 套 · 跑腿代办',
    desc: '快速代办复杂的司法文书送达、解封、完税与不动产证登记手续，正常五个工作日内一键领证。',
    icon: 'Award',
    status: 'active'
  },
  {
    id: 'srv-5',
    name: '过桥担保',
    priceDesc: '费率0.5%起 · 平台承保',
    desc: '平台级第三方信用担保，预防产权转移期间出现突发查封冻结风险，保障买家首付款与佣金安全。',
    icon: 'ShieldCheck',
    status: 'active'
  },
  {
    id: 'srv-6',
    name: '公证代办',
    priceDesc: '¥800 / 份 · 预约到场',
    desc: '对接各大公证处优先通道，快速办理不动产委托公证、意向认购公证、债务确认公证，全程留痕合规。',
    icon: 'FileCheck',
    status: 'active'
  }
];

// Broker User Profile with default levels (集团品牌、店长、经纪人)
export const defaultUserProfile: UserProfile = {
  name: '陈建国',
  phone: '13800138000',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  role: '经纪人', // Default role. User can switch inside the applet sandbox to see A-end data hierarchy!
  storeName: '杭州城西银泰旗舰店',
  companyName: '矩阵房产中国集团',
  superiorName: '刘店长 (已授权分配)',
  subordinatesCount: 0
};
