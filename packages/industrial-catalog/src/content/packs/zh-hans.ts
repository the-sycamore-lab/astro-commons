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
        distributors: "经销商",
        downloads: "下载",
        quality: "质量",
        customers: "客户",
        works: "应用案例",
        blog: "新闻",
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
    findDistributor: "查找经销商",
    callPhone: "拨打 {phone}",
    folio: "第 {number} 页",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 星（满分 5 星）",
    hero: {
      title: "完整产品系列，按型号查询。",
      intro: city
        ? `${name} 在 ${city} 自主设计并制造多条产品线。查询型号、下载数据表，可向您附近的经销商采购，也可直接向工厂订购。`
        : `${name} 自主设计并制造多条产品线。查询型号、下载数据表，可向您附近的经销商采购，也可直接向工厂订购。`,
      browse: "浏览全部产品",
      contents: "本目录内容",
      edition: "{year} 年版产品目录",
    },
    products: {
      title: "产品系列",
      intro:
        "我们制造的每条产品线，按分类排列。每个型号都附有编号、规格参数和数据表。",
      seeAll: "完整产品系列",
      count: "{count} 个型号",
      countOne: "1 个型号",
      index: "目录分类",
      section: "分类",
      featured: {
        title: "最常被指定选用",
        intro: "经销商常备现货、工程师直接按型号指名订购的产品。",
      },
      detail: {
        sku: "型号",
        highlights: "产品特点",
        specs: "规格参数",
        minimumOrder: "起订量",
        leadTime: "交货周期",
        downloads: "数据表与下载",
        related: "相关型号",
        enquire: "为此型号申请报价",
        showImage: "查看第 {number} 张照片",
      },
    },
    customers: {
      title: "指定选用单位",
      intro: "",
      seeAll: "全部客户",
      otherGroup: "以及",
    },
    works: {
      title: "应用案例",
      intro:
        "我们的产品用在了哪里：现场需要什么、我们供应了什么，以及长期使用的表现。",
      seeAll: "全部案例",
      readStory: "阅读案例",
      productTitle: "此产品安装在哪里",
      play: "播放视频",
    },
    blog: {
      title: "工厂动态",
      intro: "来自制造一线的新闻与技术笔记。",
      seeAll: "全部文章",
      readMore: "阅读全文",
      by: "作者：{author}",
      more: "更多工厂动态",
    },
    stats: {
      title: "数据一览",
    },
    strengths: {
      title: "为什么直接向制造商采购",
      intro: "",
    },
    testimonials: {
      title: "客户评价",
    },
    credentials: {
      title: "认可与资质",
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
      whatsappMessage: `您好，${name}，我想咨询一个型号的相关信息。`,
    },
    cta: {
      distributor: {
        title: "就近采购。",
        intro:
          "我们的经销商备有全系列现货。找到覆盖您所在地区的经销商，或向工厂申请报价。",
        titleWithoutDistributors: "直接咨询工厂。",
        introWithoutDistributors:
          "请提供型号和数量，我们会在一个工作日内报价。",
      },
      twoWays: {
        title: "两种购买方式",
        distributorTitle: "通过经销商",
        distributorBody: "现货、本地配送，以及您已有的账期条件。",
        factoryTitle: "直接向工厂订购",
        factoryBody: "项目批量、特殊定制，以及货架上没有的产品，由我们报价。",
      },
    },
    distributors: {
      title: "查找经销商",
      intro:
        "我们的产品由各地经销商备货。请向覆盖您所在地区的经销商采购，或向我们申请报价。",
      seeAll: "全部经销商",
      area: "覆盖区域",
      phone: "电话",
      email: "邮箱",
      website: "网站",
    },
    downloads: {
      title: "下载",
      intro:
        "每个型号的数据表（如有），以及我们的产品目录和指南，均为 PDF 文件。",
      general: "目录与指南",
      products: "各型号数据表",
      seeAll: "全部下载",
    },
    quality: {
      title: "质量",
      intro: "我们持有的证书及其编号（可供核查），以及每件产品出货前如何测试。",
      certificates: "证书",
      number: "编号",
      issuer: "颁发机构",
      validUntil: "有效期至",
      document: "{name}（PDF）",
      inspection: "我们如何检测",
      seeAll: "我们的质量体系",
    },
    faq: {
      title: "常见问题",
      all: "全部问题",
    },
    enquiry: {
      title: "申请报价",
      intro:
        "提供型号和数量即可开始。工程师会亲自阅读每份需求，并在一个工作日内回复。",
    },
    contact: {
      addressTitle: "工厂",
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
      product: "型号或产品",
      quantity: "数量",
      message: "请介绍一下应用情况",
      submit: "提交申请",
      reply: "我们会在一个工作日内回复。您的信息仅用于回复您。",
      notification: {
        subject: `${name} 网站的新报价需求`,
        from: `${name} 网站`,
      },
    },
  };
}
