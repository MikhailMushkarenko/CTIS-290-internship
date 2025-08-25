<template>

    <div class="footer-section-wrapper">
        <div class="vector-line-wrap">
            <svg
                viewBox="0 0 1440 636"
                preserveAspectRatio="xMidYMin meet"
                xmlns="http://www.w3.org/2000/svg"
                >
                <path
                d="M-210.5 475.603C968.822 869.009 1745.7 378.394 1212.4 187.967M1212.4 187.967C1151.27 166.14 1072.92 148.256 976.001 136.1C378.148 61.1187 545.021 357.935 1212.4 187.967ZM1212.4 187.967C1377.21 145.991 1572.55 75.5459 1794.44 -36"
                fill="none" stroke="#FFD900" stroke-width="22"
                stroke-linecap="round" stroke-linejoin="round"
                />
            </svg>

            <div class="heading">
                <span>есть вопросы —<br>пиши в телеграм</span>
            </div>
        </div>

        <div class="footer-caption-wrapper">
            <div class="footer-caption">
                <div class="text-block">
                    <div class="inner-text" style="padding-bottom: 22px;">
                        <span>Мы используем файлы cookie, для персонализации сервисов и повышения удобства<br>пользования сайтом. Если вы не согласны на их использование, поменяйте настройки браузера</span>
                    </div>
                    <div class="inner-text" style="padding-bottom: 22px;">
                        <span>ООО «ДИВ.АКАДЕМИЯ» © 2024<br>
                        ОГРН 1242600003139 | ИНН 2634113382</span>
                    </div>
                    <div class="telegram-box">
                        <div class="inner-text">
                            <span>подписывайся на нас:</span>
                        </div>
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
                <div class="inner-text">
                    <a href="">Политика обработки персональных данных</a>
                </div>
            </div>
        </div>

        
    </div>

  
</template>

<style scoped>

.footer-section-wrapper {
    display: flex;
    flex-direction: column;
    background: #000;
}

.vector-line-wrap {
  position: relative;
  width: 100%;
  background: #000;
  /* высота секции: до 1440 растёт пропорционально, дальше фикс 636px */
  height: min(44.1667vw, 636px); /* 636/1440 * 100 */
  padding-bottom: 55px;          /* этот отступ теперь сохранится всегда */
  overflow: hidden;
}

/* было inset: 0; — из-за этого svg перекрывал и паддинг */
.vector-line-wrap svg {
  position: absolute;
  inset: 0 0 55px 0;   /* ← уважай нижний padding */
  width: 100%;
  height: calc(100% - 55px); /* заполняем оставшуюся высоту */
  display: block;
}


/* Заголовок поверх, отступ в % от высоты контейнера */
.heading {
  position: absolute;
  left: 0;
  right: 0;
  top: 40.16%;           /* 319px / 636px ≈ 50.16% */
  transform: translateY(-0%); /* если нужно чуть выше/ниже — подкорректируй */
  z-index: 1;
  color: #fff;
  text-align: center;
  line-height: 1;
  pointer-events: none;
  font-size: clamp(32px, 6.9vw, 100px);
  font-weight: 700;
}

.footer-caption-wrapper {
    display: flex;
    justify-content: center;  
    align-items: center;
    padding-bottom: 45px;
    padding-left: 30px;
    padding-right: 30px;
}

.footer-caption {
    display: flex;
    flex-direction: column;
}

.text-block {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 101px;
}

.inner-text {
    color: #FFFFFF;
    opacity: 50%;
    font-size: 14px;
    line-height: 120%;
    letter-spacing: -4%;
}

.telegram-box {
    display: flex;
    flex-direction: column;
    gap: 6px;
    
}

.inner-text a {
    all: unset;
    color: inherit;
    font: inherit;
    cursor: pointer;
    text-decoration: underline;
}

@media (max-width: 768px) {
    .footer-caption-wrapper {
        display: none;
    }
}


</style>
