<template>
  <div :class="['input-wrapper', size, { error: showError }]">
    <div class="input-content">
      <p v-if="showError" class="error-text">поле не должно быть пустым</p>
      <input
        type="text"
        :value="modelValue"
        @input="updateValue"
        placeholder="имя"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  modelValue: String,
  submitted: Boolean,
  size: { type: String, default: 'desktop' }
})

const emit = defineEmits(['update:modelValue'])

// === Валидация
const valueSafe = computed(() => (props.modelValue ?? '').trim())
const isEmpty = computed(() => valueSafe.value === '')
const showError = computed(() => props.submitted && isEmpty.value)

const updateValue = (e) => {
  emit('update:modelValue', e.target.value)
}

// === Определение размера экрана
const size = ref('desktop')
const updateSize = () => {
  if (typeof window !== 'undefined') {
    size.value = window.innerWidth <= 768 ? 'mobile' : 'desktop'
  }
}

onMounted(() => {
  updateSize()
  window.addEventListener('resize', updateSize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateSize)
})
</script>

<style scoped>
.input-wrapper {
  width: 100%;
  background: white;
  box-sizing: border-box;
}

.input-wrapper.error {
  border: 1.5px solid red;
}

.input-content {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.error-text {
  color: red;
  font-size: 14px;
  margin: 0;
  font-weight: 300;
  padding-top: 16.5px;
  padding-bottom: 4px;
  padding-left: 24px;
}

input {
  width: 100%;
  border: none;
  outline: none;
  font-size: 22px;
  font-weight: 600;
  color: #1f1c12;
  padding: 27px 0 27px 24px;
  box-sizing: border-box;
}

.input-wrapper.error input {
  padding-top: 0;
  padding-bottom: 16.5px;
}

.mobile input {
  padding-bottom: 17.5px;
  padding-top: 17.5px;
  padding-left: 20px;
  font-size: 14px;
}

.input-wrapper.mobile.error input {
  padding-bottom: 7px;
}

.mobile .error-text {
  padding-top: 7px;
  padding-left: 20px;
}
</style>
