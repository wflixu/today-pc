import { createRouter, createWebHashHistory, type RouteRecordRaw } from "vue-router";

import Home from "@/pages/Home.vue";
import { appRoute } from "./routes/app";
import { adminLoginRoute } from "./routes/adminLogin";
import { adminRoute } from "./routes/admin";
import { useRouteGuardHook } from "./guard";

import "./types";

/**
 * 路由分三层：
 *   1. 公开区（/home、/app/:id）        —— 默认公开
 *   2. 登录页（/admin/login）           —— 挂在后台前缀下，显式 requiresAuth: false
 *   3. 后台区（/admin/**）              —— meta.requiresAuth
 *
 * 判断依据是 meta，不是路径白名单：新增公开页不需要改守卫。
 */
export const routes: RouteRecordRaw[] = [
  { path: "/", redirect: "/home" },
  {
    path: "/home",
    name: "Home",
    component: Home,
    meta: { title: "Today is the day." },
  },
  appRoute,
  // 登录页要排在 /admin 之前：它虽然带 /admin 前缀，但应当是独立记录
  adminLoginRoute,
  adminRoute,
  // 公开区未知路径：回首页（后台的未知路径由 admin 内部那条 catch-all 先接住）
  { path: "/:pathMatch(.*)*", redirect: "/home" },
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

useRouteGuardHook(router);

export default router;
