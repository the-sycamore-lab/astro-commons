import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";
import { zhHansGroupText } from "./zh-hans-group";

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
        industries: "行业",
        products: "产品",
        locations: "地点",
        distributors: "经销商",
        downloads: "下载",
        quality: "质量",
        customers: "客户",
        works: "案例",
        blog: "札记",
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
    findDistributor: "查找经销商",
    contactSales: "联系销售",
    callPhone: "拨打 {phone}",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 星（满分 5 星）",
    hero: {
      title: "自有工厂制造，发往各个建设行业。",
      intro: city
        ? `${name} 由${city}运营，每一件零件都在自有工厂制造。请查看我们供应给您所在行业的产品，并联系您所在地区的销售办事处。`
        : `${name} 每一件零件都在自有工厂制造。请查看我们供应给您所在行业的产品，并联系您所在地区的销售办事处。`,
      industries: "我们服务的行业",
      browse: "查看产品",
      markets: "服务市场",
    },
    products: {
      title: "产品系列",
      intro: "我们生产的每个系列，附型号、规格参数和数据表。",
      seeAll: "全部产品",
      count: "{count} 个产品",
      countOne: "1 个产品",
      schedule: {
        category: "产品系列",
        summary: "概要",
        count: "产品",
        partNumbers: "型号",
      },
      featured: {
        title: "最常被指定选用",
        intro: "各系列中客户订购最多的零件。",
      },
      detail: {
        sku: "型号",
        highlights: "特点",
        specs: "规格参数",
        minimumOrder: "起订量",
        leadTime: "交货周期",
        downloads: "数据表与下载",
        related: "相关产品",
        industries: "应用行业",
        enquire: "获取此产品报价",
        showImage: "查看第 {number} 张照片",
      },
    },
    customers: {
      title: "我们的客户包括",
      intro: "",
      seeAll: "全部客户",
      otherGroup: "以及",
    },
    works: {
      title: "案例",
      intro:
        "我们的零件用在哪里：现场需要什么、我们供应了什么，以及使用至今的表现。",
      seeAll: "全部案例",
      readStory: "阅读案例",
      productTitle: "此产品的应用案例",
      play: "播放视频",
    },
    blog: {
      title: "工厂札记",
      intro:
        "我们的工程师和销售办事处在生产线和试验台上积累的经验，写给选用和采购我们零件的人。",
      seeAll: "全部札记",
      readMore: "阅读全文",
      by: "作者：{author}",
      more: "更多札记",
    },
    stats: {
      title: "数字一览",
    },
    strengths: {
      title: "买家选择我们的原因",
      intro: "",
    },
    testimonials: {
      title: "客户评价",
    },
    credentials: {
      title: "认可与会员资格",
      reviewCount: "{count} 条评价",
      platformLink: "{platform} 上的评价",
      experience: "经验",
      years: "经营 {years} 年",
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
      whatsappMessage: `您好 ${name}，我想向销售部咨询某款产品。`,
    },
    ...zhHansGroupText(),
    distributors: {
      title: "查找经销商",
      intro:
        "我们的零件也由经销商备货。请向覆盖您所在区域的经销商购买，或直接向我们获取报价。",
      seeAll: "全部经销商",
      area: "覆盖范围",
      phone: "电话",
      email: "邮箱",
      website: "网站",
    },
    downloads: {
      title: "下载",
      intro:
        "每款有数据表的产品都提供数据表，另有我们的产品目录和报告，均为 PDF 文件。",
      general: "产品目录与报告",
      products: "按产品分类的数据表",
      seeAll: "全部下载",
    },
    quality: {
      title: "质量",
      intro: "我们持有的证书及其编号（供您查验），以及每一批货发货前如何检验。",
      certificates: "证书",
      number: "编号",
      issuer: "颁发机构",
      validUntil: "有效期至",
      document: "{name}（PDF）",
      inspection: "我们如何检验",
      seeAll: "我们的质量体系",
    },
    faq: {
      title: "常见问题",
      all: "全部问题",
    },
    enquiry: {
      title: "获取报价",
      intro:
        "提供型号、年用量和交货国家即可开始。该国家的销售办事处会在两个工作日内回复。",
    },
    contact: {
      addressTitle: "总部",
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
      product: "产品或型号",
      quantity: "年用量",
      country: "交货国家",
      message: "请告诉我们您的采购计划",
      submit: "提交需求",
      reply: "我们会在两个工作日内回复。您的信息仅用于回复您。",
      notification: {
        subject: `${name} 网站的新报价需求`,
        from: `${name} 网站`,
      },
    },
  };
}
