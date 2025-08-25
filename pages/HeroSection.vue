<template>
  <div class="hero-wrapper">
    <img src="/assets/heroImageFull.svg" class="bg-img" alt="фон" />
    <div class="hero-content">

      <div class="divAcademy-logo">
        <DivAcademyLogo></DivAcademyLogo>
      </div>
      <div class="who-is-asset">
        <div class="vector-line">
            <svg width="378" height="254" viewBox="0 0 378 254" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M292.93 11C319.717 29.845 368.607 70.1088 349.871 80.4046C326.452 93.2743 209.354 41.3358 209.354 67.9945C209.354 94.6532 382.016 219.214 365.944 230.705C349.871 242.195 128.993 107.523 109.706 110.74C90.4191 113.958 218.997 231.164 209.354 242.195C199.711 253.227 26.13 147.051 13.2721 154.865C2.98589 161.116 30.1098 189.031 44.9575 202.207" stroke="#FFD900" stroke-width="22" stroke-linecap="round"/>
            </svg>
        </div>
        
        <div class="who-is-text">
            кто<br>такой<br>дизай-<br>нер
        </div>
      </div>

      <div class="anchor-menu">
        <DesktopMenuItem @click="() => scrollTo('lesson')">тема урока</DesktopMenuItem>
        <DesktopMenuItem @click="() => scrollTo('speaker')">о спикере</DesktopMenuItem>
        <DesktopMenuItem @click="() => scrollTo('academy')">об академии</DesktopMenuItem>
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

    <div class="animation-block">
        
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
        height: 1520px; /* или конкретная высота макета */
        overflow: hidden;
    }

    .bg-img {
        width: 100%;
        height: 100%;
        object-fit: cover;   /* сохраняет пропорции и центрирует */
        object-position: center top; /* сдвиг фокуса, чтобы "голова" была по центру */
    }

    .hero-content {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
    }

    .divAcademy-logo {
        position: absolute;
        left: 100px;
        top: 100px;
    }

    .who-is-asset {
        position: absolute;
        width: 377px;
        height: 313px;
        top: 367px;
        left: 50px;
        vertical-align: baseline;
    }

    .who-is-text {
        left: 50px;
        position: relative;
        font-family: 'Inter';
        font-size: 100px;
        font-weight: bold;
        line-height: 80%; 
        letter-spacing: -4%; 
        display: inline-block; 
        vertical-align: baseline; 
    }

    .vector-line {
        position: absolute;
        top: 50px;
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
        position: absolute;
        top: 215px;
        right: 100px;
        width: 300px;
        align-items: flex-start;
        font-family: 'Inter';
    }

    .cta-content {
        display: flex;
        align-items: flex-start;
        flex-direction: column;
        gap: 30px;
        padding-bottom: 22px;
    }

    #cta-block-1st-text {
        font-weight: 600;
        font-size: 40px;
        color: #1F1C12;
        line-height: 100%;
    }

    #cta-block-2nd-text {
        font-weight: 500;
        font-size: 26px;
        color: #1F1C12;
    }


    #cta-block-3rd-text {
        font-weight: 400;
        font-size: 18px;
        color: rgba(31, 28, 18, 0.7);
        line-height: 140%;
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

    @media (max-width: 1200px) {

        .hero-wrapper {
            height: 1320px;
        }

        .bg-img {
            object-position: 35% top; /* сдвиг фокуса, чтобы "голова" была по центру */
        }

        .divAcademy-logo {
            left: 85px;
            top: 85px;
        }

        .who-is-asset {
            top: 352px;
            left: 35px;
        }

        .anchor-menu {
            top: 80px;
            right: 70px;
        }

        .cta-block {
            top: 770px;
            left: 85px;
        }
    }

</style>
