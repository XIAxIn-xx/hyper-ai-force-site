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
      eyebrow: "TECHNOLOGY", title: "How robots read the site", body: "Navigation and sensing work together to help operators spot changes along a patrol route.", cta: "Explore Technology", solutions: "Explore Solutions",
      imageAlt: "Existing RSP platform interface showing a site map and perception view", note: "Capabilities, software and payloads depend on the selected system and project configuration. Remote operation, assisted functions and autonomous modes are distinct and must be confirmed for the deployment.",
      items: [
        { title: "Terrain and navigation", body: "The robot maps its surroundings, identifies changes in surface conditions and adjusts its path around moving obstacles." },
        { title: "Visual recognition", body: "Computer vision detects people and objects. Behaviour analysis can flag unusual activity for an operator to review on live video." },
        { title: "Environmental sensing", body: "Thermal imaging helps locate hot spots. Gas and acoustic sensors can provide additional data when a visual check alone is inconclusive." }
      ]
    },
    value: {
      eyebrow: "WHY HYPER AIFORCE", title: "Remote inspection in practice", body: "The route, sensors and operator response depend on the site and the risks involved.",
      items: [
        { label: "Safety", title: "Inspect power lines and pipelines", body: "Along power corridors and oil or gas pipelines, robots follow preset routes and stream video so crews can check conditions before travelling to a site." },
        { label: "Presence", title: "Assess hazardous sites", body: "At a fire scene, operators can move a robot to an observation point and use live video and thermal readings to assess conditions from a safe distance." },
        { label: "Efficiency", title: "Coordinate a logistics park", body: "RSP connects robots, sensors and charging facilities. Teams manage maps and access rights, assign routes across the fleet and share inspection records with business systems." }
      ]
    },
    field: {
      eyebrow: "PROVEN IN THE FIELD", title: "Proven in Practice.", body: "Real-world deployment. Operational insight.", name: "GLP Logistics Park Robotic Inspection", description: "At GLP Logistics Park, the site team uses RSP to schedule inspections and verify anomalies remotely.", outcome: "Operators track each FORCE O1 along its route and compare live video with inspection records before sending staff to the site.", cta: "View Case Study", imageAlt: "Robot at the Global Logistic Properties logistics park, a still from the existing site deployment video"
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
      { title: "地形识别与自主导航", body: "机器人在巡检中定位并建立地图，识别坡道和路面变化，根据行人、车辆等动态障碍调整行进路线。" },
      { title: "视觉识别与异常预警", body: "算法识别画面中的人员和物品，结合行为分析提示异常。值守人员可调取现场画面，判断是否需要介入。" },
      { title: "多维环境感知", body: "热成像帮助定位异常温升。遇到仅凭画面难以判断的情况，可按任务接入气体或声学传感器，辅助核查现场。" }
    ] },
    value: { eyebrow: "为什么选择超流智能", title: "远程掌握现场情况", body: "帮助安防人员远程掌握现场情况、识别潜在风险并及时响应，提升安防效率，降低人员作业风险。", items: [
      { label: "安全", title: "电力与管线巡检", body: "在输电走廊、油气管线沿线设置巡检路线。机器人实时回传沿途画面，值班人员先核实异常位置，再安排现场人员前往。" },
      { label: "在场", title: "高风险现场探查", body: "在火警等复杂现场，操作员可从安全位置遥控机器人前往观察点，结合实时画面与热成像判断现场变化，为救援人员提供参考。" },
      { label: "效率", title: "园区与物流调度", body: "RSP 连接机器人、传感设备和充电设施。团队按权限管理地图及设备，向多台机器人分派路线，并将巡检记录接入企业业务系统。" }
    ] },
    field: { eyebrow: "实践验证", title: "在实践中验证。", body: "实际部署，连接现场运营。", name: "GLP物流园机器人巡检", description: "在 GLP 物流园，HAiF 部署了 FORCE O1 四足机器人，按计划执行自主巡检。", outcome: "园区团队通过 RSP 分配路线、跟踪进度，发现异常时远程查看现场画面，并调取巡检记录复核。", cta: "查看项目案例", imageAlt: "普洛斯物流园现场机器人，截取自现有部署视频" },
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
      { title: "地形識別與自主導航", body: "機器人在巡檢中定位並建立地圖，識別坡道和路面變化，根據行人、車輛等動態障礙調整行進路線。" },
      { title: "視覺識別與異常預警", body: "算法識別畫面中的人員和物品，結合行為分析提示異常。值守人員可調取現場畫面，判斷是否需要介入。" },
      { title: "多維環境感知", body: "熱成像幫助定位異常溫升。遇到僅憑畫面難以判斷的情況，可按任務接入氣體或聲學感測器，輔助核查現場。" }
    ] },
    value: { eyebrow: "為甚麼選擇超流智能", title: "遠程掌握現場情況", body: "幫助安防人員遠程掌握現場情況、識別潛在風險並及時響應，提升安防效率，降低人員作業風險。", items: [
      { label: "安全", title: "電力與管線巡檢", body: "在輸電走廊、油氣管線沿線設置巡檢路線。機器人實時回傳沿途畫面，值班人員先覈實異常位置，再安排現場人員前往。" },
      { label: "在場", title: "高風險現場探查", body: "在火警等複雜現場，操作員可從安全位置遙控機器人前往觀察點，結合實時畫面與熱成像判斷現場變化，為救援人員提供參考。" },
      { label: "效率", title: "園區與物流調度", body: "RSP 連接機器人、傳感設備和充電設施。團隊按權限管理地圖及設備，向多台機器人分派路線，並將巡檢紀錄接入企業業務系統。" }
    ] },
    field: { eyebrow: "實踐驗證", title: "在實踐中驗證。", body: "實際部署，連接現場營運。", name: "GLP物流園機器人巡檢", description: "在 GLP 物流園，HAiF 部署了 FORCE O1 四足機器人，按計劃執行自主巡檢。", outcome: "園區團隊透過 RSP 分配路線、跟蹤進度，發現異常時遠程查看現場畫面，並調取巡檢紀錄覆核。", cta: "查看項目案例", imageAlt: "普洛斯物流園現場機械人，截取自現有部署影片" },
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

export const venueCase = {
  "en": {
    title: "Emergency response at live events", alt: "FORCEO5 beside a concert crowd barrier",
    items: [
      { title: "Patrol positions", body: "As crowds move, operators shift patrol points between entrances, exits and the edge of the audience area." },
      { title: "Incident response", body: "Dispatch a nearby robot to stream a live view so the event team can decide where to send staff." },
      { title: "Crowd guidance", body: "Several robots can form a movable barrier separating entry and exit lanes to reduce opposing flows." },
      { title: "Event review", body: "Manual and loop recording preserve sound and video for the team to review after the event." }
    ]
  },
  "zh-cn": {
    title: "大型活动现场应急响应与记录", alt: "演出现场隔离栏旁的原力五号",
    items: [
      { title: "动态调整点位", body: "根据舞台布局和客流变化，远程调整巡查点位，覆盖出入口及观众区外围。" },
      { title: "就近响应", body: "发现异常后，调度附近的机器球前往现场，工作人员根据实时回传画面判断是否需要增派人手。" },
      { title: "机动分流", body: "多台机器球可组成移动路障，分隔进场和离场通道，减少观众误入和人流对冲。" },
      { title: "音视频留存", body: "通过手动录制或自动循环录像保留现场声音与画面，方便活动结束后核对事件经过。" }
    ]
  },
  "zh-hk": {
    title: "大型活動現場應急響應與記錄", alt: "演出現場隔離欄旁的原力五號",
    items: [
      { title: "動態調整點位", body: "根據舞台佈局和客流變化，遠程調整巡查點位，覆蓋出入口及觀眾區外圍。" },
      { title: "就近響應", body: "發現異常後，調度附近的機器球前往現場，工作人員根據實時回傳畫面判斷是否需要增派人手。" },
      { title: "機動分流", body: "多台機器球可組成移動路障，分隔進場和離場通道，減少觀眾誤入和人流對衝。" },
      { title: "音影片留存", body: "通過手動錄制或自動循環錄像保留現場聲音與畫面，方便活動結束後核對事件經過。" }
    ]
  },
};
