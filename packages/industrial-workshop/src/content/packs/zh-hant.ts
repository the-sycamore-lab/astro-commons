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
        customers: "客戶",
        works: "作品實績",
        blog: "廠區筆記",
        about: "關於我們",
        faq: "常見問題",
        contact: "聯絡我們",
        enquiry: "詢價",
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
    enquire: "詢價",
    hotline: "服務專線",
    callPhone: "撥打 {phone}",
    ticketNumber: "編號 {number}",
    sectionNumber: "第 {number} 頁",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    stars: "{score} 顆星（滿分 5 顆）",
    hero: {
      title: "接單製作，全在自家廠房。",
      intro: city
        ? `${name} 在${city}接單生產。告訴我們產品與數量，我們負責報價、打樣、生產並出貨。`
        : `${name} 接單生產。告訴我們產品與數量，我們負責報價、打樣、生產並出貨。`,
      ticket: {
        founded: "創立於",
        location: "廠房",
        hours: "廠區營業時間",
      },
    },
    products: {
      title: "我們的產品",
      intro: "所有產品依類別分類。告訴我們您的需求與數量，我們為您報價。",
      seeAll: "全部產品",
      count: "{count} 項產品",
      countOne: "1 項產品",
      featured: {
        title: "最熱門訂製品",
        intro: "每週都有客戶回頭下單的品項。",
      },
      detail: {
        sku: "料號",
        highlights: "產品特色",
        specs: "規格",
        minimumOrder: "最低訂購量",
        leadTime: "交期",
        downloads: "下載",
        related: "相關產品",
        enquire: "詢問此產品報價",
        showImage: "顯示第 {number} 張照片",
      },
    },
    customers: {
      title: "我們的客戶",
      intro: "",
      seeAll: "全部客戶",
      otherGroup: "還有",
    },
    works: {
      title: "作品實績",
      intro: "幾件近期的案子：客戶的需求、我們的做法，以及最後的成果。",
      seeAll: "全部案例",
      readStory: "閱讀案例",
      productTitle: "使用此產品的案例",
      play: "播放影片",
    },
    blog: {
      title: "廠區筆記",
      intro:
        "把生產中學到的經驗寫下來：怎麼準備訂單、如何選擇，以及廠區的新消息。",
      seeAll: "全部筆記",
      readMore: "閱讀全文",
      by: "作者：{author}",
      more: "更多廠區筆記",
    },
    stats: {
      title: "數字說話",
    },
    strengths: {
      title: "客戶選擇我們的原因",
      intro: "",
    },
    equipment: {
      title: "我們使用的設備",
      intro: "",
    },
    process: {
      title: "下單流程",
      intro: "",
    },
    samples: {
      action: "索取樣品包",
    },
    testimonials: {
      title: "客戶的評語",
    },
    credentials: {
      title: "值得信賴的理由",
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
      whatsappMessage: `${name} 您好，我想詢問貴公司的產品。`,
    },
    cta: {
      hotline: {
        title: "直接打電話到廠區。",
        intro:
          "接電話的人就是操作機台的人。告訴我們您的需求，我們會說明做法與交期。",
        titleWithoutPhone: "開始一個案子。",
        introWithoutPhone: "告訴我們產品與數量，我們會說明做法與交期。",
      },
      split: {
        title: "開始一個案子",
        writeTitle: "來信詢問",
        writeBody: "請寄來產品、數量與設計稿連結。我們會在一個工作天內報價。",
        callTitle: "來電洽詢",
        callBody: "急件或簡單的問題，請直接打電話到廠區。",
      },
    },
    faq: {
      title: "常見問題",
      all: "全部問題",
    },
    enquiry: {
      title: "詢價",
      intro:
        "只要有產品與數量就能開始。每一份詢價單都由我們親自閱讀，並在一個工作天內回覆。",
    },
    contact: {
      addressTitle: "廠房地址",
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
      product: "產品",
      quantity: "數量",
      message: "請告訴我們您的需求",
      submit: "送出詢價",
      reply: "我們會在一個工作天內回覆。您的資料僅用於回覆您。",
      notification: {
        subject: `來自 ${name} 網站的新詢價`,
        from: `${name} 網站`,
      },
    },
  };
}
