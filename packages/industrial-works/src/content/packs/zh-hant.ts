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
        // TODO: translate
        capabilities: "Capabilities",
        // TODO: translate
        products: "Parts",
        // TODO: translate
        quality: "Quality",
        customers: "客戶",
        // TODO: translate
        works: "Projects",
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
    callPhone: "撥打 {phone}",
    // TODO: translate
    drawingNumber: "Drawing {number}",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 顆星（滿分 5 顆）",
    hero: {
      // TODO: translate
      title: "Parts made to your drawing.",
      // TODO: translate
      intro: city
        ? `${name} machines and fabricates parts to print in ${city}, from the first article to the production run. Send the drawing and the quantity, and we quote.`
        : `${name} machines and fabricates parts to print, from the first article to the production run. Send the drawing and the quantity, and we quote.`,
      spec: {
        founded: "創立於",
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
        specs: "規格",
        minimumOrder: "最低訂購量",
        leadTime: "交期",
        downloads: "下載",
        // TODO: translate
        related: "Related parts",
        // TODO: translate
        enquire: "Request a quote for this part",
        showImage: "顯示第 {number} 張照片",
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
      seeAll: "全部客戶",
      otherGroup: "還有",
    },
    works: {
      // TODO: translate
      title: "Projects",
      intro: "幾件近期的案子：客戶的需求、我們的做法，以及最後的成果。",
      // TODO: translate
      seeAll: "All projects",
      // TODO: translate
      readStory: "Read the project",
      // TODO: translate
      productTitle: "Projects with this part",
      play: "播放影片",
    },
    stats: {
      title: "數字說話",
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
      title: "客戶的評語",
    },
    credentials: {
      // TODO: translate
      title: "Why buyers trust us",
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
      title: "常見問題",
      all: "全部問題",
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
      phoneTitle: "電話",
      faxTitle: "傳真",
      emailTitle: "電子郵件",
      hoursTitle: "營業時間",
      mapTitle: `前往 ${name} 的地圖`,
    },
    footer: {
      // TODO: translate
      drawnBy: "Drawn by",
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
      product: "Part",
      quantity: "數量",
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
        from: `${name} 網站`,
      },
    },
  };
}
