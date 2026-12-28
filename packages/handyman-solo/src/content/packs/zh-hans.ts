import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Simplified Chinese wording (Mainland usage), for the company in the given
 * locale, addressing the visitor as 您. Written in the owner's first person.
 */
export async function zhHans(locale: string): Promise<LocalePack> {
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
        services: "服务项目",
        specials: "优惠",
        serviceAreas: "服务区域",
        reviews: "评价",
        about: "关于我",
        faq: "常见问题",
        contact: "联系我",
        home: "首页",
        works: "做过的活",
        blog: "博客",
      },
      main: "主导航",
      footer: "页脚",
      breadcrumb: "面包屑导航",
      language: "语言",
    },
    skipToContent: "跳到主要内容",
    menu: "菜单",
    logoHome: `${name} 首页`,
    textMe: "给我发短信",
    textPhone: `发短信到 ${phone}`,
    callPhone: `拨打 ${phone}`,
    callShort: "打电话",
    textOrCall: "短信或电话",
    bookOnline: "预约时间",
    requestService: "提交需求",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    photoPlaceholder: "照片：",
    starsLabel: "星（满分 5 星）",
    availability: {
      updated: "更新于",
    },
    hero: {
      title: `您好，我是 ${firstName}。`,
      titleNoOwner: `您好，这里是 ${name}。`,
      intro: city
        ? `我在 ${city} 一带上门维修，而且只有我一个人，所以回您短信的人，就是上门帮您修好的人。`
        : "只有我一个人干活，所以回您短信的人，就是上门帮您修好的人。",
      orCall: `或拨打 ${phone}`,
      signoff: "回头聊，",
      photoAlt: ownerName ? `${ownerName} 的照片` : `${name} 的照片`,
      photoBrief: "户外半身照，自然光",
    },
    owner: {
      title: "关于我",
      credentials: "执照与培训",
    },
    credentials: {
      title: "持证上岗，有保险，每个活都由我亲自来干",
      intro:
        "不转包，也不会派您没见过的人来。我上门之前，您可以先核实这些信息。",
      bonded: "已办理履约担保",
      ratingCount: "{platform} 上 {count} 条评价",
      ratingOn: "来自 {platform}",
      years: years ? `${founded} 年开业，已经 ${years} 年` : "",
      memberOf: "所属协会",
      promises: "每份工作的承诺",
    },
    promises: {
      title: "每个活，我都这样承诺",
      intro: "如果哪一条没做到，请告诉我，我一定处理好。",
    },
    process: {
      title: "流程",
      steps: [
        {
          title: "您给我发短信",
          body: "告诉我出了什么问题。附上照片或短视频会很有帮助。",
        },
        {
          title: "我回复一个大概的价格",
          body: "一般几个小时内回复，同时告诉您我最早哪天能过去。",
        },
        {
          title: "我上门，给您一个确定的价格",
          body: "开工前书面报价。您同意之后，价格就不会再变。",
        },
        {
          title: "修好并清理干净",
          body: "最后带您看看我做了什么，再用短信把账单发给您。",
        },
      ],
    },
    services: {
      title: "我做哪些活，一般多少钱",
      seeAll: "全部服务和价格",
      usually: "一般",
      priceOnSite: "上门报价",
      note: "以上是常见的价格区间，不是正式报价。开工前我会给您一个确定的价格，而且不会变。",
      detail: {
        price: "常见价格",
        signs: "什么时候该找我",
        related: "我还做这些",
        textAbout: "发短信问我这项服务",
        textAboutBody:
          "拍一张问题的照片发给我，我会告诉您我能不能修，以及大概要多少钱。",
        photoBrief: "施工中",
      },
    },
    works: {
      title: "我最近干的活",
      intro: "最近几份活的笔记，收工后写的，记得拍照的就附上照片。",
      seeAll: "看我记下的所有活",
      readStory: "看我的笔记",
      serviceTitle: "我做过的类似的活",
      areaTitle: "我在附近做过的活",
      play: "播放视频",
    },
    blog: {
      title: "我的笔记本",
      intro: "干活时我常跟客户讲的那些事，写下来，让你在需要找我之前就能用上。",
      seeAll: "看我写的全部文章",
      readMore: "读完全文",
      by: "作者：{author}",
      more: "笔记本里的其他文章",
    },
    reviews: {
      title: "客户怎么说",
      listTitle: "到目前为止的全部评价",
      summary: rating
        ? [
            reviewSource && `在 ${reviewSource} 上`,
            reviewCount && `共 ${reviewCount} 条评价`,
            `平均 ${rating} 分（满分 5 分）`,
          ]
            .filter(Boolean)
            .join("，") + "。"
        : "",
      leave: "给我留个评价",
      readMore: "查看更多评价",
    },
    cta: {
      textCard: {
        title: "想找我，发短信最快。",
        intro:
          "电话响的时候，我多半正趴在水槽底下。短信我可以在两个活之间回，大多一两个小时内就能回复。",
        example: firstName
          ? `${firstName} 您好，我们厨房的水槽下水很慢，附上照片。请问这周有空来看看吗？`
          : "您好，我们厨房的水槽下水很慢，附上照片。请问这周有空来看看吗？",
        exampleLabel: "第一条短信可以这样写",
        titleNoText: "想找我，打电话最快。",
        introNoText: "如果我正在干活，会给您回电话，一般一两个小时内。",
      },
      plain: {
        title: "家里有东西不太对劲？",
        intro: "跟我说说，我今天就给您回复。",
        textOrCall: "短信或电话",
        call: "打电话",
      },
    },
    specials: {
      title: "小小优惠",
      intro: "发短信时提一句就行。每次上门限用一项。",
      expires: "有效期至",
    },
    areas: {
      title: "服务区域",
      intro: city
        ? `我只在 ${city} 附近接活，所以您不用为我的路上时间买单。`
        : "我只在家附近接活，所以您不用为我的路上时间买单。",
      mapTitle: `${name} 服务范围地图`,
      postalCodesCovered: "邮政编码：",
    },
    contact: {
      textTitle: "短信",
      textBody:
        "几乎什么事都适合发短信。方便的话附上照片，我会在两个活之间回复。",
      callTitle: "电话",
      callBody: "如果我没接，说明我正在客户家里。请留言，我会给您回电话。",
      emailTitle: "电子邮件",
      emailBody: "文件、账单和不着急的事，请发电子邮件。",
      hours: "工作时间",
      base: "我在哪里",
      mapTitle: `${name} 位置地图`,
      formTitle: "更想写下来？",
      formIntro: "填好这张表，我会用短信或电话回复您。",
      messageTitle: "消息",
      messageBody: "如果您更习惯用聊天软件，我在工作间隙也会回复。",
    },
    contactLinks: {
      call: "打电话",
      text: "发短信",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "电子邮件",
      whatsappMessage: firstName
        ? `${firstName}您好，我在您的网站上看到您，想咨询一下。`
        : "您好，我在您的网站上看到您，想咨询一下。",
    },
    faq: {
      title: "几个实在的回答",
      all: "全部问题",
    },
    footer: {
      signoff: "谢谢您看到这里。",
      signoffBody:
        "如果有东西漏水、滴水，或者就是不对劲，给我发短信。早点知道更好。",
      reach: "联系方式",
      hours: "营业时间",
      pages: "页面",
      privacy: "隐私",
    },
    form: {
      name: "您的姓名",
      phone: "电话",
      email: "电子邮件",
      address: "地址",
      postalCode: "邮政编码",
      service: "您需要什么服务？",
      somethingElse: "其他",
      details: "出了什么问题？",
      textBack: "请用短信回复我，不要打电话",
      submit: "提交",
      callback: `工作日我会在几个小时内回复。如果水已经从天花板渗下来，请拨打 ${phone}。`,
      notification: {
        subject: `来自 ${name} 网站的新需求`,
        from: `${name} 网站`,
      },
    },
  };
}
