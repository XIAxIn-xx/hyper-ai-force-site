import type { Locale } from "@/data/hyper";

export const productSlugs = ["force-01", "force-05", "force-06"] as const;
export type ProductSlug = (typeof productSlugs)[number];
export const productModels: Record<ProductSlug, string> = {
  "force-01": "FORCEO1", "force-05": "FORCEO5", "force-06": "FORCEO6"
};
const chineseProductNames = {
  "zh-cn": { "force-01": "原力一号", "force-05": "原力五号", "force-06": "原力六号" },
  "zh-hk": { "force-01": "原力一號", "force-05": "原力五號", "force-06": "原力六號" }
} satisfies Record<Exclude<Locale, "en">, Record<ProductSlug, string>>;

export function productName(locale: Locale, slug: ProductSlug) {
  return locale === "en" ? productModels[slug] : chineseProductNames[locale][slug];
}

export function isProductSlug(value: string | null): value is ProductSlug {
  return productSlugs.some(slug => slug === value);
}
export type Product = {
  slug: ProductSlug;
  model: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  views: { label: string; src: string; width: number; height: number }[];
  highlights: { value: string; label: string }[];
  benefits: { title: string; description: string }[];
  specs: { label: string; value: string }[];
  note: string;
  packageContents: string;
  payloads: string[];
};

function sceneViews(locale: Locale, slug: Exclude<ProductSlug, "force-06">): Product["views"] {
  const scenes = slug === "force-01" ? [
    { file: "villa", labels: ["Villa patrol · Legged", "别墅巡逻 · 点足版", "別墅巡邏 · 點足版"], width: 1672, height: 941 },
    { file: "warehouse", labels: ["Warehouse · Wheeled-leg", "仓库巡检 · 轮足版", "倉庫巡檢 · 輪足版"], width: 1600, height: 900 },
    { file: "home", labels: ["Home · Wheeled-leg", "室内巡检 · 轮足版", "室內巡檢 · 輪足版"], width: 1600, height: 738 },
    { file: "factory", labels: ["Factory · Legged", "工厂巡逻 · 点足版", "工廠巡邏 · 點足版"], width: 1600, height: 740 },
    { file: "station", labels: ["Station · Wheeled-leg", "车站巡检 · 轮足版", "車站巡檢 · 輪足版"], width: 1600, height: 738 },
    { file: "fire", labels: ["Fireground assessment", "火情现场评估", "火情現場評估"], width: 1344, height: 756 },
  ] : [
    { file: "street", labels: ["Street patrol", "街道巡逻", "街道巡邏"], width: 1671, height: 941 },
    { file: "solar", labels: ["Solar farm", "光伏农场", "光伏農場"], width: 1672, height: 941 },
    { file: "emergency", labels: ["Emergency assessment", "应急现场评估", "應急現場評估"], width: 1344, height: 756 },
    { file: "parking", labels: ["Car park inspection", "车库巡检", "車庫巡檢"], width: 1672, height: 941 },
    { file: "port", labels: ["Port patrol", "港口巡逻", "港口巡邏"], width: 1672, height: 941 },
    { file: "closeup", labels: ["Product close-up", "产品特写", "產品特寫"], width: 1254, height: 1254 },
    { file: "stadium", labels: ["Stadium security", "球场安保", "球場安保"], width: 1672, height: 941 },
    { file: "terminal", labels: ["Terminal security", "航站楼安保", "航站樓安保"], width: 1448, height: 1086 },
    { file: "event", labels: ["Event patrol", "大型活动巡查", "大型活動巡查"], width: 1344, height: 756 },
  ];
  const language = locale === "en" ? 0 : locale === "zh-cn" ? 1 : 2;
  return scenes.map(({ file, labels, width, height }) => ({
    label: labels[language], src: `/images/products/${slug === "force-05" ? "force05-20261109" : "scenes-v2"}/${slug}-${file}.webp`, width, height,
  }));
}

type Catalogue = {
  eyebrow: string; title: string; copy: string; learnMore: string; demo: string;
  back: string; variants: string; views: string; benefits: string; specs: string;
  payloads: string; applications: string; related: string;
  scenarios: { label: string; description: string }[];
  items: Product[];
};

const catalogues: Record<Locale, Catalogue> = {
  en: {
    eyebrow: "FORCE SERIES", title: "Three platforms for field operations.",
    copy: "Send your physical avatar to observe, inspect and respond. Choose the form that fits your site and your task.",
    learnMore: "Explore Product", demo: "Request a Demo", back: "All Products",
    variants: "Choose a variant", views: "Product views", benefits: "Core Functions",
    specs: "Key Specifications", payloads: "Modular Payloads",
    applications: "Where your presence matters", related: "Explore another FORCE robot",
    scenarios: [
      {
        label: "Public Safety & Site Patrol",
        description: "Inspect public spaces, perimeters and key locations. Confirm unusual conditions remotely and bring live views back to the team."
      },
      {
        label: "Villas & Residential Communities",
        description: "Check gardens, community roads and underground car parks. Give residents and site teams a way to see the scene remotely."
      },
      {
        label: "High-Risk & Hard-to-Reach Areas",
        description: "Send a robot ahead into low-light, obstructed or difficult-to-access areas to assess conditions before people enter."
      },
      {
        label: "Remote & Unattended Sites",
        description: "Check facility conditions and investigate alerts from a distance, reducing repeated journeys to dispersed sites."
      }
    ],
    items: [
      {
        slug: "force-01", model: "FORCEO1", name: "FORCEO1", category: "Panoramic Ultra-range Teleoperation Robot",
        tagline: "Reach the scene. See the whole picture.",
        description: "A legged or wheeled-leg robot with an integrated panoramic backpack for ultra-range teleoperation. Operate across distant sites beyond visual line of sight (BVLOS), using live video and motion control. Operating distance depends on network coverage and configuration.",
        views: sceneViews("en", "force-01"),
        highlights: [{ value: "360°", label: "Surrounding views" }, { value: "4 × 1080p", label: "Video encoding, up to 60 fps" }, { value: "4G / 5G", label: "Remote connectivity" }],
        benefits: [
          { title: "360° Panoramic Views", description: "Four low-light cameras allow operators to check the robot’s surroundings and look into blind spots." },
          { title: "BVLOS Teleoperation", description: "Enables BVLOS operation with real-time control and situational awareness from a safe distance." },
          { title: "Point-footed or Wheeled-Leg Options", description: "Choose the configuration that fits your terrain and inspection tasks." },
          { title: "Multi-terminal control", description: "Use a PC to review a wide patrol area or an Android device to steer the robot from the field." },
          { title: "Two-way audio", description: "Speak directly with people at the site through the robot. AI voice prompts can relay instructions." },
          { title: "Recording and review", description: "Keep a rolling video record of routine patrols or start a manual recording when an incident needs closer review." }
        ],
        packageContents: "Robot, battery, power adapter, charging dock, controller and user manual. Carrying case available separately.",
        specs: [
          { label: "Weight · FORCEO1 (Point-footed)", value: "15.5 kg" },
          { label: "Weight · FORCEO1 (Wheeled-leg)", value: "22.5 kg" },
          { label: "Standing · point feet", value: "630 × 360 × 495 mm" },
          { label: "Standing · wheeled legs", value: "630 × 430 × 565 mm" },
          { label: "Prone · point feet", value: "670 × 425 × 215 mm" },
          { label: "Prone · wheeled legs", value: "690 × 540 × 215 mm" },
          { label: "Drive", value: "12 joints on both models, plus 4 hub motors on the wheeled model" },
          { label: "Indicators", value: "Warning strobe and status light" },
          { label: "SIM", value: "Physical SIM or eSIM" },
          { label: "Adapter input", value: "AC 110–240 V" },
          { label: "Controller", value: "High-resolution, high-refresh-rate display" },
          { label: "Camera Modules", value: "4 × 2MP Wide-Angle Starlight Cameras" },
          { label: "Video Encoder", value: "4 × 720p@60fps / 4 × 1080p@60fps" },
          { label: "Connectivity", value: "4G / 5G / Wi-Fi" },
          { label: "IP Rating", value: "IPX 54" },
          { label: "Control Terminal", value: "PC / Android Device" },
          { label: "Step-Climbing Height", value: "> 160 mm" },
          { label: "Max. Climbing Slope", value: "40°" },
          { label: "Operating Temp", value: "−5 ℃ to 45 ℃" },
          { label: "Battery Capacity", value: "198 Wh" },
          { label: "Typical Runtime", value: "1.5 h" },
          { label: "Charging Time", value: "Approx. 1 h" }
        ],
        note: "Charging time was measured at an ambient temperature of 25°C. Battery runtime depends on payload, ambient temperature and operating conditions. Actual performance may vary by environment and how the robot is operated.",
        payloads: ["The PRO version will include thermal imaging, ultrasonic obstacle detection and support for modular accessories."]
      },
      {
        slug: "force-05", model: "FORCEO5", name: "FORCEO5", category: "Spherical Mobile Inspection Robot",
        tagline: "Roll closer. Explore from a safe distance.",
        description: "A spherical robot for inspection and remote observation in demanding environments. Internal pendulum drive and active flywheel stabilization support controlled rolling and on-site sensing.",
        views: sceneViews("en", "force-05"),
        highlights: [{ value: "IP68", label: "Ingress protection" }, { value: "4 h", label: "Patrol operating time" }, { value: "20 kg", label: "Payload capacity" }],
        benefits: [
          { title: "Zero-Radius Turning", description: "Enables controlled turning in place for maneuvering in confined spaces." },
          { title: "Remote Reconnaissance", description: "Live video enables remote assessment of suspicious areas." },
          { title: "Mission-Ready Payloads", description: "Integrates thermal imaging, gas detection, and other modules for security and specialized missions." },
          { title: "Impact-resistant shell", description: "An aluminium frame supports a fibreglass shell. A wear-resistant outer layer provides grip on uneven surfaces. A future upgrade will reinforce the structure to improve protection against ballistic threats." },
          { title: "Stability in motion", description: "An internal pendulum drives the sphere. A high-speed flywheel responds to IMU feedback to counter vibration and tipping." },
          { title: "Long patrol routes", description: "A quick-release battery provides about four hours of low-speed travel. Operators can monitor the route from a PC or Android device." }
        ],
        packageContents: "Spherical robot, power adapter, controller and user manual.",
        specs: [
          { label: "Diameter", value: "700 mm" },
          { label: "Weight", value: "110 kg (with battery, without payload)" },
          { label: "Payload Capacity", value: "20 kg" },
          { label: "Max Speed", value: "10 km/h" },
          { label: "Acceleration · 0–10 km/h", value: "5 s" },
          { label: "Braking · 10–0 km/h", value: "≤ 2.8 s" },
          { label: "Degrees of freedom", value: "2 pendulum degrees of freedom, 2 flywheel axes" },
          { label: "Maximum operating noise", value: "≤ 55 dB" },
          { label: "Control terminal", value: "PC / Android" },
          { label: "Controller", value: "High-resolution, high-refresh-rate display" },
          { label: "Max Climbing Slope", value: "10°" },
          { label: "Step-Climbing Height", value: "50 mm depending on traction and approach speed" },
          { label: "Turning Radius While Moving", value: "≤1.5 m" },
          { label: "Operating Temp", value: "−40 ℃ to 60 ℃" },
          { label: "Connectivity", value: "4G / 5G / Wi-Fi" },
          { label: "Battery Capacity", value: "2220 Wh" },
          { label: "Typical Runtime", value: "4 h (measured during low-speed travel)" },
          { label: "Charging Time", value: "Approx. 5 h, with on-ground charging" }
        ],
        note: "All specifications are subject to change. Actual performance may vary with conditions and use.",
        payloads: ["Standard sensor interface for thermal imaging or gas detection", "Built-in 48 V lithium battery (12S10P)", "Can power compatible payload sensors."]
      }
    ]
  },
  "zh-cn": {
    eyebrow: "原力系列", title: "三种平台，适配不同现场任务",
    copy: "替你抵达现场、看清情况、及时介入。根据场地与任务，选择适合你的原力机器人。",
    learnMore: "了解产品", demo: "预约演示", back: "全部产品", variants: "选择版本", views: "产品视角",
    benefits: "主要功能", specs: "关键参数", payloads: "模块化载荷",
    applications: "让你的分身，出现在需要的地方", related: "了解另一款原力机器人",
    scenarios: [
      {
        label: "公共安全与现场巡查",
        description: "覆盖公共空间、周界及重点区域，远程确认异常、回传现场情况，协助团队及时判断。"
      },
      {
        label: "别墅与住宅社区",
        description: "巡查庭院、社区道路与地下车库，让住户及管理人员远程查看现场情况。"
      },
      {
        label: "危险与难达区域",
        description: "在低照度、视线受阻或难以抵达的区域，由机器人先行观察，减少人员直接进入现场。"
      },
      {
        label: "偏远与无人值守场所",
        description: "远程核查设施状态、查看告警现场，减少分散场地之间的重复往返。"
      }
    ],
    items: [
      {
        slug: "force-01", model: "FORCEO1", name: productName("zh-cn", "force-01"), category: "360°全景超远距遥操机器人",
        tagline: "灵活抵达，全景掌握。",
        description: "点足或轮足本体，集成全景遥操背包，支持超远距遥操（Ultra-range Teleoperation）。通过网络跨场地开展 BVLOS（Beyond Visual Line of Sight，超视距）观察与移动控制，靠近目标、核查异常。操作范围取决于通信覆盖与配置。",
        views: sceneViews("zh-cn", "force-01"),
        highlights: [{ value: "360°", label: "全景观察" }, { value: "4 × 1080p", label: "最高 60 fps 视频编码" }, { value: "4G / 5G", label: "远程连接" }],
        benefits: [
          { title: "360°全景视野", description: "搭载四路低照度摄像头，帮助操作人员实时查看机器人周围环境，减少视觉盲区。" },
          { title: "超视距远程遥操", description: "支持超视距远程操作，实现实时控制与现场态势感知，让操作人员能够在安全距离外执行任务。" },
          { title: "足式与轮足式双形态可选", description: "根据不同地形及巡检任务需求，灵活选择适合的机器人配置。" },
          { title: "多终端遥控", description: "在值班室用电脑查看整片巡区，也可在现场用安卓终端控制机器人靠近目标。" },
          { title: "双向对讲与 AI 语音", description: "值守人员可以通过机器人与现场人员实时对话，也可用 AI 语音播报提示。" },
          { title: "巡检录像与回看", description: "日常巡逻可开启自动循环录像，发现异常时可手动录制，便于事后核查。" }
        ],
        packageContents: "机器人本体、电池、电源适配器、充电底座、遥控手柄及用户手册。拉杆箱可选配。",
        specs: [
          { label: "整机质量（含电池）· 点足版", value: "15.5 kg" },
          { label: "整机质量（含电池）· 轮足版", value: "22.5 kg" },
          { label: "站立尺寸 · 点足版", value: "630 × 360 × 495 mm" },
          { label: "站立尺寸 · 轮足版", value: "630 × 430 × 565 mm" },
          { label: "俯卧尺寸 · 点足版", value: "670 × 425 × 215 mm" },
          { label: "俯卧尺寸 · 轮足版", value: "690 × 540 × 215 mm" },
          { label: "驱动配置", value: "两版均配备 12 个关节，轮足版另配 4 个轮毂电机" },
          { label: "指示灯", value: "运行警示灯、状态指示灯" },
          { label: "SIM 卡", value: "实体 SIM 卡或 eSIM" },
          { label: "适配器输入", value: "AC 110–240 V" },
          { label: "遥控手柄", value: "大尺寸、高分辨率、高刷新率显示屏" },
          { label: "视觉系统", value: "广角星光级摄像头×4" },
          { label: "视频编码", value: "4 × 720p@60fps / 4 × 1080p@60fps" },
          { label: "通信方式", value: "4G / 5G / Wi-Fi" },
          { label: "防护等级", value: "IPX 54" },
          { label: "操作终端", value: "PC端/安卓端" },
          { label: "连续楼梯高度", value: "> 160 mm" },
          { label: "最大爬坡", value: "40°" },
          { label: "工作温度", value: "−5 ℃ 至 45 ℃" },
          { label: "电池能量", value: "198 Wh" },
          { label: "典型续航", value: "1.5 h" },
          { label: "充电时长", value: "约 1 h" }
        ],
        note: "这里的充电时长是基于25℃环境温度的测试结果。续航时间受负载、环境温度及使用工况等因素影响。实际性能可能因使用环境及操作方式不同而存在差异。",
        payloads: ["PRO版将配备热成像、超声波障碍物检测功能，并支持模块化配件。"]
      },
      {
        slug: "force-05", model: "FORCEO5", name: productName("zh-cn", "force-05"), category: "球形移动巡检机器人",
        tagline: "滚动深入，替你探查。",
        description: "面向复杂环境的球形移动机器人，以内部重摆驱动与飞轮主动稳定，实现稳定滚动、现场感知和远程探查。",
        views: sceneViews("zh-cn", "force-05"),
        highlights: [{ value: "IP68", label: "防护等级" }, { value: "4 h", label: "巡逻工况续航" }, { value: "20 kg", label: "有效载荷" }],
        benefits: [
          { title: "原地转向", description: "支持可控的原地转向，能够在狭窄空间内灵活机动。" },
          { title: "远程侦察", description: "通过实时视频传输，支持操作人员远程查看和评估可疑区域的现场情况。" },
          { title: "任务型模块化载荷", description: "支持集成热成像、气体检测等功能模块，满足安防及专业任务需求。" },
          { title: "耐冲击球壳", description: "高强度铝合金骨架支撑玻纤复合外壳，外层耐磨防滑，适合在不平整路面滚动巡查。后续升级将采用强化防护结构，提升机器人抵御弹道威胁的能力。" },
          { title: "滚动与姿态稳定", description: "内部重摆偏心驱动球体滚动，高速飞轮根据惯性测量单元的反馈调整姿态，减轻振动和侧倾。" },
          { title: "长距离巡查", description: "快拆电池在低速巡航下典型续航约 4 小时。值守人员可用电脑或安卓终端查看园区边界、仓库及交通枢纽。" }
        ],
        packageContents: "机器球本体、电源适配器、遥控手柄及用户手册。",
        specs: [
          { label: "整机直径", value: "700 mm" },
          { label: "整机质量", value: "110 kg（含电池、不含载荷）" },
          { label: "有效载荷", value: "20 kg" },
          { label: "最大速度", value: "10 km/h" },
          { label: "加速时间 · 0–10 km/h", value: "5 s" },
          { label: "制动时间 · 10–0 km/h", value: "≤ 2.8 s" },
          { label: "自由度", value: "重摆 2 个自由度，飞轮 2 轴" },
          { label: "最大工作噪声", value: "≤ 55 dB" },
          { label: "操作终端", value: "电脑 / 安卓终端" },
          { label: "遥控手柄", value: "大尺寸、高分辨率、高刷新率显示屏" },
          { label: "最大爬坡角度", value: "10°" },
          { label: "最大越障高度", value: "50 mm，取决于抓地力和初始速度" },
          { label: "连续转弯半径", value: "≤1.5 m" },
          { label: "工作温度", value: "−40 ℃ 至 60 ℃" },
          { label: "连接方式", value: "4G / 5G / Wi-Fi" },
          { label: "电池能量", value: "2220 Wh" },
          { label: "典型续航", value: "4 h（由低速巡航工况测得）" },
          { label: "充电时长", value: "约 5 h，支持地面直接充电" }
        ],
        note: "产品参数可能因迭代存在差异，请以实际交付为准。实际性能可能因使用环境及操作方式不同而存在差异。",
        payloads: ["标准化接口，可按任务接入热成像或气体检测传感器", "内置48V 锂电池（12S10P）", "可为载荷传感器供电"]
      }
    ]
  },
  "zh-hk": {
    eyebrow: "原力系列", title: "三種平台，適配不同現場任務",
    copy: "替你抵達現場、看清情況、及時介入。根據場地與任務，選擇適合你的原力機器人。",
    learnMore: "了解產品", demo: "預約演示", back: "全部產品", variants: "選擇版本", views: "產品視角",
    benefits: "主要功能", specs: "關鍵參數", payloads: "模組化載荷",
    applications: "讓你的分身，出現在需要的地方", related: "了解另一款原力機器人",
    scenarios: [
      {
        label: "公共安全與現場巡查",
        description: "覆蓋公共空間、周界及重點區域，遠程確認異常、回傳現場情況，協助團隊及時判斷。"
      },
      {
        label: "別墅與住宅社區",
        description: "巡查庭院、社區道路與地下車庫，讓住戶及管理人員遠程查看現場情況。"
      },
      {
        label: "危險與難達區域",
        description: "在低照度、視線受阻或難以抵達的區域，由機器人先行觀察，減少人員直接進入現場。"
      },
      {
        label: "偏遠與無人值守場所",
        description: "遠程核查設施狀態、查看告警現場，減少分散場地之間的重複往返。"
      }
    ],
    items: [
      {
        slug: "force-01", model: "FORCEO1", name: productName("zh-hk", "force-01"), category: "360°全景超遠距遙操機器人",
        tagline: "靈活抵達，全景掌握。",
        description: "點足或輪足本體，集成全景遙操背包，支援超遠距遙操（Ultra-range Teleoperation）。透過網絡跨場地進行 BVLOS（Beyond Visual Line of Sight，超視距）觀察與移動控制，靠近目標、核查異常。操作範圍取決於通訊覆蓋與配置。",
        views: sceneViews("zh-hk", "force-01"),
        highlights: [{ value: "360°", label: "全景觀察" }, { value: "4 × 1080p", label: "最高 60 fps 影片編碼" }, { value: "4G / 5G", label: "遠程連接" }],
        benefits: [
          { title: "360°全景視野", description: "搭載四路低照度攝像頭，幫助操作人員實時查看機器人周圍環境，減少視覺盲區。" },
          { title: "超視距遠程遙操", description: "支持超視距遠程操作，實現實時控制與現場態勢感知，讓操作人員能夠在安全距離外執行任務。" },
          { title: "足式與輪足式雙形態可選", description: "根據不同地形及巡檢任務需求，靈活選擇適合的機器人配置。" },
          { title: "多終端遙控", description: "在值班室用電腦查看整片巡區，也可在現場用安卓終端控制機器人靠近目標。" },
          { title: "雙向對講與 AI 語音", description: "值守人員可以通過機器人與現場人員實時對話，也可用 AI 語音播報提示。" },
          { title: "巡檢錄像與回看", description: "日常巡邏可開啓自動循環錄像，發現異常時可手動錄制，便於事後核查。" }
        ],
        packageContents: "機器人本體、電池、電源適配器、充電底座、遙控手柄及用戶手冊。拉桿箱可選配。",
        specs: [
          { label: "整機質量（含電池）· 點足版", value: "15.5 kg" },
          { label: "整機質量（含電池）· 輪足版", value: "22.5 kg" },
          { label: "站立尺寸 · 點足版", value: "630 × 360 × 495 mm" },
          { label: "站立尺寸 · 輪足版", value: "630 × 430 × 565 mm" },
          { label: "俯臥尺寸 · 點足版", value: "670 × 425 × 215 mm" },
          { label: "俯臥尺寸 · 輪足版", value: "690 × 540 × 215 mm" },
          { label: "驅動配置", value: "兩版均配備 12 個關節，輪足版另配 4 個輪轂電機" },
          { label: "指示燈", value: "運行警示燈、狀態指示燈" },
          { label: "SIM 卡", value: "實體 SIM 卡或 eSIM" },
          { label: "適配器輸入", value: "AC 110–240 V" },
          { label: "遙控手柄", value: "大尺寸、高分辨率、高刷新率顯示屏" },
          { label: "視覺系統", value: "廣角星光級攝像頭×4" },
          { label: "影片編碼", value: "4 × 720p@60fps / 4 × 1080p@60fps" },
          { label: "通信方式", value: "4G / 5G / Wi-Fi" },
          { label: "防護等級", value: "IPX 54" },
          { label: "操作終端", value: "PC端/安卓端" },
          { label: "連續樓梯高度", value: "> 160 mm" },
          { label: "最大爬坡", value: "40°" },
          { label: "工作溫度", value: "−5 ℃ 至 45 ℃" },
          { label: "電池能量", value: "198 Wh" },
          { label: "典型續航", value: "1.5 h" },
          { label: "充電時長", value: "約 1 h" }
        ],
        note: "這裡的充電時長是基於25℃環境溫度的測試結果。續航時間受負載、環境溫度及使用工況等因素影響。實際性能可能因使用環境及操作方式不同而存在差異。",
        payloads: ["PRO版將配備熱成像、超聲波障礙物檢測功能，並支持模塊化配件。"]
      },
      {
        slug: "force-05", model: "FORCEO5", name: productName("zh-hk", "force-05"), category: "球形移動巡檢機器人",
        tagline: "滾動深入，替你探查。",
        description: "面向複雜環境的球形移動機器人，以內部重擺驅動與飛輪主動穩定，實現穩定滾動、現場感知和遠程探查。",
        views: sceneViews("zh-hk", "force-05"),
        highlights: [{ value: "IP68", label: "防護等級" }, { value: "4 h", label: "巡邏工況續航" }, { value: "20 kg", label: "有效載荷" }],
        benefits: [
          { title: "原地轉向", description: "支持可控的原地轉向，能夠在狹窄空間內靈活機動。" },
          { title: "遠程偵察", description: "通過實時影片傳輸，支持操作人員遠程查看和評估可疑區域的現場情況。" },
          { title: "任務型模塊化載荷", description: "支持集成熱成像、氣體檢測等功能模塊，滿足安防及專業任務需求。" },
          { title: "耐衝擊球殼", description: "高強度鋁合金骨架支撐玻纖復合外殼，外層耐磨防滑，適合在不平整路面滾動巡查。後續升級將採用強化防護結構，提升機器人抵禦彈道威脅的能力。" },
          { title: "滾動與姿態穩定", description: "內部重擺偏心驅動球體滾動，高速飛輪根據慣性測量單元的反饋調整姿態，減輕振動和側傾。" },
          { title: "長距離巡查", description: "快拆電池在低速巡航下典型續航約 4 小時。值守人員可用電腦或安卓終端查看園區邊界、倉庫及交通樞紐。" }
        ],
        packageContents: "機器球本體、電源適配器、遙控手柄及用戶手冊。",
        specs: [
          { label: "整機直徑", value: "700 mm" },
          { label: "整機質量", value: "110 kg（含電池、不含載荷）" },
          { label: "有效載荷", value: "20 kg" },
          { label: "最大速度", value: "10 km/h" },
          { label: "加速時間 · 0–10 km/h", value: "5 s" },
          { label: "制動時間 · 10–0 km/h", value: "≤ 2.8 s" },
          { label: "自由度", value: "重擺 2 個自由度，飛輪 2 軸" },
          { label: "最大工作噪聲", value: "≤ 55 dB" },
          { label: "操作終端", value: "電腦 / 安卓終端" },
          { label: "遙控手柄", value: "大尺寸、高分辨率、高刷新率顯示屏" },
          { label: "最大爬坡角度", value: "10°" },
          { label: "最大越障高度", value: "50 mm，視乎抓地力和初始速度" },
          { label: "連續轉彎半徑", value: "≤1.5 m" },
          { label: "工作溫度", value: "−40 ℃ 至 60 ℃" },
          { label: "連接方式", value: "4G / 5G / Wi-Fi" },
          { label: "電池能量", value: "2220 Wh" },
          { label: "典型續航", value: "4 h（由低速巡航工況測得）" },
          { label: "充電時長", value: "約 5 h，支援地面直接充電" }
        ],
        note: "產品參數可能因迭代存在差異，請以實際交付為準。實際性能可能因使用環境及操作方式不同而存在差異。",
        payloads: ["標準化接口，可按任務接入熱成像或氣體檢測感測器", "內置48V 鋰電池（12S10P）", "可為載荷傳感器供電"]
      }
    ]
  }
};

export function getProducts(locale: Locale) { return catalogues[locale]; }
export function homePath(locale: Locale) { return locale === "en" ? "/" : `/${locale}`; }
export function productPath(locale: Locale, slug: ProductSlug) {
  return `${locale === "en" ? "" : `/${locale}`}/products/${slug}`;
}
