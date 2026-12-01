import { createRouter, createWebHistory } from 'vue-router'
import Movies from '../views/Movies.vue'
import TvShows from '../views/TvShows.vue'
import Detail from '../views/Detail.vue'
import Search from '../views/Search.vue'


const routes = [
  { path: '/', name: 'movies', component: Movies },
  { path: '/tv', name: 'tv', component: TvShows },
  { path: '/:type(movie|tv)/:id', name: 'detail', component: Detail, props: true },
  { path: '/search', component: Search },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})