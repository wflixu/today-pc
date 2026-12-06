import type { RouteRecordRaw } from "vue-router";
import LayoutAdmin from "@/layout/admin/LayoutAdmin.vue";
import Dashboard from "@/pages/admin/Dashboard.vue";
import Markdown from "@/pages/admin/markdown/Markdown.vue";
import ImageMan from "@/pages/admin/ImageMan.vue";
import FileUpload from "@/pages/admin/FileUpload.vue";
import AppManager from "@/pages/admin/app/AppManager.vue";
import Play from "@/pages/admin/Play.vue";
import About from "@/pages/admin/About.vue";
import Chart from "@/pages/admin/chart/Chart.vue";
import User from "@/pages/admin/User.vue";
import Expenditure from "@/pages/admin/expenditure/Expenditure.vue";

/** 侧栏菜单按这里的顺序渲染；meta.hidden 的条目不进菜单 */
const children: RouteRecordRaw[] = [
  {
    path: "dashboard",
    name: "Dashboard",
    component: Dashboard,
    meta: { title: "首页" },
  },
  {
    path: "expenditure",
    component: Expenditure,
    meta: { title: "支出" },
  },
  {
    path: "file",
    component: FileUpload,
    meta: { title: "文件上传" },
  },
  {
    path: "image",
    component: ImageMan,
    meta: { title: "图片管理" },
  },
  {
    path: "appmanager",
    component: AppManager,
    meta: { title: "App 管理" },
  },
  {
    path: "users",
    component: User,
    meta: { title: "用户" },
  },
  {
    path: "markdown",
    component: Markdown,
    meta: { title: "Markdown" },
  },
  {
    path: "chart",
    component: Chart,
    meta: { title: "图表" },
  },
  {
    path: "play",
    component: Play,
    meta: { title: "Play" },
  },
  {
    path: "about",
    component: About,
    meta: { title: "About" },
  },
  // 后台内未知路径：不要甩回公开首页，回到控制台
  {
    path: ":pathMatch(.*)*",
    redirect: "/admin/dashboard",
    meta: { hidden: true },
  },
];

/**
 * 管理后台。
 *
 * meta.requiresAuth 只写在这条父路由上 —— 守卫通过匹配链判断，
 * 所以 /admin 下新增任何子路由（包括上面那条 catch-all）都自动受保护。
 */
export const adminRoute: RouteRecordRaw = {
  path: "/admin",
  component: LayoutAdmin,
  redirect: "/admin/dashboard",
  meta: { requiresAuth: true, title: "控制台" },
  children,
};
