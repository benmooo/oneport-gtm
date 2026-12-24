import { Link } from "@tanstack/react-router";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import type { ComponentType } from "react";

import { cn } from "@/lib/cn";
import { baseOptions } from "@/lib/layout.shared";
import { gitConfig } from "@/lib/shared";

interface IconProps {
  className?: string;
}

interface DocLink {
  accent: string;
  description: string;
  eyebrow: string;
  href: string;
  icon: ComponentType<IconProps>;
  title: string;
}

const ArrowRightIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <path d="M5 12h14" />
    <path d="m12 5 6 7-6 7" />
  </svg>
);

const ArrowUpRightIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

const BookOpenIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <path d="M12 7v14" />
    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
  </svg>
);

const SplitIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <path d="M16 3h5v5" />
    <path d="M8 3H3v5" />
    <path d="M12 22v-8.3a4 4 0 0 0-1.2-2.9L3 3" />
    <path d="m15 9 6-6" />
  </svg>
);

const LayersIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <path d="M12.8 2.2a2 2 0 0 0-1.6 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0l8.6-3.9a1 1 0 0 0 0-1.8z" />
    <path d="m22 17.7-9.2 4.1a2 2 0 0 1-1.6 0L2 17.7" />
    <path d="m22 12.7-9.2 4.1a2 2 0 0 1-1.6 0L2 12.7" />
  </svg>
);

const MonitorIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <rect height="14" rx="2" width="20" x="2" y="3" />
    <path d="M8 21h8" />
    <path d="M12 17v4" />
  </svg>
);

const ServerIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <rect height="8" rx="2" width="20" x="2" y="2" />
    <rect height="8" rx="2" width="20" x="2" y="14" />
    <path d="M6 6h.01" />
    <path d="M6 18h.01" />
  </svg>
);

const BracesIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
    <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
  </svg>
);

const DatabaseIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 3 0 0 0 18 0V5" />
    <path d="M3 12a9 3 0 0 0 18 0" />
  </svg>
);

const DesktopIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <rect height="14" rx="2" width="13" x="2" y="4" />
    <path d="M8 18v3" />
    <path d="M5 21h6" />
    <rect height="10" rx="1.5" width="7" x="15" y="10" />
  </svg>
);

const SparklesIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" />
    <path d="M20 3v4" />
    <path d="M22 5h-4" />
    <path d="M4 17v2" />
    <path d="M5 18H3" />
  </svg>
);

const CubeIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.75}
    viewBox="0 0 24 24"
  >
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </svg>
);

const docLinks: DocLink[] = [
  {
    title: "文档总览",
    eyebrow: "Overview",
    description:
      "核心约束、当前技术基线与项目入口，一页了解 Oneport GTM 工程全貌。",
    href: "",
    icon: BookOpenIcon,
    accent: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    title: "为什么选择这套技术栈",
    eyebrow: "Architecture Decisions",
    description:
      "从产品形态、Electron 嵌入与 SSO 约束出发，理解关键取舍与被放弃的方案。",
    href: "why-this-stack",
    icon: SplitIcon,
    accent: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  {
    title: "技术栈详解",
    eyebrow: "Tech Stack",
    description: "逐项说明每个选型的职责、所在目录、常用命令与维护约定。",
    href: "tech-stack",
    icon: LayersIcon,
    accent: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  },
];

const stats = [
  { value: "3", label: "应用" },
  { value: "4", label: "共享包" },
  { value: "10", label: "Agent Skills" },
];

const layers = [
  {
    name: "客户端",
    path: "apps/web",
    description: "工作台与 Electron iframe 入口",
    tech: "React 19 · TanStack Router · Tailwind CSS",
    icon: MonitorIcon,
    accent: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    name: "服务端",
    path: "apps/server",
    description: "HTTP 中间件、日志与可观测性",
    tech: "Bun · Hono · evlog · Sentry",
    icon: ServerIcon,
    accent: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  {
    name: "API 契约",
    path: "packages/api",
    description: "端到端类型安全与开放接口",
    tech: "oRPC · Zod · OpenAPI",
    icon: BracesIcon,
    accent: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  },
  {
    name: "数据层",
    path: "packages/db",
    description: "Schema、迁移与复杂查询",
    tech: "Drizzle ORM · PostgreSQL",
    icon: DatabaseIcon,
    accent: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  },
] as const;

const principles = [
  {
    title: "端到端类型安全",
    description: "路由、API 契约与数据库 schema 共享类型，重构时由编译器兜底。",
    icon: BracesIcon,
    accent: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    title: "Electron 嵌入友好",
    description:
      "页面保持 iframe 友好，规划 /desktop/handoff 与无第三方 Cookie 的凭证交接。",
    icon: DesktopIcon,
    accent: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  {
    title: "AI 协作规范",
    description:
      "Ultracite、AGENTS.md 与 10 个项目级 Skills，让 agent 遵循同一套规则。",
    icon: SparklesIcon,
    accent: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  },
  {
    title: "清晰的 Monorepo 边界",
    description:
      "pnpm + Turborepo 管理 3 个应用与 4 个共享包，独立构建、按需复用。",
    icon: CubeIcon,
    accent: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  },
];

const baseline = [
  "React 19",
  "TanStack Router",
  "Vite 8",
  "Tailwind CSS v4",
  "Hono",
  "oRPC",
  "PostgreSQL",
  "Drizzle ORM",
  "Bun",
  "Fumadocs",
];

export function LandingPage() {
  return (
    <HomeLayout {...baseOptions()}>
      <div className="relative flex flex-1 flex-col overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="landing-grid absolute inset-0" />
          <div className="landing-aurora absolute inset-x-0 top-0 h-[640px]" />
        </div>

        <section className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 pt-20 pb-14 text-center sm:pt-28 sm:pb-20">
          <div className="border-fd-border bg-fd-card/70 text-fd-muted-foreground mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium shadow-sm backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-blue-500" />
            </span>
            Oneport GTM · Engineering Handbook
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Oneport GTM{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-300 dark:to-cyan-300">
              工程文档
            </span>
          </h1>

          <p className="text-fd-muted-foreground mt-5 max-w-2xl text-base leading-7 text-pretty sm:text-lg">
            架构决策、技术栈说明与开发指南
          </p>
          <p className="text-fd-muted-foreground/80 mt-2 max-w-xl text-sm leading-6 text-pretty">
            记录业务约束下的每一次关键选型，让团队成员与 AI agent
            共享同一份工程上下文。
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              className="group bg-fd-primary text-fd-primary-foreground focus-visible:ring-fd-ring focus-visible:ring-offset-fd-background inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-medium shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              params={{ _splat: "" }}
              to="/docs/$"
            >
              打开文档
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </Link>
            <Link
              className="border-fd-border bg-fd-card/60 text-fd-foreground hover:bg-fd-accent/60 focus-visible:ring-fd-ring focus-visible:ring-offset-fd-background inline-flex h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium backdrop-blur transition-[background-color,border-color] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              params={{ _splat: "why-this-stack" }}
              to="/docs/$"
            >
              <SplitIcon className="text-fd-muted-foreground size-4" />
              了解设计取舍
            </Link>
          </div>

          <dl className="divide-fd-border border-fd-border bg-fd-card/50 mt-10 grid w-full max-w-lg grid-cols-3 divide-x rounded-2xl border shadow-sm backdrop-blur">
            {stats.map((stat) => (
              <div
                className="flex flex-col items-center gap-0.5 px-4 py-4"
                key={stat.label}
              >
                <dt className="text-fd-muted-foreground order-2 text-xs">
                  {stat.label}
                </dt>
                <dd className="order-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="quick-start-heading"
          className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 sm:pb-20"
        >
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-blue-600 uppercase dark:text-blue-400">
                Documentation
              </p>
              <h2
                className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl"
                id="quick-start-heading"
              >
                从三份核心文档开始
              </h2>
            </div>
            <p className="text-fd-muted-foreground max-w-sm text-sm leading-6">
              覆盖架构决策、技术选型与开发约定，适合新成员快速上手，也方便 AI
              agent 检索。
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {docLinks.map(
              ({ title, eyebrow, description, href, icon: Icon, accent }) => (
                <Link
                  className="group border-fd-border bg-fd-card/60 hover:bg-fd-card focus-visible:ring-fd-ring focus-visible:ring-offset-fd-background relative flex flex-col rounded-2xl border p-5 text-left shadow-sm backdrop-blur transition-[transform,border-color,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:border-blue-500/30 hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  key={title}
                  params={{ _splat: href }}
                  to="/docs/$"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "inline-flex size-10 items-center justify-center rounded-xl",
                        accent
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="text-fd-muted-foreground group-hover:bg-fd-accent group-hover:text-fd-foreground inline-flex size-8 items-center justify-center rounded-lg transition-[color,background-color]">
                      <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                    </span>
                  </div>
                  <span className="text-fd-muted-foreground text-[11px] font-medium tracking-[0.14em] uppercase">
                    {eyebrow}
                  </span>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="text-fd-muted-foreground mt-2 flex-1 text-sm leading-6">
                    {description}
                  </p>
                </Link>
              )
            )}
          </div>
        </section>

        <section
          aria-labelledby="architecture-heading"
          className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 sm:pb-20"
        >
          <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
            <div className="border-fd-border bg-fd-card/40 flex flex-col justify-center rounded-2xl border p-6 shadow-sm backdrop-blur sm:p-8">
              <p className="text-xs font-medium tracking-[0.18em] text-blue-600 uppercase dark:text-blue-400">
                Architecture
              </p>
              <h2
                className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl"
                id="architecture-heading"
              >
                一个请求如何穿过系统
              </h2>
              <p className="text-fd-muted-foreground mt-4 text-sm leading-6 sm:text-base">
                从浏览器 / Electron iframe 到
                PostgreSQL，每一层只承担清晰的职责。前端保持轻量 SPA，后端与 API
                契约独立演进。
              </p>
              <ul className="text-fd-muted-foreground mt-6 space-y-2.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-500"
                  />
                  静态 SPA 产物，可独立部署与长期缓存
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-500"
                  />
                  oRPC 同时输出类型安全 RPC 与 OpenAPI
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo-500"
                  />
                  Drizzle 提供可预测的 SQL 与迁移工作流
                </li>
              </ul>
              <div className="mt-7">
                <Link
                  className="group text-fd-foreground focus-visible:ring-fd-ring focus-visible:ring-offset-fd-background inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none dark:hover:text-blue-400"
                  params={{ _splat: "tech-stack" }}
                  to="/docs/$"
                >
                  查看完整技术栈详解
                  <ArrowRightIcon className="text-fd-muted-foreground size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                </Link>
              </div>
            </div>

            <div className="border-fd-border bg-fd-card/60 rounded-2xl border p-4 shadow-sm backdrop-blur sm:p-6">
              <div className="mb-4 flex items-center justify-between px-1">
                <span className="text-fd-muted-foreground font-mono text-xs">
                  request-flow
                </span>
                <div aria-hidden="true" className="flex gap-1.5">
                  <span className="bg-fd-border size-2 rounded-full" />
                  <span className="bg-fd-border size-2 rounded-full" />
                  <span className="bg-fd-border size-2 rounded-full" />
                </div>
              </div>
              <ol className="relative flex flex-col gap-2.5">
                {layers.map((layer, index) => (
                  <li
                    className="border-fd-border/80 bg-fd-background/70 hover:bg-fd-background relative flex items-center gap-3 rounded-xl border p-3.5 transition-[border-color,background-color] hover:border-blue-500/30"
                    key={layer.path}
                  >
                    <span
                      className={cn(
                        "inline-flex size-10 shrink-0 items-center justify-center rounded-lg",
                        layer.accent
                      )}
                    >
                      <layer.icon className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="text-sm font-semibold">
                          {layer.name}
                        </span>
                        <code className="bg-fd-muted text-fd-muted-foreground rounded px-1.5 py-0.5 font-mono text-[11px]">
                          {layer.path}
                        </code>
                      </div>
                      <p className="text-fd-muted-foreground mt-1 truncate text-xs">
                        {layer.description}
                      </p>
                      <p className="text-fd-muted-foreground/80 mt-0.5 truncate font-mono text-[11px]">
                        {layer.tech}
                      </p>
                    </div>
                    <span className="text-fd-muted-foreground/70 hidden font-mono text-[11px] sm:block">
                      0{index + 1}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="principles-heading"
          className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 sm:pb-20"
        >
          <div className="mb-6 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-blue-600 uppercase dark:text-blue-400">
              Engineering Baseline
            </p>
            <h2
              className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl"
              id="principles-heading"
            >
              为长期演进打下的工程基线
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ title, description, icon: Icon, accent }) => (
              <div
                className="border-fd-border bg-fd-card/50 hover:bg-fd-card/80 rounded-2xl border p-5 shadow-sm backdrop-blur transition-[border-color,background-color] hover:border-blue-500/25"
                key={title}
              >
                <span
                  className={cn(
                    "mb-4 inline-flex size-9 items-center justify-center rounded-lg",
                    accent
                  )}
                >
                  <Icon className="size-[18px]" />
                </span>
                <h3 className="text-sm font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="text-fd-muted-foreground mt-2 text-sm leading-6">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="border-fd-border bg-fd-card/40 mt-6 flex flex-col gap-3 rounded-2xl border p-4 backdrop-blur sm:flex-row sm:items-center sm:gap-4">
            <span className="text-fd-muted-foreground shrink-0 text-xs font-medium">
              当前基线
            </span>
            <ul className="flex flex-wrap items-center gap-2">
              {baseline.map((item) => (
                <li
                  className="border-fd-border bg-fd-background/70 text-fd-muted-foreground rounded-full border px-2.5 py-1 font-mono text-[11px]"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="border-fd-border/80 bg-fd-card/30 relative z-10 border-t">
          <div className="text-fd-muted-foreground mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs sm:flex-row">
            <p>Oneport GTM Engineering · 工程文档</p>
            <nav aria-label="页脚导航" className="flex items-center gap-4">
              <Link
                className="hover:text-fd-foreground focus-visible:ring-fd-ring rounded transition-colors focus-visible:ring-2 focus-visible:outline-none"
                params={{ _splat: "" }}
                to="/docs/$"
              >
                文档首页
              </Link>
              <Link
                className="hover:text-fd-foreground focus-visible:ring-fd-ring rounded transition-colors focus-visible:ring-2 focus-visible:outline-none"
                params={{ _splat: "why-this-stack" }}
                to="/docs/$"
              >
                架构决策
              </Link>
              <a
                className="hover:text-fd-foreground focus-visible:ring-fd-ring inline-flex items-center gap-1 rounded transition-colors focus-visible:ring-2 focus-visible:outline-none"
                href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                GitHub
                <ArrowUpRightIcon className="size-3" />
              </a>
            </nav>
          </div>
        </footer>
      </div>
    </HomeLayout>
  );
}
