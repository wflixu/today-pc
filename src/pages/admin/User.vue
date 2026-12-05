<template>
  <div>
    <h2>用户管理</h2>
    <div class="searchbox">
      <div class="left"></div>
      <div class="right">
        <a-button type="primary" @click="onFresh">刷新</a-button>
      </div>
    </div>
    <a-table :dataSource="dataSource" :columns="columns" row-key="id">
      <template #action="{ record }">
        <div class="table_actions">
          <a-popconfirm
            title="确定删除这个用户？"
            ok-text="删除"
            cancel-text="取消"
            @confirm="onDeleteRecord(record)"
          >
            <a-button type="link" size="small" danger>删除</a-button>
          </a-popconfirm>
        </div>
      </template>
    </a-table>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { message } from "ant-design-vue";
import { curl, type IRes } from "@/common/http";

interface IUserRow {
  id: number;
  name: string | null;
  phone: string | null;
  created?: string;
}

export default defineComponent({
  name: "User",
  setup() {
    const dataSource = ref<IUserRow[]>([]);

    const getData = () => {
      curl.get<IRes<IUserRow[]>>("/user").subscribe({
        next: (res) => {
          // 后端 GET /user 直接返回数组，被统一格式包成 { code, msg, data }
          dataSource.value = Array.isArray(res.data) ? res.data : [];
        },
        error: () => message.error("加载用户列表失败"),
      });
    };

    onMounted(getData);

    const onFresh = () => getData();

    const onDeleteRecord = (record: IUserRow) => {
      curl.delete<IRes<unknown>>(`/user/${record.id}`).subscribe({
        next: () => {
          message.success("已删除");
          getData();
        },
        error: () => message.error("删除失败"),
      });
    };

    return {
      dataSource,
      onFresh,
      onDeleteRecord,
      columns: [
        { title: "ID", dataIndex: "id", key: "id", width: 80 },
        { title: "姓名", dataIndex: "name", key: "name" },
        { title: "电话", dataIndex: "phone", key: "phone" },
        {
          title: "操作",
          dataIndex: "action",
          key: "action",
          slots: { customRender: "action" },
        },
      ],
    };
  },
});
</script>

<style scoped lang="less">
.table_actions {
  display: flex;
}

.searchbox {
  display: flex;
  height: 48px;
  align-items: center;

  .left {
    flex: 1;
  }
}
</style>
