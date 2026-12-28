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
        distributors: "經銷商",
        downloads: "下載",
        quality: "品質",
        customers: "客戶",
        works: "應用案例",
        blog: "最新消息",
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
    callPhone: "撥打 {phone}",
    folio: "第 {number} 頁",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 顆星（滿分 5 顆）",
    hero: {
      title: "完整產品系列，依料號查詢。",
      intro: city
        ? `${name} 在 ${city} 自行設計並製造多條產品線。查詢料號、下載規格書，並向您附近的經銷商採購，或直接向工廠購買。`
        : `${name} 自行設計並製造多條產品線。查詢料號、下載規格書，並向您附近的經銷商採購，或直接向工廠購買。`,
      browse: "瀏覽全系列產品",
      contents: "本型錄內容",
      edition: "{year} 年版型錄",
    },
    products: {
      title: "產品系列",
      intro:
        "我們製造的每條產品線，依分類排列。每個料號都附有編號、規格與規格書。",
      seeAll: "完整產品系列",
      count: "{count} 個料號",
      countOne: "1 個料號",
      index: "型錄分類",
      section: "分類",
      featured: {
        title: "最常被指定採用",
        intro: "經銷商備有現貨、工程師直接指名料號訂購的產品。",
      },
      detail: {
        sku: "料號",
        highlights: "特點",
        specs: "規格",
        minimumOrder: "最低訂購量",
        leadTime: "交期",
        downloads: "規格書與下載",
        related: "相關料號",
        enquire: "索取此料號的報價",
        showImage: "顯示第 {number} 張照片",
      },
    },
    customers: {
      title: "指定採用單位",
      intro: "",
      seeAll: "全部客戶",
      otherGroup: "還有",
    },
    works: {
      title: "應用案例",
      intro:
        "我們的產品用在哪裡：現場需要什麼、我們提供了什麼，以及長期使用的表現。",
      seeAll: "全部案例",
      readStory: "閱讀案例",
      productTitle: "此產品安裝在哪裡",
      play: "播放影片",
    },
    blog: {
      title: "工廠動態",
      intro: "來自製造現場的消息與技術筆記。",
      seeAll: "所有文章",
      readMore: "閱讀全文",
      by: "作者：{author}",
      more: "更多工廠動態",
    },
    stats: {
      title: "數字說話",
    },
    strengths: {
      title: "為什麼直接向製造商採購",
      intro: "",
    },
    testimonials: {
      title: "客戶的評語",
    },
    credentials: {
      title: "核准與資格",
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
      whatsappMessage: `您好，${name}，我想詢問一個料號的相關資訊。`,
    },
    cta: {
      distributor: {
        title: "就近採購。",
        intro:
          "我們的經銷商備有全系列現貨。找到服務您所在地區的經銷商，或向工廠索取報價。",
        titleWithoutDistributors: "直接洽詢工廠。",
        introWithoutDistributors:
          "請提供料號與數量，我們會在一個工作天內報價。",
      },
      twoWays: {
        title: "兩種購買方式",
        distributorTitle: "透過經銷商",
        distributorBody: "現貨、在地配送，以及您既有的帳戶條件。",
        factoryTitle: "直接向工廠採購",
        factoryBody: "專案數量、特殊訂製，以及貨架上沒有的品項，由我們報價。",
      },
    },
    distributors: {
      title: "尋找經銷商",
      intro:
        "我們的產品由各地經銷商備貨。請向服務您所在地區的經銷商採購，或向我們索取報價。",
      seeAll: "全部經銷商",
      area: "服務區域",
      phone: "電話",
      email: "電子郵件",
      website: "網站",
    },
    downloads: {
      title: "下載",
      intro: "每個料號的規格書（若有），以及我們的型錄與指南，皆為 PDF 檔案。",
      general: "型錄與指南",
      products: "各料號規格書",
      seeAll: "全部下載",
    },
    quality: {
      title: "品質",
      intro: "我們持有的證書及其編號（供您查驗），以及每項產品出貨前如何測試。",
      certificates: "證書",
      number: "編號",
      issuer: "發證機構",
      validUntil: "有效期限",
      document: "{name}（PDF）",
      inspection: "我們如何測試",
      seeAll: "我們的品質系統",
    },
    faq: {
      title: "常見問題",
      all: "全部問題",
    },
    enquiry: {
      title: "索取報價",
      intro:
        "提供料號與數量即可開始。工程師會親自閱讀每份需求，並於一個工作天內回覆。",
    },
    contact: {
      addressTitle: "工廠",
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
      product: "料號或產品",
      quantity: "數量",
      message: "請告訴我們應用情況",
      submit: "送出需求",
      reply: "我們會在一個工作天內回覆。您的資料僅用於回覆您。",
      notification: {
        subject: `${name} 網站的新報價需求`,
        from: `${name} 網站`,
      },
    },
  };
}
