import type { Locale } from "@/data/hyper";
import type { ProductSlug } from "@/data/products";

type Overview = { eyebrow: string; title: string; body: string; cta: string };
type Item = { title: string; body: string };
type ProductCardCopy = { category: string; body: string; cta: string; metrics: [string, string, string] };

export const productPortfolioNames: Record<ProductSlug, string> = {
  "force-01": "FORCE01",
  "force-05": "FORCE05",
  "force-06": "FORCE06"
};

type HomeCopy = {
  seo: { title: string; description: string };
  hero: { title: string; body: string; primary: string; secondary: string };
  products: Omit<Overview, "cta"> & {
    modelButton: string;
    galleryButton: string;
    items: Record<ProductSlug, ProductCardCopy>;
  };
  applications: Overview & { items: Item[] };
  technology: Overview & { items: Item[]; note: string; imageAlt: string; solutions: string };
  value: Omit<Overview, "cta"> & { items: (Item & { label: string })[] };
  field: Overview & { name: string; description: string; outcome: string; imageAlt: string };
  philosophy: { eyebrow: string; title: string; pillars: { word: string; label: string; verbs: string }[]; lines: string[]; body: string; mission: Item; vision: Item; missionLabel: string; visionLabel: string };
  cooperation: Overview & { items: Item[]; secondary: string };
};

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    seo: { title: "Hyper AIForce | Robotic Platforms for Real-World Operations", description: "Explore FORCEO1, FORCEO5 and FORCEO6 robotic platforms for remote observation, inspection and operations. Discover applications, technology and deployment partnerships with Hyper AIForce." },
    hero: { title: "Extend Your Reach.\nStay in Control.", body: "Robotic platforms for ultra-range teleoperation — operating robots across distant sites beyond visual line of sight (BVLOS), subject to network coverage and deployment configuration.", primary: "Explore Our Robots", secondary: "Contact Sales" },
    products: {
      eyebrow: "OUR PRODUCTS",
      title: "Engineering Intelligence for the Physical World",
      body: "A new generation of intelligent robots, designed to extend human capabilities in remote observation, inspection and on-site operations.",
      modelButton: "View 3D Model",
      galleryButton: "View Gallery",
      items: {
        "force-01": {
          category: "QUADRUPED ROBOT", cta: "Explore FORCE01",
          body: "A versatile quadruped robot designed for remote observation, inspection and on-site operations in challenging environments.",
          metrics: ["Surrounding Views", "Video Encoding, up to 60 fps", "Remote Connectivity"]
        },
        "force-05": {
          category: "SPHERICAL ROBOT", cta: "Explore FORCE05",
          body: "A rugged spherical robot designed for remote reconnaissance and tactical confrontation in demanding environments.",
          metrics: ["Ingress Protection", "Patrol Operating Time", "Payload Capacity"]
        },
        "force-06": {
          category: "UNMANNED GROUND VEHICLE (UGV)", cta: "Explore FORCE06",
          body: "An off-road unmanned ground vehicle designed to transport equipment across rough terrain and provide power for on-site operations.",
          metrics: ["Maximum Payload", "Maximum Grade at Full Load", "External Power Output"]
        }
      }
    },
    applications: {
      eyebrow: "APPLICATIONS", title: "Robotic Security Solutions", body: "HAIF enables teams to monitor sites, investigate incidents, assess potential threats, and support security response regardless of distance.", cta: "Explore Applications",
      items: [
        { title: "Public Safety & Emergency Response", body: "Supporting remote observation and situational awareness in hazardous or uncertain environments." },
        { title: "Industrial Sites", body: "For nighttime patrols across large sites, let the robot patrol on the scene while operators remain at a safe distance." },
        { title: "Logistics & Warehousing", body: "Supporting inspection and site monitoring across warehouses and logistics facilities." },
        { title: "Property & Facility Security", body: "Extending observation and security operations across commercial properties and managed facilities." }
      ]
    },
    technology: {
      eyebrow: "TECHNOLOGY", title: "Robots, Payloads and Software", body: "Find the right combination of robots, payloads and software for your site and security needs.", cta: "Explore Technology", solutions: "Explore Solutions",
      imageAlt: "Existing RSP platform interface showing a site map and perception view", note: "Capabilities, software and payloads depend on the selected system and project configuration. Remote operation, assisted functions and autonomous modes are distinct and must be confirmed for the deployment.",
      items: [
        { title: "Robotic Platforms", body: "Mobility and modular hardware designed for real-world operations." },
        { title: "Remote Connectivity", body: "Network connectivity links operators with robots across distant sites for BVLOS operation, subject to coverage and configuration." },
        { title: "Intelligent Systems", body: "Perception, operational software, and mission management capabilities that support effective deployment." }
      ]
    },
    value: {
      eyebrow: "WHY HYPER AIFORCE", title: "Remote Site Monitoring", body: "Live video enables remote assessment of suspicious areas.",
      items: [
        { label: "Safety", title: "Reduced Personnel Exposure.", body: "Support remote assessment before personnel enter hazardous or uncertain environments." },
        { label: "Presence", title: "Remote Site Visibility.", body: "Connect operators with site observations and ultra-range teleoperation functions." },
        { label: "Efficiency", title: "Coordinated Site Operations.", body: "Reduce repetitive site visits and support structured inspection workflows." }
      ]
    },
    field: {
      eyebrow: "PROVEN IN THE FIELD", title: "Proven in Practice.", body: "Real-world deployment. Operational insight.", name: "GLP Logistics Park Robotic Inspection", description: "At GLP Logistics Park, the site team uses RSP to schedule inspections and verify anomalies remotely.", outcome: "The project brings remote site visibility, inspection records and coordinated task management into one operating workflow.", cta: "View Case Study", imageAlt: "Robot at the Global Logistic Properties logistics park, a still from the existing site deployment video"
    },
    philosophy: {
      eyebrow: "OUR PHILOSOPHY", title: "Our Philosophy", pillars: [
        { word: "AI.", label: "The Mind.", verbs: "Perceive. Understand. Decide." },
        { word: "Force.", label: "The Action.", verbs: "Move. Reach. Act." },
        { word: "You.", label: "The Purpose.", verbs: "Empower. Protect. Control." }
      ],
      lines: ["Intelligence that understands.", "Force that acts.", "Technology that stands with you."],
      body: "At Hyper AIForce, intelligence is not the destination. It is the beginning of action. We believe technology finds its true purpose when it empowers people.",
      missionLabel: "OUR MISSION", mission: { title: "Extending Human Capabilities.", body: "Through intelligent robotics, we extend the reach of human perception and action." },
      visionLabel: "OUR VISION", vision: { title: "A World Without Boundaries.", body: "A future where distance and danger no longer define the limits of human capability." }
    },
    cooperation: {
      eyebrow: "WORK WITH US", title: "Deployment.\nIntegration. Partnership.", body: "Discuss robotic platform requirements, system integration and project delivery with Hyper AIForce.", cta: "Discuss Your Project", secondary: "Contact Us",
      items: [
        { title: "Direct Purchase", body: "Robotic platforms and supporting systems for long-term operations." },
        { title: "Integration & Partnership", body: "Collaboration opportunities for integrators, distributors, and technology partners." },
        { title: "RaaS — Robotics as a Service", body: "Flexible robotic deployment through service-oriented models." }
      ]
    }
  },
  "zh-cn": {
    seo: { title: "超流智能 | 面向真实作业的机器人平台", description: "探索 FORCEO1、FORCEO5 与 FORCEO6 机器人平台，了解远程观察、巡检与作业的应用场景、技术体系及部署合作方式。" },
    hero: { title: "延伸你的触达，\n掌握每一次行动。", body: "面向复杂环境的机器人平台，支持超远距遥操（Ultra-range Teleoperation），即通过网络跨场地、超出操作员直接视线范围操控机器人（BVLOS，Beyond Visual Line of Sight）。具体范围取决于通信覆盖与部署配置。", primary: "探索机器人产品", secondary: "联系销售" },
    products: {
      eyebrow: "我们的产品",
      title: "以工程创新，赋能物理世界",
      body: "新一代智能机器人，旨在拓展人类在远程观察、巡检及现场作业中的能力边界。",
      modelButton: "查看 3D 模型",
      galleryButton: "查看产品图库",
      items: {
        "force-01": {
          category: "四足机器人", cta: "了解 FORCE01",
          body: "一款多用途四足机器人，专为复杂环境下的远程观察、巡检及现场作业而设计。",
          metrics: ["全景视野", "视频编码，最高支持 60 fps", "远程通信"]
        },
        "force-05": {
          category: "球形机器人", cta: "了解 FORCE05",
          body: "一款坚固耐用的球形机器人，专为复杂环境下的远程侦察与战术对抗任务而设计。",
          metrics: ["防护等级", "巡逻工作时间", "负载能力"]
        },
        "force-06": {
          category: "无人地面车辆（UGV）", cta: "了解 FORCE06",
          body: "一款面向复杂地形的无人地面车辆，可用于设备运输及现场作业供电。",
          metrics: ["最大载荷", "满载最大爬坡度", "对外供电功率"]
        }
      }
    },
    applications: { eyebrow: "应用场景", title: "多元场景，智能协作", body: "结合机器人移动能力、智能感知与远程协同技术，为不同作业环境提供灵活、高效的智能机器人解决方案。", cta: "探索应用场景", items: [
      { title: "公共安全与应急响应", body: "支持在危险或不确定环境中的远程观察与态势感知。" },
      { title: "工业园区", body: "可实现自主巡检、设备监测与异常核验，提升日常运营效率与精细化管理水平。" },
      { title: "物流与仓储", body: "支持仓库及物流设施的巡检与现场监测。" },
      { title: "物业与设施安防", body: "将观察与安防作业延伸至商业物业和受管理设施。" }
    ] },
    technology: { eyebrow: "技术体系", title: "智能协同，拓展作业边界", body: "整合机器人硬件、AI算法与运营管理平台，围绕设备接入、资产管理、任务调度、状态监测及数据分析，支持机器人规模化部署与集中化运营。", cta: "探索技术能力", solutions: "探索解决方案", imageAlt: "现有 RSP 平台界面，展示场地地图与感知视图", note: "具体能力、软件及载荷取决于所选系统和项目配置。远程操作、辅助功能与自主模式有所区别，部署前需按项目确认。", items: [
      { title: "机器人平台", body: "面向真实作业的移动能力与模块化硬件。" },
      { title: "远程连接", body: "通过网络连接异地操作人员与现场机器人，支持超视距（BVLOS）作业，具体范围取决于通信覆盖与配置。" },
      { title: "智能系统", body: "以感知、作业软件与任务管理能力支持有效部署。" }
    ] },
    value: { eyebrow: "为什么选择超流智能", title: "远程掌握现场情况", body: "帮助安防人员远程掌握现场情况、识别潜在风险并及时响应，提升安防效率，降低人员作业风险。", items: [
      { label: "安全", title: "降低人员暴露风险。", body: "通过机器人观察与探索，减少人员进入危险或不确定环境的需要。" },
      { label: "在场", title: "获取远程现场视野。", body: "通过超远距遥操，跨场地获取实时视野并操控机器人，延伸人的作业触达。" },
      { label: "效率", title: "优化现场作业流程。", body: "减少重复到访，让团队将更多精力投入更高价值的任务。" }
    ] },
    field: { eyebrow: "实践验证", title: "在实践中验证。", body: "实际部署，连接现场运营。", name: "GLP物流园机器人巡检", description: "在 GLP 物流园，HAiF 部署了 FORCE O1 四足机器人，按计划执行自主巡检。", outcome: "项目将远程现场观察、巡检记录与协同任务管理纳入统一的作业流程。", cta: "查看项目案例", imageAlt: "普洛斯物流园现场机器人，截取自现有部署视频" },
    philosophy: {
      eyebrow: "我们的理念", title: "我们的理念", pillars: [
        { word: "AI.", label: "思考之力。", verbs: "感知。理解。决策。" },
        { word: "Force.", label: "行动之力。", verbs: "移动。触达。行动。" },
        { word: "You.", label: "价值所在。", verbs: "赋能。保护。掌握。" }
      ], lines: ["理解现场的智能。", "付诸实践的力量。", "始终与你并肩的技术。"], body: "在超流智能，智能是行动的起点。我们相信，技术在赋能人的时候，才真正找到自身的意义。",
      missionLabel: "我们的使命", mission: { title: "延伸人类能力。", body: "通过智能机器人，延伸人的感知与行动范围。" },
      visionLabel: "我们的愿景", vision: { title: "一个没有边界的世界。", body: "让距离与危险，不再定义人类能力的边界。" }
    },
    cooperation: { eyebrow: "携手合作", title: "部署、集成\n与项目合作。", body: "围绕机器人选型、系统集成与项目交付，建立清晰的合作路径。", cta: "沟通项目需求", secondary: "联系我们", items: [
      { title: "直接采购", body: "为长期作业提供机器人平台与配套系统。" },
      { title: "集成与合作", body: "面向集成商、经销商及技术伙伴的合作机会。" },
      { title: "RaaS — 机器人即服务", body: "通过服务模式，灵活部署机器人。" }
    ] }
  },
  "zh-hk": {
    seo: { title: "超流智能 | 面向真實作業的機械人平台", description: "探索 FORCEO1、FORCEO5 與 FORCEO6 機械人平台，了解遠端觀察、巡檢與作業的應用場景、技術體系及部署合作方式。" },
    hero: { title: "延伸你的觸達，\n掌握每一次行動。", body: "面向複雜環境的機械人平台，支援超遠距遙操（Ultra-range Teleoperation），即透過網絡跨場地、超出操作員直接視線範圍操控機械人（BVLOS，Beyond Visual Line of Sight）。具體範圍取決於通訊覆蓋與部署配置。", primary: "探索機械人產品", secondary: "聯絡銷售" },
    products: {
      eyebrow: "我們的產品",
      title: "以創新工程，為物理世界注入智能",
      body: "新一代智能機械人，為人員拓展遙距觀察、巡查及現場作業的能力。",
      modelButton: "查看 3D 模型",
      galleryButton: "瀏覽產品圖片",
      items: {
        "force-01": {
          category: "四足機械人", cta: "了解 FORCE01",
          body: "多用途四足機械人，專為在複雜環境中進行遙距觀察、巡查及現場作業而設。",
          metrics: ["全方位視野", "影片編碼，最高支援 60 fps", "遙距通訊"]
        },
        "force-05": {
          category: "球形機械人", cta: "了解 FORCE05",
          body: "堅固耐用的球形機械人，專為在嚴苛環境中執行遙距偵察及戰術對抗任務而設。",
          metrics: ["防護等級", "巡邏運作時間", "載重能力"]
        },
        "force-06": {
          category: "無人地面車輛（UGV）", cta: "了解 FORCE06",
          body: "具越野能力的無人地面車輛，可在崎嶇地形上運送設備，並為現場作業供電。",
          metrics: ["最高載重", "滿載時的最大爬坡度", "對外供電功率"]
        }
      }
    },
    applications: { eyebrow: "應用場景", title: "多元場景，智能協作", body: "結合機器人移動能力、智能感知與遠程協同技術，為不同作業環境提供靈活、高效的智能機器人解決方案。", cta: "探索應用場景", items: [
      { title: "公共安全與應急響應", body: "支援在危險或不確定環境中的遠端觀察與態勢感知。" },
      { title: "工業園區", body: "可實現自主巡檢、設備監測與異常核驗，提升日常運營效率與精細化管理水平。" },
      { title: "物流與倉儲", body: "支援倉庫及物流設施的巡檢與現場監測。" },
      { title: "物業與設施安防", body: "將觀察與安防作業延伸至商業物業和受管理設施。" }
    ] },
    technology: { eyebrow: "技術體系", title: "智能協同，拓展作業邊界", body: "整合機器人硬件、AI算法與運營管理平台，圍繞設備接入、資產管理、任務調度、狀態監測及數據分析，支持機器人規模化部署與集中化運營。", cta: "探索技術能力", solutions: "探索解決方案", imageAlt: "現有 RSP 平台介面，展示場地地圖與感知視圖", note: "具體能力、軟件及載荷取決於所選系統和項目配置。遠端操作、輔助功能與自主模式有所區別，部署前需按項目確認。", items: [
      { title: "機械人平台", body: "面向真實作業的移動能力與模組化硬件。" },
      { title: "遠端連接", body: "透過網絡連接異地操作人員與現場機械人，支援超視距（BVLOS）作業，具體範圍取決於通訊覆蓋與配置。" },
      { title: "智能系統", body: "以感知、作業軟件與任務管理能力支援有效部署。" }
    ] },
    value: { eyebrow: "為甚麼選擇超流智能", title: "遠程掌握現場情況", body: "幫助安防人員遠程掌握現場情況、識別潛在風險並及時響應，提升安防效率，降低人員作業風險。", items: [
      { label: "安全", title: "降低人員暴露風險。", body: "透過機械人觀察與探索，減少人員進入危險或不確定環境的需要。" },
      { label: "在場", title: "取得遠程現場視野。", body: "透過超遠距遙操，跨場地取得即時視野並操控機械人，延伸人的作業觸達。" },
      { label: "效率", title: "優化現場作業流程。", body: "減少重複到訪，讓團隊將更多精力投入更高價值的任務。" }
    ] },
    field: { eyebrow: "實踐驗證", title: "在實踐中驗證。", body: "實際部署，連接現場營運。", name: "GLP物流園機器人巡檢", description: "在 GLP 物流園，HAiF 部署了 FORCE O1 四足機器人，按計劃執行自主巡檢。", outcome: "項目將遠端現場觀察、巡檢記錄與協同任務管理納入統一的作業流程。", cta: "查看項目案例", imageAlt: "普洛斯物流園現場機械人，截取自現有部署影片" },
    philosophy: {
      eyebrow: "我們的理念", title: "我們的理念", pillars: [
        { word: "AI.", label: "思考之力。", verbs: "感知。理解。決策。" },
        { word: "Force.", label: "行動之力。", verbs: "移動。觸達。行動。" },
        { word: "You.", label: "價值所在。", verbs: "賦能。保護。掌握。" }
      ], lines: ["理解現場的智能。", "付諸實踐的力量。", "始終與你並肩的技術。"], body: "在超流智能，智能是行動的起點。我們相信，技術在賦能人的時候，才真正找到自身的意義。",
      missionLabel: "我們的使命", mission: { title: "延伸人類能力。", body: "透過智能機械人，延伸人的感知與行動範圍。" },
      visionLabel: "我們的願景", vision: { title: "一個沒有邊界的世界。", body: "讓距離與危險，不再定義人類能力的邊界。" }
    },
    cooperation: { eyebrow: "攜手合作", title: "部署、整合\n與項目合作。", body: "圍繞機器人選型、系統整合與項目交付，建立清晰的合作路徑。", cta: "溝通項目需求", secondary: "聯絡我們", items: [
      { title: "直接採購", body: "為長期作業提供機械人平台與配套系統。" },
      { title: "整合與合作", body: "面向整合商、經銷商及技術夥伴的合作機會。" },
      { title: "RaaS — 機械人即服務", body: "透過服務模式，靈活部署機械人。" }
    ] }
  }
};
