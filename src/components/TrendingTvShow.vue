<script setup>
import { computed } from 'vue';

const props = defineProps({
    tvs: {
        type: Array,
        required: true
    }
});

const imgBase = 'https://image.tmdb.org/t/p/w1280';

const slides = computed(() => props.tvs.filter(m => m.backdrop_path));
</script>

<template>
    <div id="tvSlideshow" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="4000">
        <div class="carousel-inner slideshow-inner">
            <div v-for="(tv, index) in slides" :key="tv.id" class="carousel-item h-100"
                :class="{ active: index === 0 }">
                <img :src="imgBase + tv.backdrop_path" class="d-block w-100 h-100 rounded-5 slideshow-img"
                    :alt="tv.title">
                <div class="carousel-caption d-none d-md-block">
                    <h5>{{ tv.name }}</h5>
                </div>
            </div>
        </div>

        <div class="d-flex justify-content-between align-items-center">
            <div class="carousel-indicators">
                <button v-for="(tv, index) in slides" :key="tv.id" type="button"
                    data-bs-target="#tvSlideshow" :data-bs-slide-to="index" :class="{ active: index === 0 }"
                    :aria-current="index === 0 ? 'true' : null" :aria-label="`Slide ${index + 1}`"></button>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>

