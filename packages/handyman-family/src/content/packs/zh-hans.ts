import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Simplified Chinese wording (Mainland usage), for the company in the given
 * locale, addressing the visitor as 您.
 */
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
  } = await getCompanyFacts(locale);
  const onSource = reviewSource ? `（${reviewSource}）` : "";
  return {
    nav: {
      links: {
        services: "我们修什么",
        specials: "优惠",
        serviceAreas: "服务区域",
        reviews: "邻居怎么说",
        about: "我们一家人",
        faq: "常见问题",
        contact: "联系我们",
        home: "首页",
        works: "做过的工程",
        blog: "博客",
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
    bookOnline: "在线预约上门",
    requestService: "预约上门服务",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    starsLabel: "星（满分 5 星）",
    ratedValue: `评分 ${rating}${onSource}`,
    header: {
      hours: "营业时间：{days} {time}",
      answeredBy: "一般是 {name} 接电话。",
      call: "给我们打电话",
    },
    hero: {
      photo: {
        title: "我们是一家会修东西的人，很乐意帮您的忙。",
        caption: "从左到右：{names}",
        ratingWithCount: `${reviewCount} 位邻居评分 ${rating}${onSource}`,
        photoAlt: `${name} 一家人在店门外的合影`,
        photoBrief: "全家人坐在门前台阶上，穿着工作服，有说有笑",
      },
      letter: {
        title: `${name} 写给您的一封信`,
        greeting: "亲爱的邻居：",
        body: [
          "我们是一家小小的家庭企业。您打电话来，是我们自家人接；上门的，也是我们自家人。",
          "开工前先告诉您价格，走之前把现场收拾干净；我们修过的东西要是又出问题，我们就再上门。",
          "感谢您想到我们，我们很乐意帮忙。",
        ],
        signOff: "衷心感谢，",
        photoAlt: `${name} 一家人`,
        photoBrief: "全家福快照，裁成正方形",
      },
    },
    credentials: {
      label: "执照与资质",
      since: founded ? `自 ${founded} 年起家庭经营` : "家庭经营",
      reviewCount: "{count} 条评价",
      bonded: "已担保",
      promises: "我们的承诺",
    },
    family: {
      title: "认识我们一家人",
      intro: "我们人不多，您很快就会认识我们。这些就是接您电话、上门服务的人。",
      portrait: "{name} 的照片",
      since: "{year} 年加入",
      askAbout: "聊天话题：{topic}",
    },
    story: {
      title: "我们是怎么起步的",
      milestones: "一路走来",
    },
    community: {
      title: "不工作的时候",
      intro: city
        ? `${city} 一直待我们很好。下班后，您可以在这些地方碰到我们。`
        : "下班后，您可以在这些地方碰到我们。",
    },
    pricing: {
      title: "收费标准",
      intro:
        "没有意外收费，也不会硬推额外项目。以下是我们的常规价格，开工前一定先告诉您总价。",
    },
    promises: {
      title: "我们的承诺",
      intro:
        "每一单活，不管我们谁上门，都是一样。要是哪一条没做到，请告诉我们。",
    },
    services: {
      title: "我们能帮上什么忙",
      listTitle: "我们的全部服务",
      seeAll: "查看全部服务",
      priceFrom: "通常起价",
      freeEstimate: "免费报价",
      detail: {
        signs: "您可能会发现",
        related: "常常一起做",
        book: "咨询这项服务",
        priceNote: "开工前我们会先跟您确认价格。",
        photoBrief: "施工中",
      },
    },
    works: {
      title: "帮邻居做过的工程",
      intro: "最近做过的几项工程，附上当天拍的照片，还有我们到场时看到的情况。",
      seeAll: "查看全部工程",
      readStory: "看看经过",
      serviceTitle: "我们做过的类似工程",
      areaTitle: "我们在附近做过的工程",
      play: "播放视频",
    },
    blog: {
      title: "我们家的小建议",
      intro: "给邻居修房子这些年学到的东西，写下来，希望对您也有用。",
      seeAll: "阅读全部文章",
      readMore: "阅读全文",
      by: "作者：{author}",
      more: "更多小建议",
    },
    reviews: {
      leave: "给我们写评价",
      notes: { title: "邻居写给我们的话" },
      quote: { title: "邻居的暖心话" },
      summary: reviewCount
        ? `${reviewCount} 条评价，平均 ${rating} 星${onSource}。`
        : `平均 ${rating} 星${onSource}。`,
      readMore: "看更多邻居的评价",
      readOn: reviewSource ? `去 ${reviewSource} 查看` : "在线查看",
    },
    cta: {
      card: {
        title: "家里有东西不太对劲？",
        body: "给我们打个电话，我们会约一个您方便的时间。",
        bodyWithName: "给我们打个电话，{name} 会帮您约一个方便的时间。",
      },
      band: {
        title: "我们就在附近。",
        body: "打电话来，接电话的就是我们家里人。",
      },
    },
    specials: {
      seeAll: "查看本月优惠",
      title: "邻里优惠",
      intro: "打电话时请提一下优惠。每次上门限用一项。",
      expires: "有效期至",
      claim: "来电享受优惠",
      promo: "{amount} {title}。",
    },
    areas: {
      title: city ? `${city} 周边` : "服务区域",
      intro: "没看到您所在的地方？也请打个电话。只要能到，我们就会去。",
      mapTitle: `${name} 服务范围地图`,
      postalCodesCovered: "覆盖的邮政编码：",
    },
    contact: {
      callOrText: "来电或发短信",
      hours: "营业时间",
      visit: "欢迎到店",
      mapTitle: `前往 ${name} 的地图`,
    },
    faq: {
      title: "大家常问的问题",
      all: "查看全部问题",
    },
    contactLinks: {
      call: "打电话",
      text: "给我们发短信",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "发邮件",
      whatsappMessage: "您好！我想咨询一下家里的维修。",
    },
    footer: {
      thanks: years ? `感谢您这 ${years} 年来的信任。` : "感谢您的光临。",
      aroundHere: "服务区域",
      allAreas: "全部区域",
      findUs: "找到我们",
      rights: "版权所有。",
      privacy: "隐私政策",
      sitemap: "网站地图",
    },
    form: {
      name: "您的姓名",
      phone: "电话",
      email: "电子邮箱",
      address: "街道地址",
      postalCode: "邮政编码",
      service: "需要我们帮什么忙？",
      somethingElse: "其他",
      date: "您方便的日期",
      window: {
        label: "时间段",
        any: "任何时间",
        morning: "上午（8–12 点）",
        afternoon: "下午（12–4 点）",
        evening: "傍晚（4–7 点）",
      },
      details: "跟我们说说是什么情况",
      smsConsent: "请给我发短信确认上门时间，并在出发时通知我。",
      callback: `我们会在营业时间内当天回电。如有急事，请拨打 ${phone}。`,
      notification: {
        subject: `${name} 网站的新上门预约`,
        from: `${name} 网站`,
      },
    },
  };
}
