import { sphereStory } from "@/data/sphereScenes";
import { countryCodesEn, countryCodesZhCn, countryCodesZhHk } from "@/data/country-codes";
import {
  Activity,
  BadgeCheck,
  Bot,
  BrainCircuit,
  Building2,
  CloudCog,
  Cpu,
  Factory,
  Flame,
  Globe2,
  Handshake,
  Map,
  Network,
  PackageCheck,
  Radio,
  RadioTower,
  Route,
  ShieldAlert,
  Siren,
  Wrench
} from "lucide-react";

export type Locale = "en" | "zh-hk" | "zh-cn";

export type HyperContent = ReturnType<typeof getHyperContent>;

const iconMap = {
  Activity,
  BadgeCheck,
  Bot,
  BrainCircuit,
  Building2,
  CloudCog,
  Cpu,
  Factory,
  Flame,
  Globe2,
  Handshake,
  Map,
  Network,
  PackageCheck,
  Radio,
  RadioTower,
  Route,
  ShieldAlert,
  Siren,
  Wrench
};

export function getIcon(name: keyof typeof iconMap) {
  return iconMap[name];
}

const content = {
  en: {
    lang: "en",
    localeName: "English",
    switchLabel: "繁中",
    switchHref: "/zh-hk",
    nav: [
      { label: "Products", href: "#products" },
      { label: "Technology", href: "#technology" },
      { label: "Solutions", href: "#solutions" },
      { label: "Applications", href: "#applications" },
      { label: "Collaboration", href: "#collaboration" },
      { label: "About us", href: "#about" }
    ],
    seo: {
      title:
        "Hyper AIForce Limited | Robotic Security Solutions",
      description:
        "Hyper AIForce Limited develops robotic systems for physical security, autonomous patrol and facility operations.",
      keywords: [
        "Hyper AIForce",
        "AI Robotics",
        "Embodied Intelligence",
        "Autonomous Patrol Robot",
        "Physical Security",
        "Security Patrol",
        "Robotic Intelligence Platform"
      ]
    },
    hero: {
      eyebrow: "Hyper AIForce Limited",
      slogan: "AI Force Be With You",
      title: "Intelligent Robotic Solutions for Physical Security",
      subtitle:
        "We combine AI perception, autonomous patrol, ultra-range teleoperation, motion control and service delivery to provide rapidly deployable robotic solutions for security patrol and other physical-security scenarios.",
      primaryCta: "Request a Demo",
      secondaryCta: "Explore Technology",
      stats: [
  { value: "Autonomous Patrol", label: "Autonomous navigation and intelligent patrol execution" },

  { value: "Ultra-range Teleoperation", label: "Ultra-range teleoperation and real-time robotic operation" },

  { value: "AI +", label: "Perception, decision-making and edge intelligence" },

  { value: "24/7", label: "Continuous operation readiness and always-on deployment" }
]
    },
    market: {
      eyebrow: "WHY ROBOTIC SECURITY",
      title: "Deploy robotic systems into high-risk, repetitive and blind-spot operational environments.",
      copy:
        "Security patrol still depends on high-cost patrol labor, manual observation and delayed response. Hyper AIForce combines autonomous patrol, AI perception and ultra-range teleoperation into a deployable robotic operating platform.",
      points: [
        "Labor-intensive patrols are costly and hard to scale.",
        "Repetitive night patrols and perimeter checks make it harder to maintain consistent attention.",
        "Hazardous, remote or weather-exposed sites increase personnel risk.",
        "Critical incidents need real-time alerts, evidence and ultra-range teleoperation."
      ]
    },
    overview: {
      eyebrow: "Solutions",
      title: "Autonomous Patrol and Teleoperation",
      copy:
        "By combining teleoperation, Beyond Visual Line of Sight (BVLOS) capabilities, autonomous patrol and tactical support, HAIF enables teams to monitor sites, investigate incidents, assess potential threats, and support security response regardless of distance.",
      steps: [
        { icon: "PackageCheck", label: "Task Assignment" },
        { icon: "CloudCog", label: "RSP Orchestration" },
        { icon: "Route", label: "Autonomous Patrol and Execution" },
        { icon: "Activity", label: "Payload Sensing and AI Detection" },
        { icon: "Radio", label: "Ultra-range Intervention for Exceptions" },
        { icon: "BadgeCheck", label: "Inspection Records and Data Loop" }
      ]
    },
    capabilities: [
      {
        number: "01",
        label: "Core Capability · 01",
        title: "Autonomous Navigation",
        description:
          "Machine vision, multiple sensors and real-time localization help robots detect changes in their surroundings and adjust their routes.",
        capabilities: [
          "Multimodal Perception",
          "Real-Time Localization",
          "Intelligent Path Planning",
          "Dynamic Obstacle Avoidance"
        ],
        layout: "media-left",
        mediaType: "video",
        mediaSrc: "/videos/field/gravel-web.mp4",
        poster: "/images/capabilities/autonomous-patrol-poster.jpg",
        mediaAlt: "Robot conducting an inspection at a logistics facility",
        mediaNote: "Autonomous Inspection in Complex Environments",
        mediaSlots: [],
        resourceKey: "media.autonomousPatrol",
        mediaPlaceholderText: "Approved real media can replace this asset through the field above.",
        connection: null
      },
      {
        number: "02",
        label: "Core Capability · 02",
        title: "BVLOS Teleoperation",
        description:
          "View the scene remotely. Control the robot in real time. BVLOS stands for Beyond Visual Line of Sight.",
        capabilities: [
          "Multi-Terminal Control",
          "Low-Latency Teleoperation",
          "Two-Way Audio & AI Voice",
          "Manual/Automatic Loop-Record"
        ],
        layout: "media-right",
        mediaType: "image",
        mediaSrc: "/images/capabilities/teleoperation.png",
        poster: null,
        mediaAlt: "Remote ultra-range teleoperation workstation",
        mediaNote: "Ultra-range Teleoperation Workstation",
        mediaSlots: [],
        resourceKey: "media.remoteTeleoperation",
        mediaPlaceholderText: "Approved real media can replace this asset through the field above.",
        connection: null
      },
      {
        number: "03",
        label: "Software Platform · RSP",
        title: "Robot Scheduling Platform",
        description:
          "RSP connects robots, sensors, charging stations and enterprise systems. Teams can assign tasks, track progress and review inspection records.",
        capabilities: [
          "Robot and System Integration",
          "Map and Mission Management",
          "Multi-Robot Scheduling and Dispatch",
          "Fleet Monitoring and Data Management"
        ],
        layout: "media-left",
        mediaType: "image",
        mediaSrc: "/images/capabilities/rsp-platform.png",
        poster: null,
        mediaAlt: "RSP robot operations platform interface",
        mediaNote: "Robot Scheduling Platform",
        mediaSlots: [],
        resourceKey: "media.rspPlatform",
        mediaPlaceholderText: "Approved real media can replace this asset through the field above.",
        connection: null
      }
    ],
    applications: {
      eyebrow: "Applications",
      title: "Security Patrol",
      items: [
        {
          icon: "Map",
          label: "Warehousing & Logistics",
          description: "For nighttime patrols across large sites, let the robot patrol on the scene while operators remain at a safe distance.",
          keywords: ["Autonomous Patrol", "Anomaly Detection"],
          image: "/images/products/scenes-v2/force-01-warehouse.webp",
          imageAlt: "Quadruped robot outside a logistics park"
        },
        {
          icon: "Building2",
          label: "Site Perimeters",
          description: "Wide-area coverage with fewer on-site checks.",
          keywords: ["Wide Coverage", "Stable Operation"],
          image: "/images/products/scenes-v2/force-01-campus.webp",
          imageAlt: "Quadruped robot patrolling an industrial campus entrance"
        },
        {
          icon: "Building2",
          label: sphereStory("en", "emergency").title,
          description: sphereStory("en", "emergency").body,
          keywords: ["Remote Observation", "Site Coordination"],
          image: "/images/products/force05-20261109/force-05-emergency.webp",
          imageAlt: "FORCEO5 in an illustrative robot-assisted emergency assessment scenario"
        },
        {
          icon: "Siren",
          label: "Private Property Patrol",
          description: "For sites where protecting property is a priority, operate the robot remotely to carry out inspections more efficiently.",
          keywords: ["Reduced Repetitive Patrols", "Faster Response"],
          image: "/images/products/scenes-v2/force-01-villa.webp",
          imageAlt: "Quadruped robot patrolling a residential community"
        }
      ]
    },
    caseStudy: {
      eyebrow: "Featured Case · Logistics & Warehousing",
      title: "GLP Logistics Park Robotic Inspection",
      intro:
        "HAiF deployed FORCE 01 quadruped robots at GLP Logistics Park for scheduled inspections. The site team uses RSP to assign tasks, track progress, manage inspection records and verify anomalies remotely.",
      mediaAlt: "Quadruped robot conducting an inspection at a GLP logistics park",
      metrics: [
        { value: "−60%", label: "Manual inspection costs" },
        { value: "−80%", label: "Anomaly response time" },
        { value: "+40%", label: "Inspection efficiency" }
      ],
    },
    service: {
      title: "Explore Partnerships",
      copy: "Choose a robot and software platform for your routes and shifts. A night patrol may need lighting, warning signals and communications. Longer routes may require positioning, navigation and charging equipment. We can also configure thermal, gas or acoustic sensors for specific inspection tasks.",
      items: [
        { icon: "PackageCheck", label: "Direct Purchase", description: "Businesses purchase robots and payloads for long-term use and manage deployment themselves." },
        { icon: "Handshake", label: "Leasing for City Partners", description: "City partners lease robots for individual projects to provide inspection and on-site services to local customers." }
      ]
    },
    about: {
      eyebrow: "About Hyper AIForce",
      title: "Intelligent Robotics Provider for Physical Security Solutions",
      copy: [
        "Based in Hong Kong, Hyper AIForce (HAiF) develops robotic systems for law enforcement and professional security teams. We deploy robots for physical-security applications, including security patrol, warehousing and logistics, and community security. Our service combines autonomous patrol, ultra-range teleoperation and multi-robot scheduling with end-to-end deployment and operations support.",
        "Robots handle night-time, repetitive and high-risk autonomous inspection tasks, with remote operators taking control when needed. Customers gain wider inspection coverage, lower personnel exposure and more reliable operations."
      ],
      bullets: [
        "Embodied intelligence for physical-world industries",
        "AI-enabled integrated hardware and software delivery",
        "Innovative Robotics Leasing Solution"
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "Plan a rapid robotics deployment for your site.",
      copy:
        "Tell us about your facility, patrol workload or inspection scenario, and we will match the right solution.",
      button: "Contact Us / Request a Demo",
      navButton: "Contact us",
      address:
        "Units 617-620, Level 6, Core E, Cyberport 3, 100 Cyberport Road, Hong Kong",
      fields: {
        name: "Name",
        company: "Company",
        email: "Email",
        phone: "Phone",
        countryCode: "Country / region code",
        interest: "Interest / Product category",
        message: "Message"
      },
      options: ["FORCEO1", "FORCEO5", "FORCEO6", 
        "Autonomous Patrol",
        "Ultra-range Teleoperation",
        "RSP",
        "Backpack and Sensors",
        "Others"
      ],
      countryCodes: countryCodesEn,
      privacy:
        "I agree that Hyper AIForce may use my information to respond to this inquiry.",
      captcha: "Security verification"
    },
    footerCompany: "Hyper AIForce Limited",
    footer: "",
    footerRights: "All rights reserved."
  },
  "zh-hk": {
    lang: "zh-HK",
    localeName: "繁體中文",
    switchLabel: "EN",
    switchHref: "/",
    nav: [
      { label: "產品", href: "#products" },
      { label: "技術能力", href: "#technology" },
      { label: "解決方案", href: "#solutions" },
      { label: "應用場景", href: "#applications" },
      { label: "合作模式", href: "#collaboration" },
      { label: "關於我們", href: "#about" }
    ],
    seo: {
      title: "超流智能有限公司 | 超流智能",
      description:
        "超流智能有限公司專注 AI Robotics、具身智能、自主巡航與巡邏巡檢系統，服務物理安全、設施運維與關鍵基礎設施場景",
      keywords: [
        "超流智能有限公司",
        "超流智能",
        "AI Robotics",
        "具身智能",
        "自主巡邏機器人",
        "安防巡邏"
      ]
    },
    hero: {
      eyebrow: "超流智能有限公司",
      slogan: "AI Force Be With You",
      title: "面向物理安全的智能機器人解決方案",
      subtitle:
        "我們將 AI 感知、自主巡航、超遠距遙操、運動控制與場景交付能力相結合，為安防巡邏等物理安全場景提供快速部署的機器人解決方案。",
      primaryCta: "預約演示",
      secondaryCta: "了解技術",
      stats: [
        { value: "自主巡航", label: "自主巡邏與智能巡檢執行能力" },
        { value: "超遠距接管", label: "低延遲超遠距遙操與緊急介入能力" },
        { value: "AI 感知", label: "異常識別與多傳感器融合能力" },
        { value: "7×24 運行", label: "持續運行與全天候覆蓋能力" }
      ]
    },
    market: {
      eyebrow: "為什麼需要機器人安防",
      title: "將機器人部署至高風險、重複性及有視野盲區的作業環境中",
      copy:
        "安防巡邏仍高度依賴人工巡邏、現場觀察和事後處置。超流智能將自主巡航、AI 異常識別與超遠距接管結合，形成可持續運行的機器人巡邏能力。",
      points: [
        "大範圍巡邏依賴人力，成本高且難以長期覆蓋",
        "人在夜間、周界與重複檢查容易出現注意力下降",
        "高風險、偏遠或戶外環境增加人員暴露",
        "突發事件需要及時告警、證據留存與遠程處置"
      ]
    },
    overview: {
      eyebrow: "解決方案",
      title: "讓機器人感知環境、理解任務、協同行動",
      copy:
        "通過智能算法與統一管理平台，連接環境感知、任務決策、機器人執行與運營管理。",
      steps: [
        { icon: "PackageCheck", label: "任務下發" },
        { icon: "CloudCog", label: "RSP 統一調度" },
        { icon: "Route", label: "自主巡航與任務執行" },
        { icon: "Activity", label: "載荷採集與 AI 識別" },
        { icon: "Radio", label: "異常觸發超遠距接管" },
        { icon: "BadgeCheck", label: "巡檢記錄與數據閉環" }
      ]
    },
    capabilities: [
      {
        number: "01",
        label: "核心能力 · 自主巡航",
        title: "讓機器人看見現場，更能識別變化",
        description:
          "融合機器視覺、多傳感器感知、空間定位與自主導航技術，使機器人能夠識別環境變化、發現潛在異常，並根據現場情況調整作業行為。",
        capabilities: ["多模態環境感知", "實時定位", "智能路徑規劃", "動態障礙物避讓"],
        layout: "media-left",
        mediaType: "video",
        mediaSrc: "/videos/field/gravel-web.mp4",
        poster: "/images/capabilities/autonomous-patrol-poster.jpg",
        mediaAlt: "在物流設施進行巡檢的機器人",
        mediaNote: "複雜環境自主巡檢",
        mediaSlots: [],
        resourceKey: "media.autonomousPatrol",
        mediaPlaceholderText: "可通過上方字段替換為已確認的真實素材。",
        connection: null
      },
      {
        number: "02",
        label: "核心能力 · 超視距遠程遙操",
        title: "遠程與智能協同控制",
        description:
          "結合超視距遙操作、實時音影片通信與自動駕駛技術，支持人員遠程參與現場作業，降低空間距離及複雜環境對人員作業的限制。",
        capabilities: ["多終端控制", "低時延遙操", "雙向語音對講與AI語音", "手動錄像／自動循環錄像"],
        layout: "media-right",
        mediaType: "image",
        mediaSrc: "/images/capabilities/teleoperation.png",
        poster: null,
        mediaAlt: "超遠距遙操工作台",
        mediaNote: "超遠距遙操工作台",
        mediaSlots: [],
        resourceKey: "media.remoteTeleoperation",
        mediaPlaceholderText: "可通過上方字段替換為已確認的真實素材。",
        connection: null
      },
      {
        number: "03",
        label: "資產運營平台",
        title: "讓每一台機器人、每一次任務都可管理",
        description:
          "以 RSP（Robot Scheduling Platform）機器人調度平台為基礎，連接機器人、傳感設備、充電設施及企業業務系統，實現從設備接入、任務下發、現場執行到結果追溯的全過程管理。",
        capabilities: ["機器人與業務系統集成", "地圖與任務管理", "多機器人統一調度", "設備監控與巡檢數據管理"],
        layout: "media-left",
        mediaType: "image",
        mediaSrc: "/images/capabilities/rsp-platform.png",
        poster: null,
        mediaAlt: "RSP 機器人調度平台界面",
        mediaNote: "機器人調度平台",
        mediaSlots: [],
        resourceKey: "media.rspPlatform",
        mediaPlaceholderText: "可通過上方字段替換為已確認的真實素材。",
        connection: null
      }
    ],
    applications: {
      eyebrow: "應用場景",
      title: "多元場景，智能協作",
      items: [
        {
          icon: "Map",
          label: "園區與物流場所",
          description: "可實現自主巡檢、設備監測與異常核驗，提升日常運營效率與精細化管理水平。",
          keywords: ["自主巡航", "異常識別"],
          image: "/images/products/scenes-v2/force-01-warehouse.webp",
          imageAlt: "物流園區外進行巡檢的四足機器人"
        },
        {
          icon: "Building2",
          label: "園區邊界",
          description: "適用於夜間、大範圍的高風險區域，機器現場巡邏，人員遠離風險。",
          keywords: ["大範圍覆蓋", "穩定運行"],
          image: "/images/products/scenes-v2/force-01-campus.webp",
          imageAlt: "在工業園區入口巡邏的四足機器人"
        },
        {
          icon: "Building2",
          label: sphereStory("zh-hk", "emergency").title,
          description: sphereStory("zh-hk", "emergency").body,
          keywords: ["远程观察", "现场协调"],
          image: "/images/products/force05-20261109/force-05-emergency.webp",
          imageAlt: "FORCEO5 輔助應急現場評估的場景示意"
        },
        {
          icon: "Siren",
          label: "私人場所安全",
          description: "適用於重視財產安全的場所，遠程遙操作業，提高巡檢效率。",
          keywords: ["減少重複巡邏", "提升響應效率"],
          image: "/images/products/scenes-v2/force-01-villa.webp",
          imageAlt: "在住宅社區巡邏的四足機器人"
        }
      ]
    },
    caseStudy: {
      eyebrow: "標竿案例 · 物流倉儲",
      title: "GLP物流園機器人巡檢",
      intro:
        "在 GLP 物流園，HAiF 部署了 FORCE O1 四足機器人，按計劃執行自主巡檢。園區團隊通過 RSP 分配任務、跟蹤進度並管理巡檢記錄，可遠程覈實現場異常。",
      mediaAlt: "普洛斯物流園區內進行巡檢的四足機器人",
      metrics: [
        { value: "−60%", label: "人工巡檢成本" },
        { value: "−80%", label: "異常響應時間" },
        { value: "+40%", label: "巡檢效率" }
      ],
  
    },
    service: {
      title: "合作模式",
      copy: "根據巡檢路線及作業班次，選擇機器人與軟件平台。夜間巡邏可配搭照明、聲光警示及通訊模組，長距離巡檢可配備定位導航及能源補給設施。針對設備或環境異常，亦可按需配置熱成像、氣體及聲學檢測模組。",
      items: [
        { icon: "PackageCheck", label: "買斷", description: "企業一次性採購機器人及所需載荷，自主部署設備，滿足長期作業需求。" },
        { icon: "Handshake", label: "租賃·城市合伙人", description: "城市合伙人按項目需求租賃機器人，為本地客戶提供巡檢與現場作業服務。" }
      ]
    },
    about: {
      eyebrow: "關於超流智能",
      title: "智能機器人物理安全解決方案服務商",
      copy: [
        "超流智能有限公司（HAiF）總部位於香港，為執法及專業安防團隊提供機器人解決方案。我們專注於機器人在安防巡邏、物流倉儲及社區安防等物理安全場景中的應用，圍繞自主巡航、超遠距遙操與多機調度，提供從方案配置、部署調試到持續運維的服務。",
        "超流智能通過機器人承擔夜間、重複及高風險的自主巡檢任務，並在需要時由人工超遠距遙操，幫助客戶擴大巡檢覆蓋、降低人員暴露風險，實現更高效、更穩定的長期營運。"
      ],
      bullets: [
        "面向物理世界產業的具身智能",
        "基於AI能力的軟硬件一體化交付",
        "創新的機器人租賃解決方案"
      ]
    },
    contact: {
      eyebrow: "聯絡我們",
      title: "為您的場地規劃機器人快速部署",
      copy:
        "告訴我們您的設施、巡邏工作量或巡檢場景，\n我們將為您匹配合適的解決方案",
      button: "聯絡我們 / 預約演示",
      navButton: "聯絡我們",
      address: "香港數碼港道 100 號數碼港3座E核心區6樓617–620 室",
      fields: {
        name: "姓名",
        company: "公司",
        email: "電郵",
        phone: "電話",
        countryCode: "國家 / 地區號碼",
        interest: "感興趣的產品 / 方案",
        message: "需求描述"
      },
      options: ["FORCEO1 原力一號", "FORCEO5 原力五號", "FORCEO6", "自主巡航", "超遠距遙操", "RSP", "背包與傳感器", "其他"],
      countryCodes: countryCodesZhHk,
      privacy: "我同意超流智能使用以上資料回覆此查詢。",
      captcha: "安全驗證"
    },
    footerCompany: "超流智能有限公司",
    footer: "",
    footerRights: "版權所有。"
  },
  "zh-cn": {
    lang: "zh-CN",
    localeName: "简体中文",
    switchLabel: "EN",
    switchHref: "/",
    nav: [
      { label: "产品", href: "#products" },
      { label: "技术能力", href: "#technology" },
      { label: "解决方案", href: "#solutions" },
      { label: "应用场景", href: "#applications" },
      { label: "合作模式", href: "#collaboration" },
      { label: "关于我们", href: "#about" }
    ],
    seo: {
      title: "超流智能有限公司 | 超流智能",
      description:
        "超流智能有限公司专注 AI Robotics、具身智能、自主巡航与巡逻巡检系统，服务物理安全、设施运维与关键基础设施场景",
      keywords: [
        "超流智能有限公司",
        "超流智能",
        "AI Robotics",
        "具身智能",
        "自主巡逻机器人",
        "安防巡逻"
      ]
    },
    hero: {
      eyebrow: "超流智能有限公司",
      slogan: "AI Force Be With You",
      title: "面向物理安全的智能机器人解决方案",
      subtitle:
        "我们将 AI 感知、自主巡航、超远距遥操、运动控制与场景交付能力相结合，为安防巡逻等物理安全场景提供快速部署的机器人解决方案。",
      primaryCta: "预约演示",
      secondaryCta: "了解技术",
      stats: [
        { value: "自主巡航", label: "自主巡逻与智能巡检执行能力" },
        { value: "超远距接管", label: "低延迟超远距遥操与紧急介入能力" },
        { value: "AI 感知", label: "异常识别与多传感器融合能力" },
        { value: "7×24 运行", label: "持续运行与全天候覆盖能力" }
      ]
    },
    market: {
      eyebrow: "为什么需要机器人安防",
      title: "将机器人部署至高风险、重复性及有视野盲区的作业环境中",
      copy:
        "安防巡逻仍高度依赖人工巡逻、现场观察和事后处置。超流智能将自主巡航、AI 异常识别与超远距接管结合，形成可持续运行的机器人巡逻能力。",
      points: [
        "大范围巡逻依赖人力，成本高且难以长期覆盖",
        "人在夜间、周界与重复检查容易出现注意力下降",
        "高风险、偏远或户外环境增加人员暴露",
        "突发事件需要及时告警、证据留存与远程处置"
      ]
    },
    overview: {
      eyebrow: "解决方案",
      title: "让机器人感知环境、理解任务、协同行动",
      copy:
        "通过智能算法与统一管理平台，连接环境感知、任务决策、机器人执行与运营管理。",
      steps: [
        { icon: "PackageCheck", label: "任务下发" },
        { icon: "CloudCog", label: "RSP 统一调度" },
        { icon: "Route", label: "自主巡航与任务执行" },
        { icon: "Activity", label: "载荷采集与 AI 识别" },
        { icon: "Radio", label: "异常触发超远距接管" },
        { icon: "BadgeCheck", label: "巡检记录与数据闭环" }
      ]
    },
    capabilities: [
      {
        number: "01",
        label: "核心能力 · 自主巡航",
        title: "让机器人看见现场，更能识别变化",
        description:
          "融合机器视觉、多传感器感知、空间定位与自主导航技术，使机器人能够识别环境变化、发现潜在异常，并根据现场情况调整作业行为。",
        capabilities: ["多模态环境感知", "实时定位", "智能路径规划", "动态障碍物避让"],
        layout: "media-left",
        mediaType: "video",
        mediaSrc: "/videos/field/gravel-web.mp4",
        poster: "/images/capabilities/autonomous-patrol-poster.jpg",
        mediaAlt: "在物流设施内进行巡检的机器人",
        mediaNote: "复杂环境自主巡检",
        mediaSlots: [],
        resourceKey: "media.autonomousPatrol",
        mediaPlaceholderText: "可通过上方字段替换为已确认的真实素材。",
        connection: null
      },
      {
        number: "02",
        label: "核心能力 · 超视距远程遥操",
        title: "远程与智能协同控制",
        description:
          "结合超视距遥操作、实时音视频通信与自动驾驶技术，支持人员远程参与现场作业，降低空间距离及复杂环境对人员作业的限制。",
        capabilities: ["多终端控制", "低时延遥操", "双向语音对讲与AI语音", "手动录像／自动循环录像"],
        layout: "media-right",
        mediaType: "image",
        mediaSrc: "/images/capabilities/teleoperation.png",
        poster: null,
        mediaAlt: "超远距遥操工作台",
        mediaNote: "超远距遥操工作台",
        mediaSlots: [],
        resourceKey: "media.remoteTeleoperation",
        mediaPlaceholderText: "可通过上方字段替换为已确认的真实素材。",
        connection: null
      },
      {
        number: "03",
        label: "资产运营平台",
        title: "让每一台机器人、每一次任务都可管理",
        description:
          "以 RSP（Robot Scheduling Platform）机器人调度平台为基础，连接机器人、传感设备、充电设施及企业业务系统，实现从设备接入、任务下发、现场执行到结果追溯的全过程管理。",
        capabilities: ["机器人与业务系统集成", "地图与任务管理", "多机器人统一调度", "设备监控与巡检数据管理"],
        layout: "media-left",
        mediaType: "image",
        mediaSrc: "/images/capabilities/rsp-platform.png",
        poster: null,
        mediaAlt: "RSP 机器人调度平台界面",
        mediaNote: "机器人调度平台",
        mediaSlots: [],
        resourceKey: "media.rspPlatform",
        mediaPlaceholderText: "可通过上方字段替换为已确认的真实素材。",
        connection: null
      }
    ],
    applications: {
      eyebrow: "应用场景",
      title: "多元场景，智能协作",
      items: [
        {
          icon: "Map",
          label: "园区与物流场所",
          description: "可实现自主巡检、设备监测与异常核验，提升日常运营效率与精细化管理水平。",
          keywords: ["自主巡航", "异常识别"],
          image: "/images/products/scenes-v2/force-01-warehouse.webp",
          imageAlt: "物流园区外进行巡检的四足机器人"
        },
        {
          icon: "Building2",
          label: "园区边界",
          description: "适用于夜间、大范围的高风险区域，机器现场巡逻，人员远离风险。",
          keywords: ["大范围覆盖", "稳定运行"],
          image: "/images/products/scenes-v2/force-01-campus.webp",
          imageAlt: "在工业园区入口巡逻的四足机器人"
        },
        {
          icon: "Building2",
          label: sphereStory("zh-cn", "emergency").title,
          description: sphereStory("zh-cn", "emergency").body,
          keywords: ["远程观察", "现场协调"],
          image: "/images/products/force05-20261109/force-05-emergency.webp",
          imageAlt: "FORCEO5 辅助应急现场评估的场景示意"
        },
        {
          icon: "Siren",
          label: "私人场所安全",
          description: "适用于重视财产安全的场所，远程遥操作业，提高巡检效率。",
          keywords: ["减少重复巡逻", "提升响应效率"],
          image: "/images/products/scenes-v2/force-01-villa.webp",
          imageAlt: "在住宅社区巡逻的四足机器人"
        }
      ]
    },
    caseStudy: {
      eyebrow: "标杆案例 · 物流仓储",
      title: "GLP物流园机器人巡检",
      intro:
        "在 GLP 物流园，HAiF 部署了 FORCE O1 四足机器人，按计划执行自主巡检。园区团队通过 RSP 分配任务、跟踪进度并管理巡检记录，可远程核实现场异常。",
      mediaAlt: "普洛斯物流园区内进行巡检的四足机器人",
      metrics: [
        { value: "−60%", label: "人工巡检成本" },
        { value: "−80%", label: "异常响应时间" },
        { value: "+40%", label: "巡检效率" }
      ],
    
    },
    service: {
      title: "合作模式",
      copy: "根据巡检路线和作业班次，选择机器人与软件平台。夜间巡逻可搭配照明、声光警示和通信模块，长距离巡检可配套定位导航与能源补给设施。针对设备或环境异常，还可按需配置热成像、气体及声学检测模块。",
      items: [
        { icon: "PackageCheck", label: "买断", description: "企业一次性采购机器人及所需载荷，自主部署设备，满足长期作业需求。" },
        { icon: "Handshake", label: "租赁·城市合伙人", description: "城市合伙人按项目需求租赁机器人，为本地客户提供巡检与现场作业服务。" }
      ]
    },
    about: {
      eyebrow: "关于超流智能",
      title: "智能机器人物理安全解决方案服务商",
      copy: [
        "超流智能有限公司（HAiF）总部位于香港，为执法及专业安防团队提供机器人解决方案。我们专注于机器人在安防巡逻、物流仓储和社区安防等物理安全场景中的应用，围绕自主巡航、超远距遥操与多机调度，提供从方案配置、部署调试到持续运营的一站式服务。",
        "超流智能赋能客户构建自主巡检与超远距遥操相结合的机器人巡检方案，让机器人承担夜间、重复性及高风险任务，并在复杂情况或异常事件发生时由人工及时超远距介入，帮助客户扩大巡检覆盖范围、降低人员暴露风险，提升长期运营效率与稳定性。"
      ],
      bullets: [
        "面向物理世界产业的具身智能",
        "基于AI能力的软硬件一体化交付",
        "创新的机器人租赁解决方案"
      ]
    },
    contact: {
      eyebrow: "联系我们",
      title: "为您的场地规划机器人快速部署",
      copy:
        "告诉我们您的设施、巡逻工作量或巡检场景，\n我们将为您匹配合适的解决方案",
      button: "联系我们 / 预约演示",
      navButton: "联系我们",
      address: "香港数码港道 100 号数码港3座E核心区6楼617–620 室",
      fields: {
        name: "姓名",
        company: "公司",
        email: "电邮",
        phone: "电话",
        countryCode: "国家 / 地区号",
        interest: "感兴趣的产品 / 方案",
        message: "需求描述"
      },
      options: ["FORCEO1 原力一号", "FORCEO5 原力五号", "FORCEO6", "自主巡航", "超远距遥操", "RSP", "背包与传感器", "其他"],
      countryCodes: countryCodesZhCn,
      privacy: "我同意超流智能使用以上信息回复本次咨询。",
      captcha: "安全验证"
    },
    footerCompany: "超流智能有限公司",
    footer: "",
    footerRights: "版权所有。"
  }
} as const;

export function getHyperContent(locale: Locale) {
  return content[locale];
}
