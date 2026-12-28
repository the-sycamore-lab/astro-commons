import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Simplified Chinese wording (Mainland usage), addressing the visitor as 您, in
 * the first person of the one person who runs the business.
 */
export async function zhHans(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    rating,
    reviewCount,
    reviewSource,
    ownerFirstName,
    hourly,
    years,
    founded,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "服务与价格",
        specials: "优惠",
        serviceAreas: "服务区域",
        reviews: "评价",
        about: "关于我",
        faq: "常见问题",
        contact: "联系",
        home: "首页",
        works: "完工案例",
        blog: "工作笔记",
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
    requestService: "提交工单",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    starsLabel: "星（满分 5 星）",
    ratedValue: `评分 ${rating}`,
    fromReviews: `· ${reviewCount} 条评价`,
    onSource: `· ${reviewSource}`,
    header: {
      callOrText: "来电或发短信",
    },
    stamp: {
      licensed: "正规注册 · 已投保",
    },
    credentials: {
      title: "先查一查我",
      intro:
        "让人进家门之前，先查一查。我能拿出来的都在这里，每一项都附了链接，您可以自己核实。",
      sheet: "存档资质",
      ratings: "评分",
      reviews: "条评价",
      license: "执照编号",
      insured: "保险",
      bond: "担保",
      bonded: "已投保担保",
      inBusiness: "从业",
      years: years ? `${years} 年，自 ${founded} 年起` : "",
      certifications: "认证",
      affiliations: "所属协会",
      guarantees: "保证",
    },
    hero: {
      ticket: {
        title: "您清单上的小活儿，件件做到位。",
        intro: "维修、灯具洁具、补墙、组装。开工前先报价，完工后打扫干净再走。",
        orTicket: "或填写工单",
      },
      rates: {
        title: "价格公道，开工前写得明明白白。",
        intro:
          "不会有意外账单。常见活儿一口价，其他按小时收费，用哪种我会在电话里先讲清楚。",
        card: "价目卡",
        jobs: "常见活儿",
      },
    },
    owner: {
      portrait: "肖像：",
      portraitBrief: "穿着工作服的老板，站在客户家门口",
      credentials: "注册、保险与资质",
    },
    rates: {
      title: "价格与条款",
      intro: "对每位客户都一样。这里没写到的，尽管问我。",
      hourly: "每小时收费",
      minimum: "最低收费",
      tripFee: "上门费",
      notes: "细则",
    },
    notOffered: {
      title: "我不做的活儿",
      intro: "有些活儿需要持证的专业师傅或更大的施工队。我会告诉您该找谁。",
    },
    services: {
      title: "价目表",
      seeAll: "查看完整价目表",
      quote: "询价",
      unlisted: hourly
        ? `清单上没有？大多数小活儿按 ${hourly} 收费。`
        : "清单上没有？问我就行，大多数小活儿我都做。",
      detail: {
        includes: "价格包含",
        related: "类似的活儿",
        price: "一口价",
        book: "为这项活儿提交工单",
        photoBrief: "施工前后",
      },
    },
    works: {
      title: "完工工单",
      intro: "我最近完成的几张工单，附当天拍的照片。",
      seeAll: "查看我所有的完工案例",
      readStory: "查看完整工单",
      serviceTitle: "我做过的类似活儿",
      areaTitle: "我在附近做过的活儿",
      play: "播放视频",
    },
    blog: {
      title: "我的工作笔记",
      intro: "干活时学到的经验和建议，趁两单之间记下来。",
      seeAll: "查看全部笔记",
      readMore: "阅读全文",
      by: "作者：{author}",
      more: "更多工作笔记",
    },
    reviews: {
      leave: "给我写条评价",
      punchList: {
        title: "客户验收签字",
      },
      indexCards: {
        title: "客户原话",
      },
      readMore: "查看更多评价",
      date: "·",
    },
    specials: {
      seeAll: "查看优惠",
      title: "优惠",
      intro: "来电或提交工单时请说明优惠。每次上门限用一项。",
      expires: "有效期至",
      claim: "电话领取",
    },
    cta: {
      stamp: {
        title: "有一串要修的？发给我吧。",
        intro:
          "趁我干活间隙打电话或发短信，或者把要修的地方拍张照片发给我。当天就给您回复。",
      },
      tearOff: {
        title: "大小杂活，交给我。",
        intro: "卡住的门、墙上的洞、要挂的搁板、待组装的家具。撕一张号码吧。",
        tab: ownerFirstName ? `${ownerFirstName} ${phone}` : phone,
      },
    },
    areas: {
      title: city ? `我在 ${city} 周边的服务区域` : "服务区域",
      intro:
        "您家的街道不在列表上也没关系，照样打电话。活儿多的话，我可以多跑点路。",
      base: "大本营",
      mapTitle: `${name} 服务区域地图`,
      postalCodesCovered: "邮政编码：",
    },
    contact: {
      sendText: "发短信",
      pickUp: "我通常在干活，可能接不了电话。请留言，我当天回电。",
      email: "邮箱",
      calendar: "我的日程",
      hours: "工作时间",
      based: "所在地",
      mapTitle: `${name} 服务地点地图`,
      message: "或者给我发消息",
    },
    contactLinks: {
      call: "打电话",
      text: "发短信",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "发邮件",
      whatsappMessage: ownerFirstName
        ? `${ownerFirstName}，您好，我有个活儿想请您做：`
        : "您好，我有个活儿想请您做：",
    },
    faq: {
      title: "大家常问我的问题",
      all: "全部问题",
    },
    guarantees: {
      title: "我的承诺，说在明处",
      intro: "哪一条我没做到，请告诉我，我一定负责到底。",
    },
    process: {
      title: "干活流程",
      steps: [
        {
          title: "您提交工单",
          body: "打电话、发短信或填写表单。附上问题的照片，我才能带对零件。",
        },
        {
          title: "我给您回电",
          body: "当天回电，告诉您价格或大致范围，以及我日程上最近的空档。",
        },
        {
          title: "我上门干活",
          body: "准时到，先铺好防尘布。如有变动，我会先跟您说再接着干。",
        },
        {
          title: "一起验收",
          body: "我走之前您先检查。垃圾和旧零件我一并带走。",
        },
      ],
    },
    form: {
      title: "工单",
      name: "您的姓名",
      phone: "电话",
      email: "邮箱",
      address: "地址",
      postalCode: "邮政编码",
      service: "需要做什么",
      choose: "选择活儿",
      list: "一串小活儿",
      somethingElse: "其他",
      date: "方便的日期",
      window: {
        label: "时段",
        any: "任何时段",
        morning: "上午",
        afternoon: "下午",
      },
      details: "描述一下活儿",
      smsConsent: "请发短信给我确认日期，并在出发时通知我。",
      submit: "提交工单",
      callback: `我当天回电。想更快？请拨打 ${phone}。`,
      notification: {
        subject: `新工单 – ${name} 网站`,
        from: `${name} 网站`,
      },
    },
    footer: {
      keep: "此联请保留。",
      work: "服务项目",
      area: "服务区域",
      credentials: "资质",
      allAreas: "全部区域",
      rights: "版权所有。",
      privacy: "隐私",
      sitemap: "网站地图",
    },
  };
}
