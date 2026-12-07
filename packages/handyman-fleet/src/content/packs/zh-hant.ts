import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Traditional Chinese wording (Taiwan usage), addressing the visitor as 您. */
export async function zhHant(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    rating,
    reviewCount,
    reviewSource,
    membershipName,
    techsOnRoad,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "服務項目",
        specials: "優惠活動",
        serviceAreas: "服務地區",
        reviews: "顧客評價",
        about: "關於我們",
        faq: "常見問題",
        contact: "預約與聯絡",
        home: "首頁",
        works: "施工紀錄",
      },
      main: "主選單",
      footer: "頁尾",
      breadcrumb: "導覽路徑",
      language: "語言",
      serviceLines: "依服務類別",
      allServices: "所有服務",
    },
    skipToContent: "跳至主要內容",
    menu: "選單",
    logoHome: `${name} 首頁`,
    callPhone: `撥打 ${phone}`,
    bookOnline: "線上預約",
    bookVisit: "預約到府",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    starsLabel: "顆星（滿分 5 顆）",
    lines: {
      residential: "住宅",
      commercial: "商業",
    },
    status: {
      open247: "派工中心 24 小時服務",
      sameDay: "當日派工",
      onTheRoad: `${techsOnRoad} 位技師正在路上`,
    },
    stats: {
      label: "公司數據",
      techsOnRoad: "平日在外服務的技師",
      averageArrival: "當日叫修平均抵達時間",
      jobsThisYear: "今年完成的案件",
      technicians: "在職持證技師",
      rating: "平均評分",
      founded: "派工始於",
      license: "執照",
      insured: "保險",
    },
    credentials: {
      label: "資質",
      ratings: "評價網站評分",
      reviewCount: "{count} 則評價",
      bonded: "保證金",
      bondedYes: "已擔保",
      certifications: "認證",
      affiliations: "所屬協會",
      guarantees: "服務保證",
    },
    hero: {
      booking: {
        title: "選好到府時段，我們派持證技師過去。",
        formTitle: "預約到府",
      },
      board: {
        title: "完整的派工中心，附近就有一台工程車。",
      },
    },
    booking: {
      title: "預約到府",
      intro:
        "選一個時段，告訴我們出了什麼問題。派工中心會先來電確認時間與價格範圍，確認後才出車。",
      phoneTitle: "想直接和派工人員通話？",
      phoneBody: "接電話的是真人調度員，不是語音選單。",
      steps: {
        job: "工作內容",
        when: "時間",
        who: "地點與聯絡人",
      },
    },
    form: {
      line: "服務對象",
      name: "姓名",
      phone: "電話",
      email: "電子郵件",
      address: "地址",
      postalCode: "郵遞區號",
      service: "您需要什麼服務？",
      somethingElse: "其他",
      freeEstimate: "免費估價",
      date: "希望日期",
      window: {
        label: "到府時段",
        any: "最快的時段",
        morning: "上午 8–12 點",
        afternoon: "下午 12–4 點",
        evening: "傍晚 4–7 點",
      },
      details: "請說明狀況",
      smsConsent: "請用簡訊傳送確認通知和技師的抵達時間給我。",
      callback: `上班時間內，派工中心會在 15 分鐘內回電。緊急狀況請撥 ${phone}。`,
      submit: "送出預約",
      notification: {
        subject: `新的預約申請 – ${name} 網站`,
        from: `${name} 網站`,
      },
    },
    services: {
      title: "服務類別",
      seeAll: "查看所有服務",
      priceFrom: "起價",
      freeEstimate: "免費估價",
      linesLabel: "服務類別",
      detail: {
        signs: "需要這項服務的徵兆",
        related: "相關服務",
        available247: "24 小時派工",
        book: "預約這項服務",
        photoBrief: "施工中",
        priceStartingAt: "起價",
        offeredFor: "適用對象",
      },
    },
    works: {
      title: "近期施工紀錄",
      intro:
        "最近幾個月結案的案件：技師發現了什麼、怎麼處理，還有從工程車上拍的照片。",
      seeAll: "查看完整施工紀錄",
      readStory: "閱讀施工筆記",
      serviceTitle: "這項服務的施工紀錄",
      areaTitle: "這個地區的近期案件",
      play: "播放影片",
    },
    commercial: {
      accounts: "撥打商業服務專線",
      servicesTitle: "商業服務",
      sectorsTitle: "我們的服務客群",
    },
    reviews: {
      title: "近期案件的顧客評價",
      readMore: "閱讀更多評價",
      readOn: `到 ${reviewSource || "Google"} 閱讀`,
      leave: "留下您的評價",
      date: "，來自",
    },
    ratingAverage: `平均 ${rating} 分`,
    fromReviews: `共 ${reviewCount} 則評價`,
    reviewCount: `${reviewCount} 則評價`,
    onSource: `來自 ${reviewSource}`,
    process: {
      title: "從您來電到修好為止",
      steps: [
        {
          title: "您預約時段",
          body: "線上或電話皆可。派工中心會在 15 分鐘內確認時間。",
        },
        {
          title: "指派最近的工程車",
          body: "我們依位置與專長派工，技師到府時就帶齊所需零件。",
        },
        {
          title: "出發時傳簡訊通知您",
          body: "附上技師的姓名、照片和即時預估抵達時間。",
        },
        {
          title: "您同意一口價",
          body: "開工前提供書面方案。同一次到府就修好、測試並清理完畢。",
        },
      ],
    },
    membership: {
      join: `加入 ${membershipName}`,
      cancel: "隨時可以取消。",
      body: "每年一次檢查，出狀況時優先排入派工。",
      perk: "包含項目",
      member: "會員",
      standard: "一般",
      included: "包含",
      notIncluded: "不包含",
    },
    financing: {
      ask: "詢問分期付款",
      term: "期數",
      rate: "利率",
      note: "說明",
    },
    guarantees: {
      title: "我們的服務標準",
      intro:
        "不論派到哪位技師，每件案子都是同樣的標準。若有哪一項沒做到，請告訴我們，我們一定負責到底。",
    },
    areas: {
      title: city ? `${city}及周邊地區的服務範圍` : "我們的服務範圍",
      intro:
        "每天一早，工程車就分散在各區待命，所以大多數叫修一小時內就有人到。沒看到您所在的城鎮？請撥電話給派工中心。",
      mapTitle: `${name} 服務地區地圖`,
      postalCodesCovered: "服務的郵遞區號：",
      postalCodeCount: "個郵遞區號",
      homeBase: "總部所在地",
    },
    contact: {
      callOrText: "致電或傳簡訊給派工中心",
      sendText: "傳送簡訊",
      hours: "營業時間",
      office: "辦公室與倉庫",
      email: "電子郵件",
      mapTitle: `${name} 位置地圖`,
    },
    contactLinks: {
      call: "致電派工中心",
      text: "傳簡訊",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "寄電子郵件",
      whatsappMessage: `您好，${name}，我想預約到府服務。`,
    },
    faq: {
      title: "派工中心常被問到的問題",
      all: "所有問題",
    },
    team: {
      title: "派工中心的團隊",
      portrait: "肖像：",
      since: "加入於",
    },
    specials: {
      seeAll: "查看所有優惠",
      title: "目前優惠",
      intro: "來電或預約時請告知優惠內容。每次到府限用一項。",
      expires: "有效期限至",
      claim: "電話索取優惠",
    },
    footer: {
      office: "辦公室",
      allAreas: "所有地區",
      getInTouch: "派工中心",
      rights: "版權所有。",
      privacy: "隱私權政策",
      sitemap: "網站地圖",
    },
    cta: {
      dispatch: {
        title: "有緊急狀況？派工中心現在就能接聽。",
        readyTitle: "您準備好，我們就出發。",
        readyBody: "週一至週六，提供當日時段。",
      },
      lines: {
        residentialTitle: "住宅服務",
        residentialBody:
          "線上選好到府時段。我們以簡訊確認，並在技師抵達前傳送他的照片給您。",
        commercialTitle: "商業服務",
        commercialBody:
          "所有據點共用一個帳戶，非營業時間施工讓您照常營業，帳單清楚到會計人員一看就懂。",
      },
    },
  };
}
