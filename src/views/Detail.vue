<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getDetails, getVideos } from '../service/api.js'

const route = useRoute()
const router = useRouter()

// works for both /movie/:id and /tv/:id
const type = computed(() => (route.path.startsWith('/tv') ? 'tv' : 'movie'))

const item = ref(null)
const videos = ref([])

const imgPoster = 'https://image.tmdb.org/t/p/w500'
const imgBackdrop = 'https://image.tmdb.org/t/p/w1280'

watch(
  () => [route.params.id, type.value],
  async () => {
    item.value = null
    videos.value = []
    const [d, v] = await Promise.all([
      getDetails(type.value, route.params.id),
      getVideos(type.value, route.params.id).catch(() => [])
    ])
    item.value = d
    videos.value = Array.isArray(v) ? v : []
  },
  { immediate: true }
)

const title = computed(() => item.value?.title ?? item.value?.name ?? '')
const date = computed(() => item.value?.release_date ?? item.value?.first_air_date ?? '')
const runtime = computed(() => {
  const r = item.value?.runtime ?? item.value?.episode_run_time?.[0]
  return r ? `${r} min` : ''
})

// prefer an official Trailer, then any Trailer, then a Teaser
const trailer = computed(() => {
  const yt = videos.value.filter(v => v.site === 'YouTube')
  return (
    yt.find(v => v.type === 'Trailer' && v.official) ||
    yt.find(v => v.type === 'Trailer') ||
    yt.find(v => v.type === 'Teaser') ||
    null
  )
})
</script>

<template>
  <div v-if="item" class="detail"
    :style="item.backdrop_path ? { backgroundImage: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.85)), url(${imgBackdrop + item.backdrop_path})` } : {}">
    <div class="wrap">
      <img v-if="item.poster_path" class="poster" :src="imgPoster + item.poster_path" :alt="title" />

      <div class="info">
        <h1 class="title">{{ title }}</h1>

        <div class="meta">
          <span>⭐ {{ (item.vote_average ?? 0).toFixed(1) }}</span>
          <span>{{ date }}</span>
          <span v-if="runtime">{{ runtime }}</span>
        </div>

        <div class="genres">
          <span v-for="g in item.genres" :key="g.id" class="chip">{{ g.name }}</span>
        </div>

        <p class="overview">{{ item.overview }}</p>

        <button class="back" @click="router.back()">Back</button>
      </div>
    </div>

    <!-- Trailer -->
    <section v-if="trailer" class="trailer">
      <div class="trailer-frame">
        <iframe :src="`https://www.youtube.com/embed/${trailer.key}`" :title="trailer.name" loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>
      </div>
    </section>
    <p v-else class="no-trailer">No trailer available yet.</p>
  </div>
</template>

<style scoped>
.detail {
  min-height: 100vh;
  background-color: #0d1424;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  padding: 32px 16px 56px;
  color: #fff;
  padding-top: 100px;
}

.wrap {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  gap: 28px;
  align-items: flex-start;
}

.poster {
  width: 300px;
  flex-shrink: 0;
  border-radius: 16px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
}

.info {
  flex: 1;
  background: #0f172a;
  border-radius: 14px;
  padding: 20px 24px 24px;
}

.title {
  font-size: 2.4rem;
  font-weight: 800;
  margin: 0 0 12px;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin-bottom: 16px;
}

.genres {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}

.chip {
  background: #232c40;
  padding: 8px 18px;
  border-radius: 999px;
}

.overview {
  line-height: 1.8;
  margin-bottom: 22px;
}

.back {
  background: #f44336;
  color: #fff;
  border: 0;
  border-radius: 8px;
  padding: 12px 28px;
  cursor: pointer;
}

.trailer {
  max-width: 1100px;
  margin: 36px auto 0;
}

.trailer-title {
  font-weight: 700;
  margin-bottom: 14px;
}

.trailer-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  overflow: hidden;
  background: #000;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
}

.trailer-frame iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.no-trailer {
  text-align: center;
  color: #8b97b3;
  margin-top: 36px;
}

@media (max-width: 760px) {
  .wrap {
    flex-direction: column;
    align-items: center;
  }

  .poster {
    width: 200px;
  }

  .info {
    width: 100%;
  }

  .title {
    font-size: 1.8rem;
  }
}
</style>
