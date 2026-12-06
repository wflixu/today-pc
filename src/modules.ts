/**
 * 站点模块清单 —— 首页导航的唯一真相源。
 *
 * 加一个模块的动作固定为：
 *   - kind: 'app'    → 在 public/apps/<path>/ 下放 index.html，这里加一行
 *   - kind: 'route'  → 在 router/routes/ 里注册路由，这里加一行
 *
 * 顺序即首页卡片顺序。
 */
export interface SiteModule {
  /** 唯一 id，用于 v-for key */
  id: string;
  /** 卡片标题 */
  title: string;
  /** 卡片上的一句话说明 */
  desc: string;
  /** route: 站内 SPA 路由；app: public/apps/ 下的独立页面 */
  kind: "route" | "app";
  /** kind=route 时是路由路径；kind=app 时是 public/apps/ 下的目录名 */
  path: string;
  /** 卡片封面；kind=app 默认取 /apps/<path>/cover.jpg，置空则不显示 */
  cover?: string;
  /** 是否需要在导航上标「需登录」 */
  requiresAuth?: boolean;
}

export const siteModules: SiteModule[] = [
  {
    id: "admin",
    title: "控制台",
    desc: "记账、文件、图片与用户管理",
    kind: "route",
    path: "/admin",
    requiresAuth: true,
  },
  {
    id: "shuangpin",
    title: "鹤鸣 · 小鹤双拼",
    desc: "键上习字，一局一分钟的输入练习",
    kind: "app",
    path: "shuangpin",
  },
];

/** 所有独立页面类模块 */
export const appModules = siteModules.filter((m) => m.kind === "app");

/** 按 id 或目录名查一个独立页面模块 */
export function findAppModule(id: string): SiteModule | undefined {
  return appModules.find((m) => m.path === id || m.id === id);
}

/** 卡片封面地址；没有则返回空串，由调用方降级成纯色块 */
export function coverOf(m: SiteModule): string {
  if (m.cover) return m.cover;
  if (m.kind === "app") return `/apps/${m.path}/cover.jpg`;
  return "";
}

/** 独立页面的裸地址（不经 iframe，用于新窗口打开与调试） */
export function appBaseUrl(m: SiteModule): string {
  return `/apps/${m.path}/`;
}
