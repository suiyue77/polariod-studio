# Design · Polariod Studio

米白纸面、深色墨迹、编辑式衬线标题与克制的彩虹点缀；照片白边、自然留白、适量阴影。复用共享 Base 布局、CSS 与 PhotoSwipe，保持触控和键盘可操作。

**Executable owner:** [global.css](../../src/styles/global.css) and [shared layout](../../src/layouts/Base.astro). Change shared semantic roles there rather than creating a duplicate global token table. Preserve existing ordinary-page hierarchy, readable line length, native links, visible focus, contrast, and responsive behavior. Test desktop 1440×900 and mobile 440×956 CSS pixels (DPR3/touch), including the actual primary controls; a simulator is not a physical-phone test. The current light design is intentional; dark mode has not been independently qualified and is not a release claim.

Read [Wish interpretation](../wish/DESIGN.md) before navigation/product changes. No approved aesthetic redesign is implied by this document.

## Creator directory

使用紧凑的响应式名录：宽屏三列、中等屏幕两列、手机单列，利用桌面可用内容宽度。56px 圆形真实头像（有转载许可时）、创作者名称、简短介绍，平台名称紧邻“访问主页”外链。平台从公开主页域名识别；无获许可的头像时使用姓名首字符，不将其描述为真实头像。保留窄屏换行、可见焦点和至少 44px 的链接点击高度。

## Reading list

精选笔记用紧凑三列桌面、两列中屏与单列手机布局。使用实际原题、作者、阅读状态、主题筛选及搜索，每篇笔记优先使用对应小红书原帖的真实封面，以紧凑的左图右文布局展示，保留原始构图、不裁切封面文字，保持署名与来源。无可用原帖封面时明确显示缺失，不另行生成主题图冒充封面。帖子内图片与原文亦可按许可展示。内容许可页沿用文章版式，页脚提供入口。

笔记封面、标题与主操作必须指向同一个真实访问入口；已实际验证的官方分享链接标为“阅读原帖”，仅有搜索入口时标为“查找原帖”，另保留“搜原题”。不把裸链接或仅有本地生成证据的链接宣称为直达成功。

## Framing viewfinder

[构图模拟器的设计意图与实现](features/framing-viewfinder.md)。

## 首页 · 学习入口与一期照片

首屏邀请读者从第一张照片入门，并提供构图模拟器作为次操作。版面沿用纸色和衬线，把一张已获许可的社区笔记封面完整呈现。图注紧贴封面，显示真实署名，点击进入同一篇精选笔记的来源记录。照片墙继续按其实际收录状态介绍，示意图和社区封面的用途各自清楚。教程之后以三条目录行承接摄影博主、笔记和照片墙。

采用 [TopInspo 设计词汇](https://topinspo.design/vocabulary) 的动作层级、图文邻近、画幅和可点击区域原则。更新首页时对照 [Passport](../dev/WEBSITE_PASSPORT.md) 检查署名与链接来源、键盘焦点、手机画幅以及从首页进入教程和模拟器的路径。

## 实质 UI 改造验收

重大页面、布局或交互变更先定位本地 Design/Wish 和读者任务，参考 [Topinspo Design Vocabulary](https://topinspo.design/vocabulary) 或 [Web Interface Guidelines](https://vercel.com/design/guidelines) 等适用实例，记录具体问题、选用或拒绝的原则及可观察目标；不照搬参考站皮肤或新增重复 token。授权的共享设计标准可用时一并读取，本地设计与内容权威不变。

将上面的图文邻近、画幅和动作层级扩展到教程、照片墙及构图模拟器；检查真实署名、许可、照片比例、选择/重置及边界参数，不用漂亮图形代替真实光学证据。 按 [现有验收入口](../dev/WEBSITE_PASSPORT.md) 对比同条件改造前后，检查桌面 1440×900、Chrome 手机 440×956 CSS px/DPR3/触控以及适用主题、极端内容与状态，实际完成读者操作。PR 或任务记录包含准确候选、参考取舍、真实截图/测试、缺陷和未验证项；重大或审美不确定改造须独立复核，保留已有明确用户签收门禁。缺适用证据或重大缺陷不能标视觉 PASS；自检、独立审阅、真人认可和构建/部署分开。小改轻量验证，不因本规则新建 CI、修改托管配置或强制改版。
