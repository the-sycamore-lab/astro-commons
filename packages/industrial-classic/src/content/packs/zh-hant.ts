import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Traditional Chinese wording (Hong Kong usage), for the company in the given
 * locale. Written in the manufacturer's voice ("我們"), addressing the visitor
 * as "您".
 */
export async function zhHant(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        products: "產品",
        customers: "合作夥伴",
        blog: "最新消息",
        about: "公司簡介",
        faq: "常見問題",
        contact: "聯絡我們",
        enquiry: "索取報價",
        home: "主頁",
      },
      allProducts: "全部產品",
      hotItems: "人氣產品",
      main: "主選單",
      footer: "頁尾",
      breadcrumb: "導覽路徑",
      language: "語言",
    },
    skipToContent: "跳至主要內容",
    menu: "選單",
    logoHome: `${name}主頁`,
    enquire: "索取報價",
    hotline: "客戶服務熱線",
    callPhone: "致電 {phone}",
    switchToDark: "切換至深色模式",
    switchToLight: "切換至淺色模式",
    photoPlaceholder: "相片：",
    hero: {
      title: "優質印刷，",
      highlight: city ? `${city}製造` : "自設廠房生產",
      intro: `${name}自設廠房，按您的要求訂造印刷。告訴我們尺寸、數量及印刷顏色，我們會為您報價、打辦、印刷及送貨。`,
      browse: "瀏覽產品",
    },
    products: {
      title: "承印產品",
      intro: "所有產品系列，一站完成。",
      seeAll: "查看全部產品",
      count: "{count} 款產品",
      countOne: "1 款產品",
      featured: {
        title: "人氣產品",
        intro: "最受客戶歡迎的產品。",
        seeAll: "全部產品",
      },
      category: {
        highlights: "服務範圍",
        products: "產品",
        others: "其他分類",
      },
      detail: {
        sku: "型號",
        highlights: "產品特點",
        specs: "規格",
        minimumOrder: "起訂量",
        leadTime: "生產時間",
        downloads: "下載",
        related: "同類產品",
        showImage: "第 {number} 張，共 {total} 張",
        openFull: "開啟原尺寸圖片",
      },
      quote: {
        title: "查詢及報價",
        body: "詳情可致電或電郵查詢。請註明以下資料，方便我們盡快報價：",
        include: ["產品尺寸", "數量", "印刷顏色", "加工類型"],
        or: "您亦可透過報價表格提交所需資料。",
        action: "加入報價查詢",
      },
    },
    customers: {
      title: "合作夥伴",
      intro: "我們合作的部分品牌及機構，由國際品牌到本地老字號。",
      seeAll: "查看全部合作夥伴",
      otherGroup: "其他",
    },
    blog: {
      title: "廠房動態",
      intro: "來自生產車間的最新消息與實用心得。",
      seeAll: "全部文章",
      readMore: "閱讀全文",
      by: "作者：{author}",
      more: "更多文章",
    },
    stats: {
      title: "公司概覽",
    },
    strengths: {
      title: `為何選擇${name}`,
      intro: "我們提供各類印前及印刷服務，自設廠房生產，快速、優質、價格相宜。",
    },
    equipment: {
      title: "設備齊全 品質監管",
      intro: "每項工作所用的印刷機及設備。",
    },
    commitment: {
      title: "我們的承諾",
    },
    contactLinks: {
      title: "或直接聯絡我們",
      call: "致電",
      text: "短訊",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "電郵",
      whatsappMessage: `您好，${name}，我想查詢報價。`,
    },
    cta: {
      hotline: {
        title: "客戶服務熱線",
        titleWithoutPhone: "告訴我們您的印刷要求",
        introWithoutPhone: "請提供尺寸、數量及印刷顏色，我們會盡快回覆報價。",
        action: "聯絡我們",
      },
      band: {
        title: "準備好印刷了嗎？",
        intro: "請提供尺寸、數量及印刷顏色，我們會盡快回覆報價。",
      },
    },
    faq: {
      title: "常見問題",
      intro: "有關訂購的常見問題。如有其他查詢，歡迎致電客戶服務熱線。",
      all: "全部問題",
    },
    enquiry: {
      detailsTitle: "聯絡資料",
      jobTitle: "印刷要求",
      asideTitle: "想直接聯絡我們？",
      asideBody: "歡迎致電客戶服務熱線，或將稿件及要求直接電郵給我們。",
    },
    contact: {
      addressTitle: "地址",
      phoneTitle: "電話",
      faxTitle: "傳真",
      emailTitle: "電郵",
      quoteEmailTitle: "報價",
      hoursTitle: "辦公時間",
      mapTitle: `地圖：${name}`,
      openMap: "在 Google 地圖開啟",
      formTitle: "留言",
    },
    footer: {
      products: "產品",
      company: "公司",
      contact: "聯絡",
      social: "關注我們",
      privacy: "私隱政策",
      rights: "版權所有。",
    },
    form: {
      name: "聯絡人",
      company: "公司",
      email: "電郵",
      phone: "電話",
      product: "產品",
      material: "物料",
      colors: "印刷顏色",
      size: "尺寸",
      quantity: "數量",
      message: "訊息",
      submit: "發送",
      reply: "我們會於一個工作天內回覆。您的資料只會用於回覆您的查詢。",
      notification: {
        subject: `${name}網站的新報價查詢`,
        from: `${name}網站`,
      },
    },
  };
}
