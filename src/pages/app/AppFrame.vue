<template>
  <div ref="containerRef" class="app-frame">
    <div class="bar">
      <button class="back" type="button" @click="onBack">
        <span class="arrow">←</span> 返回
      </button>
      <span class="title">{{ module?.title ?? id }}</span>
      <div class="actions">
        <button class="act" type="button" @click="onFullscreen">全屏</button>
        <a class="act" :href="entryUrl" target="_blank" rel="noopener">新窗口</a>
      </div>
    </div>

    <iframe
      v-if="module"
      class="frame"
      :src="entryUrl"
      :title="module.title"
      allow="fullscreen; autoplay; clipboard-write; gamepad"
    />
    <div v-else class="missing">找不到这个应用</div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { appBaseUrl, findAppModule } from "@/modules";

const route = useRoute();
const router = useRouter();
const containerRef = ref<HTMLElement | null>(null);

const id = computed(() => String(route.params.id ?? ""));
const module = computed(() => findAppModule(id.value));
const entryUrl = computed(() =>
  module.value ? `${appBaseUrl(module.value)}index.html` : ""
);

onMounted(() => {
  if (!module.value) {
    router.replace("/home");
  }
});

function onBack() {
  router.push("/home");
}

function onFullscreen() {
  const el = containerRef.value;
  if (!el) return;
  if (document.fullscreenElement) {
    void document.exitFullscreen();
  } else {
    void el.requestFullscreen?.();
  }
}
</script>

<style scoped>
.app-frame {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  background: #0f1214;
  overflow: hidden;
}

/* 只做一条 44px 的极简条：应用自己通常已有顶栏，这里不再叠一层站点导航 */
.bar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 14px;
  height: 44px;
  padding: 0 16px;
  background: #14181b;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  color: rgba(255, 255, 255, 0.86);
  font-size: 13px;
  letter-spacing: 0.02em;
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.back:hover {
  background: rgba(255, 255, 255, 0.13);
  border-color: rgba(255, 255, 255, 0.3);
}

.arrow {
  font-size: 13px;
  line-height: 1;
}

.title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgba(255, 255, 255, 0.62);
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.act {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: transparent;
  color: rgba(255, 255, 255, 0.78);
  font-size: 12.5px;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.act:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.3);
}

.frame {
  flex: 1;
  width: 100%;
  border: 0;
  display: block;
  background: #fff;
}

.missing {
  flex: 1;
  display: grid;
  place-items: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
  letter-spacing: 0.1em;
}
</style>
