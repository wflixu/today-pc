import type { RouteRecordRaw } from "vue-router";
import Login from "@/pages/admin/login/Login.vue";

/**
 * 登录页：挂在 /admin 前缀下（登录从属于管理系统），但**不属于** LayoutAdmin 的子路由
 * —— 它是平级的一条独立记录，所以不会渲染进后台的侧栏布局。
 *
 * meta.requiresAuth: false 是显式声明：守卫从最内层往外找，第一个明确的声明说了算。
 * 没有这一句，将来若有人把它挪成 /admin 的子路由，守卫会把登录页自己也拦掉。
 */
export const adminLoginRoute: RouteRecordRaw = {
  path: "/admin/login",
  name: "Login",
  component: Login,
  meta: { requiresAuth: false, title: "登录" },
};
