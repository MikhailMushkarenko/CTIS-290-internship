<template>
    <div class="free-lesson-wrapper" id="lesson">
        <div class="heading-wrapper">
            <div class="heading">
                на <span class="highlighted">бесплатном</span><br>
                <span> уроке ты узнаешь</span>
            </div>
        </div>
        <div class="features">
            <div class="feature" id="feature01">
                <div class="inner-text">
                    <span class="bold-text">зачем<br>нужны<br></span>
                    <span class="opacity-text">Figma и<br>Photoshop</span>
                </div>
                <div class="inner-image">
                    <div class="img-wrapper">
                    <img src="/assets/cardPictures/feature01.svg" alt="">
                    </div>
                </div>
            </div>

            <div class="feature" id="feature02">
                <div class="inner-text">
                    <span class="bold-text">как<br>работать<br></span>
                    <span class="opacity-text">с КВ,<br>гайдом,<br>шрифтами</span>
                </div>
                <div class="inner-image" id="specific-card">
                    <div class="img-wrapper">
                    <img src="/assets/cardPictures/feature02.svg" alt="">
                    </div>
                </div>
            </div>

            <div class="feature" id="feature03">
                <div class="inner-text">
                    <span class="bold-text">как<br>оценить<br></span>
                    <span class="opacity-text">сроки<br>задачи</span>
                </div>
                <div class="inner-image">
                    <div class="img-wrapper">
                    <img src="/assets/cardPictures/feature03.svg" alt="">
                    </div>
                </div>
            </div>

            <div class="feature" id="feature04">
                <div class="inner-text">
                    <span class="bold-text">как<br>выгрузить<br></span>
                    <span class="opacity-text">баннер<br>клиенту</span>
                </div>
                <div class="inner-image">
                    <div class="img-wrapper">
                    <img src="/assets/cardPictures/feature04.svg" alt="">
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
  
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');

#specific-card {
  margin-top: 5px;
}

.free-lesson-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column; 
  align-items: center; 
  padding-top: 100px; 
  padding-bottom: 0;
}

.heading {
  font-family: 'Inter';
  font-weight: bold;
  letter-spacing: -0.05em; 
  font-size: 80px;
  text-align: center;
  line-height: 100%;
  margin-bottom: 80px;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  width: calc(100vw - 200px);
  max-width: 1240px;
  padding-bottom: 100px;
}

.feature {
  position: relative;
  background: #F8F8F8;
  padding: 30px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.inner-image {
  margin-top: 45px;
  width: 100%;
  display: flex;
  justify-content: flex-end;
}

.img-wrapper {
  width: 100px;   /* фикс ширина контейнера */
  height: 153px;  /* фикс высота контейнера */
  display: flex;
  align-items: center;
  justify-content: center;
}

.img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: contain; /* не растягивает пропорции */
}


.inner-text {
  font-family: 'Inter';
  font-size: 40px;
  font-weight: bold;
}

.opacity-text {
  opacity: 0.5;
}

.highlighted {
  position: relative;
  display: inline;
  z-index: 1;
}
.highlighted::after {
  content: "";
  position: absolute;
  left: 1.5px;
  right: 0;
  bottom: 0.25em;
  height: 0.5em;
  background-color: #FFD900;
  z-index: -1;
  width: calc(100% - 3px);
}

/* планшет: 2-2 */
@media (max-width: 1439px) {
  .features {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* мобилка: по две */
@media (max-width: 768px) {
  .free-lesson-wrapper {
    padding-top: 70px;
    align-items: flex-start;
    padding-left: 20px;
    padding-right: 20px;
    box-sizing: border-box; /* чтобы паддинги учитывались внутри */
  }

  .heading {
    font-size: 32px;
    text-align: left;
    margin-bottom: 40px;
  }

  .features {
    grid-template-columns: repeat(4, 1fr);
    width: 100%; 
    padding-bottom: 70px;
    gap: 10px;
  }

  .feature {
    padding: 15px;
    min-width: auto;
  }

  .inner-text {
    font-size: 17px;
  }

  .inner-image {
    margin-top: 22px;
  }

  .img-wrapper {
    width: 54px;
    height: 70px;
  }

  .img-wrapper img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
}

@media (max-width: 697px) {
    .features {
        grid-template-columns: repeat(2, 1fr);
    }
}


</style>