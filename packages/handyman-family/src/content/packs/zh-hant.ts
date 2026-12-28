import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Traditional Chinese wording (Taiwan usage), for the company in the given
 * locale, addressing the visitor as 您.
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
  } = await getCompanyFacts(locale);
  const onSource = reviewSource ? `（${reviewSource}）` : "";
  return {
    nav: {
      links: {
        services: "我們修什麼",
        specials: "優惠",
        serviceAreas: "服務地區",
        reviews: "鄰居怎麼說",
        about: "我們一家人",
        faq: "常見問題",
        contact: "聯絡我們",
        home: "首頁",
        works: "做過的工程",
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
    callPhone: `撥打 ${phone}`,
    bookOnline: "線上預約到府",
    requestService: "預約到府服務",
    switchToDark: "切換為深色模式",
    switchToLight: "切換為淺色模式",
    photoPlaceholder: "照片：",
    starsLabel: "顆星（滿分 5 顆）",
    ratedValue: `評分 ${rating}${onSource}`,
    header: {
      hours: "營業時間：{days} {time}",
      answeredBy: "通常是 {name} 接電話。",
      call: "打電話給我們",
    },
    hero: {
      photo: {
        title: "我們是一家會修東西的人，很樂意幫您的忙。",
        caption: "由左至右：{names}",
        ratingWithCount: `${reviewCount} 位鄰居評分 ${rating}${onSource}`,
        photoAlt: `${name} 一家人在店門外的合照`,
        photoBrief: "全家人坐在門前台階上，穿著工作服，帶點笑聲",
      },
      letter: {
        title: `${name} 寫給您的一封信`,
        greeting: "親愛的鄰居：",
        body: [
          "我們是一家小小的家庭事業。您打電話來，是我們自己人接；到您家門口的，也是我們自己人。",
          "開工前先告訴您價錢，離開前把環境收拾乾淨；我們修過的東西若又出狀況，我們就再回來。",
          "謝謝您想到我們，我們很樂意幫忙。",
        ],
        signOff: "誠摯感謝，",
        photoAlt: `${name} 一家人`,
        photoBrief: "全家福快照，裁成正方形",
      },
    },
    credentials: {
      label: "執照與資格",
      since: founded ? `自 ${founded} 年起家庭經營` : "家庭經營",
      reviewCount: "{count} 則評論",
      bonded: "已擔保",
      promises: "我們的承諾",
    },
    family: {
      title: "認識我們一家人",
      intro: "我們人不多，您很快就會認識我們。這是接您電話、到您家門口的人。",
      portrait: "{name} 的照片",
      since: "{year} 年加入",
      askAbout: "聊天話題：{topic}",
    },
    story: {
      title: "我們是怎麼開始的",
      milestones: "一路走來",
    },
    community: {
      title: "不工作的時候",
      intro: city
        ? `${city} 一直待我們很好。下班後，您可以在這些地方遇到我們。`
        : "下班後，您可以在這些地方遇到我們。",
    },
    pricing: {
      title: "收費多少",
      intro:
        "沒有意外的費用，也不會硬推額外項目。以下是我們平常的價格，開工前一定先告訴您總價。",
    },
    promises: {
      title: "我們的承諾",
      intro:
        "每一件工作，不論是我們哪一位到府，都一樣。若有做不到的，請告訴我們。",
    },
    services: {
      title: "我們能幫上什麼忙",
      listTitle: "我們的所有服務",
      seeAll: "查看所有服務",
      priceFrom: "一般起價",
      freeEstimate: "免費估價",
      detail: {
        signs: "您可能會注意到",
        related: "常常一起處理",
        book: "詢問這項服務",
        priceNote: "開工前我們會先跟您確認價格。",
        photoBrief: "施工中",
      },
    },
    works: {
      title: "幫鄰居做過的工程",
      intro: "最近做過的幾件工程，附上當天拍的照片，還有我們到場時看到的情況。",
      seeAll: "查看所有工程",
      readStory: "看看經過",
      serviceTitle: "我們做過的類似工程",
      areaTitle: "我們在附近做過的工程",
      play: "播放影片",
    },
    blog: {
      title: "我們家的小建議",
      intro: "幫鄰居修房子這些年學到的東西，寫下來，希望對您也有用。",
      seeAll: "閱讀全部文章",
      readMore: "閱讀全文",
      by: "作者：{author}",
      more: "更多小建議",
    },
    reviews: {
      leave: "留下您的評論",
      notes: { title: "鄰居寫給我們的話" },
      quote: { title: "鄰居的暖心話" },
      summary: reviewCount
        ? `${reviewCount} 則評論，平均 ${rating} 顆星${onSource}。`
        : `平均 ${rating} 顆星${onSource}。`,
      readMore: "看更多鄰居的評論",
      readOn: reviewSource ? `到 ${reviewSource} 閱讀` : "線上閱讀",
    },
    cta: {
      card: {
        title: "家裡有東西不太對勁嗎？",
        body: "打個電話給我們，我們會找一個您方便的時間。",
        bodyWithName: "打個電話給我們，{name} 會幫您找一個方便的時間。",
      },
      band: {
        title: "我們就在附近。",
        body: "打電話來，接電話的就是我們家的人。",
      },
    },
    specials: {
      seeAll: "查看本月優惠",
      title: "鄰居優惠",
      intro: "打電話時請提一下優惠。每次到府限用一項。",
      expires: "有效期限至",
      claim: "來電使用優惠",
      promo: "{amount} {title}。",
    },
    areas: {
      title: city ? `${city} 一帶` : "服務地區",
      intro: "沒看到您住的地方？還是請打電話來。只要到得了，我們就會去。",
      mapTitle: `${name} 服務範圍地圖`,
      postalCodesCovered: "服務的郵遞區號：",
    },
    contact: {
      callOrText: "來電或傳簡訊",
      hours: "營業時間",
      visit: "歡迎來店",
      mapTitle: `前往 ${name} 的地圖`,
    },
    faq: {
      title: "大家常問的問題",
      all: "查看所有問題",
    },
    contactLinks: {
      call: "打電話",
      text: "傳簡訊給我們",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "寄電子郵件",
      whatsappMessage: "您好！我想詢問家裡的維修。",
    },
    footer: {
      thanks: years ? `謝謝您這 ${years} 年來的信任。` : "謝謝您的光臨。",
      aroundHere: "服務地區",
      allAreas: "所有地區",
      findUs: "找到我們",
      rights: "版權所有。",
      privacy: "隱私權政策",
      sitemap: "網站地圖",
    },
    form: {
      name: "您的姓名",
      phone: "電話",
      email: "電子郵件",
      address: "地址",
      postalCode: "郵遞區號",
      service: "需要我們幫什麼忙？",
      somethingElse: "其他",
      date: "您方便的日期",
      window: {
        label: "時段",
        any: "任何時間",
        morning: "上午（8–12 點）",
        afternoon: "下午（12–4 點）",
        evening: "傍晚（4–7 點）",
      },
      details: "告訴我們發生了什麼事",
      smsConsent: "請傳簡訊給我，確認到府時間並在出發時通知我。",
      callback: `我們會在營業時間內當天回電。若情況緊急，請撥打 ${phone}。`,
      notification: {
        subject: `${name} 網站的新預約到府請求`,
        from: `${name} 網站`,
      },
    },
  };
}
