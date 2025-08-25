<template>
  <button :class="['button', actualSize]">
    <div class="state-layer">
      <div class="play-image">
        <img
          v-if="actualSize === 'desktop'"
          src="/assets/playIconBig.svg"
          alt="play icon desktop"
        />
        <img
          v-else
          src="/assets/playIconSmall.svg"
          alt="play icon mobile"
        />
      </div>
    </div>
  </button>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  // Можно передать "desktop" или "mobile" из родителя — это переопределит авто-детект
  size: {
    type: String,
    default: '',
    validator: v => ['desktop', 'mobile', ''].includes(v),
  },
})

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

// Итоговый размер: prop > auto
const actualSize = computed(() => props.size || currentSize.value)
</script>

<style scoped>
.button { all: unset; }

.state-layer {
  position: relative;
  background-color: #FFD900;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: background-color 0.2s ease;
  width: fit-content;
}

.mobile .state-layer { width: 70px; height: 70px; }
.desktop .state-layer { width: 100px; height: 100px; }

.state-layer::after {
  content: '';
  position: absolute;
  inset: 0;
  background-color: rgba(0,0,0,0);
  transition: background-color 0.2s ease;
  pointer-events: none;
}

.button:hover .state-layer::after { background-color: rgba(0,0,0,0.1); }
</style>
