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
        industries: "產業",
        products: "產品",
        locations: "據點",
        distributors: "經銷商",
        downloads: "下載",
        quality: "品質",
        customers: "客戶",
        works: "案例",
        blog: "札記",
        about: "關於我們",
        faq: "常見問題",
        contact: "聯絡我們",
        enquiry: "索取報價",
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
    enquire: "索取報價",
    findDistributor: "尋找經銷商",
    contactSales: "聯絡業務",
    callPhone: "撥打 {phone}",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 顆星（滿分 5 顆）",
    hero: {
      title: "自有廠房製造，出貨至各個建設產業。",
      intro: city
        ? `${name} 由${city}營運，每一件零件都在自有廠房製造。請查看我們供應給您所屬產業的產品，並聯絡您所在地區的業務辦事處。`
        : `${name} 每一件零件都在自有廠房製造。請查看我們供應給您所屬產業的產品，並聯絡您所在地區的業務辦事處。`,
      industries: "我們服務的產業",
      browse: "查看產品",
      markets: "服務市場",
    },
    products: {
      title: "產品系列",
      intro: "我們生產的每個系列，附料號、規格與規格書。",
      seeAll: "全部產品",
      count: "{count} 項產品",
      countOne: "1 項產品",
      schedule: {
        category: "產品系列",
        summary: "摘要",
        count: "產品",
        partNumbers: "料號",
      },
      featured: {
        title: "最常被指定採用",
        intro: "各系列中客戶訂購最多的零件。",
      },
      detail: {
        sku: "料號",
        highlights: "特色",
        specs: "規格",
        minimumOrder: "最低訂購量",
        leadTime: "交期",
        downloads: "規格書與下載",
        related: "相關產品",
        industries: "應用產業",
        enquire: "索取此產品報價",
        showImage: "顯示第 {number} 張照片",
      },
    },
    customers: {
      title: "客戶包括",
      intro: "",
      seeAll: "全部客戶",
      otherGroup: "還有",
    },
    works: {
      title: "案例",
      intro:
        "我們的零件用在哪裡：現場需要什麼、我們供應了什麼，以及使用至今的表現。",
      seeAll: "全部案例",
      readStory: "閱讀案例",
      productTitle: "此產品的應用案例",
      play: "播放影片",
    },
    blog: {
      title: "工廠札記",
      intro:
        "我們的工程師與業務據點在生產線和試驗台上累積的經驗，寫給選用和採購我們零件的人。",
      seeAll: "全部札記",
      readMore: "閱讀全文",
      by: "作者：{author}",
      more: "更多札記",
    },
    stats: {
      title: "數字一覽",
    },
    strengths: {
      title: "買家選擇我們的原因",
      intro: "",
    },
    testimonials: {
      title: "客戶的評語",
    },
    credentials: {
      title: "認證與會員資格",
      reviewCount: "{count} 則評價",
      platformLink: "{platform} 上的評價",
      experience: "經驗",
      years: "經營 {years} 年",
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
      whatsappMessage: `您好 ${name}，我想向業務部洽詢某項產品。`,
    },
    ...zhHantGroupText(),
    distributors: {
      title: "尋找經銷商",
      intro:
        "我們的零件也由經銷商備貨。請向涵蓋您所在區域的經銷商購買，或直接向我們索取報價。",
      seeAll: "全部經銷商",
      area: "服務範圍",
      phone: "電話",
      email: "電子郵件",
      website: "網站",
    },
    downloads: {
      title: "下載",
      intro:
        "每項附有規格書的產品皆提供規格書，另有我們的型錄與報告，均為 PDF 檔案。",
      general: "型錄與報告",
      products: "依產品分類的規格書",
      seeAll: "全部下載",
    },
    quality: {
      title: "品質",
      intro: "我們持有的證書及其編號（供您查驗），以及每一批貨出貨前如何檢驗。",
      certificates: "證書",
      number: "編號",
      issuer: "核發單位",
      validUntil: "有效期限至",
      document: "{name}（PDF）",
      inspection: "我們如何檢驗",
      seeAll: "我們的品質系統",
    },
    faq: {
      title: "常見問題",
      all: "全部問題",
    },
    enquiry: {
      title: "索取報價",
      intro:
        "提供料號、年需求量與交貨國家即可開始。該國家的業務辦事處會在兩個工作天內回覆。",
    },
    contact: {
      addressTitle: "總公司",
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
      product: "產品或料號",
      quantity: "年需求量",
      country: "交貨國家",
      message: "請告訴我們您的採購計畫",
      submit: "送出需求",
      reply: "我們會在兩個工作天內回覆。您的資料僅用於回覆您。",
      notification: {
        subject: `${name} 網站的新報價需求`,
        from: `${name} 網站`,
      },
    },
  };
}
