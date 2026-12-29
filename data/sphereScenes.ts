import type { Locale } from "@/data/hyper";

const stories = {
  emergency: [
    ["Emergency Response Support", "Live video feeds and footage recording."],
    ["应急响应支援", "提供实时图传与影像留存，辅助情况确认与过程回看。"],
    ["應急響應支援", "提供實時圖傳與影像留存，輔助情況確認與過程回看。"],
  ],
  park: [
    ["A presence along everyday routes", "Observe park paths and shared spaces remotely, helping teams check conditions before sending staff."],
    ["沿日常路线，延伸现场视野", "从公园步道到社区公共空间，远程查看现场情况，为管理人员安排巡查提供依据。"],
    ["沿日常路線，延伸現場視野", "從公園步道到社區公共空間，遠端查看現場情況，為管理人員安排巡查提供依據。"],
  ],
  street: [
    ["Public Safety Patrol", "Routine patrols and remote monitoring."],
    ["公共安全巡检", "适用于长距离、大范围的公共区域，帮助值守人员了解现场情况，减少重复到场查看。"],
    ["公共安全巡檢", "適用於長距離、大範圍的公共區域，幫助值守人員了解現場情況，減少重復到場查看。"],
  ],
  solar: [
    ["Remote Inspection", "Operators can inspect routes between solar arrays and check alerts remotely."],
    ["远程巡检", "可沿预设路线巡检，实时回传现场画面，减少人工往返，提升长距离巡检效率。"],
    ["遠程巡檢", "可沿預設路線巡檢，實時回傳現場畫面，減少人工往返，提升長距離巡檢效率。"],
  ],
  stadium: [
    ["Event Security", "Event security and incident assessment at sporting events and exhibitions."],
    ["灵活部署", "根据舞台布局与客流变化，远程调整机器人的巡查点位，覆盖出入口和观众区外围。"],
    ["靈活部署", "根據舞台佈局與客流變化，遠程調整機器人的巡查點位，覆蓋出入口和觀眾區外圍。"],
  ],
  parking: [
    ["Car Park Inspection", "Live video enables remote assessment of suspicious areas."],
    ["车库巡检", "通过实时视频传输，支持操作人员远程查看和评估可疑区域的现场情况。"],
    ["車庫巡檢", "通過實時影片傳輸，支持操作人員遠程查看和評估可疑區域的現場情況。"],
  ],
  port: [
    ["Port Patrol", "Wide-area coverage with fewer on-site checks."],
    ["港区巡查", "常态巡查，远程掌握。"],
    ["港區巡查", "常態巡查，遠程掌握。"],
  ],
  hospital: [
    ["Keep emergency approaches in view", "Check access conditions and surroundings remotely to support site coordination while keeping emergency routes clear."],
    ["急诊入口，关注通行与现场秩序", "远程查看入口通行和周边情况，辅助现场协调；部署路线需避让急救通道。"],
    ["急診入口，關注通行與現場秩序", "遠端查看入口通行和周邊情況，輔助現場協調；部署路線需避讓急救通道。"],
  ],
  terminal: [
    ["Airports and Stations", "For high-traffic public spaces, help teams reduce blind spots, detect unusual activity, and respond faster."],
    ["机场与车站", "缩小视野盲区，更快发现异常。"],
    ["機場與車站", "縮小視野盲區，更快發現異常。"],
  ],
} as const;

export function sphereStory(locale: Locale, scene: keyof typeof stories) {
  const [title, body] = stories[scene][locale === "en" ? 0 : locale === "zh-cn" ? 1 : 2];
  return { title, body };
}
export function sphereStoryForImage(locale: Locale, src: string) {
  const scene = src.match(/force-05-(\w+)\.webp$/)?.[1];
  return scene && scene in stories ? sphereStory(locale, scene as keyof typeof stories) : undefined;
}
