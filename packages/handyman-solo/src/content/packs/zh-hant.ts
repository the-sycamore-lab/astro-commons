import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Traditional Chinese wording (Taiwan usage), for the company in the given
 * locale, addressing the visitor as 您. Written in the owner's first person.
 */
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
    ownerName,
    firstName,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "服務項目",
        specials: "優惠",
        serviceAreas: "服務地區",
        reviews: "評價",
        about: "關於我",
        faq: "常見問題",
        contact: "聯絡我",
        home: "首頁",
        works: "做過的工作",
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
    textMe: "傳簡訊給我",
    textPhone: `傳簡訊至 ${phone}`,
    callPhone: `撥打 ${phone}`,
    callShort: "打電話",
    textOrCall: "簡訊或電話",
    bookOnline: "預約時間",
    requestService: "送出需求",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    starsLabel: "顆星（滿分 5 顆）",
    availability: {
      updated: "更新於",
    },
    hero: {
      title: `您好，我是 ${firstName}。`,
      titleNoOwner: `您好，這裡是 ${name}。`,
      intro: city
        ? `我在 ${city} 一帶幫人修房子，而且一個人做，所以回您簡訊的人，就是上門幫您修好的人。`
        : "我一個人做，所以回您簡訊的人，就是上門幫您修好的人。",
      orCall: `或撥打 ${phone}`,
      signoff: "再聯絡，",
      photoAlt: ownerName ? `${ownerName} 的照片` : `${name} 的照片`,
      photoBrief: "戶外半身照，自然光",
    },
    owner: {
      title: "關於我",
      credentials: "執照與訓練",
    },
    credentials: {
      title: "有執照、有保險，每件工作都由我親自來做",
      intro:
        "不轉包，也不會派您沒見過的人來。我上門之前，您可以先查證這些資料。",
      bonded: "已投保履約保證",
      ratingCount: "{platform} 上 {count} 則評價",
      ratingOn: "來自 {platform}",
      years: years ? `${founded} 年開業，已經 ${years} 年` : "",
      memberOf: "所屬協會",
      promises: "每份工作的承諾",
    },
    promises: {
      title: "每件工作，我都這樣承諾",
      intro: "如果有哪一項沒做到，請告訴我，我一定處理好。",
    },
    process: {
      title: "流程",
      steps: [
        {
          title: "您傳簡訊給我",
          body: "告訴我發生了什麼事。附上照片或短片會很有幫助。",
        },
        {
          title: "我回覆大概的價格",
          body: "通常幾個小時內回覆，也會告訴您我最快哪一天能過去。",
        },
        {
          title: "我到現場，給您確定的價格",
          body: "開工前以書面報價。您同意之後，價格就不會再變。",
        },
        {
          title: "修好並清理乾淨",
          body: "最後讓您看看我做了什麼，再用簡訊傳帳單給您。",
        },
      ],
    },
    services: {
      title: "我做哪些工作，通常多少錢",
      seeAll: "所有服務與價格",
      usually: "通常",
      priceOnSite: "現場報價",
      note: "以上是一般的價格範圍，不是正式報價。開工前我會給您確定的價格，而且不會變。",
      detail: {
        price: "一般價格",
        signs: "什麼時候該找我",
        related: "我也做這些",
        textAbout: "傳簡訊問我這項服務",
        textAboutBody:
          "拍張問題的照片傳給我，我會告訴您我能不能修，以及大概要多少錢。",
        photoBrief: "施工中",
      },
    },
    works: {
      title: "我最近做的工作",
      intro: "最近幾份工作的筆記，收工後寫下的，有記得拍照的就附上照片。",
      seeAll: "看我寫下的所有工作",
      readStory: "看我的筆記",
      serviceTitle: "我做過的類似工作",
      areaTitle: "我在附近做過的工作",
      play: "播放影片",
    },
    blog: {
      title: "我的筆記本",
      intro: "工作時我常跟客戶講的那些事，寫下來，讓你在需要找我之前就能用上。",
      seeAll: "看我寫的所有文章",
      readMore: "讀完全文",
      by: "作者：{author}",
      more: "筆記本裡的其他文章",
    },
    reviews: {
      title: "客戶怎麼說",
      listTitle: "目前為止的所有評價",
      summary: rating
        ? [
            reviewSource && `在 ${reviewSource} 上`,
            reviewCount && `共 ${reviewCount} 則評價`,
            `平均 ${rating} 分（滿分 5 分）`,
          ]
            .filter(Boolean)
            .join("，") + "。"
        : "",
      leave: "幫我留個評價",
      readMore: "看更多評價",
    },
    cta: {
      textCard: {
        title: "要找我，傳簡訊最快。",
        intro:
          "電話響的時候，我通常正躺在水槽底下。簡訊我可以在兩件工作之間回，大多一兩個小時內就會回覆。",
        example: firstName
          ? `${firstName} 您好，我們廚房的水槽排水很慢，附上照片。請問這週有機會來看看嗎？`
          : "您好，我們廚房的水槽排水很慢，附上照片。請問這週有機會來看看嗎？",
        exampleLabel: "第一則簡訊可以這樣寫",
        titleNoText: "要找我，打電話最快。",
        introNoText: "如果我正在施工，會回電給您，通常一兩個小時內。",
      },
      plain: {
        title: "家裡有東西不太對勁嗎？",
        intro: "跟我說說看，我今天就會回覆您。",
        textOrCall: "簡訊或電話",
        call: "打電話",
      },
    },
    specials: {
      title: "小小優惠",
      intro: "傳簡訊時提一下就好。每次到府限用一項。",
      expires: "有效期限至",
    },
    areas: {
      title: "服務地區",
      intro: city
        ? `我只在 ${city} 附近接案，所以您不用負擔我的車程時間。`
        : "我只在住家附近接案，所以您不用負擔我的車程時間。",
      mapTitle: `${name} 服務範圍地圖`,
      postalCodesCovered: "郵遞區號：",
    },
    contact: {
      textTitle: "簡訊",
      textBody:
        "幾乎什麼事都適合用簡訊。方便的話附上照片，我會在兩件工作之間回覆。",
      callTitle: "電話",
      callBody: "如果我沒接，代表我正在客戶家裡。請留言，我會回電給您。",
      emailTitle: "電子郵件",
      emailBody: "文件、帳單和不急的事情，請寄電子郵件。",
      hours: "工作時間",
      base: "我在哪裡",
      mapTitle: `${name} 位置地圖`,
      formTitle: "比較想用寫的？",
      formIntro: "填好這張表，我會用簡訊或電話回覆您。",
      messageTitle: "訊息",
      messageBody: "如果您比較習慣用通訊軟體，我在工作空檔也會回覆。",
    },
    contactLinks: {
      call: "打電話",
      text: "傳簡訊",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "電子郵件",
      whatsappMessage: firstName
        ? `${firstName}您好，我在您的網站上看到您，想請教一下。`
        : "您好，我在您的網站上看到您，想請教一下。",
    },
    faq: {
      title: "幾個老實的回答",
      all: "所有問題",
    },
    footer: {
      signoff: "謝謝您看到這裡。",
      signoffBody:
        "如果有東西漏水、滴水，或就是怪怪的，傳簡訊給我。早點知道比較好。",
      reach: "聯絡方式",
      hours: "營業時間",
      pages: "頁面",
      privacy: "隱私權",
    },
    form: {
      name: "您的姓名",
      phone: "電話",
      email: "電子郵件",
      address: "地址",
      postalCode: "郵遞區號",
      service: "您需要什麼服務？",
      somethingElse: "其他",
      details: "發生了什麼事？",
      textBack: "請用簡訊回覆我，不要打電話",
      submit: "送出",
      callback: `工作日我會在幾個小時內回覆。如果水已經從天花板滲下來，請撥打 ${phone}。`,
      notification: {
        subject: `${name} 網站的新需求`,
        from: `${name} 網站`,
      },
    },
  };
}
