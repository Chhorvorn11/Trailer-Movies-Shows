<script setup>
import { ref, onMounted } from 'vue'
import { getTrendingTVShows } from '../service/api.js'
import TvShow from '../components/TvShow.vue'
import TrendingTvShow from '../components/TrendingTvShow.vue'

const tv = ref([])

onMounted(async () => {
  tv.value = await getTrendingTVShows()
})
</script>

<template>
  <TrendingTvShow :tvs="tv" />

  <h3 class="section-title">TV Show</h3>

  <!-- do NOT use class="container" or "all-card" here -->
  <div class="card-grid">
    <TvShow v-for="m in tv" :key="m.id" :tv="m" />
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
  justify-content: center;   /* centers every row, including the last */
  gap: 20px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 16px 40px;
}

@media (max-width: 520px) {
  .card-grid { gap: 12px; padding: 0 10px 32px; }
}
</style>