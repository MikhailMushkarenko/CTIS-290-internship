<template>
  <label :class="['checkbox', { error }]">
    <input
      type="checkbox"
      :value="value"
      v-model="model"
    />
    <span class="mark">
      <img
        v-if="error"
        src="../public/assets/checkBoxError.svg"
        alt="error"
      />
      <img
        v-else-if="model.includes(value)"
        src="../public/assets/checkBoxChecked.svg"
        alt="checked"
      />
      <img
        v-else
        src="../public/assets/checkBoxUnchecked.svg"
        alt="unchecked"
      />
    </span>
    <span class="label">
      <slot></slot>
    </span>
  </label>
</template>

<script setup>
const props = defineProps({
  value: String,
  modelValue: Array,
  error: Boolean,
})

const emit = defineEmits(['update:modelValue'])

const model = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
</script>

<style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

  .checkbox {
    display: flex;
    align-items: center;
    cursor: pointer;
    background-color: #FFD900;
    font-family: 'Inter', sans-serif;
    /* padding: 20px; */
  }

  input {
    display: none;
  }

  .mark {
    display: flex;
    align-items: center;
    padding-right: 12px;
  }

  .mark img {
    display: block;
  }

  :deep(.label a) {
    all: unset;
    color: inherit;
    font: inherit;
    cursor: pointer;
    text-decoration: underline;
  }

</style>
