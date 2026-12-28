import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Traditional Chinese wording (Taiwan usage), addressing the visitor as 您, in
 * the first person of the one person who runs the business.
 */
export async function zhHant(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    rating,
    reviewCount,
    reviewSource,
    ownerFirstName,
    hourly,
    years,
    founded,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "服務與價格",
        specials: "優惠",
        serviceAreas: "服務地區",
        reviews: "評價",
        about: "關於我",
        faq: "常見問題",
        contact: "聯絡",
        home: "首頁",
        works: "完工實例",
        blog: "工作筆記",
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
    requestService: "送出工作單",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    starsLabel: "顆星（滿分 5 顆星）",
    ratedValue: `評分 ${rating}`,
    fromReviews: `· ${reviewCount} 則評價`,
    onSource: `· ${reviewSource}`,
    header: {
      callOrText: "來電或傳簡訊",
    },
    stamp: {
      licensed: "合法登記・已投保",
    },
    credentials: {
      title: "先查查我",
      intro:
        "讓人進家門之前，先查一查。我能出示的都在這裡，每一項都附上連結，您可以自己查證。",
      sheet: "存檔證照",
      ratings: "評分",
      reviews: "則評價",
      license: "執照號碼",
      insured: "保險",
      bond: "保證金",
      bonded: "已投保保證金",
      inBusiness: "從業",
      years: years ? `${years} 年，自 ${founded} 年起` : "",
      certifications: "認證",
      affiliations: "所屬公會",
      guarantees: "保證",
    },
    hero: {
      ticket: {
        title: "您清單上的小工程，一件件做好。",
        intro: "修繕、燈具衛浴、補牆、組裝。開工前先報價，收工前清乾淨。",
        orTicket: "或填寫工作單",
      },
      rates: {
        title: "價格公道，開工前白紙黑字寫清楚。",
        intro:
          "不會有意外的帳單。常見工作一律定價，其他按時計費，哪一種我會在電話裡先說明。",
        card: "價目卡",
        jobs: "常見工作",
      },
    },
    owner: {
      portrait: "肖像：",
      portraitBrief: "穿著工作服的老闆，站在客戶家門口",
      credentials: "登記、保險與證照",
    },
    rates: {
      title: "價格與條款",
      intro: "每位客戶都一樣。這裡沒寫到的，歡迎直接問我。",
      hourly: "時薪",
      minimum: "最低收費",
      tripFee: "車馬費",
      notes: "細則",
    },
    notOffered: {
      title: "我不做的工作",
      intro: "有些工作需要持照的專業師傅或更大的團隊。我會告訴您該找誰。",
    },
    services: {
      title: "價目表",
      seeAll: "查看完整價目表",
      quote: "詢價",
      unlisted: hourly
        ? `清單上沒有？大部分小工程以 ${hourly} 計費。`
        : "清單上沒有？問我就對了，大部分小工程我都做。",
      detail: {
        includes: "價格包含",
        related: "類似工作",
        price: "定價",
        book: "為這項工作填單",
        photoBrief: "施工前後",
      },
    },
    works: {
      title: "完工工單",
      intro: "我最近完成的幾張工單，附當天拍的照片。",
      seeAll: "查看我所有的完工實例",
      readStory: "查看完整工單",
      serviceTitle: "我做過的類似工作",
      areaTitle: "我在附近做過的工作",
      play: "播放影片",
    },
    blog: {
      title: "我的工作筆記",
      intro: "工作中學到的經驗和建議，趁兩張工單之間記下來。",
      seeAll: "查看全部筆記",
      readMore: "閱讀全文",
      by: "作者：{author}",
      more: "更多工作筆記",
    },
    reviews: {
      leave: "給我留個評價",
      punchList: {
        title: "客戶驗收簽名",
      },
      indexCards: {
        title: "客戶怎麼說",
      },
      readMore: "看更多評價",
      date: "·",
    },
    specials: {
      seeAll: "查看優惠",
      title: "優惠",
      intro: "來電或送出工作單時請提及優惠。每次到府限用一項。",
      expires: "有效期限：",
      claim: "來電領取",
    },
    cta: {
      stamp: {
        title: "有一張待修清單？傳給我吧。",
        intro:
          "趁我工作空檔來電或傳簡訊，或拍張要修的地方傳給我。當天就會回覆您。",
      },
      tearOff: {
        title: "大小雜修，交給我。",
        intro: "卡住的門、牆上的洞、要掛的層板、待組裝的家具。撕一張號碼吧。",
        tab: ownerFirstName ? `${ownerFirstName} ${phone}` : phone,
      },
    },
    areas: {
      title: city ? `我在 ${city} 一帶的服務地區` : "服務地區",
      intro:
        "您的街道不在清單上也沒關係，照樣來電。工作清單長一點，我就多跑一點路。",
      base: "據點",
      mapTitle: `${name} 服務範圍地圖`,
      postalCodesCovered: "郵遞區號：",
    },
    contact: {
      sendText: "傳簡訊",
      pickUp: "我通常在工作中，可能無法接聽。請留言，我當天就會回電。",
      email: "電子郵件",
      calendar: "我的行程",
      hours: "工作時間",
      based: "據點位於",
      mapTitle: `${name} 服務地點地圖`,
      message: "或傳訊息給我",
    },
    contactLinks: {
      call: "打電話",
      text: "傳簡訊",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "寄電子郵件",
      whatsappMessage: ownerFirstName
        ? `${ownerFirstName}，您好，我有個工作想請您做：`
        : "您好，我有個工作想請您做：",
    },
    faq: {
      title: "大家常問我的問題",
      all: "所有問題",
    },
    guarantees: {
      title: "我的承諾，說清楚",
      intro: "如果有哪一項我沒做到，請告訴我，我一定補救。",
    },
    process: {
      title: "工作流程",
      steps: [
        {
          title: "您送出工作單",
          body: "來電、傳簡訊或填寫表單。附上問題的照片，我才能帶對零件。",
        },
        {
          title: "我回電給您",
          body: "當天回電，告訴您價格或大概範圍，以及我行程上最近的空檔。",
        },
        {
          title: "我到府施工",
          body: "準時到，先鋪好防塵布。若有任何變動，我會先跟您說再繼續。",
        },
        {
          title: "一起驗收",
          body: "我離開前您先檢查成果。垃圾和舊零件我會一併帶走。",
        },
      ],
    },
    form: {
      title: "工作單",
      name: "您的姓名",
      phone: "電話",
      email: "電子郵件",
      address: "地址",
      postalCode: "郵遞區號",
      service: "需要做什麼",
      choose: "選擇工作項目",
      list: "一串小工程",
      somethingElse: "其他",
      date: "方便的日期",
      window: {
        label: "時段",
        any: "任何時段",
        morning: "上午",
        afternoon: "下午",
      },
      details: "描述工作內容",
      smsConsent: "請傳簡訊給我確認日期，並在出發時通知我。",
      submit: "送出工作單",
      callback: `我當天回電。想更快？請撥 ${phone}。`,
      notification: {
        subject: `新的工作單 – ${name} 網站`,
        from: `${name} 網站`,
      },
    },
    footer: {
      keep: "這一聯請保留。",
      work: "服務項目",
      area: "服務地區",
      credentials: "證照",
      allAreas: "所有地區",
      rights: "版權所有。",
      privacy: "隱私權",
      sitemap: "網站地圖",
    },
  };
}
