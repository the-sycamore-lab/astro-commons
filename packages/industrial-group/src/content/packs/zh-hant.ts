import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";
import { zhHantGroupText } from "./zh-hant-group";

/**
 * Traditional Chinese wording (Taiwan usage), for the company in the given
 * locale, addressing the visitor as 您. Written in the manufacturer's voice
 * (我們).
 */
export async function zhHant(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        // TODO: translate
        industries: "Industries",
        products: "產品",
        // TODO: translate
        locations: "Locations",
        // TODO: translate
        distributors: "Distributors",
        // TODO: translate
        downloads: "Downloads",
        // TODO: translate
        quality: "Quality",
        customers: "客戶",
        // TODO: translate
        works: "Case studies",
        about: "關於我們",
        faq: "常見問題",
        contact: "聯絡我們",
        // TODO: translate
        enquiry: "Request a quote",
        home: "首頁",
      },
      main: "主選單",
      footer: "頁尾",
      breadcrumb: "導覽路徑",
      language: "語言",
    },
    skipToContent: "跳到主要內容",
    menu: "選單",
    logoHome: `${name} 首頁`,
    // TODO: translate
    enquire: "Request a quote",
    // TODO: translate
    findDistributor: "Find a distributor",
    // TODO: translate
    contactSales: "Contact sales",
    callPhone: "撥打 {phone}",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 顆星（滿分 5 顆）",
    hero: {
      // TODO: translate
      title: "Made in our own plants, shipped to the industries that build.",
      // TODO: translate
      intro: city
        ? `${name} is run from ${city} and makes every part in plants it owns. Find what we supply to your industry, and talk to the sales office for your region.`
        : `${name} makes every part in plants it owns. Find what we supply to your industry, and talk to the sales office for your region.`,
      // TODO: translate
      industries: "Industries we serve",
      // TODO: translate
      browse: "View products",
      // TODO: translate
      markets: "Markets served",
    },
    products: {
      // TODO: translate
      title: "Product lines",
      // TODO: translate
      intro:
        "Every line we make, with its part numbers, specifications and datasheets.",
      // TODO: translate
      seeAll: "All products",
      // TODO: translate
      count: "{count} products",
      // TODO: translate
      countOne: "1 product",
      schedule: {
        // TODO: translate
        category: "Product line",
        // TODO: translate
        summary: "Summary",
        // TODO: translate
        count: "Products",
        // TODO: translate
        partNumbers: "Part numbers",
      },
      featured: {
        // TODO: translate
        title: "Most specified",
        // TODO: translate
        intro: "The parts our customers order most, across every line.",
      },
      detail: {
        // TODO: translate
        sku: "Part No.",
        // TODO: translate
        highlights: "Features",
        specs: "規格",
        minimumOrder: "最低訂購量",
        leadTime: "交期",
        // TODO: translate
        downloads: "Datasheets and downloads",
        // TODO: translate
        related: "Related products",
        // TODO: translate
        industries: "Used in",
        // TODO: translate
        enquire: "Request a quote for this product",
        showImage: "顯示第 {number} 張照片",
      },
    },
    customers: {
      // TODO: translate
      title: "Customers include",
      intro: "",
      seeAll: "全部客戶",
      otherGroup: "還有",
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
      productTitle: "Where this product is at work",
      play: "播放影片",
    },
    stats: {
      // TODO: translate
      title: "In figures",
    },
    strengths: {
      // TODO: translate
      title: "Why buyers choose us",
      intro: "",
    },
    testimonials: {
      title: "客戶的評語",
    },
    credentials: {
      // TODO: translate
      title: "Approvals and memberships",
      reviewCount: "{count} 則評價",
      platformLink: "{platform} 上的評價",
      experience: "經驗",
      years: "深耕 {years} 年",
      certifications: "認證",
      affiliations: "會員資格",
      insurance: "保險",
      bonded: "具履約保證",
      license: "執照",
      exportMarkets: "出貨至",
      guarantees: "我們的承諾",
    },
    contactLinks: {
      title: "或直接聯絡我們",
      call: "電話",
      text: "簡訊",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "電子郵件",
      // TODO: translate
      whatsappMessage: `Hi ${name}, I’d like to talk to sales about a product.`,
    },
    ...zhHantGroupText(),
    distributors: {
      // TODO: translate
      title: "Find a distributor",
      // TODO: translate
      intro:
        "Our parts are also stocked by distributors. Buy from the one that covers your area, or ask us for a quote.",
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
        "Datasheets for every product that has one, and our catalogues and reports, as PDFs.",
      // TODO: translate
      general: "Catalogues and reports",
      // TODO: translate
      products: "Datasheets by product",
      // TODO: translate
      seeAll: "All downloads",
    },
    quality: {
      // TODO: translate
      title: "Quality",
      // TODO: translate
      intro:
        "The certificates we hold, with their numbers so you can check them, and how every batch is tested before it ships.",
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
      title: "常見問題",
      all: "全部問題",
    },
    enquiry: {
      // TODO: translate
      title: "Request a quote",
      // TODO: translate
      intro:
        "The part number, the annual volume and the delivery country are enough to start. The sales office for that country replies within two business days.",
    },
    contact: {
      // TODO: translate
      addressTitle: "Head office",
      phoneTitle: "電話",
      faxTitle: "傳真",
      emailTitle: "電子郵件",
      hoursTitle: "營業時間",
      mapTitle: `前往 ${name} 的地圖`,
    },
    footer: {
      company: "公司",
      pages: "頁面",
      social: "其他平台",
      privacy: "隱私權政策",
    },
    form: {
      name: "您的姓名",
      company: "公司名稱",
      email: "電子郵件",
      phone: "電話",
      // TODO: translate
      product: "Product or part number",
      // TODO: translate
      quantity: "Annual volume",
      // TODO: translate
      country: "Delivery country",
      // TODO: translate
      message: "Tell us about the programme",
      // TODO: translate
      submit: "Send request",
      // TODO: translate
      reply:
        "We reply within two business days. Your details are only used to answer you.",
      notification: {
        // TODO: translate
        subject: `New quote request from the ${name} website`,
        from: `${name} 網站`,
      },
    },
  };
}
