import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Traditional Chinese wording (Taiwan usage), for the company in the given
 * locale, addressing the visitor as 您. Written in the studio's voice (我們).
 */
export async function zhHant(locale: string): Promise<LocalePack> {
  const { name, city, email, duration } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "服務項目",
        useCases: "應用案例",
        guides: "實用指南",
        about: "關於我們",
        faq: "常見問題",
        contact: "聯絡我們",
        book: "預約通話",
        home: "首頁",
        works: "作品",
        blog: "部落格",
      },
      main: "主選單",
      footer: "頁尾",
      breadcrumb: "導覽路徑",
      language: "語言",
    },
    skipToContent: "跳至主要內容",
    menu: "選單",
    logoHome: `${name} 首頁`,
    startProject: "開始合作",
    bookCall: "預約通話",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    readMore: "閱讀更多",
    photoPlaceholder: "截圖：",
    stars: "{score} 顆星（滿分 5 顆星）",
    hero: {
      title: "幫助小型企業成長的網站與工具。",
      intro: city
        ? `${name} 是 ${city} 的一間小型工作室。我們設計網站、架設網路商店與線上預約，也幫您讓更多人找到您。說話直白，價格公道。`
        : `${name} 是一間小型工作室。我們設計網站、架設網路商店與線上預約，也幫您讓更多人找到您。說話直白，價格公道。`,
      servicesLabel: "我們的服務",
    },
    services: {
      title: "我們的服務",
      intro:
        "項目不多，但每一項都做到好。每個專案都從了解您的生意開始，而不是從套用版型開始。",
      seeAll: "所有服務",
      price: "費用",
      timeline: "時程",
      detail: {
        deliverables: "您會得到",
        related: "其他服務",
        askTitle: "這是您需要的嗎？",
        askBody:
          "跟我們簡單聊聊您的生意，我們會老實告訴您，這是不是最適合的起點。",
      },
    },
    useCases: {
      title: "為像您這樣的店家而打造",
      intro:
        "這些問題我們已經解決過很多次，所以您不必花錢讓我們在您的專案上邊做邊學。",
      seeAll: "所有應用案例",
      detail: {
        features: "我們會幫您建置",
        service: "所屬服務",
        askTitle: "聽起來像您的店嗎？",
        askBody:
          "預約一次通話，跟我們說說您現在怎麼運作。我們會幫您勾勒出哪些地方可以更簡單。",
      },
    },
    guides: {
      title: "給客戶的實用指南",
      intro:
        "每位老闆遲早都要在網路上處理的事，我們整理成淺白的步驟說明。不論您是否與我們合作，都可以免費使用。",
      seeAll: "所有指南",
      updated: "更新於",
      detail: {
        more: "更多指南",
        askTitle: "想交給我們處理嗎？",
        askBody: "這是我們為客戶提供的「{service}」服務內容之一。",
        askBodyNoService: "我們每週都在幫客戶處理這件事。告訴我們您需要什麼。",
      },
    },
    works: {
      title: "精選作品",
      intro:
        "我們最近為在地店家完成的幾個專案：他們需要什麼、我們做了什麼，以及最後的成果。",
      seeAll: "所有專案",
      readStory: "閱讀專案經過",
      serviceTitle: "類似的專案",
      play: "播放影片",
    },
    blog: {
      title: "工作室手記",
      intro:
        "我們正在做什麼、學到了什麼，偶爾也談談自己的看法，都由實際動手的人來寫。",
      seeAll: "所有文章",
      readMore: "閱讀全文",
      by: "作者：{author}",
      more: "更多工作室手記",
    },
    process: {
      title: "我們的合作方式",
      intro: "步驟清楚、價格固定，而且隨時都有一位固定窗口找得到人。",
      steps: [
        {
          title: "聊聊",
          body: "簡短通話，聊聊您的生意、您的顧客，以及哪些地方不順。",
        },
        {
          title: "規劃",
          body: "一份書面提案，寫清楚範圍、價格與時程。之後不會有意外。",
        },
        {
          title: "製作",
          body: "我們公開透明地設計與製作，每週都有可以實際點擊操作的預覽版本。",
        },
        {
          title: "上線與支援",
          body: "我們一起上線，教您如何操作，上線後也隨時待命。",
        },
      ],
    },
    principles: {
      title: "我們的理念",
      intro: "",
    },
    clients: {
      title: "合作客戶",
    },
    testimonials: {
      title: "客戶怎麼說",
    },
    credentials: {
      title: "客戶為什麼信任我們",
      reviewCount: "{count} 則評論",
      platformLink: "查看 {platform} 上的評論",
      experience: "經驗",
      years: "從業 {years} 年",
      certifications: "認證",
      affiliations: "所屬組織",
      insurance: "保險",
      bonded: "已投保履約保證",
      license: "執照",
      guarantees: "我們的承諾",
    },
    contactLinks: {
      title: "或直接聯絡我們",
      call: "打電話",
      text: "傳簡訊",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "寄電子郵件",
      whatsappMessage: `您好，${name}，我想聊聊一個專案。`,
    },
    cta: {
      band: {
        title: "心裡有想做的專案嗎？",
        intro:
          "告訴我們您現在的狀況，以及想達成的目標。我們會在一個工作天內回覆。",
      },
      split: {
        title: "兩種開始的方式",
        enquireTitle: "寫信給我們",
        enquireBody: "簡單寫幾句您的生意和需求就好。我們會在一個工作天內回覆。",
        bookTitle: "跟我們聊聊",
        bookBody: duration
          ? `選個時間，預約免費通話。大約 ${duration}，不需要事先準備。`
          : "選個時間，預約免費通話。不需要事先準備。",
      },
    },
    faq: {
      title: "常見問題",
      all: "所有問題",
    },
    contact: {
      formTitle: "跟我們說說您的專案",
      formIntro:
        "寫幾句就夠了。每則訊息都由我們親自閱讀，並在一個工作天內回覆。",
      emailTitle: "電子郵件",
      phoneTitle: "電話",
      studioTitle: "工作室",
      hoursTitle: "營業時間",
      bookTitle: "比較想用講的？",
      bookBody: duration
        ? `選一個您方便的時間，預約免費通話。大約 ${duration}。`
        : "選一個您方便的時間，預約免費通話。",
    },
    book: {
      expectTitle: "通話內容",
      expect: [
        {
          title: "真正的對話",
          body: "跟您通話的，是實際會負責您專案的人，而不是業務員。",
        },
        {
          title: "誠實的建議",
          body: "如果有更簡單或更便宜的做法更適合您，包括自己動手做，我們都會直說。",
        },
        {
          title: "清楚的下一步",
          body: "如果彼此合適，幾天內我們會寄上書面提案。",
        },
      ],
      duration: "時長",
      chooseBody:
        "我們的行事曆會在新分頁開啟。選任何一個空檔，您就會收到附有視訊連結的邀請。",
      choose: "選擇時間",
      schedulerTitle: `預約與 ${name} 通話`,
      noScheduler: `請寄信到 ${email}，告訴我們幾個您方便的時間，我們會寄邀請給您。`,
    },
    footer: {
      statement: "一起打造真正有用的東西吧。",
      studio: "工作室",
      pages: "頁面",
      guides: "指南",
      social: "其他平台",
      privacy: "隱私權政策",
    },
    form: {
      name: "您的姓名",
      email: "電子郵件",
      company: "公司或店名",
      website: "目前的網站（如果有）",
      service: "您需要什麼服務？",
      notSure: "還不確定",
      budget: "預算",
      timeline: "時程",
      message: "跟我們說說您的生意和這個專案",
      submit: "送出詢問",
      reply: "我們會在一個工作天內回覆。您的資料只會用來回覆您。",
      notification: {
        subject: `來自 ${name} 網站的新詢問`,
        from: `${name} 網站`,
      },
    },
  };
}
