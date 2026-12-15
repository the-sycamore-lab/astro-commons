import type { GroupPack } from "./group-pack";

/**
 * Traditional Chinese wording for what a group with several sites adds: the calls to
 * action, industries, locations, sales offices, history and equipment. Spread into the
 * locale's pack in ./zh-hant.ts.
 */
export function zhHantGroupText(): GroupPack {
  return {
    cta: {
      salesDesk: {
        title: "聯絡您所在地區的業務辦事處",
        intro:
          "每個地區都有自己的業務團隊，使用當地時區與語言。告訴他們零件與數量，他們就會報價。",
      },
      correspondence: {
        title: "來信或來電",
        writeTitle: "來信給我們",
        writeBody: "請提供料號、數量與交貨國家。報價會在兩個工作天內回覆。",
        callTitle: "來電洽詢",
        callBody: "適用於進行中的專案、交貨日期，或圖面相關問題。",
      },
    },
    industries: {
      title: "我們服務的產業",
      intro: "我們的零件所應用的市場，以及我們為各產業生產的產品。",
      seeAll: "全部產業",
      more: "{industry}：產品與案例",
      products: "此產業的產品",
      works: "案例",
    },
    locations: {
      title: "廠房與辦事處",
      intro: "我們製造、存放與銷售之處，包括各據點的內容與位置。",
      seeAll: "全部據點",
      site: "據點",
      role: "功能",
      address: "地址",
      headcount: "人員",
      certificates: "證書",
      coordinates: "座標",
      map: "{name} 地圖位置",
      position: "{latitude}，{longitude}",
    },
    sales: {
      title: "業務辦事處",
      intro: "請先聯絡您所在地區的團隊：價格、庫存與交貨日期由他們掌握。",
      phone: "電話",
      email: "電子郵件",
    },
    timeline: {
      title: "公司沿革",
      intro: "",
    },
    equipment: {
      title: "生產線與機台",
      intro: "我們廠房內運作的設備。",
    },
  };
}
