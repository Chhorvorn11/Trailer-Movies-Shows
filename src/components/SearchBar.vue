<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const query = ref(route.query.q ?? '')

// keep the box in sync when the URL changes (back button, etc.)
watch(() => route.query.q, q => { query.value = q ?? '' })

function submit() {
  const q = query.value.trim()
  if (!q) return
  router.push({ path: '/search', query: { q } })
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="submit">
    <input
      v-model="query"
      type="search"
      placeholder="Search movies & TV shows..."
      aria-label="Search"
    />
    <button type="submit" aria-label="Search">🔍</button>
  </form>
</template>

<style scoped>
.search {
  display: flex;
  align-items: center;
  margin-left: auto;            /* pushes it to the right of the navbar */
  background: #2b3140;
  border-radius: 999px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.search:focus-within { border-color: #4aa8ff; }

.search input {
  width: 240px;
  background: transparent;
  border: 0;
  outline: 0;
  color: #fff;
  padding: 8px 14px;
}

.search input::placeholder { color: #8b97b3; }

.search button {
  background: transparent;
  border: 0;
  padding: 0 14px;
  cursor: pointer;
}

@media (max-width: 576px) {
  .search { width: 100%; margin: 10px 0 0; }
  .search input { width: 100%; }
}
</style>
