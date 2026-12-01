<script setup>
import { ref, onMounted } from 'vue'
import { getTrendingMovies } from '../service/api.js'
import MovieCard from '../components/MovieCard.vue'
import TrendingMovies from '../components/TrendingMovies.vue'

const movies = ref([])

onMounted(async () => {
  movies.value = await getTrendingMovies()
})
</script>

<template>
  <TrendingMovies :movies="movies" />

  <h3 class="section-title">Movies</h3>

  <!-- do NOT use class="container" or "all-card" here -->
  <div class="card-grid">
    <MovieCard v-for="m in movies" :key="m.id" :movie="m" />
  </div>
</template>

<style scoped>
.section-title {
  text-align: center;
  color: #fff;
  font-weight: 700;
  margin: 28px 0 20px;
}

.card-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 16px 40px;
}

@media (max-width: 520px) {
  .card-grid { gap: 12px; padding: 0 10px 32px; }
}
</style>