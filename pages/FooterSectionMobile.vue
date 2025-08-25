<template>
  <div class="footer-section-wrapper">
    <!-- Заголовок -->
    <div class="heading">
      <span>есть вопросы —<br>пиши в телеграм</span>
    </div>

    <div class="vector-line-wrap">
      <!-- SVG для мобилки -->
      <svg
        v-if="isMobile"
        viewBox="0 0 360 313"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin meet"
      >
        <path
          d="M-31 306.31C254.343 326.381 320.53 162.654 256.19 79.9396M256.19 79.9396C239.037 57.8882 212.608 41.5946 178.581 36.0764C63.032 17.3378 115.248 128.118 256.19 79.9396ZM256.19 79.9396C293.163 67.3012 336.242 43.7238 384 4"
          stroke="#FFD900"
          stroke-width="9"
          fill="none"
        />
      </svg>

      <!-- SVG для планшета и десктопа -->
      <svg
        v-else
        viewBox="0 0 1440 636"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin meet"
      >
        <path
          d="M-210.5 475.603C968.822 869.009 1745.7 378.394 1212.4 187.967M1212.4 187.967C1151.27 166.14 1072.92 148.256 976.001 136.1C378.148 61.1187 545.021 357.935 1212.4 187.967ZM1212.4 187.967C1377.21 145.991 1572.55 75.5459 1794.44 -36"
          fill="none"
          stroke="#FFD900"
          stroke-width="22"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>

      <!-- Telegram внутри петли -->
      <div class="telegram-box">
        <div class="inner-text">подписывайся на нас:</div>
        <div class="telegram-svg">
          <img
            src="../public/assets/telegram.png"
            width="105"
            height="33"
            alt="Telegram"
          />
        </div>
      </div>
    </div>

    <!-- Нижние тексты -->
    <div class="footer-caption-wrapper">
      <div class="footer-caption">
        <div class="text-block">
          <div class="inner-text">
            ООО «ДИВ.АКАДЕМИЯ» © 2024<br />
            ОГРН 1242600003139 | ИНН 2634113382
          </div>
          <div class="inner-text">
            Мы используем файлы cookie, для персонализации сервисов и повышения удобства
            пользования сайтом. Если вы не согласны на их использование, поменяйте настройки
            браузера
          </div>
        </div>
        <div class="inner-text">
          <a href="">Политика обработки персональных данных</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"

const isMobile = ref(window.innerWidth <= 400)

const handleResize = () => {
  isMobile.value = window.innerWidth <= 400
}

onMounted(() => window.addEventListener("resize", handleResize))
onBeforeUnmount(() => window.removeEventListener("resize", handleResize))
</script>


<style scoped>
.footer-section-wrapper {
  display: flex;
  flex-direction: column;
  background: #000;
  color: #fff;
}

.vector-line-wrap {
    position: relative;
    width: 100%;
    height: 304px;
    overflow: hidden;
}

.vector-line-wrap svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.heading {
  position: relative;
  z-index: 2;
  padding-left: 20px;
  font-weight: 700;
  font-size: 32px;
  line-height: 100%;
  letter-spacing: -5%;
  padding-top: 70px;
}

.telegram-box {
  position: absolute;
  left: 20px;
  bottom: 90px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.inner-text {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
}

.footer-caption-wrapper {
  padding: 20px;
}

.footer-caption {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.text-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 10px;
}

.inner-text a {
    all: unset;
    color: inherit;
    font: inherit;
    cursor: pointer;
    text-decoration: underline;
}

@media (max-width: 400px) {
    .telegram-box {
        bottom: 20px;
    }
}

</style>




