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
    affiliations,
    membershipName,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "服務項目",
        specials: "優惠活動",
        serviceAreas: "服務區域",
        reviews: "顧客評價",
        about: "關於我們",
        faq: "常見問題",
        contact: "聯絡我們",
        home: "首頁",
        works: "工程實例",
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
    requestService: "預約服務",
    reviews: {
      leave: "留下您的評價",
      grid: {
        title: "街坊鄰居怎麼說",
      },
      spotlight: {
        title: "來自服務過的顧客的評分",
      },
      readMore: "看更多評價",
      readOn: `到 ${reviewSource || "Google"} 查看全部評價`,
      date: "發表於",
    },
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    starsLabel: "顆星（滿分 5 顆星）",
    specials: {
      seeAll: "查看所有優惠",
      title: "目前優惠",
      intro: "來電或預約時請告知優惠內容。每次到府限用一項。",
      expires: "有效期限：",
      claim: "來電使用優惠",
    },
    footer: {
      years: `${years} 年`,
      facts: "一支電話全搞定。",
      allAreas: "所有區域",
      getInTouch: "聯絡我們",
      rights: "版權所有。",
      privacy: "隱私權政策",
      sitemap: "網站地圖",
    },
    ratedValue: `評分 ${rating}`,
    ratingAverage: `平均 ${rating} 分`,
    byNeighbors: `來自 ${reviewCount} 位鄰居`,
    fromReviews: `共 ${reviewCount} 則評價`,
    reviewCount: `${reviewCount} 則評價`,
    onSource: `於 ${reviewSource}`,
    yearsServingCity: `服務 ${city} 家庭 ${years} 年`,
    yearsInCity: `在 ${city} 深耕 ${years} 年`,
    yearsInBusiness: `營業 ${years} 年`,
    licensedEmployees: "持有證照、經背景查核的正職員工",
    open247: "全年無休 24 小時服務",
    sameDayService: "當日到府服務",
    priceAgreed: "施工前先確認價格",
    hero: {
      form: {
        title: "做得確實、先報價格、當天完工。",
        requestTitle: "預約到府服務",
      },
      livery: {
        title: "家裡東西壞了？持照師傅今天就能到府。",
      },
      picker: {
        title: "告訴我們出了什麼問題，我們派對的師傅過去。",
        question: "您需要什麼協助？",
        zip: "郵遞區號",
        next: "下一步",
        ratherTalk: "想直接通話？",
        photoAlt: `${name} 師傅站在顧客家門口`,
        photoBrief: "穿著制服的師傅站在顧客家門口，後方停著工程車",
      },
    },
    trust: {
      credentials: "資格證照",
      since: `創立於 ${founded} 年，已 ${years} 年`,
      stars: `${rating} 顆星`,
    },
    ledger: {
      facts: "公司資訊",
      founded: "創立年份",
      jobs: "完成案件",
      staff: "（皆為正職）",
      averageOf: `${reviewCount} 則評價的平均分數`,
      average: "平均評分",
      memberOf: `${affiliations} 會員。`,
      familyOwned: `家族經營 ${years} 年。`,
    },
    cta: {
      emergency: {
        title: "情況緊急？立即來電。",
        readyTitle: "您準備好，我們就出發。",
        readyBody: "週一至週六皆可預約當日到府。",
      },
      split: {
        emergencyTitle: "這是緊急狀況",
        waitTitle: "可以等個一兩天",
        emergencyBody: "東西壞了，等不到明天。",
        bookBody:
          "選一個您方便的時段。我們會以簡訊確認，並在師傅抵達前傳送他的照片給您。",
      },
    },
    services: {
      title: "我們的維修項目",
      indexTitle: "服務項目",
      seeAll: "查看所有服務",
      priceFrom: "起價",
      priceStartingAt: "起價",
      freeEstimate: "免費估價",
      detail: {
        signs: "需要這項服務的徵兆",
        related: "相關服務",
        available247: "24 小時全天候服務",
        book: "預約這項服務",
        photoBrief: "施工中",
      },
      categoriesTitle: "我們的服務",
    },
    works: {
      title: "近期工程",
      intro: "我們最近完成的幾項工程，附當天拍的照片。",
      seeAll: "查看所有工程",
      readStory: "看看施工經過",
      serviceTitle: "類似的工程",
      areaTitle: "附近的近期工程",
      play: "播放影片",
    },
    staff: "持照師傅",
    areas: {
      title: city ? `服務 ${city} 及周邊地區` : "服務整個地區",
      intro:
        "沒看到您所在的城鎮？請來電詢問。只要一小時內到得了，我們就會過去。",
      mapTitle: `${name} 服務區域地圖`,
      zipCodesCovered: "服務郵遞區號：",
    },
    contact: {
      callOrText: "來電或傳簡訊",
      sendText: "傳送簡訊",
      hours: "營業時間",
      shop: "門市",
      mapTitle: `${name} 位置地圖`,
    },
    faq: {
      title: "常見問題",
      all: "所有問題",
    },
    financing: {
      ask: "詢問分期付款方案",
    },
    guarantees: {
      title: "我們的承諾，白紙黑字",
      intro:
        "每一件工作、每一位師傅都一樣。如果我們沒有做到其中任何一項，請告訴我們，我們一定負責到底。",
      photoAlt: "師傅在施工前先鋪好防護布",
      photoBrief: "穿著鞋套的師傅在室內鋪防護布",
    },
    membership: {
      cancel: "可隨時取消。",
      join: `加入 ${membershipName}`,
      body: "在小問題變成大修繕之前先處理好。每年一次到府檢查，出狀況時還能優先安排。",
    },
    process: {
      title: "到府服務流程",
      steps: [
        {
          title: "來電或線上預約",
          body: "由真人接聽電話。我們會給您兩小時內的抵達時段。",
        },
        {
          title: "出發時傳簡訊通知您",
          body: "附上師傅的姓名和照片，讓您知道來按門鈴的是誰。",
        },
        {
          title: "您確認價格",
          body: "師傅診斷問題後，會提供幾種方案及固定價格供您選擇。",
        },
        {
          title: "修好、清理乾淨、提供保固",
          body: "我們會測試施工成果、清理現場，並提供書面保固。",
        },
      ],
    },
    team: {
      title: "為您服務的團隊",
      portrait: "人像照：",
      since: "加入於",
    },
    form: {
      name: "姓名",
      phone: "電話",
      email: "電子郵件",
      address: "地址",
      zip: "郵遞區號",
      service: "您需要什麼服務？",
      somethingElse: "其他",
      date: "希望日期",
      window: {
        label: "時段",
        any: "任何時段",
        morning: "上午（8–12 點）",
        afternoon: "下午（12–4 點）",
        evening: "傍晚（4–7 點）",
      },
      details: "請描述狀況",
      smsConsent: "以簡訊通知我預約進度及師傅抵達時間。",
      callback: `營業時間內，我們會在 15 分鐘內回電。如遇緊急狀況，請撥打 ${phone}。`,
      notification: {
        subject: `新的服務預約 – ${name} 網站`,
        from: `${name} 網站`,
      },
    },
  };
}
