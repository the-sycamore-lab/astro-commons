import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Simplified Chinese wording (Mainland usage), addressing the visitor as 您. */
export async function zhHans(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    years,
    founded,
    rating,
    reviewCount,
    reviewSource,
    affiliations,
    membershipName,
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
        contact: "联系我们",
        home: "首页",
        works: "工程案例",
      },
      main: "主导航",
      footer: "页脚",
      breadcrumb: "面包屑导航",
      language: "语言",
    },
    skipToContent: "跳到主要内容",
    menu: "菜单",
    logoHome: `${name} 首页`,
    callPhone: `拨打 ${phone}`,
    bookOnline: "在线预约",
    requestService: "预约服务",
    reviews: {
      leave: "给我们留个评价",
      grid: {
        title: "邻居们怎么说",
      },
      spotlight: {
        title: "来自服务过的客户的评分",
      },
      readMore: "查看更多评价",
      readOn: `去 ${reviewSource || "Google"} 查看全部评价`,
      date: "发布于",
    },
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    starsLabel: "星（满分 5 星）",
    specials: {
      seeAll: "查看全部优惠",
      title: "当前优惠",
      intro: "来电或预约时请说明优惠内容。每次上门限用一项。",
      expires: "有效期至",
      claim: "来电领取优惠",
    },
    footer: {
      years: `${years} 年`,
      facts: "一个电话全搞定。",
      allAreas: "全部区域",
      getInTouch: "联系我们",
      rights: "保留所有权利。",
      privacy: "隐私政策",
      sitemap: "网站地图",
    },
    ratedValue: `评分 ${rating}`,
    ratingAverage: `平均 ${rating} 分`,
    byNeighbors: `来自 ${reviewCount} 位邻居`,
    fromReviews: `共 ${reviewCount} 条评价`,
    reviewCount: `${reviewCount} 条评价`,
    onSource: `来自 ${reviewSource}`,
    yearsServingCity: `服务 ${city} 家庭 ${years} 年`,
    yearsInCity: `扎根 ${city} ${years} 年`,
    yearsInBusiness: `从业 ${years} 年`,
    licensedEmployees: "持证上岗、经过背景审查的正式员工",
    open247: "24 小时全天候服务",
    sameDayService: "当天上门服务",
    priceAgreed: "开工前先确认价格",
    hero: {
      form: {
        title: "活儿干得好，价格先说清，当天就完工。",
        requestTitle: "预约上门服务",
      },
      livery: {
        title: "家里东西坏了？持证师傅今天就能上门。",
      },
      picker: {
        title: "告诉我们出了什么问题，我们派合适的师傅过去。",
        question: "您需要什么帮助？",
        zip: "邮编",
        next: "下一步",
        ratherTalk: "想直接打电话？",
        photoAlt: `${name} 师傅站在客户家门口`,
        photoBrief: "身穿工装的师傅站在客户家门口，身后停着工程车",
      },
    },
    trust: {
      credentials: "资质证书",
      since: `创立于 ${founded} 年，已有 ${years} 年`,
      stars: `${rating} 星`,
    },
    ledger: {
      facts: "公司概况",
      founded: "创立年份",
      jobs: "已完成订单",
      staff: "（均为正式员工）",
      averageOf: `${reviewCount} 条评价的平均分`,
      average: "平均评分",
      memberOf: `${affiliations} 成员。`,
      familyOwned: `家族经营 ${years} 年。`,
    },
    cta: {
      emergency: {
        title: "情况紧急？马上来电。",
        readyTitle: "您准备好了，我们随时出发。",
        readyBody: "周一至周六均可预约当天上门。",
      },
      split: {
        emergencyTitle: "情况紧急",
        waitTitle: "可以等一两天",
        emergencyBody: "东西坏了，等不到明天。",
        bookBody:
          "选一个您方便的时间。我们会发短信确认，并在师傅到达前把他的照片发给您。",
      },
    },
    services: {
      title: "我们能修什么",
      indexTitle: "服务项目",
      seeAll: "查看全部服务",
      priceFrom: "起价",
      priceStartingAt: "起价",
      freeEstimate: "免费报价",
      detail: {
        signs: "需要这项服务的迹象",
        related: "相关服务",
        available247: "24 小时全天候服务",
        book: "预约这项服务",
        photoBrief: "施工中",
      },
      categoriesTitle: "我们的服务",
    },
    works: {
      title: "近期工程",
      intro: "我们最近完成的几项工程，附当天拍的照片。",
      seeAll: "查看所有工程",
      readStory: "看看施工经过",
      serviceTitle: "类似的工程",
      areaTitle: "附近的近期工程",
      play: "播放视频",
    },
    staff: "持证师傅",
    areas: {
      title: city ? `服务 ${city} 及周边地区` : "服务整个地区",
      intro:
        "没看到您所在的城镇？请来电咨询。只要一小时内能赶到，我们就会上门。",
      mapTitle: `${name} 服务区域地图`,
      zipCodesCovered: "覆盖邮编：",
    },
    contact: {
      callOrText: "来电或发短信",
      sendText: "发送短信",
      hours: "营业时间",
      shop: "门店",
      mapTitle: `${name} 位置地图`,
    },
    faq: {
      title: "常见问题",
      all: "全部问题",
    },
    financing: {
      ask: "咨询分期付款",
    },
    guarantees: {
      title: "我们的承诺，白纸黑字",
      intro:
        "每一单活儿、每一位师傅都一样。如果哪一条我们没做到，请告诉我们，我们一定负责到底。",
      photoAlt: "师傅在开工前先铺好防护布",
      photoBrief: "穿着鞋套的师傅在室内铺防护布",
    },
    membership: {
      cancel: "随时可以取消。",
      join: `加入 ${membershipName}`,
      body: "在小毛病变成大修之前就把它解决掉。每年一次上门检查，出问题时还能优先安排。",
    },
    process: {
      title: "上门服务流程",
      steps: [
        {
          title: "来电或在线预约",
          body: "真人接听电话。我们会给您一个两小时的上门时间段。",
        },
        {
          title: "出发时发短信通知您",
          body: "附上师傅的姓名和照片，让您知道上门的是谁。",
        },
        {
          title: "您确认价格",
          body: "师傅诊断问题后，会给出几种方案和一口价供您选择。",
        },
        {
          title: "修好、打扫干净、提供保修",
          body: "我们会测试维修效果、清理现场，并提供书面保修。",
        },
      ],
    },
    team: {
      title: "为您服务的团队",
      portrait: "人像照：",
      since: "加入于",
    },
    form: {
      name: "姓名",
      phone: "电话",
      email: "电子邮箱",
      address: "详细地址",
      zip: "邮编",
      service: "您需要什么服务？",
      somethingElse: "其他",
      date: "期望日期",
      window: {
        label: "时间段",
        any: "任何时间",
        morning: "上午（8–12 点）",
        afternoon: "下午（12–4 点）",
        evening: "傍晚（4–7 点）",
      },
      details: "请描述一下情况",
      smsConsent: "通过短信通知我预约进展和师傅到达时间。",
      callback: `营业时间内，我们会在 15 分钟内回电。如遇紧急情况，请拨打 ${phone}。`,
      notification: {
        subject: `新的服务预约 – ${name} 网站`,
        from: `${name} 网站`,
      },
    },
  };
}
