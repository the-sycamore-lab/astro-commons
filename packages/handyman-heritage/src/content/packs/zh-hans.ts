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
    generations,
  } = await getCompanyFacts(locale);
  const ordinals = ["第一代", "第二代", "第三代", "第四代", "第五代", "第六代"];
  const generation = ordinals[generations - 1]?.toLocaleLowerCase(locale);
  return {
    nav: {
      links: {
        services: "服务项目",
        works: "施工案例",
        specials: "优惠活动",
        serviceAreas: "服务区域",
        reviews: "客户评价",
        about: "我们的故事",
        faq: "常见问题",
        contact: "联系我们",
        home: "首页",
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
    requestService: "预约上门",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    starsLabel: "星（满分 5 星）",
    seal: {
      established: founded ? `创立于 ${founded}` : "家族经营",
      label: founded ? `${name}，创立于 ${founded} 年` : name,
    },
    header: {
      since: founded ? `自 ${founded} 年起家族经营` : "家族经营",
      callUs: "给店里打电话",
    },
    hero: {
      seal: {
        kicker: [city, generation].filter(Boolean).join("，"),
        title: "车上印着我们的姓，所以每一单活都要干好。",
      },
      storefront: {
        title: "同一个家族，同一个电话号码，同样的手艺标准。",
        visit: "欢迎到店",
        photoAlt: `${name} 的店面`,
        photoBrief: "挂着手绘招牌的店面，门口停着一辆工程车",
      },
    },
    credentials: {
      title: "资质认证",
      license: "执照",
      insured: "保险",
      bonded: "保证金",
      bondedValue: "已缴纳履约保证金",
      rating: "评分",
      reviewCount: "{count} 条评价",
      verify: "到 {platform} 查看",
      years: "经营年数",
      yearsValue: years ? `${years} 年` : "",
      certifications: "认证",
      guarantees: "保证",
      memberOf: "所属组织",
    },
    timeline: {
      title: "招牌背后的家族",
      intro: years
        ? `${years} 年来代代相传，每一代都守着同一个承诺。`
        : "代代相传，每一代都守着同一个承诺。",
      ordinals,
    },
    services: {
      title: "我们的服务",
      ledgerTitle: "按工种分类的服务",
      seeAll: "查看全部服务",
      priceFrom: "起价",
      priceStartingAt: "起价",
      freeEstimate: "免费报价",
      detail: {
        signs: "出现这些情况，就该打电话了",
        related: "相关服务",
        available247: "日夜接听紧急维修电话",
        book: "预约这项服务",
        photoBrief: "施工中",
      },
    },
    staff: "名持证师傅",
    reviews: {
      title: "街坊邻居的来信",
      columnTitle: "客户怎么说",
      leave: "给我们留个评价",
      readMore: "查看更多评价",
      readOn: `到 ${reviewSource || "Google"} 查看`,
      date: "发布于",
      average: `平均 ${rating} 分`,
      fromReviews: `共 ${reviewCount} 条评价`,
      onSource: `来自 ${reviewSource}`,
    },
    guarantee: {
      title: "我们的施工质保",
      intro:
        "每一单活都挂着我们家族的姓。如果我们的活出了问题，请给我们打电话，我们会回来把它弄好。",
      signed: "签名",
    },
    specials: {
      seeAll: "查看全部优惠",
      title: "当前优惠",
      intro: "来电时请说明优惠内容。每次上门限用一项。",
      expires: "有效期至",
      claim: "来电领取优惠",
    },
    works: {
      title: "我们的施工记录",
      intro: "从我们家的施工簿里挑出的几件活，附当天拍的照片。",
      seeAll: "翻阅全部施工记录",
      readStory: "阅读施工经过",
      serviceTitle: "类似的施工案例",
      areaTitle: "附近的施工案例",
      play: "播放视频",
    },
    cta: {
      signboard: {
        title: "给店里打电话，接电话的是真人。",
        body: "周一至周六均可预约，通常一周内就能安排。",
      },
      card: {
        title: "把我们的电话号码留在手边",
        intro: "我们的大部分活，来自多年后再次打来电话的老客户。",
      },
    },
    footer: {
      motto: "挂着我们的名字，我们就负责到底。",
      visit: "到店或来电",
      allAreas: "全部区域",
      rights: "版权所有。",
      privacy: "隐私政策",
      sitemap: "网站地图",
    },
    areas: {
      title: city ? `服务 ${city} 及周边地区` : "我们的服务范围",
      intro: "没看到您所在的地方？欢迎来电咨询。只要能到，我们就上门。",
      home: "大本营",
      mapTitle: `${name} 服务范围地图`,
      postalCodesCovered: "覆盖的邮政编码：",
    },
    contact: {
      callOrText: "来电或发短信",
      hours: "营业时间",
      shop: "店面",
      mapTitle: `前往 ${name} 的地图`,
    },
    contactLinks: {
      call: `拨打 ${phone}`,
      text: "发送短信",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "发送邮件",
      whatsappMessage: `您好，${name}，我想咨询一项维修工作。`,
    },
    faq: {
      title: "常被问到的问题",
      all: "全部问题",
    },
    team: {
      title: "家人和师傅们",
      portrait: "肖像",
      since: "加入于",
    },
    form: {
      name: "姓名",
      phone: "电话",
      email: "电子邮箱",
      address: "街道地址",
      postalCode: "邮政编码",
      service: "您需要什么服务？",
      somethingElse: "其他",
      date: "期望日期",
      window: {
        label: "期望时段",
        any: "任意时段",
        morning: "上午（8–12 点）",
        afternoon: "下午（12–4 点）",
        evening: "傍晚（4–7 点）",
      },
      details: "请告诉我们出了什么情况",
      smsConsent: "请发短信给我确认预约。",
      callback: `我们会在同一个工作日回电。如果情况紧急，请直接拨打 ${phone}。`,
      notification: {
        subject: `新的服务预约 – ${name} 网站`,
        from: `${name} 网站`,
      },
    },
  };
}
