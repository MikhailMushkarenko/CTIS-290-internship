<template>


   <label class="radio">
    <input
      type="radio"
      :name="name"
      :value="value"
      v-model="model"
    />
    <span class="mark">
      <img
        v-if="model === value"
        src="../public/assets/radioButtonChecked.svg"
        alt="checked"
      />
      <img
        v-else
        src="../public/assets/radioButtonUnchecked.svg"
        alt="unchecked"
      />
    </span>
    <span class="label">
      <slot></slot>
    </span>
  </label>
</template>

<script setup>
  const props = defineProps({
    name: String,
    value: String,
    modelValue: String
  })

  const emit = defineEmits(['update:modelValue'])

  const model = computed({
    get: () => props.modelValue,
    set: (val) => emit('update:modelValue', val)
  })
</script>


<style scoped>

   @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');


    .radio {
  display: flex;
  align-items: center;
  cursor: pointer;
  background-color: #FFD900;
  font-family: 'Inter';
}

input {
  display: none;
}

.mark img{
  display: block;
  padding-right: 8px;
}

</style>