import type { RouteRecordRaw } from "vue-router";
import AppFrame from "@/pages/app/AppFrame.vue";

/**
 * 独立页面 / 小应用的统一外壳。
 *
 * 所有 public/apps/<id>/index.html 都通过这一条路由打开，
 * 新增一个应用不需要新增路由。
 */
export const appRoute: RouteRecordRaw = {
  path: "/app/:id",
  name: "App",
  component: AppFrame,
  meta: { title: "应用" },
};
