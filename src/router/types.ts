export {};

declare module "vue-router" {
  interface RouteMeta {
    /** 菜单名；同时用作 document.title */
    title?: string;
    /** 需要登录。只写在布局父路由上，子路由通过匹配链自动继承 */
    requiresAuth?: boolean;
    /** 不在侧栏菜单中显示 */
    hidden?: boolean;
  }
}
