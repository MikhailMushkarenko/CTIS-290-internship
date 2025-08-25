<template>
    <button :class="['button']">
        <div class="text-wrapper">
            <slot></slot>
        </div>
    </button>
</template>

<script>
    export default {
        name: "DesktopMenuItem",
    }
</script>

<style scoped>

    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');


    .button {
        all: unset;
        
    }

    .text-wrapper {
        color: #1F1C12;
        font-size: 20px;
        font-weight: 500;
        line-height: 130%;
        font-family: 'Inter' sans-serif;
        letter-spacing: -2%;
    }

    .text-wrapper:hover {
        color: rgba(0, 0, 0, 0.4);
    }



</style>