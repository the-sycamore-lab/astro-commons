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
        // TODO: translate
        distributors: "Distributors",
        // TODO: translate
        downloads: "Downloads",
        // TODO: translate
        quality: "Quality",
        customers: "客户",
        // TODO: translate
        works: "Case studies",
        about: "关于我们",
        faq: "常见问题",
        contact: "联系我们",
        // TODO: translate
        enquiry: "Request a quote",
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
    // TODO: translate
    enquire: "Request a quote",
    // TODO: translate
    findDistributor: "Find a distributor",
    callPhone: "拨打 {phone}",
    // TODO: translate
    folio: "p. {number}",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 星（满分 5 星）",
    hero: {
      // TODO: translate
      title: "The full range, by part number.",
      // TODO: translate
      intro: city
        ? `${name} designs and makes its own product lines in ${city}. Look up the part, download its datasheet, and buy from a distributor near you or straight from the factory.`
        : `${name} designs and makes its own product lines. Look up the part, download its datasheet, and buy from a distributor near you or straight from the factory.`,
      // TODO: translate
      browse: "Browse the range",
      // TODO: translate
      contents: "In this catalogue",
      // TODO: translate
      edition: "Catalogue {year}",
    },
    products: {
      // TODO: translate
      title: "The range",
      // TODO: translate
      intro:
        "Every product line we make, by section. Each part has its number, its specifications and its datasheet.",
      // TODO: translate
      seeAll: "The full range",
      // TODO: translate
      count: "{count} parts",
      // TODO: translate
      countOne: "1 part",
      // TODO: translate
      index: "Catalogue sections",
      // TODO: translate
      section: "Section",
      featured: {
        // TODO: translate
        title: "Most specified",
        // TODO: translate
        intro:
          "The parts distributors keep on the shelf and engineers ask for by number.",
      },
      detail: {
        // TODO: translate
        sku: "Part No.",
        // TODO: translate
        highlights: "Features",
        specs: "规格参数",
        minimumOrder: "起订量",
        leadTime: "交货周期",
        // TODO: translate
        downloads: "Datasheets and downloads",
        // TODO: translate
        related: "Related parts",
        // TODO: translate
        enquire: "Request a quote for this part",
        showImage: "查看第 {number} 张照片",
      },
    },
    customers: {
      // TODO: translate
      title: "Specified by",
      intro: "",
      seeAll: "全部客户",
      otherGroup: "以及",
    },
    works: {
      // TODO: translate
      title: "Case studies",
      // TODO: translate
      intro:
        "Where our parts went to work: what the site needed, what we supplied, and how it has held up.",
      // TODO: translate
      seeAll: "All case studies",
      // TODO: translate
      readStory: "Read the case study",
      // TODO: translate
      productTitle: "Where this part is installed",
      play: "播放视频",
    },
    stats: {
      title: "数据一览",
    },
    strengths: {
      // TODO: translate
      title: "Why buy from the maker",
      intro: "",
    },
    testimonials: {
      title: "客户评价",
    },
    credentials: {
      // TODO: translate
      title: "Approvals and credentials",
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
      // TODO: translate
      whatsappMessage: `Hi ${name}, I’d like to ask about a part.`,
    },
    cta: {
      distributor: {
        // TODO: translate
        title: "Buy it near you.",
        // TODO: translate
        intro:
          "Our distributors keep the range in stock. Find the one that covers your area, or ask the factory for a quote.",
        // TODO: translate
        titleWithoutDistributors: "Ask the factory.",
        // TODO: translate
        introWithoutDistributors:
          "Send the part number and the quantity, and we’ll quote within one business day.",
      },
      twoWays: {
        // TODO: translate
        title: "Two ways to buy",
        // TODO: translate
        distributorTitle: "Through a distributor",
        // TODO: translate
        distributorBody:
          "Stock parts, local delivery and the account terms you already have.",
        // TODO: translate
        factoryTitle: "From the factory",
        // TODO: translate
        factoryBody:
          "Project quantities, special builds and anything not on the shelf, quoted by us.",
      },
    },
    distributors: {
      // TODO: translate
      title: "Find a distributor",
      // TODO: translate
      intro:
        "Our parts are stocked by distributors across the region. Buy from the one that covers your area, or ask us for a quote.",
      // TODO: translate
      seeAll: "All distributors",
      // TODO: translate
      area: "Covers",
      // TODO: translate
      phone: "Phone",
      // TODO: translate
      email: "Email",
      // TODO: translate
      website: "Website",
    },
    downloads: {
      // TODO: translate
      title: "Downloads",
      // TODO: translate
      intro:
        "Datasheets for every part that has one, and our catalogues and guides, as PDFs.",
      // TODO: translate
      general: "Catalogues and guides",
      // TODO: translate
      products: "Datasheets by part",
      // TODO: translate
      seeAll: "All downloads",
    },
    quality: {
      // TODO: translate
      title: "Quality",
      // TODO: translate
      intro:
        "The certificates we hold, with their numbers so you can check them, and how every part is tested before it ships.",
      // TODO: translate
      certificates: "Certificates",
      // TODO: translate
      number: "No.",
      // TODO: translate
      issuer: "Issued by",
      // TODO: translate
      validUntil: "Valid until",
      // TODO: translate
      document: "{name} (PDF)",
      // TODO: translate
      inspection: "How we test",
      // TODO: translate
      seeAll: "Our quality system",
    },
    faq: {
      title: "常见问题",
      all: "全部问题",
    },
    enquiry: {
      // TODO: translate
      title: "Request a quote",
      // TODO: translate
      intro:
        "The part number and the quantity are enough to start. An engineer reads every request and replies within one business day.",
    },
    contact: {
      // TODO: translate
      addressTitle: "Factory",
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
      // TODO: translate
      product: "Part number or product",
      quantity: "数量",
      // TODO: translate
      message: "Tell us about the application",
      // TODO: translate
      submit: "Send request",
      reply: "我们会在一个工作日内回复。您的信息仅用于回复您。",
      notification: {
        // TODO: translate
        subject: `New quote request from the ${name} website`,
        from: `${name} 网站`,
      },
    },
  };
}
