import type { RouteLocationNormalized, Router } from "vue-router";
import { useAuthStore } from "@/stores/auth";

/** 登录后的默认落点 */
export const DEFAULT_AUTH_REDIRECT = "/admin/dashboard";

/**
 * 校验来自 URL 的 redirect 参数，挡掉开放重定向。
 * 只接受站内绝对路径（以单个 / 开头）。
 */
export function safeRedirect(raw: unknown): string {
  if (typeof raw !== "string") return DEFAULT_AUTH_REDIRECT;
  if (!raw.startsWith("/") || raw.startsWith("//")) return DEFAULT_AUTH_REDIRECT;
  return raw;
}

/** 解出 JWT 的 payload；解不开返回 null */
function decodeJwtPayload(token: string): Record<string, any> | null {
  const segment = token.replace(/^Bearer\s+/i, "").split(".")[1];
  if (!segment) return null;
  try {
    const base64 = segment
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(Math.ceil(segment.length / 4) * 4, "=");
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

/**
 * token 是否还能用：不存在 / 解析不出 / 已过期，一律算不可用。
 * 只判断"有没有 token"是不够的 —— 后端 JWT 2 天过期，过期后 token 还躺在
 * localStorage 里，界面能进但接口全 401。
 */
export function isTokenUsable(token: string): boolean {
  if (!token) return false;
  const payload = decodeJwtPayload(token);
  if (!payload) return false;
  if (typeof payload.exp !== "number") return true;
  return payload.exp * 1000 > Date.now();
}

/**
 * 是否需要登录：从最内层往外找第一个明确的 meta.requiresAuth 声明。
 *
 * 用"最内层优先"而不是"任意一层有就拦截"，是为了让 /admin 下的某条路由
 * 能显式写 requiresAuth: false 开口（登录页就是这么做的），
 * 这也和 Vue Router 自身合并 meta 的方向（子覆盖父）一致。
 */
function requiresAuthOf(to: RouteLocationNormalized): boolean {
  for (let i = to.matched.length - 1; i >= 0; i--) {
    const declared = to.matched[i].meta.requiresAuth;
    if (declared !== undefined) return declared === true;
  }
  return false;
}

export function useRouteGuardHook(router: Router) {
  router.beforeEach((to) => {
    const authStore = useAuthStore();
    const usable = isTokenUsable(authStore.token);

    // 过期的 token 立刻清掉，别带着废 token 进后台再连续吃 401
    if (!usable && authStore.token) {
      authStore.cleanToken();
    }

    if (requiresAuthOf(to) && !usable) {
      return { name: "Login", query: { redirect: to.fullPath } };
    }

    // 已登录访问登录页：不再强行弹走。
    // 旧逻辑会把人弹回后台，导致 token 过期后无法重新登录。
    return true;
  });

  router.afterEach((to) => {
    const title = to.meta.title;
    if (typeof title === "string" && title) {
      document.title = title;
    }
  });

  // 开发期兜底：防止以后新增 /admin 路由时忘了受保护
  if (import.meta.env.DEV) {
    const all = router.getRoutes();
    const adminRoot = all.find((record) => record.path === "/admin");
    if (!adminRoot?.meta.requiresAuth) {
      console.error(
        "[router] /admin 父路由缺少 meta.requiresAuth，后台将不受保护"
      );
    }
    const login = all.find((record) => record.path === "/admin/login");
    if (!login) {
      console.error("[router] 未找到 /admin/login 路由");
    } else if (login.meta.requiresAuth === true) {
      console.error("[router] /admin/login 不应要求登录");
    }
  }
}
