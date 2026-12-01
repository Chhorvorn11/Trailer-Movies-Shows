<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { searchMulti } from '../service/api.js'
import MovieCard from '../components/MovieCard.vue'
import TvShow from '../components/TvShow.vue'

const route = useRoute()
const results = ref([])
const loading = ref(false)
const q = computed(() => route.query.q ?? '')

watch(
  q,
  async value => {
    if (!value) { results.value = []; return }
    loading.value = true
    try {
      const data = await searchMulti(value)
      // drop people, keep movies and tv shows only
      results.value = (Array.isArray(data) ? data : [])
        .filter(r => r.media_type === 'movie' || r.media_type === 'tv')
    } catch (e) {
      results.value = []
    } finally {
      loading.value = false
    }
  },
  { immediate: true }
)
</script>

<template>
  <h3 class="section-title">Results for “{{ q }}”</h3>

  <p v-if="loading" class="state">Searching...</p>
  <p v-else-if="!results.length" class="state">No results found.</p>

  <div v-else class="card-grid">
    <template v-for="r in results" :key="r.media_type + r.id">
      <MovieCard v-if="r.media_type === 'movie'" :movie="r" />
      <TvShow v-else :tv="r" />
    </template>
  </div>
</template>

<style scoped>
.section-title {
  text-align: center;
  color: #fff;
  font-weight: 700;
  margin: 28px 0 20px;
}

.state { text-align: center; color: #8b97b3; margin-top: 40px; }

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
