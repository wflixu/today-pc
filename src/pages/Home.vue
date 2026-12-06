<template>
  <div class="home">
    <!-- 照片只做迎宾，不压任何文字 -->
    <div class="hero">
      <header class="top">
        <div class="brand">
          <div class="seal">今</div>
          <div class="brand-txt">
            <b>TODAY</b>
            <span>行途于心</span>
          </div>
        </div>

        <div class="account">
          <template v-if="isLoggedIn">
            <span class="who">{{ userName || "已登录" }}</span>
            <button class="ghost" type="button" @click="onLogout">退出</button>
          </template>
          <button v-else class="ghost" type="button" @click="onLogin">
            登录
          </button>
        </div>
      </header>
    </div>

    <!-- 文字与卡片落在纸面上 -->
    <div class="panel">
      <div class="sec">
        <div class="intro">
          <div class="intro-txt">
            <h1>Today is the day.</h1>
            <p>一些小工具，一些小练习，一些日常</p>
          </div>
          <div class="rule" />
        </div>

        <div class="sec-head">
          <h2>应用</h2>
          <span>{{ modules.length }} 个模块</span>
        </div>

        <div class="grid">
          <article
            v-for="m in modules"
            :key="m.id"
            class="card"
            :class="{ 'is-static': m.kind === 'app' }"
            @click="onOpen(m)"
          >
            <div class="cover" :class="{ flat: !showCover(m) }">
              <img
                v-if="showCover(m)"
                :src="coverOf(m)"
                :alt="m.title"
                loading="lazy"
                @error="failed[m.id] = true"
              />
              <div v-else class="glyph">{{ m.title.charAt(0) }}</div>
            </div>

            <div class="body">
              <h3>
                {{ m.title }}
                <span v-if="m.requiresAuth" class="lock">🔒 需登录</span>
              </h3>
              <p>{{ m.desc }}</p>
            </div>
          </article>
        </div>
      </div>

      <SiteFooter />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from "vue";
import { useRouter } from "vue-router";

import { coverOf, siteModules, type SiteModule } from "@/modules";
import { useAuthStore } from "@/stores/auth";
import SiteFooter from "@/components/SiteFooter.vue";

const router = useRouter();
const authStore = useAuthStore();

const modules = siteModules;
const failed = reactive<Record<string, boolean>>({});

const isLoggedIn = computed(() => Boolean(authStore.token));
const userName = computed(() => authStore.user?.name ?? "");

function showCover(m: SiteModule): boolean {
  return Boolean(coverOf(m)) && !failed[m.id];
}

function onOpen(m: SiteModule) {
  if (m.kind === "app") {
    router.push({ name: "App", params: { id: m.path } });
  } else {
    // 需要登录的模块交给守卫处理，这里不做判断
    router.push(m.path);
  }
}

function onLogin() {
  // 不指定 redirect 时，登录后落到 /admin/dashboard —— 「登录」的意图就是进后台
  router.push({ name: "Login" });
}

function onLogout() {
  authStore.cleanToken();
}
</script>

<style scoped>
.home {
  min-height: 100%;
  background: #f7f4ed;
}

/* ── 照片区 ── */
.hero {
  position: relative;
  height: 46vh;
  min-height: 300px;
  background: #0d1013 url("../assets/bg.jpg") center 62% / cover no-repeat;
}

/* 只给顶栏一点点压暗，保证白字可读 */
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(8, 12, 16, 0.4) 0%,
    rgba(8, 12, 16, 0.06) 22%,
    rgba(8, 12, 16, 0) 46%
  );
}

.top {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 44px;
  color: #fff;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.seal {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  background: #b3352c;
  color: #fff;
  font-family: "Songti SC", "STSong", serif;
  font-size: 19px;
  font-weight: 600;
  box-shadow: 0 4px 16px rgba(179, 53, 44, 0.5);
}

.brand-txt b {
  display: block;
  font-size: 15px;
  letter-spacing: 0.14em;
  font-weight: 600;
}

.brand-txt span {
  display: block;
  font-size: 11px;
  letter-spacing: 0.22em;
  color: rgba(255, 255, 255, 0.66);
  margin-top: 3px;
}

.account {
  display: flex;
  align-items: center;
  gap: 10px;
}

.who {
  font-size: 13px;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.82);
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.4);
}

.ghost {
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 13px;
  letter-spacing: 0.06em;
  color: #fff;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.34);
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: background 0.2s, border-color 0.2s;
}

.ghost:hover {
  background: rgba(255, 255, 255, 0.22);
  border-color: rgba(255, 255, 255, 0.5);
}

/* ── 纸面区 ── */
.panel {
  position: relative;
  z-index: 3;
  margin-top: -34px;
  background: #f7f4ed;
  border-radius: 26px 26px 0 0;
  box-shadow: 0 -22px 60px rgba(12, 16, 14, 0.24);
  padding: 46px 44px 18px;
}

.sec {
  max-width: 1080px;
  margin: 0 auto;
}

.intro {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 30px;
}

.intro h1 {
  font-family: "Songti SC", "STSong", serif;
  font-size: 46px;
  font-weight: 600;
  letter-spacing: 0.03em;
  line-height: 1.12;
  color: #171c19;
}

.intro p {
  margin-top: 12px;
  font-size: 13px;
  letter-spacing: 0.18em;
  color: #8b928c;
}

.rule {
  flex: 1;
  height: 1px;
  background: rgba(28, 33, 30, 0.1);
  margin-bottom: 14px;
}

.sec-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 20px;
}

.sec-head h2 {
  font-family: "Songti SC", "STSong", serif;
  font-size: 17px;
  letter-spacing: 0.2em;
  font-weight: 600;
  color: #2a312c;
}

.sec-head span {
  font-size: 11.5px;
  letter-spacing: 0.18em;
  color: #a3a9a3;
}

/* ── 卡片 ── */
.grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

.card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid rgba(28, 33, 30, 0.07);
  box-shadow: 0 10px 26px rgba(60, 52, 40, 0.1);
  transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.3, 1), box-shadow 0.28s;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 22px 44px rgba(60, 52, 40, 0.17);
}

.card:focus-visible {
  outline: 2px solid #b3352c;
  outline-offset: 3px;
}

.cover {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #eee7db;
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.3, 1);
}

.card:hover .cover img {
  transform: scale(1.045);
}

/* 没有封面时的降级：渐变色块 + 标题首字 */
.cover.flat {
  display: grid;
  place-items: center;
  background-image: radial-gradient(
      120% 120% at 18% 12%,
      #cfe0d8 0%,
      transparent 58%
    ),
    radial-gradient(110% 110% at 88% 92%, #e8d3c8 0%, transparent 60%);
}

.cover.flat .glyph {
  font-family: "Songti SC", "STSong", serif;
  font-size: 46px;
  color: #2b3b35;
  letter-spacing: 0.1em;
}

.body {
  padding: 15px 18px 18px;
}

.body h3 {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.03em;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1c211e;
}

.body p {
  margin-top: 6px;
  font-size: 12.5px;
  line-height: 1.6;
  color: #79807a;
  letter-spacing: 0.02em;
}

.lock {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.05em;
  background: #f0ece3;
  border: 1px solid rgba(28, 33, 30, 0.09);
  color: #6f7770;
}

/* ── 窄屏 ── */
@media (max-width: 720px) {
  .top {
    padding: 18px 22px;
  }

  .panel {
    padding: 34px 22px 14px;
  }

  .intro {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }

  .intro h1 {
    font-size: 32px;
  }

  .rule {
    display: none;
  }
}
</style>
