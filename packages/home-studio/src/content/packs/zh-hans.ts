import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Simplified Chinese wording (Mainland usage), for the company in the given
 * locale, addressing the visitor as 您. Written in the studio's voice (我们).
 */
export async function zhHans(locale: string): Promise<LocalePack> {
  const { name, city, email, duration } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "服务",
        useCases: "应用场景",
        guides: "指南",
        about: "关于我们",
        faq: "常见问题",
        contact: "联系我们",
        book: "预约通话",
        home: "首页",
        works: "作品",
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
    startProject: "开始一个项目",
    bookCall: "预约通话",
    switchToDark: "切换到深色模式",
    switchToLight: "切换到浅色模式",
    readMore: "了解更多",
    photoPlaceholder: "截图：",
    stars: "{score} 星（满分 5 星）",
    hero: {
      title: "帮助小企业成长的网站和工具。",
      intro: city
        ? `${name} 是 ${city} 的一家小型工作室。我们设计网站，搭建网店和在线预约，帮助客户更容易找到您。说话通俗易懂，价格公道。`
        : `${name} 是一家小型工作室。我们设计网站，搭建网店和在线预约，帮助客户更容易找到您。说话通俗易懂，价格公道。`,
      servicesLabel: "我们做什么",
    },
    services: {
      title: "我们做什么",
      intro:
        "我们只做几件事，但每件都认真做好。每个项目都从聊您的生意开始，而不是从模板开始。",
      seeAll: "全部服务",
      price: "费用",
      timeline: "周期",
      detail: {
        deliverables: "您将获得",
        related: "其他服务",
        askTitle: "这是您需要的吗？",
        askBody:
          "简单介绍一下您的生意，我们会如实告诉您，这项服务是不是合适的起点。",
      },
    },
    useCases: {
      title: "为像您这样的企业打造",
      intro: "这些问题我们以前都解决过，所以您不用为我们在您的项目上“交学费”。",
      seeAll: "全部应用场景",
      detail: {
        features: "我们会帮您搭建",
        service: "所属服务",
        askTitle: "和您的生意很像？",
        askBody:
          "预约一次通话，跟我们讲讲您现在是怎么做的。我们会帮您勾勒出哪些地方可以更简单。",
      },
    },
    guides: {
      title: "写给客户的指南",
      intro:
        "每位老板迟早都要在网上处理的事情，我们写成了通俗易懂的分步说明。无论您是否与我们合作，都可以免费使用。",
      seeAll: "全部指南",
      updated: "更新于",
      detail: {
        more: "更多指南",
        askTitle: "想交给我们来做？",
        askBody: "这是我们为客户提供的{service}服务的一部分。",
        askBodyNoService: "我们每周都在为客户做这件事。告诉我们您需要什么。",
      },
    },
    works: {
      title: "精选作品",
      intro:
        "我们最近为本地商家完成的几个项目：他们需要什么、我们做了什么，以及最后的效果。",
      seeAll: "全部项目",
      readStory: "阅读项目详情",
      serviceTitle: "类似的项目",
      play: "播放视频",
    },
    blog: {
      title: "工作室手记",
      intro:
        "我们正在做什么、学到了什么，偶尔也说说自己的看法，都由动手做事的人来写。",
      seeAll: "全部文章",
      readMore: "阅读全文",
      by: "作者：{author}",
      more: "更多工作室手记",
    },
    process: {
      title: "我们的工作方式",
      intro: "步骤清楚，价格固定，始终有一位能联系上的负责人。",
      steps: [
        {
          title: "沟通",
          body: "简短通个电话，聊聊您的生意、您的客户，以及现在哪里不顺。",
        },
        {
          title: "方案",
          body: "一份书面方案，写清范围、价格和时间。之后不会有意外。",
        },
        {
          title: "制作",
          body: "设计和开发全程透明，每周都有可以点开试用的预览版本。",
        },
        {
          title: "上线与支持",
          body: "我们和您一起上线，教您如何日常维护，上线后也随时可以找到我们。",
        },
      ],
    },
    principles: {
      title: "我们的理念",
      intro: "",
    },
    clients: {
      title: "合作客户",
    },
    testimonials: {
      title: "客户评价",
    },
    credentials: {
      title: "客户为什么信任我们",
      reviewCount: "{count} 条评价",
      platformLink: "查看 {platform} 上的评价",
      experience: "经验",
      years: "从业 {years} 年",
      certifications: "认证",
      affiliations: "所属机构",
      insurance: "保险",
      bonded: "已投保履约保证",
      license: "执照",
      guarantees: "我们的承诺",
    },
    contactLinks: {
      title: "或直接联系我们",
      call: "打电话",
      text: "发短信",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "发邮件",
      whatsappMessage: `您好，${name}，我想聊聊一个项目。`,
    },
    cta: {
      band: {
        title: "有项目想法？",
        intro: "告诉我们您现在的情况和想达到的目标。我们会在一个工作日内回复。",
      },
      split: {
        title: "两种开始方式",
        enquireTitle: "给我们留言",
        enquireBody: "写几句话介绍您的生意和需求。我们会在一个工作日内回复。",
        bookTitle: "和我们聊聊",
        bookBody: duration
          ? `选一个时间，免费通话 ${duration}，不需要做任何准备。`
          : "选一个时间免费通话，不需要做任何准备。",
      },
    },
    faq: {
      title: "常见问题",
      all: "全部问题",
    },
    contact: {
      formTitle: "介绍一下您的项目",
      formIntro:
        "写几句话就够了。每条留言我们都会亲自阅读，并在一个工作日内回复。",
      emailTitle: "邮箱",
      phoneTitle: "电话",
      studioTitle: "工作室",
      hoursTitle: "营业时间",
      bookTitle: "更想直接聊？",
      bookBody: duration
        ? `在您方便的时间预约一次免费通话，时长 ${duration}。`
        : "在您方便的时间预约一次免费通话。",
    },
    book: {
      expectTitle: "通话内容",
      expect: [
        {
          title: "真正的交流",
          body: "和您通话的是会实际参与您项目的人，而不是销售。",
        },
        {
          title: "实话实说",
          body: "如果有更简单或更便宜的选择更适合您，包括您自己动手，我们都会直说。",
        },
        {
          title: "清楚的下一步",
          body: "如果合适，几天之内您会收到一份书面方案。",
        },
      ],
      duration: "时长",
      chooseBody:
        "我们的日历会在新标签页中打开。选任意一个空闲时段，您就会收到附有视频链接的邀请。",
      choose: "选择时间",
      schedulerTitle: `预约与 ${name} 通话`,
      noScheduler: `请发邮件至 ${email}，写几个您方便的时间，我们会给您发送邀请。`,
    },
    footer: {
      statement: "一起做点有用的东西。",
      studio: "工作室",
      pages: "页面",
      guides: "指南",
      social: "关注我们",
      privacy: "隐私",
    },
    form: {
      name: "您的姓名",
      email: "邮箱",
      company: "企业名称",
      website: "现有网站（如有）",
      service: "您需要什么服务？",
      notSure: "还不确定",
      budget: "预算",
      timeline: "时间安排",
      message: "介绍一下您的生意和项目",
      submit: "发送咨询",
      reply: "我们会在一个工作日内回复。您的信息只用于回复您。",
      notification: {
        subject: `来自 ${name} 网站的新咨询`,
        from: `${name} 网站`,
      },
    },
  };
}
