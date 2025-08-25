<template>
    <div class="video-section-wrapper" id="speaker">
        <div class="heading">
            <span class="highlighted">кто</span> будет<br>
            <span> вести урок</span>
        </div>
        <div class="video-wrapper">
            <div class="intro-video">
                <img src="../public/assets/video.svg" alt="">
            </div>
            <div class="play-button">
                <PlayButton></PlayButton>
            </div>
        </div>
    </div>
</template>

<script>

    import PlayButton from '../components/PlayButton.vue'

    export default {
        components: {
            PlayButton,
        }
    }
</script>

<style scoped>
    @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');


    .video-section-wrapper {
        position: relative;
        width: 100%;
        margin: 0 auto; 
        display: flex;
        flex-direction: column; 
        align-items: center; 
        padding-top: 100px; 
        background: #FFD900
;
    }

    .heading {
        font-family: 'Inter';
        font-weight: bold;
        letter-spacing: -0.05em;
        font-size: 80px;
        text-align: center;
        line-height: 100%;
        margin-bottom: 70px;
        position: static;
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
        background-color: white;
        z-index: -1;
        left: 3px;
        width: calc(100% - 3px);
    }

    .video-wrapper {
        width: 100%;
        position: relative;
        margin-bottom: 110px;
        display: flex;
        justify-content: center;
        

    }

    .intro-video {
        width: calc(100% - (calc(100 * 100vw / 1440) * 2));
        max-width: 1260px;
        position: relative;
    }

    .intro-video img {
        width: 100%;
        height: auto;
        display: block;
    }

    .play-button {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }

    @media (max-width: 768px) {

        .video-section-wrapper{
            padding-top: 70px;
            align-items: flex-start;
            padding-left: 20px;
            padding-right: 20px;
            box-sizing: border-box;
        }

        .heading {
            font-size: 32px;
            text-align: left;
            margin-bottom: 40px;
        }

        .video-wrapper {
            width: 100%;
            margin-bottom: 70px;
            box-sizing: border-box;
            display: flex;
            justify-content: center;
        }

        .intro-video {
            width: 100%;        /* займет всю доступную ширину с паддингами */
            max-width: 100%;    /* убираем фиксированный предел */
        }

        .intro-video img {
            width: 100%;
            height: auto;
            display: block;
        }
    }
    
</style>