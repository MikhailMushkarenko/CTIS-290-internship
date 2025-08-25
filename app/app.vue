<template>
  <div class="site-border">
    <component :is="topPart ? 'HeroSectionMobile' : 'HeroSection'" />
    
    <div class="free-lesson-shadow">
      <FreeLessonSection/>
    </div>
   
  </div>
  <div class="video-section-wrapper">
    <VideoSection/>
  </div>
  <div class="site-border no-top">
    <div class="trust-section-wrapper">
      <TrustSection></TrustSection>
    </div>

    <div class="form-section-wrapper">
      <FormSection></FormSection>
    </div>
  </div>
  <div class="footer">
    <component :is="topPart ? 'FooterSectionMobile' : 'FooterSection'" />
  </div>
</template>

<script>
  import { ref, onMounted, onBeforeUnmount } from 'vue'

  import HeroSection from '../pages/HeroSection.vue'
  import FreeLessonSection from '../pages/FreeLessonSection.vue'
  import VideoSection from '../pages/VideoSection.vue'
  import TrustSection from '../pages/TrustSection.vue'
  import FormSection from '../pages/FormSection.vue'
  import FooterSection from '../pages/FooterSection.vue'
  import HeroSectionMobile from '../pages/HeroSectionMobile.vue'
  import FooterSectionMobile from '../pages/FooterSectionMobile.vue'

  
  export default {
    components: {
      HeroSection,
      FreeLessonSection,
      VideoSection,
      TrustSection,
      FormSection,
      FooterSection,
      HeroSectionMobile,
      FooterSectionMobile,
    },
    setup() {
      const isMobile = ref(false)
      const topPart = ref(false)

      const checkWidth = () => {
        isMobile.value = window.innerWidth <= 768
        topPart.value = window.innerWidth <= 768
      }

      onMounted(() => {
        checkWidth()
        window.addEventListener('resize', checkWidth)
      })

      onBeforeUnmount(() => {
        window.removeEventListener('resize', checkWidth)
      })

      return { isMobile, topPart}
    }
  }
</script>

<style>
  html, body {
    margin: 0;
    padding: 0;
    font-family: 'Inter', sans-serif;
  }

  .site-border {
    position: relative;
    overflow: visible;
  }

  .site-border::before {
      content: "";
      position: absolute;
      inset: 0;
      box-sizing: border-box;
      border: 15px solid #FFD900;
      border-bottom: none;
      pointer-events: none;
      z-index: 20; 
  }

  .site-border.no-top::before {
      border-top: none;
  }

  
  .free-lesson-shadow {
      position: relative;
      box-shadow: 0 50px 100px -8px rgba(0, 0, 0, 0.2);
      z-index: 2;
      /* margin-bottom: 1px;  */
  }

  /* Для VideoSection */
  .video-section-wrapper {
      position: relative;
      z-index: 1;
  }

  @media (max-width: 1200px) {
  .site-border::before {
    content: none;
  }

  @media (max-width: 768px) {
    .free-lesson-shadow {
      box-shadow: none;
    }
  }
}

</style>
