# Website Passport · Polariod Studio

Profile: full. Canonical serving URL: https://polariod-studio.vercel.app/

| Area | Owner / check |
|---|---|
| W01 Reader | `src/lib/agent-reader.ts`, `src/pages/agent/index.astro`, `src/pages/agent/site.json.ts`, `public/llms.txt`; verify built output via `npm run check:reader`. |
| W02 Design | [Design](../design/README.md), `src/styles/global.css`, `src/layouts/Base.astro`. |
| W03 Responsive | MacBook Chrome at 1440×900, landscape tablet WebKit at 1376×1032 DPR 2, and portrait phone WebKit at 440×956 DPR 3. Tablet and phone use mobile and touch emulation. Report the engine and viewport used. Run extra profiles only for a specific regression or separate acceptance contract. Exercise the actual links and controls and report checks that were not run. |
| W04 Expression | [Wish](../wish/LATEST.md) and actual content/source definitions; distinguish known facts, suggestions and missing evidence. |
| W05 Engineering | `package.json`, lockfile, Astro source; clean install and static build. |
| W06 CI | DEPLOY_ONLY; [Dev direction](LATEST.md) and actual hosting workflow/config. Do not infer production from local build. |
| W07 Security | Public content only; no credentials, private records, unauthorized assets or internal control-plane metadata. Verify actual publish scope. |
| W08 Accessibility/performance | Test focus, navigation, overflow, image states and relevant interaction/loading; retain limitations of browser emulation and external dependencies. |
| W09 Governance | [AGENTS](../../AGENTS.md), [Wish](../wish/README.md), [Dev](README.md), [Design](../design/README.md). |

Freshness: the reader is a source-derived catalog, not a real-time status claim. Any future checked/updated claim needs its real source instant and visible PT/SGT display with supported precision. This map is an implementation contract, not a blanket compliance certification.

首页改动验收采用 [首页 Design](../design/README.md#首页--学习入口与一期照片)。以同视口截图对照首屏动作与图文关系，检查已获许可封面的真实尺寸和相邻署名，实际走到同一篇来源、教程和构图模拟器。独立记录浏览器、构建、Reader、许可与生产回读结果。
