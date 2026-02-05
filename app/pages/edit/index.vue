<script lang="ts" setup>
import Button from "~/components/ui/Button.vue";
import Select from "~/components/ui/Select.vue";
import {onMounted} from 'vue';
import {useProducts} from '~/composables/useProducts';

const {products, loading, colorOptions, loadProducts, saveProducts} = useProducts();
onMounted(() => loadProducts());

watch(products, (newVal) => {
  console.log('products updated:', newVal);
}, {deep: true});

</script>

<template>
  <div :class="$style.editPage">
    <div :class="$style.products">
      <div :class="$style.productsHeader">
        <NuxtLink to="/">
          <img :class="$style.backImg" alt="back-arrow" src="/back-arrow.svg"/>
        </NuxtLink>
        <h2 :class="$style.headerTitle">Товары</h2>
      </div>

      <div :class="$style.productsContent">
        <div :class="$style.btnContainer">
          <Button :class="$style.saveBtn" @click="saveProducts">Сохранить</Button>
        </div>

        <div v-if="loading">Загрузка...</div>

        <table v-else :class="$style.table">
          <thead>
          <tr>
            <th>Название</th>
            <th>Количество</th>
            <th>Цена</th>
            <th>Цвет</th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="product in products" :key="product.id" :class="$style.tableRow">
            <td>{{ product.name }}</td>
            <td>
              <div :class="$style.inputWrapper">
                <input v-model="product.quantity"
                       :class="[$style.input, product.errors?.quantity ? $style.inputError : '']"
                       placeholder="0"
                       type="text">
                <img
                    v-if="product.quantity"
                    :class="$style.clearInput"
                    alt="close"
                    src="/close.svg"
                    @click="product.quantity = ''"
                >
              </div>
            </td>
            <td>
              <div :class="$style.inputWrapper">
                <input v-model="product.price"
                       :class="[$style.input, product.errors?.price ? $style.inputError : '']"
                       placeholder="0.00"
                       type="text"/>
                <img
                    v-if="product.price"
                    :class="$style.clearInput"
                    alt="close"
                    src="/close.svg"
                    @click="product.price = ''"
                >
              </div>
            </td>
            <td>
              <Select v-model="product.color"
                      :class="product.errors?.color ? $style.inputError : ''"
                      :options="colorOptions"/>
            </td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style lang="scss" module>
.editPage {
  padding: 24px 20px;
  background: var(--bg-primary-color);
  display: flex;
  min-height: 100vh;
  width: 100%;
}

.products {
  background: var(--bg-secondary-color);
  flex: 1;
  border-radius: 16px;
}

.productsHeader {
  height: var(--header-height);
  width: 100%;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid #EEEEEE;
}

.headerTitle {
  font-size: var(--font-size-l);
  font-weight: 700;
  line-height: 130%;
  color: var(--text-primary-color);
}

.backImg {
  display: flex;
  align-items: center;
}

.productsContent {
  padding: 24px;
}

.btnContainer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 20px;
}

.saveBtn {
  min-height: 36px;
  min-width: 140px;
  background: var(--button-primary-color);
  border-radius: 8px;
  color: var(--text-contrast-color);
  font-size: var(--font-size-s);
  font-weight: 700;
  line-height: 130%;
}

.table {
  width: 100%;
  background: var(--bg-primary-color);
  border: 1px solid #eee;
  border-radius: 16px;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 0;
  overflow: visible;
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
  padding: 14px 16px;
}

.input {
  width: 100%;
  height: 100%;
  padding: 8px 8px 8px 12px;
  border: 1px solid #D9D9D9;
  border-radius: 8px;
}

.inputWrapper {
  position: relative;
  width: 100%;
}

.clearInput {
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
  cursor: pointer;
}

.input::placeholder {
  color: var(--text-tertiary-color);
  font-size: var(--font-size-s);
}

.input:focus {
  outline: none;
}

.inputError {
  border: 1px solid red !important;
}
</style>
