import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Simplified Chinese wording (Mainland usage), for the company in the given
 * locale, addressing the visitor as 您. Written in the manufacturer's voice
 * (我们).
 */
export async function zhHans(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        products: "产品",
        customers: "客户",
        works: "案例展示",
        blog: "车间笔记",
        about: "关于我们",
        faq: "常见问题",
        contact: "联系我们",
        enquiry: "获取报价",
        home: "首页",
      },
      main: "主导航",
      footer: "页脚",
      breadcrumb: "面包屑导航",
      language: "语言",
    },
    skipToContent: "跳到正文",
    menu: "菜单",
    logoHome: `${name} 首页`,
    enquire: "获取报价",
    hotline: "热线",
    callPhone: "拨打 {phone}",
    ticketNumber: "编号 {number}",
    sectionNumber: "第 {number} 页",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 星（满分 5 星）",
    hero: {
      title: "按单生产，全在自己的车间。",
      intro: city
        ? `${name} 在${city}按订单生产。告诉我们产品和数量，报价、打样、生产、发货，都由我们来办。`
        : `${name} 按订单生产。告诉我们产品和数量，报价、打样、生产、发货，都由我们来办。`,
      ticket: {
        founded: "创立于",
        location: "工厂",
        hours: "车间开放时间",
      },
    },
    products: {
      title: "我们的产品",
      intro: "全部产品按类别排列。告诉我们您的需求和数量，我们给您报价。",
      seeAll: "全部产品",
      count: "{count} 款产品",
      countOne: "1 款产品",
      featured: {
        title: "最受欢迎",
        intro: "每周都有客户回头下单的产品。",
      },
      detail: {
        sku: "货号",
        highlights: "产品亮点",
        specs: "规格参数",
        minimumOrder: "起订量",
        leadTime: "交货周期",
        downloads: "资料下载",
        related: "相关产品",
        enquire: "咨询此产品报价",
        showImage: "查看第 {number} 张照片",
      },
    },
    customers: {
      title: "我们服务的客户",
      intro: "",
      seeAll: "全部客户",
      otherGroup: "以及",
    },
    works: {
      title: "案例展示",
      intro: "几个近期的案例：客户的需求、我们做了什么，以及最终效果。",
      seeAll: "全部案例",
      readStory: "查看案例",
      productTitle: "使用此产品的案例",
      play: "播放视频",
    },
    blog: {
      title: "车间笔记",
      intro:
        "把生产中学到的经验写下来：怎样准备订单、如何选择，以及车间的新动态。",
      seeAll: "全部笔记",
      readMore: "阅读全文",
      by: "作者：{author}",
      more: "更多车间笔记",
    },
    stats: {
      title: "数据一览",
    },
    strengths: {
      title: "客户为什么选择我们",
      intro: "",
    },
    equipment: {
      title: "我们用的设备",
      intro: "",
    },
    process: {
      title: "下单流程",
      intro: "",
    },
    samples: {
      action: "索取样品册",
    },
    testimonials: {
      title: "客户评价",
    },
    credentials: {
      title: "值得信赖的理由",
      reviewCount: "{count} 条评价",
      platformLink: "{platform} 上的评价",
      experience: "从业经验",
      years: "从业 {years} 年",
      certifications: "认证",
      affiliations: "所属协会",
      insurance: "保险",
      bonded: "已办理履约担保",
      license: "资质证照",
      exportMarkets: "发货地区",
      guarantees: "我们的承诺",
    },
    contactLinks: {
      title: "也可以直接联系我们",
      call: "电话",
      text: "短信",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "邮箱",
      whatsappMessage: `您好，${name}，我想咨询一下你们的产品。`,
    },
    cta: {
      hotline: {
        title: "直接打电话到车间。",
        intro:
          "接电话的人就是开机器的人。告诉我们您的需求，我们会说明怎么做、什么时候能交货。",
        titleWithoutPhone: "开始下单。",
        introWithoutPhone:
          "告诉我们产品和数量，我们会说明怎么做、什么时候能交货。",
      },
      split: {
        title: "开始下单",
        writeTitle: "给我们写信",
        writeBody: "请发来产品、数量和设计稿链接。我们会在一个工作日内报价。",
        callTitle: "给我们打电话",
        callBody: "急单或者简单的问题，请直接打电话到车间。",
      },
    },
    faq: {
      title: "常见问题",
      all: "全部问题",
    },
    enquiry: {
      title: "获取报价",
      intro:
        "有产品和数量就可以开始。每一条咨询我们都会亲自查看，并在一个工作日内回复。",
    },
    contact: {
      addressTitle: "工厂地址",
      phoneTitle: "电话",
      faxTitle: "传真",
      emailTitle: "邮箱",
      hoursTitle: "营业时间",
      mapTitle: `前往 ${name} 的地图`,
    },
    footer: {
      company: "公司",
      pages: "页面",
      social: "其他平台",
      privacy: "隐私政策",
    },
    form: {
      name: "您的姓名",
      company: "公司名称",
      email: "邮箱",
      phone: "电话",
      product: "产品",
      quantity: "数量",
      message: "请告诉我们您的需求",
      submit: "提交咨询",
      reply: "我们会在一个工作日内回复。您的信息仅用于回复您。",
      notification: {
        subject: `来自 ${name} 网站的新咨询`,
        from: `${name} 网站`,
      },
    },
  };
}
