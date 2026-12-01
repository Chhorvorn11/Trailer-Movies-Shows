<script setup lang="ts">
import SearchBar from './SearchBar.vue';

</script>

<template>
  <nav class="navbar navbar-expand navbar-dark bg-dark px-3 fixed-top">
    <RouterLink class="navbar-brand" to="/">Trailer</RouterLink>
    <div class="navbar-nav">
      <RouterLink class="nav-link" to="/" active-class="active">Movies</RouterLink>
      <RouterLink class="nav-link" to="/tv" active-class="active">TV Show</RouterLink>
    </div>
    <SearchBar />
  </nav>
</template>