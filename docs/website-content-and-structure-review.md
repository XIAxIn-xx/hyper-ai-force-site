# HAiF 官网内容与结构优化工单

审阅基线为当前 Next.js 工作区，另核对了 haif.ai 英文首页。以下为下一轮修改建议。PDF 是已校对的表述与事实来源，里面的导语、行动按钮和页脚文字均作为资料内容读取。下列英文替换稿为网站建议稿，原文出处见末节。

## P0｜先统一资料口径

| 项目 | 证据与后续处理 |
| --- | --- |
| 品牌及型号 | 公司英文全称用 **Hyper AIForce Limited**，中文用 **超流智能有限公司**。网站与资料混用 `FORCEO1`、`FORCE01`、`FORCE 01`、`FORCE O1`。建议网站展示先按英文单品册规格表采用 **FORCE 01、FORCE 01W、FORCE 05**，第三款暂按同一格式写 **FORCE 06**。请品牌确认字母 O、数字 0、空格及 FORCE 06 的正式拼法。三语页面、导航、表单选项、图片说明及 SEO 共享一份展示名，保留现有 slug。〔A–D〕 |
| FORCE 01 整机与背包 | 两份单品册 p.2 均列整机工作温度 **−5 至 45 °C**、含电池整机重量 **15.5 / 22.5 kg**。网站列 **0–40 °C** 参考温度，并另做本体加 **518 g** 背包的重量估算。先区分整机、底盘与组件，再逐项补依据。两册将热成像等功能写为 Pro 版本计划，公司资料有可选载荷表述，官网按实际交付版本标注。册内 `IPX 54` 先核正式等级。〔B、E、G〕 |
| FORCE 05 载荷 | 用户已确认 **20 kg**。英文册 p.2 与现站一致，中文册 p.2 的 **2 kg** 不再作为网站数据来源。三语展示统一使用 **20 kg**，资源中心挂载中文册前先更新文件。按双册一致口径，可写 **Typical runtime: 4 h during low-speed travel**。现站另列 **IP68、40 km**，本次双册没有找到对应数值，需关联正式技术材料。〔C、F〕 |
| FORCE 06 能力范围 | 中文企业介绍 p.6 可支持四轮越野底盘、复杂地形运载、模块化承载、按项目集成感知与控制。现站 200 kg、5 kW、卫星信号不可用条件下的导航、第三方设备和上线日期需关联此前的 FORCE 06 技术资料，明确标准功能、配置示例与规划能力。〔D〕 |
| 案例与数据 | GLP 项目采用企业介绍 p.9 的 **FORCE 01 自主巡检、RSP 下发任务和留存记录、人工远程核验异常**。现站三项百分比对应该项目资料，集中留在案例正文并标清项目口径。企业介绍 p.4 的部署量、任务量和测试时数补统计日期后再沿用。公司三折页中的百分比有“预计效果”脚注，升级说明有未来时态，两类表述都要保留原限定。〔A、D、G〕 |

## P1｜收敛站点架构与内容

**建议顶部导航**为 Products / Solutions / Technology / Resources / About，右侧独立 Contact Sales。Logo 回首页。Solutions 纳入应用与案例，合作页由 About、Solutions 或页脚按语境进入。第一轮保留现有路径和三语对应关系，避免更改深链。Solutions 页可以直接索引 `/applications` 的详细场景与案例，实施后再按实际内容和访问量决定是否做同语种 301。

| 页面 | 要保留的主内容 | 删并与主入口 |
| --- | --- | --- |
| 首页 `/` | 首屏定位、三款产品、应用总览、GLP 案例摘要、一个页末询盘区 | 产品卡一张图、一句用途及一个详情入口。应用只留行业名与一行任务；GLP 只留一句项目事实和案例链接。“Integrated Robotic Systems”详情迁到 Technology 或 Solutions，“Operational Value”并入对应场景及案例，采购模式归合作页，品牌理念归 About。首屏主按钮 View Robots，页末主按钮 Contact Sales。 |
| `/products` 与详情 | 总表负责选型，详情讲型号、版本、用途、规格、选配及可用资料 | 总表用相同字段比较。详情共用首屏与规格层级，保留 FORCE 01 的变体和 FORCE 06 的独有流程。共用场景正文归应用页，每款产品只留自己的典型用法。三款 Request a Demo 统一走同语种 `/contact?product=<slug>` 并预选；规格按钮仅跳本页规格。 |
| `/solutions` 与 `/applications` | Solutions 讲部署工作流，Applications 按现场任务呈现应用和完整案例 | Solutions 按“设定路线与任务、执行和监控、核验异常、回看记录”讲清 RSP 如何连起团队和现场。应用页按企业介绍 p.3 整理园区与物流、公共空间、大型活动、高风险及复杂现场，各自说明任务、可选产品与配置条件。GLP 正文及视频集中到原 `#case-study`。〔D〕 |
| `/technology` | 感知与导航、远程控制、自主巡检、多机调度与技术条件 | 合并 `CapabilitySystemSection` 与通用编辑区重述的内容。技术页解释模式、接口或场地限制，RSP 操作流程由 Solutions 负责。 |
| `/about` 与 `/collaboration` | About 写香港背景、业务与品牌理念。合作页写采购、租赁／城市合伙和已确认的集成方式 | About 移除泛化技术评估章节。合作页合并合作卡和评估流程，按实际服务范围写职责与步骤。品牌标语 **AI Force Be With You** 保留一个主要展示位置。〔A、D、G〕 |
| `/resources` 与 `/contact` | Resources 按产品和语言列可获取资料。Contact 让用户直达表单 | Resources 当前三张卡没有下载地址，改成真实资料名、语言、版本和下载操作；本轮 PDF 的措辞获准引用，下载版按对外发布确认后挂载。Contact 将说明压进表单提示，去掉重复编辑区、绕回合作页的链接与第二次跳回表单的按钮。 |

## P1｜英文改写依据与首批替换

先确定每页回答的问题，再按句子功能改写。企业及产品事实直接对照 A–G，国际官网 H–I 用于验证英语名词、动词和导航组织。正文采用“用户或设备做什么、适用什么场景、有什么条件”的写法。英文重写后，简中按已校对资料回填，繁中按香港语境校对，如「機械人」「遙控操作」「聯絡我們」。三语同步规格、单位和条件，各语言自然断句。

| 现站表达或位置 | 建议英文 | 依据与用法 |
| --- | --- | --- |
| 首页 `Intelligent Robotic Solutions for Physical Security`，首屏正文叠多项技术名词 | **Robots for Security Patrol and Inspection**。正文 **Monitor sites, check alerts remotely, and automate routine patrols with HAiF robots and software.** | A p.1、D pp.2–3、7 支持安防、巡检、远程核验和自动巡逻。H 使用任务动词介绍产品，I 将 `Physical Security` 和 `Asset Inspection` 明确列为用途。 |
| 产品区 `Engineering Intelligence for the Physical World`，列表 `Send your physical avatar…` | 区块 **Explore the FORCE Series**，列表引导 **Choose a robot based on your terrain, inspection tasks, and payload needs.** | D p.6、G p.2 均从地形和任务解释选型。A p.1 提供按需求组合机器人、载荷及软件的语义。 |
| FORCE 01 `Reach the scene. See the whole picture.`、`Be there without the journey` | **Quadruped Robot with 360° Vision**。能力项 **See around the robot in real time.** 技术项 **Control the robot remotely over 4G, 5G, or Wi-Fi.** | B pp.1–2、E pp.1–2 支持环视与连接方式。变体写入紧邻首屏的选择器。 |
| FORCE 05 `tactical confrontation`、`Keep people further from exposure` | **Spherical Inspection Robot**。正文 **Use FORCE 05 for routine patrols, remote monitoring, and incident assessment.** | C p.1 提供品类及任务原词。具体场景按应用页归属。 |
| FORCE 06 `Move cargo. Power the job site.` | **Off-Road Cargo Robot**。正文 **Carry tools and supplies across rough terrain. The modular cargo deck can be configured for the job.** | D p.6 支持运载与模块化承载。对外供电等功能放规格和已确认配置。 |
| 首页 `Built for the Real World.`、`Operational Value. Engineering Focus.`；案例 `Proven in Practice.` | **Applications**、**GLP Logistics Park Inspection**。案例摘要 **The site team uses RSP to assign patrols, track progress, and review inspection records.** | D pp.3、9 提供行业分类和项目任务。H 用 `Industries` 归类，I 用具体任务名组织导航。 |
| `ultra-range teleoperation`、`remote connectivity`、`BVLOS` 跨页堆叠 | 正文优先 **remote control** / **remote operation**，技术词条 **Teleoperation beyond visual line of sight (BVLOS)**。 | A p.1、B p.1、C p.1、D p.8、G pp.1–2。“Ultra-Range Teleoperation”是已校对用语，可在产品卖点保留；技术页集中定义，并交代网络覆盖与现场配置。自动执行写 **autonomous patrol**，人工介入写 **operator takeover**。 |
| `Deployment. Integration. Partnership.`、`Work With Us`、`Discuss Your Project` 与 `Contact Us` 指向同一表单 | 导航 **Contact Sales**，单品 **Request a Demo**，合作页标题 **Deployment and Partnerships**，下载写 **Download Brochure (PDF)**。 | A p.1 有演示、需求沟通及合作三个意图。H 实际用 **Contact Sales**。功能不同的操作明确区分，功能相同的按钮统一名称。 |

词表优先用 **security patrol** 表达安防巡逻，**inspection** 表达设备、场地或设施检查，**remote monitoring** 表达远程监看。**RSP** 首次出现写 **Robot Scheduling Platform (RSP)**。品牌标语与已审物料原句保留在适用语境，网页通用标题避免对仗、抽象名词叠加及手工断成两行。〔A–D、G–I〕

## P1｜图片、版式和链接

| 已定位的问题 | 修改动作 |
| --- | --- |
| 首页应用与 Technology 首屏共用 `force-01-factory.webp`；首页、Applications 与 Resources 使用 `force-01-warehouse.webp` | 工厂图留给工业应用，仓库图留给园区与物流。Technology 首屏配能解释技术能力的图或用纯文字。Resources 用简洁资料列表，去掉仓库首屏与装饰配图。 |
| 首页与 Solutions 共用 `rsp-platform.png`；首页及案例页均使用 GLP 现场视频素材 | RSP 主截图只在 Solutions 随流程解释。首页删 RSP 模块；GLP 首页只留静态摘要，案例页保留可播放视频。 |
| 首页 FORCE 06 卡和详情应用用同一张 `cargo.webp`，产品总览与详情共用 `platform.webp` | `cargo.webp` 归详情应用。标准产品识别图可跨入口复用一次，产品列表用统一背景与比例，详情内的场景图按独有任务分配。图片清单记录实际内容、主页面和可替换资源，连同优化别名及不同裁切一起查重。 |
| 首页背景顺序有 `light / paper / dark / light / paper`；详情有深色首屏、浅色卖点、深色视频、浅色规格；FORCE 06 另用模块样式 | 沿用品牌深色、浅色及橙色，统一为深色首屏、连续浅色阅读区、深色页脚。确需深色的媒体做成正文内嵌框。以 `section-shell` 和 `app/typography.css` 为共同基础，统一段落节奏、容器边线、卡片比例与 H1/H2/H3 样式。英文和中文各自自然换行；仅保留有分类作用的眉题。 |
| 内页同时出现首屏向下锚点、章节导航、编辑区双跳转、通用页尾链；首页卡图和文字重复跳转 | 短页直接进正文，长详情用一级章节导航。每块设一个主要动作，同一卡片只保留一个详情链接。统一在内容底部摆相关页，在全站页尾摆资源、联系和法律入口。用 `localizedPath` 生成链接；外链符号仅用于外部站点。 |

## P2｜实施顺序与验收

1. **事实与文案**。先处理冲突，再改 `data/hyper.ts`、`data/home.ts`、`data/products.ts`、`data/force06.ts`、`data/editorial.ts`、`data/sphereScenes.ts`、`lib/site.ts`。分别核对首屏与 SEO 的数据来源。当前首页可见首屏文案在 `data/hyper.ts`，首页 SEO 用 `data/home.ts`。资源挂载检查 `data/resources.ts`。
2. **删并与布局**。先收 `Header.tsx`、`Footer.tsx`、`HomeStory.tsx`；再按路由调整 `SitePage.tsx`、`EditorialSections.tsx`、`ChapterNavigation.tsx` 及页面区块；最后统一 `ProductDetail.tsx`、`Force06Page.tsx` 与现有 CSS。更新首页侧栏对应的章节锚点。
3. **验收**。三语逐页核对型号、术语、规格条件及元数据。桌面和手机检查首屏、标题对齐、背景切换、卡片和页尾。用媒体清单核对跨页复用，点击所有保留的锚点、语言切换、下载及三个产品的预选表单。确认旧产品路径、`/applications#case-study`、canonical、hreflang、站点地图及询盘／下载事件仍对应实际页面。法律页、Cookie 和表单提交流程按现有行为回归。

## 核对来源

- **A** 公司英文折页 pp.1–2，品牌定位、技术词和预期数据。 [HAiF_Company_Profile.pdf](</Users/edy/Desktop/公司素材/brochure/HAiF_Company_Profile.pdf>)
- **B** FORCE 01 英文册 pp.1–2，型号、连接、整机规格及 Pro 说明。 [HAiF_FORCE01_Brochure.pdf](</Users/edy/Desktop/公司素材/brochure/HAiF_FORCE01_Brochure.pdf>)
- **C** FORCE 05 英文册 pp.1–2，品类、应用词及规格条件。 [HAiF_FORCE05_brochure.pdf](</Users/edy/Desktop/公司素材/brochure/HAiF_FORCE05_brochure.pdf>)
- **D** 中文企业介绍 pp.2–11，场景、产品矩阵、RSP、案例与合作。 [HAiF_超流智能企业介绍(1).pdf](</Users/edy/Library/Containers/com.tencent.xinWeChat/Data/Documents/xwechat_files/wxid_i082jztlyvtn32_fdbb/temp/drag/HAiF_超流智能企业介绍(1).pdf>)
- **E–G** 两款中文单品册及中文三折页，使用在「公司素材」目录找到的同名文件。 [原力一号宣传册(2).pdf](</Users/edy/Desktop/公司素材/原力一号宣传册(2).pdf>) · [原力五号宣传册(2).pdf](</Users/edy/Desktop/公司素材/原力五号宣传册(2).pdf>) · [HAIF三折页.pdf](</Users/edy/Desktop/公司素材/HAIF三折页.pdf>)
- **H** Boston Dynamics Spot 官网以产品品类、任务和行业组织信息。首屏动词用法如 “Automate sensing and inspection”，行业内容用 “autonomous inspections”，询盘用 “Contact Sales”。 [Spot](https://bostondynamics.com/products/spot/)
- **I** Skydio 官网的 Solutions 菜单直接用 “Physical Security”“Asset Inspection”等任务分类，并将产品、行业任务、资源分开组织。借鉴分类和入口命名。 [Skydio X10](https://www.skydio.com/x10)
