import Image from "next/image";
import type { Locale } from "@/data/hyper";

const labels = {
  en: ["HAiF deployments and testing", "Robots deployed", "Patrol missions", "Testing hours"],
  "zh-cn": ["HAiF 部署与测试数据", "机器人部署数量", "巡逻任务次数", "测试小时数"],
  "zh-hk": ["HAiF 部署與測試數據", "機器人部署數量", "巡邏任務次數", "測試小時數"]
};

export function DeploymentStats({ locale }: { locale: Locale }) {
  const [heading, ...metrics] = labels[locale];
  return <div className="section-shell relative">
    <h2 className="mb-5 text-sm font-semibold text-[var(--brand-link-light)]">{heading}</h2>
    <Image unoptimized src="/images/brochures/testing.webp" alt={heading} width={1672} height={941}
      className="mb-6 h-auto w-full rounded-[var(--card-radius)]" />
    <dl className="mb-12 grid grid-cols-3 gap-3 border-y border-slate-300 py-6 md:gap-8">
      {metrics.map((label, index) => <div key={label} className="flex flex-col-reverse justify-end gap-2">
        <dt className="text-xs text-slate-600 md:text-base">{label}</dt>
        <dd className="text-[clamp(1.3rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight">
          {["200+", "3,000+", "1,000+"][index]}
        </dd>
      </div>)}
    </dl>
  </div>;
}
