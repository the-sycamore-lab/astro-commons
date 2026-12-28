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
        capabilities: "加工能力",
        products: "零件",
        quality: "质量",
        customers: "客户",
        works: "项目",
        blog: "车间笔记",
        about: "关于我们",
        faq: "常见问题",
        contact: "联系我们",
        enquiry: "申请报价",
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
    enquire: "申请报价",
    callPhone: "拨打 {phone}",
    drawingNumber: "图号 {number}",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 星（满分 5 星）",
    hero: {
      title: "按您的图纸制造的零件。",
      intro: city
        ? `${name} 在 ${city} 按图纸进行零件的机械加工与制造，从首件到批量生产。请提供图纸和数量，我们为您报价。`
        : `${name} 按图纸进行零件的机械加工与制造，从首件到批量生产。请提供图纸和数量，我们为您报价。`,
      spec: {
        founded: "创立于",
        location: "厂房",
        certified: "认证",
        hours: "营业时间",
      },
    },
    products: {
      title: "我们制造的零件",
      intro: "每个零件系列的示例。您的零件将按您自己的图纸制造。",
      seeAll: "全部零件",
      count: "{count} 个示例零件",
      countOne: "1 个示例零件",
      featured: {
        title: "近期零件",
        intro: "每个月在我们厂房里生产的部分零件。",
      },
      detail: {
        sku: "零件编号",
        highlights: "制作要点",
        specs: "规格参数",
        minimumOrder: "起订量",
        leadTime: "交货周期",
        downloads: "资料下载",
        related: "相关零件",
        enquire: "为此零件申请报价",
        showImage: "查看第 {number} 张照片",
      },
    },
    capabilities: {
      title: "我们能制造什么",
      intro: "我们在同一厂房内提供的工艺、材料与公差。",
      seeAll: "全部加工能力",
      processes: "工艺",
      materials: "材料",
      tolerance: "公差",
      capacity: "加工范围",
    },
    quality: {
      title: "质量",
      intro: "我们持有的证书，以及每个零件出货前如何检验。",
      certificates: "证书",
      number: "证书编号",
      issuer: "颁发机构",
      validUntil: "有效期至",
      document: "{name} 证书（PDF）",
      inspection: "我们如何检验",
      seeAll: "我们的质量体系",
    },
    customers: {
      title: "我们为哪些客户制造零件",
      intro: "",
      seeAll: "全部客户",
      otherGroup: "以及",
    },
    works: {
      title: "项目",
      intro: "几个近期的案例：客户的需求、我们做了什么，以及最终效果。",
      seeAll: "全部项目",
      readStory: "阅读项目详情",
      productTitle: "使用此零件的项目",
      play: "播放视频",
    },
    blog: {
      title: "来自车间的笔记",
      intro: "我们在机床旁学到的经验，由操作机床的人写下。",
      seeAll: "全部笔记",
      readMore: "阅读全文",
      by: "作者：{author}",
      more: "更多车间笔记",
    },
    stats: {
      title: "数据一览",
    },
    strengths: {
      title: "采购为何选择我们",
      intro: "",
    },
    equipment: {
      title: "车间里的机床",
      intro: "",
    },
    process: {
      title: "从图纸到交货",
      intro: "",
    },
    testimonials: {
      title: "客户评价",
    },
    credentials: {
      title: "采购为何信任我们",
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
      whatsappMessage: `您好，${name}，我想咨询一个零件的报价。`,
    },
    cta: {
      rfq: {
        title: "把图纸发给我们。",
        intro:
          "提供图纸或模型、材料和数量即可。每份需求都由工程师亲自阅读，并在两个工作日内报价。",
      },
      twoView: {
        title: "开始项目",
        quoteTitle: "申请报价",
        quoteBody: "请提供图纸链接、材料和数量。我们会在两个工作日内报价。",
        callTitle: "与工程师聊聊",
        callBody: "如对设计、公差或加急订单有疑问，请来电。",
      },
    },
    faq: {
      title: "常见问题",
      all: "全部问题",
    },
    enquiry: {
      title: "申请报价",
      intro:
        "提供图纸、材料和数量即可开始。每份需求都由工程师亲自阅读，并在两个工作日内回复。",
    },
    contact: {
      addressTitle: "厂房",
      phoneTitle: "电话",
      faxTitle: "传真",
      emailTitle: "邮箱",
      hoursTitle: "营业时间",
      mapTitle: `前往 ${name} 的地图`,
    },
    footer: {
      drawnBy: "绘制",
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
      product: "零件",
      quantity: "数量",
      material: "材料",
      drawingsUrl: "图纸链接",
      drawingsHint:
        "您的图纸或模型（PDF、STEP、DXF）的共享文件夹或文件传输链接。",
      message: "请介绍一下这个零件",
      submit: "提交需求",
      reply: "我们会在两个工作日内回复。您的资料和图纸仅用于报价。",
      notification: {
        subject: `${name} 网站的新报价需求`,
        from: `${name} 网站`,
      },
    },
  };
}
