<template>
  <div class="container">
    <h1>5 Day Weather Forecast</h1>
    <SearchBar />
    <Forecasts />
  </div>
</template>

<script>
import SearchBar from './SearchBar.vue';
import Forecasts from './Forecasts.vue';

export default {
  name: 'App',
  components: {
    SearchBar,
    Forecasts
  }
};
</script>

<style scoped>
h1 {
  margin: 20px 0;
}
</style>
