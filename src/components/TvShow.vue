<script setup>
defineProps({
  tv: { type: Object, required: true }
})

const imgBase = 'https://image.tmdb.org/t/p/w500'
</script>

<template>
  <RouterLink :to="`/tv/${tv.id}`" class="card-link">
    <article class="tv-card">
      <div class="poster">
        <img
          v-if="tv.backdrop_path"
          :src="imgBase + tv.backdrop_path"
          :alt="tv.name"
          loading="lazy"
        />
        <div v-else class="no-image">No image</div>
        <span class="rating">★ {{ (tv.vote_average ?? 0).toFixed(1) }}</span>
      </div>

      <div class="info">
        <h4 class="title">{{ tv.name }}</h4>
        <p class="date">{{ tv.first_air_date }}</p>
      </div>
    </article>
  </RouterLink>
</template>

<style scoped>
.card-link {
  /* fixed width, shrinks on small screens; 2 per row on phones */
  flex: 0 1 300px;
  display: block;
  text-decoration: none;
  color: inherit;
}

.tv-card {
  display: flex;
  flex-direction: column;
  height: 100%;                 /* equal height across the row */
  background: #172033;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.tv-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
}

.poster {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #0d1424;
  overflow: hidden;
}

.poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.tv-card:hover .poster img { transform: scale(1.06); }

.no-image {
  height: 100%;
  display: grid;
  place-items: center;
  color: #6b7a99;
}

.rating {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.75);
  color: #f5c518;
  font-size: 13px;
  font-weight: 600;
}

.info {
  padding: 14px 16px 16px;
  flex: 1;
}

.title {
  margin: 0 0 6px;
  font-size: 1.05rem;
  font-weight: 600;
  color: #fff;
  line-height: 1.3;
  min-height: 2.6em;            /* reserves 2 lines so titles don't change card height */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.date {
  margin: 0;
  font-size: 0.85rem;
  color: #8b97b3;
}

@media (max-width: 520px) {
  .card-link { flex: 0 1 calc(50% - 6px); }   /* 2 cards per row on phones */
  .info { padding: 10px 12px 12px; }
  .title { font-size: 0.9rem; }
}
</style>