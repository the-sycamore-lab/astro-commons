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
        // TODO: translate
        capabilities: "Capabilities",
        // TODO: translate
        products: "Parts",
        // TODO: translate
        quality: "Quality",
        customers: "客户",
        // TODO: translate
        works: "Projects",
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
    callPhone: "拨打 {phone}",
    // TODO: translate
    drawingNumber: "Drawing {number}",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 星（满分 5 星）",
    hero: {
      // TODO: translate
      title: "Parts made to your drawing.",
      // TODO: translate
      intro: city
        ? `${name} machines and fabricates parts to print in ${city}, from the first article to the production run. Send the drawing and the quantity, and we quote.`
        : `${name} machines and fabricates parts to print, from the first article to the production run. Send the drawing and the quantity, and we quote.`,
      spec: {
        founded: "创立于",
        // TODO: translate
        location: "Plant",
        // TODO: translate
        certified: "Certified",
        // TODO: translate
        hours: "Open",
      },
    },
    products: {
      // TODO: translate
      title: "Parts we make",
      // TODO: translate
      intro:
        "Examples from each part family. Yours will be made to your own drawing.",
      // TODO: translate
      seeAll: "All parts",
      // TODO: translate
      count: "{count} example parts",
      // TODO: translate
      countOne: "1 example part",
      featured: {
        // TODO: translate
        title: "Recent parts",
        // TODO: translate
        intro: "A few of the parts that run on our floor every month.",
      },
      detail: {
        // TODO: translate
        sku: "Part number",
        // TODO: translate
        highlights: "What it takes",
        specs: "规格参数",
        minimumOrder: "起订量",
        leadTime: "交货周期",
        downloads: "资料下载",
        // TODO: translate
        related: "Related parts",
        // TODO: translate
        enquire: "Request a quote for this part",
        showImage: "查看第 {number} 张照片",
      },
    },
    capabilities: {
      // TODO: translate
      title: "What we can make",
      // TODO: translate
      intro:
        "The processes, materials and tolerances we work to, under one roof.",
      // TODO: translate
      seeAll: "All capabilities",
      // TODO: translate
      processes: "Processes",
      // TODO: translate
      materials: "Materials",
      // TODO: translate
      tolerance: "Tolerance",
      // TODO: translate
      capacity: "Capacity",
    },
    quality: {
      // TODO: translate
      title: "Quality",
      // TODO: translate
      intro:
        "The certificates we hold and how every part is checked before it ships.",
      // TODO: translate
      certificates: "Certificates",
      // TODO: translate
      number: "Certificate no.",
      // TODO: translate
      issuer: "Issued by",
      // TODO: translate
      validUntil: "Valid until",
      // TODO: translate
      document: "{name} certificate (PDF)",
      // TODO: translate
      inspection: "How we inspect",
      // TODO: translate
      seeAll: "Our quality system",
    },
    customers: {
      // TODO: translate
      title: "Who we make parts for",
      intro: "",
      seeAll: "全部客户",
      otherGroup: "以及",
    },
    works: {
      // TODO: translate
      title: "Projects",
      intro: "几个近期的案例：客户的需求、我们做了什么，以及最终效果。",
      // TODO: translate
      seeAll: "All projects",
      // TODO: translate
      readStory: "Read the project",
      // TODO: translate
      productTitle: "Projects with this part",
      play: "播放视频",
    },
    stats: {
      title: "数据一览",
    },
    strengths: {
      // TODO: translate
      title: "Why buyers choose us",
      intro: "",
    },
    equipment: {
      // TODO: translate
      title: "Machines on the floor",
      intro: "",
    },
    process: {
      // TODO: translate
      title: "From drawing to delivery",
      intro: "",
    },
    testimonials: {
      title: "客户评价",
    },
    credentials: {
      // TODO: translate
      title: "Why buyers trust us",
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
      whatsappMessage: `Hi ${name}, I’d like a quote on a part.`,
    },
    cta: {
      rfq: {
        // TODO: translate
        title: "Send us the drawing.",
        // TODO: translate
        intro:
          "A drawing or a model, the material and the quantity are enough. An engineer reads every request and quotes within two business days.",
      },
      twoView: {
        // TODO: translate
        title: "Start a project",
        // TODO: translate
        quoteTitle: "Request a quote",
        // TODO: translate
        quoteBody:
          "Send a link to your drawings, the material and the quantity. We quote within two business days.",
        // TODO: translate
        callTitle: "Talk to an engineer",
        // TODO: translate
        callBody:
          "For a question about a design, a tolerance or a rush order, call us.",
      },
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
        "The drawing, the material and the quantity are enough to start. An engineer reads every request and replies within two business days.",
    },
    contact: {
      // TODO: translate
      addressTitle: "Plant",
      phoneTitle: "电话",
      faxTitle: "传真",
      emailTitle: "邮箱",
      hoursTitle: "营业时间",
      mapTitle: `前往 ${name} 的地图`,
    },
    footer: {
      // TODO: translate
      drawnBy: "Drawn by",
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
      product: "Part",
      quantity: "数量",
      // TODO: translate
      material: "Material",
      // TODO: translate
      drawingsUrl: "Link to your drawings",
      // TODO: translate
      drawingsHint:
        "A shared folder or a file transfer link to your drawings or models (PDF, STEP, DXF).",
      // TODO: translate
      message: "Tell us about the part",
      // TODO: translate
      submit: "Send request",
      // TODO: translate
      reply:
        "We reply within two business days. Your details and drawings are only used to quote.",
      notification: {
        // TODO: translate
        subject: `New quote request from the ${name} website`,
        from: `${name} 网站`,
      },
    },
  };
}
