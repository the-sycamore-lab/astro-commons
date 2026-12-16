import type { GroupPack } from "./group-pack";

/**
 * Simplified Chinese wording for what a group with several sites adds: the calls to
 * action, industries, locations, sales offices, history and equipment. Spread into the
 * locale's pack in ./zh-hans.ts.
 */
export function zhHansGroupText(): GroupPack {
  return {
    cta: {
      salesDesk: {
        title: "联系您所在地区的销售办事处",
        intro:
          "每个地区都有自己的销售团队，使用当地时区和语言。告诉他们零件和数量，他们就会报价。",
      },
      correspondence: {
        title: "来信或来电",
        writeTitle: "给我们写信",
        writeBody: "请提供型号、数量和交货国家。报价会在两个工作日内回复。",
        callTitle: "给我们打电话",
        callBody: "适用于进行中的项目、交货日期，或图纸相关问题。",
      },
    },
    industries: {
      title: "我们服务的行业",
      intro: "我们的零件所应用的市场，以及我们为各行业生产的产品。",
      seeAll: "全部行业",
      more: "{industry}：产品与案例",
      products: "此行业的产品",
      works: "案例",
    },
    locations: {
      title: "工厂与办事处",
      intro: "我们制造、存储和销售的地点，包括各地点的内容和位置。",
      seeAll: "全部地点",
      site: "地点",
      role: "职能",
      address: "地址",
      headcount: "人员",
      certificates: "证书",
      coordinates: "坐标",
      map: "{name} 地图位置",
      position: "{latitude}，{longitude}",
    },
    sales: {
      title: "销售办事处",
      intro: "请先联系您所在地区的团队：价格、库存和交货日期由他们掌握。",
      phone: "电话",
      email: "邮箱",
    },
    timeline: {
      title: "公司历程",
      intro: "",
    },
    equipment: {
      title: "生产线与设备",
      intro: "我们工厂里运转的设备。",
    },
  };
}
