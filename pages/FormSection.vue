<template>
<div class="form-section-wrapper" id="form">
    <div class="heading">
        <span>записаться на бесплатный</span><br>
        <span>урок в Ставрополе</span>
    </div>

    <div class="form-block" id="signup-form">
        <form @submit.prevent="handleSubmit">
            <div class="block">
                <div class="input-wrapper">
                    <NameInput v-model="name" :submitted="submitted" />
                    <PhoneInput v-model="phone" :submitted="submitted" />
                </div>
                <div class="radios">
                    <RadioButton name="time" value="1" v-model="selected">22 июня 13:00</RadioButton>
                    <RadioButton name="time" value="2" v-model="selected">13 июля 13:00</RadioButton>
                    <RadioButton name="time" value="3" v-model="selected">22 августа 13:00</RadioButton>
                </div>
            </div>
            <div class="cta-block">
                <div class="checkbox-wrapper">
                    <CheckBox value="yes" v-model="model" :error="submitted && !model.includes('yes')">
                        соглашаюсь с <a href="">Политикой</a> обработки персональных данных
                    </CheckBox>
                </div>
                <div class="button-wrapper">
                    <SignUpButton type="submit" />
                </div>
            </div>

            
        </form>
    </div>

    
</div>
</template>

<script>
import PhoneInput from '../components/PhoneInput.vue'
import SignUpButton from '../components/SignUpButton.vue'
import NameInput from '../components/NameInput.vue'
import RadioButton from '../components/RadioButton.vue'
import CheckBox from '../components/CheckBox.vue'



export default {
  components: { PhoneInput, SignUpButton, NameInput, RadioButton, CheckBox },
    data() {
    return {
        name: '',
        phone: '',
        submitted: false,
        selected: '',
        model: [],
    }
    },
    methods: {
        handleSubmit() {
        this.submitted = true

        const isNameValid = this.name.trim() !== ''
        const isPhoneValid = /^\+7\d{10}$/.test(this.phone.trim())
        const isCheckboxChecked = this.model.includes("yes")
        const isRadioSelected = this.selected !== ''

        if (!isNameValid || !isPhoneValid || !isCheckboxChecked || !isRadioSelected) {
            console.warn("Форма заполнена неправильно")
            return
        }

        console.log("Отправка:", this.name, this.phone, this.selected)
        
        // Очистка
        this.name = ''
        this.phone = ''
        this.model = []
        this.selected = ''
        this.submitted = false
        }


        
    }

}

</script>


<style scoped>
    @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');

    @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');

.form-section-wrapper {
  width: 100%;
  background: #FFD900;
  padding-top: 100px;
  font-family: 'Inter', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.heading {
  font-weight: 800;
  letter-spacing: -0.05em;
  font-size: 80px;
  line-height: 100%;
  text-align: center;
  margin-bottom: 50px;
  padding: 0 50px;
}

.form-block {
  width: 100%;
  display: flex;
  justify-content: center;
  /* padding: 0 20px; */
  box-sizing: border-box;
  padding-bottom: 20px;
  padding-left: 40px;
  padding-right: 40px;
}

form {
  width: 100%;
  max-width: 751px;
  display: flex;
  flex-direction: column;
  gap: 50px;
}

.block {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

.radios {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  justify-content: center;
  font-weight: 600;
  padding-bottom: 7px;
}

.cta-block {
  display: flex;        
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

.checkbox-wrapper {
  /* text-align: center; */
  font-size: 18px;
}

.button-wrapper {
  display: flex;
  justify-content: center;
}

@media (max-width: 768px) {
  .heading {
    font-size: 32px;
    text-align: left;
    padding-left: 20px;
  }

  .radios {
    gap: calc(40 * 100vw / 768);;
  }
  
  .checkbox-wrapper {
    font-size: 12px;
    display: flex;
    align-items: flex-start;
  }
  .input-wrapper {
    gap: 10px;
  }
  .form-block {
    padding-left: 20px;
    padding-right: 20px;
  }

  .form-section-wrapper {
    align-items: flex-start;
    padding-top: 70px;
  }

}

@media (max-width: 570px) {
  .radios {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
}

</style>