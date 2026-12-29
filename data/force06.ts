import type { Locale } from "@/data/hyper";

export const force06Model = "FORCEO6";
export const force06Image = (name: string) => `/images/products/force-06/${name}.webp`;
export const force06Applications = ["airport", "utility", "monitoring", "cargo"] as const;
export const force06Steps = ["launch", "inspection", "relocation", "recovery"] as const;

const values = ["2,000 × 1,200 × 950 mm", "300 kg", "200 kg", "4×4", "40 km/h", "20 km/h", "60% (31.0°)", "230 mm", "13 kWh", "100 km", "5 kW", "−30 °C"];
const en = {
  category: "Autonomous Off-Road Cargo Platform",
  caption: "Off-road cargo platform",
  tagline: "Move cargo. Power the job site.",
  description: "FORCEO6 combines a four-wheel off-road chassis with a modular cargo platform for tools, spare parts and supplies. It can follow a crew member or navigate between waypoints, even where satellite signals are weak or unavailable.",
  back: "All Products", demo: "Request a Demo", specs: "Key Specifications", learn: "Explore FORCEO6",
  metrics: ["Maximum payload", "Max. grade at full load", "External power"],
  benefitsTitle: "Transport and Field Operations",
  benefits: [
    ["Carry heavy loads over uneven ground", "Dual-motor four-wheel drive and independent suspension help FORCEO6 cross rutted tracks. With a full 200 kg payload, the platform can climb a 60% grade and has at least 230 mm of ground clearance."],
    ["Navigate without a satellite signal", "Onboard sensors map the terrain up to 50 m in every direction. FORCEO6 can navigate between waypoints, steer around stationary obstacles, and back up when it needs room to turn."],
    ["Power equipment in the field", "A 13 kWh battery supplies up to 5 kW to external equipment. Crews can swap the battery in under three minutes or fast-charge it from 10% to 90% in under 30 minutes."]
  ],
  applicationsTitle: "Where FORCEO6 works",
  applicationsNote: "Images show example configurations. Equipment selection depends on the site and the task.",
  applications: [
    ["Airport Bird Control", "Operators use two Volacom BCAS Mobile acoustic units to guide birds away from runways and taxiways."],
    ["Utility Inspection", "A D-80AI gimbal camera lets crews switch between wide views and close-ups of power lines, towers, and pipelines."],
    ["Drone Monitoring", "Parked along the site perimeter, FORCEO6 monitors drone activity. Staff check alerts against approved flight plans."],
    ["Cargo Transport", "A NANUK 960 case straps to the deck to carry tools, instruments, and spare parts to field crews."]
  ],
  actionCategory: "Air–Ground Operations",
  actionTitle: "FORCEO6 in action",
  actionIntro: "While a drone surveys the forest, FORCEO6 carries the dock to the next landing site.",
  steps: [
    ["Launch", "FORCEO6 parks on level ground at Point A. The DJI Dock 4 opens for takeoff."],
    ["Aerial inspection", "A DJI Matrice 5TD surveys the forest and sends images and location data back to the team."],
    ["Relocation", "Once the dock closes, FORCEO6 travels to Point B while the drone stays airborne."],
    ["Recovery", "FORCEO6 stops in a clear area at Point B. The drone lands in the same dock."]
  ],
  actionNotice: "The vehicle must remain stationary during takeoff and landing.",
  rollout: "Target rollout is the first half of 2027, subject to DJI firmware updates. An O4 ground station and a vehicle gimbal mount are required.",
  specLabels: ["Dimensions (L × W × H)", "Curb weight", "Maximum payload", "Drive system", "Speed on paved roads", "Mixed-terrain speed", "Maximum grade at full load", "Ground clearance at full load", "Battery capacity", "Driving range", "External power output", "Operating temperature"],
  specOverrides: { 3: "Dual-motor 4×4", 5: "20 km/h unloaded · 10 km/h at full load", 7: "230 mm minimum", 11: "−30 °C to 60 °C" },
  specNote: "Dimensions exclude mission equipment. Test conditions for the stated range were not specified.",
  equipmentTitle: "Configure for your task",
  equipment: ["Volacom BCAS Mobile acoustic units", "D-80AI gimbal camera", "Drone monitoring equipment", "NANUK 960 cargo case"],
  equipmentNote: "Mounting rails and crossbars secure equipment to the platform."
};

const zhCN: typeof en = {
  category: "自主越野载货平台", caption: "越野载货平台", tagline: "运送物资，为作业现场供电。",
  description: "FORCEO6 采用四轮越野底盘和模块化承载结构，可按任务装载工具、备件及补给，在崎岖地形运输物资。即使卫星信号微弱或不可用，也能跟随作业人员或在航点之间行驶。",
  back: "全部产品", demo: "预约演示", specs: "关键参数", learn: "了解 FORCEO6",
  metrics: ["最大载荷", "满载最大爬坡能力", "对外供电"],
  benefitsTitle: "物资运输与设备作业",
  benefits: [
    ["在不平地面运输重载", "双电机四驱与独立悬架帮助 FORCEO6 通过有车辙的路面。满载 200 kg 时可攀爬 60% 坡度，最小离地间隙为 230 mm。"],
    ["无需卫星信号也能导航", "车载传感器可探测周围最远 50 m 的地形。FORCEO6 可沿航点行驶、绕开静止障碍，并在需要腾出转向空间时倒车。"],
    ["为现场设备供电", "13 kWh 电池可向外部设备输出最高 5 kW。电池可在 3 分钟内更换，或在 30 分钟内从 10% 快充至 90%。"]
  ],
  applicationsTitle: "FORCEO6 的应用场景",
  applicationsNote: "图片展示配置示例，设备选型取决于场地与任务。",
  applications: [
    ["机场鸟害防控", "操作人员使用两台 Volacom BCAS Mobile 声学设备，引导鸟类远离跑道和滑行道。"],
    ["公用设施巡检", "D-80AI 云台相机支持在广角画面与特写之间切换，用于查看电力线、铁塔及管道。"],
    ["无人机监测", "FORCEO6 可停在场地外围监测无人机活动。工作人员根据获批的飞行计划核对警报。"],
    ["货物运输", "NANUK 960 运输箱可固定在载货平台上，将工具、仪器和备件运送给现场团队。"]
  ],
  actionCategory: "空地协同作业", actionTitle: "FORCEO6 作业流程",
  actionIntro: "无人机勘察树林时，FORCEO6 将机场运送至下一个降落点。",
  steps: [
    ["起飞", "FORCEO6 停在 A 点的平坦地面上。DJI Dock 4 打开，供无人机起飞。"],
    ["空中巡检", "DJI Matrice 5TD 勘察树林，将图像和位置数据回传给团队。"],
    ["转场", "机场关闭后，FORCEO6 驶往 B 点，无人机继续在空中作业。"],
    ["回收", "FORCEO6 停在 B 点的开阔区域，无人机降落至同一座机场。"]
  ],
  actionNotice: "无人机起降时，车辆必须保持静止。",
  rollout: "目标推出时间为 2027 年上半年，取决于 DJI 固件更新。需要 O4 地面站和车载云台支架。",
  specLabels: ["尺寸（长 × 宽 × 高）", "整备质量", "最大载荷", "驱动系统", "铺装路面速度", "混合地形速度", "满载最大爬坡能力", "满载离地间隙", "电池容量", "行驶续航", "对外供电功率", "工作温度"],
  specOverrides: { 3: "双电机 4×4", 5: "空载 20 km/h · 满载 10 km/h", 7: "最小 230 mm", 11: "−30 °C 至 60 °C" },
  specNote: "尺寸不含任务设备。所列续航未注明测试条件。",
  equipmentTitle: "按任务选配",
  equipment: ["Volacom BCAS Mobile 声学设备", "D-80AI 云台相机", "无人机监测设备", "NANUK 960 运输箱"],
  equipmentNote: "使用安装导轨和横杆将设备固定在平台上。"
};

const zhHK: typeof en = {
  category: "自主越野載貨平台", caption: "越野載貨平台", tagline: "運送物資，為作業現場供電。",
  description: "FORCEO6 採用四輪越野底盤和模組化承載結構，可按任務裝載工具、備件及補給，在崎嶇地形運送物資。即使衛星訊號微弱或無法接收，也能跟隨作業人員或在航點之間行駛。",
  back: "全部產品", demo: "預約演示", specs: "關鍵參數", learn: "了解 FORCEO6",
  metrics: ["最大載重", "滿載最大爬坡能力", "對外供電"],
  benefitsTitle: "物資運輸與設備作業",
  benefits: [
    ["在不平地面運輸重載", "雙摩打四驅與獨立懸掛幫助 FORCEO6 通過有車轍的路面。滿載 200 kg 時可攀爬 60% 坡度，最小離地間隙為 230 mm。"],
    ["無需衛星訊號也能導航", "車載感應器可探測周圍最遠 50 m 的地形。FORCEO6 可沿航點行駛、繞開靜止障礙，並在需要騰出轉向空間時倒車。"],
    ["為現場設備供電", "13 kWh 電池可向外部設備輸出最高 5 kW。電池可在 3 分鐘內更換，或在 30 分鐘內從 10% 快充至 90%。"]
  ],
  applicationsTitle: "FORCEO6 的應用場景",
  applicationsNote: "圖片展示配置示例，設備選擇視乎場地與任務。",
  applications: [
    ["機場鳥害防控", "操作人員使用兩台 Volacom BCAS Mobile 聲學設備，引導雀鳥遠離跑道和滑行道。"],
    ["公用設施巡檢", "D-80AI 雲台相機支援在廣角畫面與特寫之間切換，用於查看電線、鐵塔及管道。"],
    ["無人機監測", "FORCEO6 可停在場地外圍監測無人機活動。工作人員根據獲批的飛行計劃核對警報。"],
    ["貨物運輸", "NANUK 960 運輸箱可固定在載貨平台上，將工具、儀器和備件運送給現場團隊。"]
  ],
  actionCategory: "空地協同作業", actionTitle: "FORCEO6 作業流程",
  actionIntro: "無人機勘察樹林時，FORCEO6 將無人機機庫運送至下一個降落點。",
  steps: [
    ["起飛", "FORCEO6 停在 A 點的平坦地面上。DJI Dock 4 打開，供無人機起飛。"],
    ["空中巡檢", "DJI Matrice 5TD 勘察樹林，將影像和位置資料回傳給團隊。"],
    ["轉場", "機庫關閉後，FORCEO6 駛往 B 點，無人機繼續在空中作業。"],
    ["回收", "FORCEO6 停在 B 點的開闊區域，無人機降落至同一座機庫。"]
  ],
  actionNotice: "無人機起降時，車輛必須保持靜止。",
  rollout: "目標推出時間為 2027 年上半年，視乎 DJI 韌體更新。需要 O4 地面站和車載雲台支架。",
  specLabels: ["尺寸（長 × 闊 × 高）", "整備重量", "最大載重", "驅動系統", "鋪裝路面速度", "混合地形速度", "滿載最大爬坡能力", "滿載離地間隙", "電池容量", "行駛續航", "對外供電功率", "工作溫度"],
  specOverrides: { 3: "雙摩打 4×4", 5: "空載 20 km/h · 滿載 10 km/h", 7: "最小 230 mm", 11: "−30 °C 至 60 °C" },
  specNote: "尺寸不含任務設備。所列續航未註明測試條件。",
  equipmentTitle: "按任務選配",
  equipment: ["Volacom BCAS Mobile 聲學設備", "D-80AI 雲台相機", "無人機監測設備", "NANUK 960 運輸箱"],
  equipmentNote: "使用安裝導軌和橫桿將設備固定在平台上。"
};

export function getForce06(locale: Locale) {
  const copy = { en, "zh-cn": zhCN, "zh-hk": zhHK }[locale];
  const overrides: Partial<Record<number, string>> = copy.specOverrides;
  const specifications = copy.specLabels.map((label, index) => [label, overrides[index] ?? values[index]]);
  const highlights = copy.metrics.map((label, index) => [label, [values[2], "60%", values[10]][index]]);
  return { ...copy, specifications, highlights };
}
