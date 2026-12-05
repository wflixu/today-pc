<template>
  <a-layout>
    <a-layout-sider v-model:collapsed="collapsed" :trigger="null" collapsible>
      <div class="logo" />
      <a-menu
        theme="dark"
        mode="inline"
        :selected-keys="selectedKeys"
        @click="handleClick"
      >
        <a-menu-item v-for="menu in menus" :key="menu.key">
          <span>{{ menu.title }}</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header class="header">
        <menu-unfold-outlined
          v-if="collapsed"
          class="trigger"
          @click="() => (collapsed = !collapsed)"
        />
        <menu-fold-outlined
          v-else
          class="trigger"
          @click="() => (collapsed = !collapsed)"
        />

        <div class="account">
          <span class="who">{{ userName || "已登录" }}</span>
          <a-button size="small" @click="onLogout">退出登录</a-button>
          <a class="home-link" href="#/home">← 返回站点</a>
        </div>
      </a-layout-header>
      <a-layout-content
        class="overflow-x-auto"
        :style="{
          margin: '24px 16px',
          padding: '24px',
          background: '#fff',
          minHeight: '280px',
        }"
      >
        <router-view></router-view>
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script lang="ts">
import { MenuUnfoldOutlined, MenuFoldOutlined } from "@ant-design/icons-vue";
import { computed, defineComponent, ref } from "vue";
import type { RouteRecordRaw } from "vue-router";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

interface IMenu {
  title: string;
  key: string;
}

type RouteWithChildren = RouteRecordRaw & { children?: RouteRecordRaw[] };

export default defineComponent({
  components: {
    MenuUnfoldOutlined,
    MenuFoldOutlined,
  },
  setup() {
    const router = useRouter();
    const route = useRoute();
    const authStore = useAuthStore();

    const userName = computed(() => authStore.user?.name ?? "");

    // 菜单从路由表派生，不再单独维护一份 children —— 加一条路由就自动出现在菜单里
    const menus = computed<IMenu[]>(() => {
      const adminRoot = router.options.routes.find(
        (r) => r.path === "/admin"
      ) as RouteWithChildren | undefined;
      return (adminRoot?.children ?? [])
        .filter((item) => !item.meta?.hidden)
        .map((item) => ({
          title: item.meta?.title ?? item.path,
          key: item.path.startsWith("/") ? item.path : `/admin/${item.path}`,
        }));
    });

    // 用当前路径高亮，切换页面时自动跟随
    const selectedKeys = computed(() => [route.path]);

    const handleClick = (e: { key: string }) => {
      router.push(e.key);
    };

    // 退出：清登录态 + 回登录页。只清 token 不跳转的话，页面看着"没反应"
    const onLogout = () => {
      authStore.cleanToken();
      router.replace({ name: "Login" });
    };

    return {
      menus,
      selectedKeys,
      handleClick,
      onLogout,
      userName,
      collapsed: ref<boolean>(false),
    };
  },
});
</script>

<style scoped>
.overflow-x-auto {
  overflow-y: auto;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 0 20px 0 0;
}

.account {
  display: flex;
  align-items: center;
  gap: 14px;
}

.who {
  font-size: 13px;
  color: #8c8c8c;
  letter-spacing: 0.02em;
}

.home-link {
  font-size: 13px;
  color: #8c8c8c;
  text-decoration: none;
}

.home-link:hover {
  color: #1677ff;
}
</style>
