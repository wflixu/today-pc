<template>
  <footer class="b_footer" role="contentinfo" aria-label="页脚">
    <ul>
      <li class="b_footerItems_icp">
        <a href="https://beian.miit.gov.cn" rel="noopener" target="_blank">
          陕ICP备2021006128号-1
        </a>
      </li>
    </ul>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "SiteFooter",
  setup() {
    return {};
  },
});
</script>

<style scoped lang="less">
/* 随页面流走，不再 fixed —— 固定在底部会盖住长页面的内容 */
.b_footer {
  padding: 28px 0 16px;

  ul {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    font-size: 11px;
    letter-spacing: 0.1em;
    color: #a8ada7;
    text-decoration: none;
    transition: color 0.2s;
  }

  a:hover {
    color: #7d837d;
  }
}
</style>
