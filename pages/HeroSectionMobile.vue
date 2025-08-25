<template>
  <div class="hero-wrapper">
    <img src="/assets/heroImageFull.svg" class="bg-img" alt="фон" />
    <div class="hero-content">
        <div class="divAcademy-logo">
            <DivAcademyLogo></DivAcademyLogo>
        </div>
        <div class="who-is-asset">
            <div class="vector-line">
                <svg width="182" height="123" viewBox="0 0 182 123" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M140.045 7C152.687 15.8539 175.758 34.7709 166.917 39.6082C155.865 45.6547 100.605 21.2526 100.605 33.7776C100.605 46.3026 182.086 104.825 174.502 110.223C166.917 115.622 62.6819 52.3491 53.5803 53.8608C44.4787 55.3724 105.156 110.439 100.605 115.622C96.0544 120.805 14.14 70.9207 8.07225 74.5918C3.21806 77.5287 16.0181 90.644 23.0249 96.8345" stroke="#FFD900" stroke-width="14" stroke-linecap="round"/>
                </svg>
            </div>
            
            <div class="who-is-text">
                кто<br>такой<br>дизай-<br>нер
            </div>
        </div>
        <div class="cta-block">
            <div class="cta-content">
                <div id="cta-block-1st-text">
                    <span class="highlighted">бесплатный</span><br>
                    <span>пробный урок</span>
                </div>
                <div id="cta-block-2nd-text">
                    мы ответим на самые<br>важные вопросы<br>о профессии<br>дизайнера
                </div>
                <div id="signup-button-wrapper">
                    <SignUpButton @click="() => scrollTo('form', 1500)"></SignUpButton>
                </div>
            </div>
            <div id="cta-block-3rd-text">
                22 июня, 13 июля и 2 августа<br>с 13:00 до 16:00<br>Ставрополь, ул. Лермонтова, 240
            </div>
        </div>
    </div>
  </div>
</template>

<script>
    import DivAcademyLogo from '../components/DivAcademyLogo.vue'
    import DesktopMenuItem from '../components/DesktopMenuItem.vue'
    import SignUpButton from '../components/SignUpButton.vue'
    import { smoothScrollToElementById } from '../utils/smoothScroll'

    export default {
        components: {
            DivAcademyLogo,
            DesktopMenuItem,
            SignUpButton,
        },
        methods: {
                scrollTo(id, duration = 1000) {
                smoothScrollToElementById(id, duration)
            }
        }
    }

</script>


<style scoped>

    @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');


    .hero-wrapper {
        position: relative;
        width: 100%;
        height: 680px; /* или конкретная высота макета */
        overflow: hidden;
    }

    .bg-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 70% top; /* чем больше %, тем правее человек */
        transform: scaleX(-1);
    }

    .hero-content {
        position: absolute;
        top: 0;
        left: 0;
        padding: 40px;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
    }

    .divAcademy-logo {
        position: absolute;
        left: 20px;
        top: 20px;
        width: 60px;
        height: 60px;
    }
    
    .who-is-asset {
        position: absolute;
        width: 184px;
        height: 176px;
        top: 140px;
        left: 20px;
        vertical-align: baseline;
    }

    .who-is-text {
        position: relative;
        font-family: 'Inter';
        font-size: 56px;
        font-weight: bold;
        line-height: 80%; 
        letter-spacing: -4%; 
        display: inline-block; 
        vertical-align: baseline; 
    }

    .vector-line {
        position: absolute;
        top: 46px;
        left: -11px;
        z-index: 0;
    }


    .anchor-menu {
        position: absolute;
        display: flex;
        right: 100px;
        top: 95px;
        gap: calc(80 * 100vw / 1440);
    }

    .cta-block {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 356px;
        left: 20px;
        align-items: flex-start;
        font-family: 'Inter';
    }

    .cta-content {
        display: flex;
        align-items: flex-start;
        flex-direction: column;
        gap: 20px;
        padding-bottom: 22px;
    }

    #cta-block-1st-text {
        font-weight: 600;
        font-size: 32px;
        color: #1F1C12;
        line-height: 100%;
    }

    #cta-block-2nd-text {
        font-weight: 500;
        font-size: 14px;
        color: #1F1C12;
        line-height: 120%;
    }


    #cta-block-3rd-text {
        /* top: 394px; */
        font-weight: 400;
        font-size: 12px;
        color: rgba(31, 28, 18, 0.7);
        line-height: 120%;
        height: fit-content;
    }

    .animation-block {
        position: absolute;
        bottom: 100px;
        left: 50%;
        text-align: center;
        align-items: center;
        display: flex;
        flex-direction: column;
        gap: 40px;
    }

    .highlighted {
        position: relative;
        display: inline;
        z-index: 1;
    }

    .highlighted::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0.25em;
        height: 0.5em;
        background-color: #FFD900;
        z-index: -1;
        left: 1.5px;
        width: calc(100% - 3px);
    }
    
</style>
