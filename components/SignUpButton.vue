

<template>
    <button :class="['button', currentSize]" @click="$emit('click')">
        <div class="state-layer">
            <div class="text-wrapper">записаться</div>
        </div>
    </button>
</template>

<script setup>

const props = defineProps({
  size: { type: String, default: '' }
})

// ========== Определение размера экрана ==========

const currentSize = ref('desktop')

const updateSize = () => {
  if (typeof window !== 'undefined') {
    currentSize.value = window.innerWidth <= 768 ? 'mobile' : 'desktop'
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

    .button {
  all: unset;
  display: inline-flex;
  font-family: 'Inter', sans-serif;
}

/* Слой, который управляет размером и фоном */
.state-layer {
  position: relative;
  background-color: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: background-color 0.2s ease;
  width: fit-content;
}

.mobile .state-layer {
  padding: 13px 26px 16px 26px;
}

.desktop .state-layer {
  padding: 20px 40px 24px 40px;
}

/* Белый слой при ховере */
.state-layer::after {
  content: '';
  position: absolute;
  inset: 0;
  background-color: rgba(255, 255, 255, 0);
  transition: background-color 0.2s ease;
  pointer-events: none;
}

.button:hover .state-layer::after {
  background-color: rgba(255, 255, 255, 0.15); 
}

.desktop .text-wrapper {
  color: white;
  font-size: 24px;
  font-weight: 600;
  line-height: 100%;
}

.mobile .text-wrapper {
  color: white;
  font-size: 16px;
  font-weight: 600;
  line-height: 100%;
}

</style>
