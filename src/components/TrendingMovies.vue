<script setup>
import { computed } from 'vue';

const props = defineProps({
    movies: {
        type: Array,
        required: true
    }
});

const imgBase = 'https://image.tmdb.org/t/p/w1280';

const slides = computed(() => props.movies.filter(m => m.backdrop_path));

</script>

<template>
    <div id="movieSlideshow" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="4000">
        <div class="carousel-inner slideshow-inner">
            <div v-for="(movie, index) in slides" :key="movie.id" class="carousel-item h-100"
                :class="{ active: index === 0 }">
                <img :src="imgBase + movie.backdrop_path" class="d-block w-100 h-100 rounded-5 slideshow-img"
                    :alt="movie.title">
                <div class="carousel-caption d-none d-md-block">
                    <h5>{{ movie.title }}</h5>
                </div>
            </div>
        </div>

        <div class="d-flex justify-content-between align-items-center">
            <div class="carousel-indicators">
                <button v-for="(movie, index) in slides" :key="movie.id" type="button"
                    data-bs-target="#movieSlideshow" :data-bs-slide-to="index" :class="{ active: index === 0 }"
                    :aria-current="index === 0 ? 'true' : null" :aria-label="`Slide ${index + 1}`"></button>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>

