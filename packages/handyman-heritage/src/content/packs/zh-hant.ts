import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Traditional Chinese wording (Taiwan usage), addressing the visitor as 您. */
export async function zhHant(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    years,
    founded,
    rating,
    reviewCount,
    reviewSource,
    generations,
  } = await getCompanyFacts(locale);
  const ordinals = ["第一代", "第二代", "第三代", "第四代", "第五代", "第六代"];
  const generation = ordinals[generations - 1]?.toLocaleLowerCase(locale);
  return {
    nav: {
      links: {
        services: "服務項目",
        works: "施工實例",
        specials: "優惠活動",
        serviceAreas: "服務地區",
        reviews: "顧客評價",
        about: "我們的故事",
        faq: "常見問題",
        contact: "聯絡我們",
        home: "首頁",
      },
      main: "主選單",
      footer: "頁尾",
      breadcrumb: "導覽路徑",
      language: "語言",
    },
    skipToContent: "跳至主要內容",
    menu: "選單",
    logoHome: `${name} 首頁`,
    callPhone: `撥打 ${phone}`,
    bookOnline: "線上預約",
    requestService: "預約到府",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    starsLabel: "顆星（滿分 5 顆星）",
    seal: {
      established: founded ? `創立於 ${founded}` : "家族經營",
      label: founded ? `${name}，創立於 ${founded} 年` : name,
    },
    header: {
      since: founded ? `自 ${founded} 年起家族經營` : "家族經營",
      callUs: "打電話到店裡",
    },
    hero: {
      seal: {
        kicker: [city, generation].filter(Boolean).join("，"),
        title: "工程車上寫著我們的姓氏，所以每件工作都要做好。",
      },
      storefront: {
        title: "同一個家族，同一支電話，同樣的施工水準。",
        visit: "歡迎來店",
        photoAlt: `${name} 的店面`,
        photoBrief: "掛著手繪招牌的店面，門口停著一輛工程車",
      },
    },
    credentials: {
      title: "資格認證",
      license: "執照",
      insured: "保險",
      bonded: "保證金",
      bondedValue: "已投保履約保證",
      rating: "評分",
      reviewCount: "{count} 則評價",
      verify: "到 {platform} 查看",
      years: "經營年數",
      yearsValue: years ? `${years} 年` : "",
      certifications: "認證",
      guarantees: "保證",
      memberOf: "所屬組織",
    },
    timeline: {
      title: "招牌背後的家族",
      intro: years
        ? `${years} 年來代代相傳，每一代都守著同一個承諾。`
        : "代代相傳，每一代都守著同一個承諾。",
      ordinals,
    },
    services: {
      title: "我們的服務",
      ledgerTitle: "依工種分類的服務",
      seeAll: "查看所有服務",
      priceFrom: "起價",
      priceStartingAt: "起價",
      freeEstimate: "免費估價",
      detail: {
        signs: "出現這些狀況，就該打電話了",
        related: "相關服務",
        available247: "日夜都接急修電話",
        book: "預約這項服務",
        photoBrief: "施工中",
      },
    },
    staff: "位持照師傅",
    reviews: {
      title: "街坊鄰居的來信",
      columnTitle: "顧客怎麼說",
      leave: "留下您的評價",
      readMore: "看更多評價",
      readOn: `到 ${reviewSource || "Google"} 閱讀`,
      date: "發表於",
      average: `平均 ${rating} 分`,
      fromReviews: `共 ${reviewCount} 則評價`,
      onSource: `來自 ${reviewSource}`,
    },
    guarantee: {
      title: "我們的施工保固",
      intro:
        "每一件工作都掛著我們家族的姓氏。如果施工出了問題，請打電話給我們，我們會回來把它修好。",
      signed: "簽名",
    },
    specials: {
      seeAll: "查看所有優惠",
      title: "目前優惠",
      intro: "來電時請告知優惠內容。每次到府限用一項。",
      expires: "有效期限至",
      claim: "來電使用優惠",
    },
    works: {
      title: "我們的施工紀錄",
      intro: "從我們家的施工簿裡挑出的幾件工作，附當天拍的照片。",
      seeAll: "翻閱完整的施工紀錄",
      readStory: "閱讀施工經過",
      serviceTitle: "類似的施工實例",
      areaTitle: "附近的施工實例",
      play: "播放影片",
    },
    cta: {
      signboard: {
        title: "打電話到店裡，接聽的是真人。",
        body: "週一至週六皆可預約，通常一週內就能安排。",
      },
      card: {
        title: "把我們的電話留在手邊",
        intro: "我們大部分的工作，來自多年後再次來電的老顧客。",
      },
    },
    footer: {
      motto: "掛上我們的名字，我們就負責到底。",
      visit: "來店或來電",
      allAreas: "所有地區",
      rights: "版權所有。",
      privacy: "隱私權政策",
      sitemap: "網站地圖",
    },
    areas: {
      title: city ? `服務 ${city} 及鄰近地區` : "我們的服務範圍",
      intro: "沒看到您住的地方？歡迎來電詢問。只要到得了，我們就會去。",
      home: "大本營",
      mapTitle: `${name} 服務範圍地圖`,
      postalCodesCovered: "服務的郵遞區號：",
    },
    contact: {
      callOrText: "來電或傳簡訊",
      hours: "營業時間",
      shop: "店面",
      mapTitle: `前往 ${name} 的地圖`,
    },
    contactLinks: {
      call: `撥打 ${phone}`,
      text: "傳送簡訊",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "寄送電子郵件",
      whatsappMessage: `您好，${name}，我想詢問一項維修工作。`,
    },
    faq: {
      title: "常聽到的問題",
      all: "所有問題",
    },
    team: {
      title: "家族與師傅們",
      portrait: "肖像",
      since: "加入於",
    },
    form: {
      name: "姓名",
      phone: "電話",
      email: "電子郵件",
      address: "地址",
      postalCode: "郵遞區號",
      service: "您需要什麼服務？",
      somethingElse: "其他",
      date: "希望日期",
      window: {
        label: "希望時段",
        any: "任何時段",
        morning: "上午（8–12 點）",
        afternoon: "下午（12–4 點）",
        evening: "傍晚（4–7 點）",
      },
      details: "請告訴我們發生了什麼狀況",
      smsConsent: "請傳簡訊給我確認預約。",
      callback: `我們會在同一個工作天回電。如果情況緊急，請直接撥打 ${phone}。`,
      notification: {
        subject: `新的服務預約 – ${name} 網站`,
        from: `${name} 網站`,
      },
    },
  };
}
