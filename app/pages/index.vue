<script lang="ts" setup>
import Sidebar from "~/components/Sidebar.vue";
import Button from "~/components/ui/Button.vue";


const {collapsed, toggle} = useSidebar();
const {
  applications,
  hasSavedData,
  sendApplication
} = useApplications();

</script>

<template>
  <div :class="$style.page_wrapper">
    <Sidebar
        :collapsed="collapsed"
        @toggle="toggle"
    />
    <div :class="$style.applications">
      <div :class="$style.applicationsHeader">
        <h2 :class=$style.headerTitle>Заявки</h2>
      </div>
      <div :class="$style.applicationsContent">
        <table :class="$style.table">
          <thead>
          <tr>
            <th>Номер</th>
            <th>Статус</th>
            <th>Результат</th>
            <th>Дата</th>
            <th>Действие</th>
          </tr>
          </thead>
          <tbody>
          <tr
              v-for="item in applications"
              :key="item.id"
              :class="$style.tableRow"
          >
            <td>{{ item.number }}</td>
            <td>
              <span :class="$style.statusBage">{{ item.status }}</span>
            </td>
            <td :class="$style.tableColResult">{{ item.result }}</td>
            <td>{{ item.date }}</td>
            <td>
              <Button
                  v-if="hasSavedData(item.id)"
                  :class="$style.sendBtn"
                  @click="sendApplication(item.id)"
              >
                Отправить
              </Button>
              <NuxtLink
                  v-else
                  :class="$style.actionLink"
                  :to="`/edit?id=${item.id}`"
              >
                Редактировать
              </NuxtLink>
            </td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style lang="scss" module>
.page_wrapper {
  background: var(--bg-primary-color);

  padding: 24px 20px;
  display: flex;
  gap: 12px;

  min-height: 100vh;
  width: 100%;
}

.applications {
  background: var(--bg-secondary-color);
  min-width: 0;
  flex: 1;
  border-radius: 16px;
}

.applicationsHeader {
  height: var(--header-height);
  width: 100%;
  padding: 18.5px 24px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #EEEEEE;
}

.headerTitle {
  font-size: var(--font-size-l);
  font-weight: 700;
  line-height: 130%;
  color: var(--text-primary-color);
}

.applicationsContent {
  padding: 24px;
  width: 100%;
  height: calc(100% - var(--header-height));
}

.table {
  width: 100%;
  background: var(--bg-primary-color);
  border: 1px solid #eee;
  border-radius: 16px;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
}

.table thead th {
  text-align: left;
  padding: 15px 20px;
  color: var(--text-tertiary-color);
  font-size: var(--font-size-s);
  line-height: 130%;
  font-weight: 700;
  background: var(--bg-primary-color);
  border-bottom: 1px solid #D9D9D9;
}

.table tbody td {
  height: 64px;
  padding: 0 12px 0 20px;
  vertical-align: middle;
  background: var(--bg-secondary-color);
  border-bottom: 1px solid #EAE8E8;
}

.table tbody tr:last-child td {
  border-bottom: none;
}

.table th:last-child,
.table td:last-child {
  width: 158px;
}

td {
  font-size: var(--font-size-m);
  line-height: 150%;
  color: var(--text-secondary-color)
}

.statusBage {
  padding: 4px 8px;
  background: var(--bg-success-color);
  border-radius: 4px;
  color: var(--text-success-color);
  font-size: var(--font-size-xs);
  font-weight: 700;
  line-height: 130%;
}

.tableColResult {
  color: var(--text-tertiary-color)
}

.actionLink {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: var(--font-size-s);
  line-height: 143%;
  text-decoration: none;
  color: var(--text-primary-color);
  font-weight: 400;
  height: 36px;
  width: 114px;
}

.sendBtn {
  border-radius: 8px;
  background: var(--button-primary-color);
  font-size: var(--font-size-s);
  line-height: 130%;
  color: var(--text-contrast-color);
  font-weight: 700;
  height: 36px;
  width: 114px;
}
</style>
