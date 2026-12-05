<template>
  <div>
    <h1>admin-dashboard</h1>
    <hr />

    <div>
      <a-button type="primary" @click="onTest">test</a-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { curl } from "@/common/http";

const onTest = () => {
  curl.get("/expend/", { params: { kind: 3 } }).subscribe({
    next: (res) => console.log(res),
    error: (err) => console.log(err),
  });
};
</script>

<style scoped></style>
