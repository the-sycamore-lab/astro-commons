import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Simplified Chinese wording (Mainland usage), addressing the visitor as 您. */
export async function zhHans(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    rating,
    reviewCount,
    reviewSource,
    membershipName,
    techsOnRoad,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "服务项目",
        specials: "优惠活动",
        serviceAreas: "服务区域",
        reviews: "客户评价",
        about: "关于我们",
        faq: "常见问题",
        contact: "预约与联系",
        home: "首页",
        works: "工单记录",
      },
      main: "主菜单",
      footer: "页脚",
      breadcrumb: "导航路径",
      language: "语言",
      serviceLines: "按服务类别",
      allServices: "全部服务",
    },
    skipToContent: "跳到主要内容",
    menu: "菜单",
    logoHome: `${name} 首页`,
    callPhone: `拨打 ${phone}`,
    bookOnline: "在线预约",
    bookVisit: "预约上门",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    starsLabel: "星（满分 5 星）",
    lines: {
      residential: "住宅",
      commercial: "商业",
    },
    status: {
      open247: "调度中心全天候服务",
      sameDay: "当天派单",
      onTheRoad: `${techsOnRoad} 位技师正在路上`,
    },
    stats: {
      label: "公司数据",
      techsOnRoad: "工作日在外服务的技师",
      averageArrival: "当天报修平均到达时间",
      jobsThisYear: "今年完成的工单",
      technicians: "在职持证技师",
      rating: "平均评分",
      founded: "调度始于",
      license: "执照",
      insured: "保险",
    },
    credentials: {
      label: "资质",
      ratings: "评价网站评分",
      reviewCount: "{count} 条评价",
      bonded: "保证金",
      bondedYes: "已担保",
      certifications: "认证",
      affiliations: "所属协会",
      guarantees: "服务保证",
    },
    hero: {
      booking: {
        title: "选好上门时段，我们派持证技师过去。",
        formTitle: "预约上门",
      },
      board: {
        title: "完整的调度中心，附近就有一辆工程车。",
      },
    },
    booking: {
      title: "预约上门",
      intro:
        "选一个时段，告诉我们出了什么问题。调度中心会先打电话确认时间和价格范围，然后才出车。",
      phoneTitle: "想直接和调度员通话？",
      phoneBody: "接电话的是真人调度员，不是语音菜单。",
      steps: {
        job: "工作内容",
        when: "时间",
        who: "地点和联系人",
      },
    },
    form: {
      line: "服务对象",
      name: "姓名",
      phone: "电话",
      email: "电子邮箱",
      address: "地址",
      postalCode: "邮政编码",
      service: "您需要什么服务？",
      somethingElse: "其他",
      freeEstimate: "免费报价",
      date: "期望日期",
      window: {
        label: "上门时段",
        any: "最早的时段",
        morning: "上午 8–12 点",
        afternoon: "下午 12–4 点",
        evening: "傍晚 4–7 点",
      },
      details: "请描述具体情况",
      smsConsent: "请用短信发送确认信息和技师的到达时间。",
      callback: `工作时间内，调度中心会在 15 分钟内回电。紧急情况请拨打 ${phone}。`,
      submit: "提交预约",
      notification: {
        subject: `新的预约申请 – ${name} 网站`,
        from: `${name} 网站`,
      },
    },
    services: {
      title: "服务类别",
      seeAll: "查看全部服务",
      priceFrom: "起价",
      freeEstimate: "免费报价",
      linesLabel: "服务类别",
      detail: {
        signs: "需要这项服务的迹象",
        related: "相关服务",
        available247: "24 小时派单",
        book: "预约这项服务",
        photoBrief: "施工中",
        priceStartingAt: "起价",
        offeredFor: "适用对象",
      },
    },
    works: {
      title: "近期工单记录",
      intro:
        "最近几个月完结的工单：技师发现了什么、怎么处理的，还有从工程车上拍的照片。",
      seeAll: "查看全部工单记录",
      readStory: "阅读施工记录",
      serviceTitle: "这项服务的工单记录",
      areaTitle: "这个区域的近期工单",
      play: "播放视频",
    },
    commercial: {
      accounts: "拨打商业服务专线",
      servicesTitle: "商业服务",
      sectorsTitle: "我们服务的客户",
    },
    reviews: {
      title: "近期工单的客户评价",
      readMore: "查看更多评价",
      readOn: `到 ${reviewSource || "Google"} 查看`,
      leave: "给我们留个评价",
      date: "，来自",
    },
    ratingAverage: `平均 ${rating} 分`,
    fromReviews: `共 ${reviewCount} 条评价`,
    reviewCount: `${reviewCount} 条评价`,
    onSource: `来自 ${reviewSource}`,
    process: {
      title: "从您来电到问题解决",
      steps: [
        {
          title: "您预约时段",
          body: "在线或电话预约均可。调度中心会在 15 分钟内确认时间。",
        },
        {
          title: "派出最近的工程车",
          body: "我们按位置和专长派单，技师上门时带齐所需配件。",
        },
        {
          title: "出发时短信通知您",
          body: "附上技师的姓名、照片和实时预计到达时间。",
        },
        {
          title: "您确认一口价",
          body: "开工前提供书面方案。同一次上门就修好、测试并清理干净。",
        },
      ],
    },
    membership: {
      join: `加入 ${membershipName}`,
      cancel: "随时可以取消。",
      body: "每年一次检查，出问题时优先派单。",
      perk: "包含内容",
      member: "会员",
      standard: "普通",
      included: "包含",
      notIncluded: "不包含",
    },
    financing: {
      ask: "咨询分期付款",
      term: "期限",
      rate: "利率",
      note: "说明",
    },
    guarantees: {
      title: "我们的服务标准",
      intro:
        "无论派哪位技师，每个工单都是同样的标准。如果哪一项没做到，请告诉我们，我们一定负责到底。",
    },
    areas: {
      title: city ? `${city}及周边地区的服务范围` : "我们的服务范围",
      intro:
        "每天一早，工程车就分散在各个区域待命，所以大多数报修一小时内就有人到。没看到您所在的城镇？请给调度中心打电话。",
      mapTitle: `${name} 服务区域地图`,
      postalCodesCovered: "覆盖的邮政编码：",
      postalCodeCount: "个邮政编码",
      homeBase: "总部所在地",
    },
    contact: {
      callOrText: "致电或发短信给调度中心",
      sendText: "发送短信",
      hours: "营业时间",
      office: "办公室和仓库",
      email: "电子邮箱",
      mapTitle: `${name} 位置地图`,
    },
    contactLinks: {
      call: "致电调度中心",
      text: "发短信",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "发邮件",
      whatsappMessage: `您好，${name}，我想预约上门服务。`,
    },
    faq: {
      title: "调度中心常被问到的问题",
      all: "全部问题",
    },
    team: {
      title: "调度中心的团队",
      portrait: "照片：",
      since: "加入于",
    },
    specials: {
      seeAll: "查看全部优惠",
      title: "当前优惠",
      intro: "来电或预约时请说明优惠内容。每次上门限用一项。",
      expires: "有效期至",
      claim: "电话领取优惠",
    },
    footer: {
      office: "办公室",
      allAreas: "全部区域",
      getInTouch: "调度中心",
      rights: "版权所有。",
      privacy: "隐私政策",
      sitemap: "网站地图",
    },
    cta: {
      dispatch: {
        title: "有急事？调度中心现在就能接听。",
        readyTitle: "您准备好，我们就出发。",
        readyBody: "周一至周六，提供当天时段。",
      },
      lines: {
        residentialTitle: "住宅服务",
        residentialBody:
          "在线选好上门时段。我们短信确认，并在技师到达前把他的照片发给您。",
        commercialTitle: "商业服务",
        commercialBody:
          "所有门店共用一个账户，非营业时间施工让您照常营业，账单清楚到财务人员一看就懂。",
      },
    },
  };
}
