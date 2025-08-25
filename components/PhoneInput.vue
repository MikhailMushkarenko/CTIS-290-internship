<template>
  <div :class="['input-wrapper', size, { error: showError }]" >
    <div class="input-content">
      <p v-if="showEmptyError" class="error-text">введите номер телефона</p>
      <p v-else-if="showInvalidError" class="error-text">введите номер в формате +7 (999) 999-99-99</p>

      <input
        type="text"
        :value="modelValue"
        @input="updateValue"
        @focus="clearErrors"
        placeholder="номер телефона"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'  // ← добавили
// если у тебя есть composable для размеров — можно использовать его

const props = defineProps({
  modelValue: String,
  submitted: Boolean,
  size: { type: String, default: 'desktop' }
})

const emit = defineEmits(['update:modelValue'])

const valueSafe = computed(() => (props.modelValue ?? '').trim())
const isEmpty = computed(() => valueSafe.value === '')
const isValid = computed(() => /^\+7\d{10}$/.test(valueSafe.value))

const showEmptyError   = computed(() => props.submitted && isEmpty.value)
const showInvalidError = computed(() => props.submitted && !isEmpty.value && !isValid.value)
const showError        = computed(() => showEmptyError.value || showInvalidError.value)

const updateValue = (e) => emit('update:modelValue', e.target.value)
const clearErrors = () => { if (props.modelValue === '') emit('update:modelValue', '') }

// --------- размер экрана (SSR-safe)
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
@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');

.input-wrapper {
  width: 100%;                 /* ← тянем на всю ширину родителя */
  background: white;
  font-family: 'Inter', sans-serif;
  box-sizing: border-box;
}

.input-wrapper.error { border: 1.5px solid red; }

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
  padding: 16.5px 0 4px 24px;
}

input {
  width: 100%;                 /* ← само поле на 100% */
  border: none;
  outline: none;
  font-size: 22px;
  font-weight: 600;
  color: #1f1c12;
  font-family: 'Inter', sans-serif;
  padding: 27px 0 27px 24px;
  box-sizing: border-box;      /* чтобы паддинги не ломали ширину */
}

.input-wrapper.error input { padding-top: 0; padding-bottom: 16.5px; }

.mobile input {
  padding: 17.5px 0 17.5px 20px;
  font-size: 14px;
}

.input-wrapper.mobile.error input { padding-bottom: 7px; }
.mobile .error-text { padding-top: 7px; padding-left: 20px; }
</style>
