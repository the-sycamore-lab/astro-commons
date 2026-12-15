import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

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
        products: "產品",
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
    callPhone: "撥打 {phone}",
    // TODO: translate
    folio: "p. {number}",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 顆星（滿分 5 顆）",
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
        specs: "規格",
        minimumOrder: "最低訂購量",
        leadTime: "交期",
        // TODO: translate
        downloads: "Datasheets and downloads",
        // TODO: translate
        related: "Related parts",
        // TODO: translate
        enquire: "Request a quote for this part",
        showImage: "顯示第 {number} 張照片",
      },
    },
    customers: {
      // TODO: translate
      title: "Specified by",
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
      productTitle: "Where this part is installed",
      play: "播放影片",
    },
    stats: {
      title: "數字說話",
    },
    strengths: {
      // TODO: translate
      title: "Why buy from the maker",
      intro: "",
    },
    testimonials: {
      title: "客戶的評語",
    },
    credentials: {
      // TODO: translate
      title: "Approvals and credentials",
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
      title: "常見問題",
      all: "全部問題",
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
      product: "Part number or product",
      quantity: "數量",
      // TODO: translate
      message: "Tell us about the application",
      // TODO: translate
      submit: "Send request",
      reply: "我們會在一個工作天內回覆。您的資料僅用於回覆您。",
      notification: {
        // TODO: translate
        subject: `New quote request from the ${name} website`,
        from: `${name} 網站`,
      },
    },
  };
}
