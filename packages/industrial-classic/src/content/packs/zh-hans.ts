import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Simplified Chinese wording, for the company in the given locale. Written in
 * the manufacturer's voice (我们), addressing the visitor as 您.
 */
export async function zhHans(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        products: "产品",
        customers: "合作伙伴",
        blog: "新闻动态",
        about: "公司简介",
        faq: "常见问题",
        contact: "联系我们",
        enquiry: "报价咨询",
        home: "首页",
      },
      allProducts: "全部产品",
      hotItems: "热门产品",
      main: "主导航",
      footer: "页脚",
      breadcrumb: "面包屑导航",
      language: "语言",
    },
    skipToContent: "跳至主要内容",
    menu: "菜单",
    logoHome: `${name}首页`,
    enquire: "报价咨询",
    hotline: "客户服务热线",
    callPhone: "致电 {phone}",
    switchToDark: "切换至深色模式",
    switchToLight: "切换至浅色模式",
    photoPlaceholder: "图片：",
    hero: {
      title: "优质印刷，",
      highlight: city ? `${city}制造` : "自设厂房生产",
      intro: `${name}自设厂房，按需定制印刷。告诉我们尺寸、数量和颜色，我们为您报价、打样、印刷并送货。`,
      browse: "浏览产品",
    },
    products: {
      title: "承印产品",
      intro: "所有产品系列，一站完成。",
      seeAll: "查看全部产品",
      count: "{count} 款产品",
      countOne: "1 款产品",
      featured: {
        title: "热门产品",
        intro: "最受客户欢迎的产品。",
        seeAll: "全部产品",
      },
      category: {
        highlights: "服务范围",
        products: "产品",
        others: "其他类别",
      },
      detail: {
        sku: "型号",
        highlights: "产品特点",
        specs: "规格",
        minimumOrder: "起订量",
        leadTime: "生产周期",
        downloads: "下载",
        related: "同类产品",
        showImage: "第 {number} 张，共 {total} 张",
        openFull: "查看原图",
      },
      quote: {
        title: "索取报价",
        body: "详情请致电或发送电子邮件咨询。请提供以下资料，以便我们尽快报价：",
        include: ["产品尺寸", "数量", "印刷颜色", "后加工"],
        or: "您也可以通过报价表单发送资料。",
        action: "加入报价咨询",
      },
    },
    customers: {
      title: "合作伙伴",
      intro: "我们合作的部分品牌及机构，从国际品牌到本地老字号。",
      seeAll: "查看全部合作伙伴",
      otherGroup: "其他",
    },
    blog: {
      title: "工厂动态",
      intro: "来自生产车间的最新消息与实用心得。",
      seeAll: "全部文章",
      readMore: "阅读全文",
      by: "作者：{author}",
      more: "更多文章",
    },
    stats: {
      title: "公司概况",
    },
    strengths: {
      title: `为何选择${name}`,
      intro:
        "我们提供各类印前及印刷服务，自设厂房生产：出货快、品质高、价格实惠。",
    },
    equipment: {
      title: "设备齐全，品质把关",
      intro: "每一单生产所用的印刷机和设备。",
    },
    commitment: {
      title: "我们的承诺",
    },
    contactLinks: {
      title: "或直接联系我们",
      call: "致电",
      text: "短信",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "电子邮件",
      whatsappMessage: `您好，${name}，我想咨询报价。`,
    },
    cta: {
      hotline: {
        title: "客户服务热线",
        titleWithoutPhone: "告诉我们您的需求",
        introWithoutPhone: "请发送尺寸、数量和颜色，我们会回复报价。",
        action: "联系我们",
      },
      band: {
        title: "准备好开印了吗？",
        intro: "告诉我们尺寸、数量和颜色，我们会回复报价。",
      },
    },
    faq: {
      title: "常见问题",
      intro: "订购常见问题解答。如有其他疑问，欢迎致电客户服务热线。",
      all: "全部问题",
    },
    enquiry: {
      detailsTitle: "您的资料",
      jobTitle: "印刷要求",
      asideTitle: "想直接沟通？",
      asideBody: "欢迎致电客户服务热线，或直接通过电子邮件发送设计稿和要求。",
    },
    contact: {
      addressTitle: "地址",
      phoneTitle: "电话",
      faxTitle: "传真",
      emailTitle: "电子邮件",
      quoteEmailTitle: "报价咨询",
      hoursTitle: "营业时间",
      mapTitle: `${name}位置地图`,
      openMap: "在 Google 地图中打开",
      formTitle: "给我们留言",
    },
    footer: {
      products: "产品",
      company: "公司",
      contact: "联系方式",
      social: "关注我们",
      privacy: "隐私政策",
      rights: "版权所有。",
    },
    form: {
      name: "联系人",
      company: "公司名称",
      email: "电子邮件",
      phone: "电话",
      product: "产品",
      material: "材料",
      colors: "颜色",
      size: "尺寸",
      quantity: "数量",
      message: "留言",
      submit: "发送",
      reply: "我们会在一个工作日内回复。您的资料仅用于回复您的咨询。",
      notification: {
        subject: `${name}网站的新报价咨询`,
        from: `${name}网站`,
      },
    },
  };
}
