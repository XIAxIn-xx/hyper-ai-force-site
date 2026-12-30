type Translation = [string, string, string]; // en, zh-cn, zh-hk
type Story = { image?: string; title: Translation; body: Translation; detail?: Translation };
export type Feature = { title: Translation; intro?: Translation; stories: Story[] };

export const brochures = {
  "force-01": {
    title: ["Panoramic views and remote inspection", "全景环视与远程巡检", "全景環視與遠程巡檢"],
    stories: [
      {
        image: "public",
        title: ["Public safety", "公共安全", "公共安全"],
        body: ["In transport hubs, shopping malls and stadiums, panoramic views help operators check blind spots and spot unusual activity sooner.", "在交通枢纽、商场、体育场馆等高密度的公共空间，缩小视野盲区，更快发现异常。", "在交通樞紐、商場、體育場館等高密度的公共空間，縮小視野盲區，更快發現異常。"],
      },
      {
        image: "private",
        title: ["Private property patrol", "私人场所安全", "私人場所安全"],
        body: ["Operators can patrol homes, farms and offices remotely and verify incidents as they happen.", "在别墅、农牧场、办公楼等场所，远程遥操作业，提高巡检效率。", "在別墅、農牧場、辦公樓等場所，遠程遙操作業，提高巡檢效率。"],
      },
      {
        image: "warehouse",
        title: ["Challenging environments", "复杂环境巡检", "複雜環境巡檢"],
        body: ["During night patrols along site perimeters, in warehouses and at container terminals, the robot covers the ground while operators stay at a safe distance.", "在园区边界、物流仓库、集装箱码头等大范围区域，机器人执行夜间巡逻，人员远离风险。", "在園區邊界、物流倉庫、集裝箱碼頭等大範圍區域，機器人執行夜間巡邏，人員遠離風險。"],
      },
    ]
  },
  "force-05": {
    title: ["Built to roll. Ready to respond.", "滚动巡查，灵活应对", "滾動巡查，靈活應對"],
    stories: [
      {
        image: "patrol",
        title: ["Public safety patrol", "公共安全巡检", "公共安全巡檢"],
        body: ["Remote monitoring over long routes and large public areas reduces repeat site visits.", "适用于长距离、大范围的公共区域，帮助值守人员了解现场情况，减少重复到场查看。", "適用於長距離、大範圍的公共區域，幫助值守人員瞭解現場情況，減少重復到場查看。"],
        detail: ["Airports, stations, logistics hubs and site perimeters", "机场车站、仓储物流、园区边界", "機場車站、倉儲物流、園區邊界"],
      },
      {
        image: "response",
        title: ["Emergency response support", "应急响应支援", "應急響應支援"],
        body: ["Live video helps teams assess incidents during large events. Recorded footage supports subsequent review.", "适用于大型活动保障及突发情况核查，提供实时图传与影像留存，辅助情况确认与过程回看。", "適用於大型活動保障及突發情況核查，提供實時圖傳與影像留存，輔助情況確認與過程回看。"],
        detail: ["Sporting events, exhibitions, restricted areas and demonstrations", "体育赛事、会展活动、管控区域、示威活动", "體育賽事、會展活動、管控區域、示威活動"],
      },
      {
        image: "desert",
        title: ["Challenging terrain", "复杂地形机动", "複雜地形機動"],
        body: ["The robot can wade through water and cross obstacles. Optional modules adapt it to different tasks.", "适用于涉水行进与障碍跨越，搭载相应模块后，可满足多种任务需求。", "適用於涉水行進與障礙跨越，搭載相應模組後，可滿足多種任務需求。"],
        detail: ["Tidal flats, deserts, snowfields and shallow streams", "滩涂沙漠、高寒雪地、浅水溪流", "灘塗沙漠、高寒雪地、淺水溪流"],
      },
    ]
  },
  "technology": {
    title: ["Robot perception and fleet operations", "智能算法与资产运营", "智能演算法與資產運營"],
    stories: [
      {
        image: "vision",
        title: ["Perception and navigation", "智能算法平台", "智能演算法平台"],
        body: ["Visual recognition, object detection, anomaly alerts, thermal analysis, gas detection and analysis, spatial mapping, terrain recognition, dynamic obstacle avoidance, motion planning and behavior recognition.", "视觉识别、物品检测、异常识别与智能预警、热成像分析、气体检测与分析、空间感知与建图、地形与路况识别、动态避障与运动决策、行为识别。", "視覺識別、物品檢測、異常識別與智能預警、熱成像分析、氣體檢測與分析、空間感知與建圖、地形與路況識別、動態避障與運動決策、行為識別。"],
      },
      {
        image: "rsp",
        title: ["Asset operations", "资产运营平台", "資產運營平台"],
        body: ["Device inventory, maps and spaces, tasks, scheduling, data, organizational roles and access permissions.", "设备管理、地图与空间管理、任务管理、智能调度、数据管理、组织与权限管理。", "設備管理、地圖與空間管理、任務管理、智能調度、數據管理、組織與權限管理。"],
      },
    ]
  },
  "solutions": {
    title: ["Robotic security solutions", "机器人全栈解决方案", "機器人全棧解決方案"],
    intro: ["Combine robots, software and task-specific hardware to connect operators with the field.", "以机器人为载体，以智能算法为核心，结合软件平台连接现场与人，以模块化硬件拓展机器人的作业能力。", "以機器人為載體，以智能演算法為核心，結合軟件平台連接現場與人，以模組化硬件拓展機器人的作業能力。"],
    stories: [
      {
        image: "hall",
        title: ["Robot hardware", "硬件层", "硬件層"],
        body: ["Quadruped, spherical and wheeled robots cover different terrain, spaces and working conditions.", "四足、球形、轮式机器人适配不同地形、空间及作业环境。", "四足、球形、輪式機器人適配不同地形、空間及作業環境。"],
        detail: ["FORCEO1 · FORCEO5 · FORCEO6", "FORCEO1 · FORCEO5 · FORCEO6", "FORCEO1 · FORCEO5 · FORCEO6"],
      },
      {
        image: "remote",
        title: ["Software platforms", "软件层", "軟件層"],
        body: ["Perception software identifies changes on site. The asset operations platform lets teams manage each robot and track each mission.", "智能算法平台让机器人看见现场，更能识别变化。资产运营平台让每一台机器人、每一次任务都可管理。", "智能演算法平台讓機器人看見現場，更能識別變化。資產運營平台讓每一台機器人、每一次任務都可管理。"],
      },
      {
        image: "terrain",
        title: ["Hardware modules", "生态层", "生態層"],
        body: ["Modules support visual sensing, thermal imaging, environmental and acoustic monitoring, navigation, communications, lighting, warnings and power supply.", "视觉感知、热成像、环境监测、声学检测、定位导航、通信传输、照明与警示、能源补给模块。", "視覺感知、熱成像、環境監測、聲學檢測、定位導航、通信傳輸、照明與警示、能源補給模組。"],
      },
    ]
  },
  "about": {
    title: ["Core capabilities", "核心优势", "核心優勢"],
    stories: [
      {
        title: ["Robot configurations", "多形态机器人矩阵", "多形態機器人矩陣"],
        body: ["Quadruped, spherical and wheeled robots fit different terrains, spaces and industry requirements.", "构建涵盖四足、球形、轮式机器人的产品矩阵，适配不同地形、空间及作业环境，满足多样化的行业应用需求。", "構建涵蓋四足、球形、輪式機器人的產品矩陣，適配不同地形、空間及作業環境，滿足多樣化的行業應用需求。"],
      },
      {
        title: ["Multi-sensor perception", "多维度智能感知", "多維度智能感知"],
        body: ["Multiple camera views, AI recognition, thermal imaging and gas detection help teams identify people, objects and unusual environmental conditions.", "融合多视角视觉、AI识别、热成像及气体检测等感知能力，实现对人员、物体及环境异常的识别与监测，提升现场态势感知能力。", "融合多視角視覺、AI識別、熱成像及氣體檢測等感知能力，實現對人員、物體及環境異常的識別與監測，提升現場態勢感知能力。"],
      },
      {
        title: ["Multiple control terminals", "多终端协同操控", "多終端協同操控"],
        body: ["Teams can select a control terminal to suit the task and working environment.", "支持多种操作终端接入，方便团队根据作业环境与任务需求选择合适的操控方式。", "支持多種操作終端接入，方便團隊根據作業環境與任務需求選擇合適的操控方式。"],
      },
      {
        title: ["Remote and autonomous operation", "远程与智能协同控制", "遠程與智能協同控制"],
        body: ["Live audio and video let operators take part in fieldwork remotely.", "支持人员远程参与现场作业，降低空间距离及复杂环境对人员作业的限制。", "支持人員遠程參與現場作業，降低空間距離及複雜環境對人員作業的限制。"],
      },
      {
        title: ["Modular hardware", "模块化硬件扩展", "模組化硬件擴展"],
        body: ["Detection, lighting, communication, audible and visual alerts, and cargo modules let teams reuse a robot across different jobs.", "通过模块化硬件设计，按需搭载检测、照明、通信、声光提示及载物等功能模块，拓展机器人应用边界，提高设备复用率与场景适配能力。", "通過模組化硬件設計，按需搭載檢測、照明、通信、聲光提示及載物等功能模組，拓展機器人應用邊界，提高設備復用率與場景適配能力。"],
      },
      {
        title: ["Integrated fleet management", "软硬件一体化管理", "軟硬件一體化管理"],
        body: ["Centralized operations support large robot deployments.", "支持机器人规模化部署与集中化运营。", "支持機器人規模化部署與集中化運營。"],
      },
    ]
  },
  "applications": {
    title: ["Field operations and emergency support", "现场作业与应急支援", "現場作業與應急支援"],
    stories: [
      {
        image: "fire",
        title: ["Hazardous sites", "高风险及复杂现场", "高風險及複雜現場"],
        body: ["During fire response, remote reconnaissance and environmental monitoring help crews assess conditions and limit exposure.", "火警救援等潜在危险环境可实现远程探查、环境监测与应急防护，减少人员风险暴露，为现场决策提供依据。", "火警救援等潛在危險環境可實現遠程探查、環境監測與應急防護，減少人員風險暴露，為現場決策提供依據。"],
      },
      {
        image: "power",
        title: ["Power lines and pipelines", "电力与管线巡检", "電力與管線巡檢"],
        body: ["Robots follow preset routes along power corridors and pipelines, sending back live video so staff can inspect long stretches with fewer trips.", "在输电走廊、油气管线等户外场景，可沿预设路线巡检，实时回传现场画面，减少人工往返，提升长距离巡检效率。", "在輸電走廊、油氣管線等戶外場景，可沿預設路線巡檢，實時回傳現場畫面，減少人工往返，提升長距離巡檢效率。"],
      },
      {
        image: "street",
        title: ["Security patrol and tactical support", "安防巡逻与战术支援", "安防巡邏與戰術支援"],
        body: ["Beyond-visual-line-of-sight operation, autonomous patrol and coordinated dispatch let security teams assess potential threats and respond from a safe distance.", "结合超视距远程遥操、自主巡逻及多机器人协同调度，帮助安防人员远程掌握现场情况、识别潜在风险并及时响应。", "結合超視距遠程遙操、自主巡邏及多機器人協同調度，幫助安防人員遠程掌握現場情況、識別潛在風險並及時響應。"],
      },
    ]
  },
} satisfies Record<string, Feature>;
