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
        capabilities: "加工能力",
        products: "零件",
        quality: "品質",
        customers: "客戶",
        works: "專案",
        blog: "廠內筆記",
        about: "關於我們",
        faq: "常見問題",
        contact: "聯絡我們",
        enquiry: "申請報價",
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
    enquire: "申請報價",
    callPhone: "撥打 {phone}",
    drawingNumber: "圖號 {number}",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 顆星（滿分 5 顆）",
    hero: {
      title: "依您的圖面製造的零件。",
      intro: city
        ? `${name} 在 ${city} 依圖面進行零件的機械加工與製造，從首件到量產。請提供圖面與數量，我們為您報價。`
        : `${name} 依圖面進行零件的機械加工與製造，從首件到量產。請提供圖面與數量，我們為您報價。`,
      spec: {
        founded: "創立於",
        location: "廠房",
        certified: "認證",
        hours: "營業時間",
      },
    },
    products: {
      title: "我們製造的零件",
      intro: "各類零件的範例。您的零件將依您自己的圖面製造。",
      seeAll: "全部零件",
      count: "{count} 款範例零件",
      countOne: "1 款範例零件",
      featured: {
        title: "近期零件",
        intro: "每個月在我們廠房內生產的部分零件。",
      },
      detail: {
        sku: "零件編號",
        highlights: "製作重點",
        specs: "規格",
        minimumOrder: "最低訂購量",
        leadTime: "交期",
        downloads: "下載",
        related: "相關零件",
        enquire: "為此零件申請報價",
        showImage: "顯示第 {number} 張照片",
      },
    },
    capabilities: {
      title: "我們能製造什麼",
      intro: "我們在同一個廠房內所能提供的製程、材料與公差。",
      seeAll: "全部加工能力",
      processes: "製程",
      materials: "材料",
      tolerance: "公差",
      capacity: "加工範圍",
    },
    quality: {
      title: "品質",
      intro: "我們持有的證書，以及每個零件出貨前如何檢驗。",
      certificates: "證書",
      number: "證書編號",
      issuer: "核發單位",
      validUntil: "有效期限",
      document: "{name} 證書（PDF）",
      inspection: "我們如何檢驗",
      seeAll: "我們的品質系統",
    },
    customers: {
      title: "我們為哪些客戶製造零件",
      intro: "",
      seeAll: "全部客戶",
      otherGroup: "還有",
    },
    works: {
      title: "專案",
      intro: "幾件近期的案子：客戶的需求、我們的做法，以及最後的成果。",
      seeAll: "全部專案",
      readStory: "閱讀專案內容",
      productTitle: "使用此零件的專案",
      play: "播放影片",
    },
    blog: {
      title: "來自廠內的筆記",
      intro: "我們在機台旁學到的經驗，由操作機台的人寫下。",
      seeAll: "全部筆記",
      readMore: "閱讀全文",
      by: "作者：{author}",
      more: "更多廠內筆記",
    },
    stats: {
      title: "數字說話",
    },
    strengths: {
      title: "採購為何選擇我們",
      intro: "",
    },
    equipment: {
      title: "廠內機台",
      intro: "",
    },
    process: {
      title: "從圖面到交貨",
      intro: "",
    },
    testimonials: {
      title: "客戶的評語",
    },
    credentials: {
      title: "採購為何信任我們",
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
      whatsappMessage: `您好，${name}，我想詢問一個零件的報價。`,
    },
    cta: {
      rfq: {
        title: "把圖面寄給我們。",
        intro:
          "提供圖面或模型、材料與數量即可。每份需求都由工程師親自閱讀，並於兩個工作天內報價。",
      },
      twoView: {
        title: "開始專案",
        quoteTitle: "申請報價",
        quoteBody: "請提供圖面連結、材料與數量。我們會在兩個工作天內報價。",
        callTitle: "與工程師談談",
        callBody: "若對設計、公差或急單有疑問，請來電。",
      },
    },
    faq: {
      title: "常見問題",
      all: "全部問題",
    },
    enquiry: {
      title: "申請報價",
      intro:
        "提供圖面、材料與數量即可開始。每份需求都由工程師親自閱讀，並於兩個工作天內回覆。",
    },
    contact: {
      addressTitle: "廠房",
      phoneTitle: "電話",
      faxTitle: "傳真",
      emailTitle: "電子郵件",
      hoursTitle: "營業時間",
      mapTitle: `前往 ${name} 的地圖`,
    },
    footer: {
      drawnBy: "繪製",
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
      product: "零件",
      quantity: "數量",
      material: "材料",
      drawingsUrl: "圖面連結",
      drawingsHint:
        "您的圖面或模型（PDF、STEP、DXF）的共用資料夾或檔案傳輸連結。",
      message: "請告訴我們這個零件的狀況",
      submit: "送出需求",
      reply: "我們會在兩個工作天內回覆。您的資料與圖面僅用於報價。",
      notification: {
        subject: `${name} 網站的新報價需求`,
        from: `${name} 網站`,
      },
    },
  };
}
