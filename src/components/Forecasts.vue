<template>
  <table class="table table-hover">
    <thead>
      <tr>
        <th>City</th>
        <th>Temperature (F)</th>
        <th>Pressure (hPa)</th>
        <th>Humidity (%)</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="forecast in forecasts" :key="forecast.city.name">
        <td>
          <GoogleMap :lon="forecast.city.coord.lon" :lat="forecast.city.coord.lat" />
        </td>
        <ForecastGraph :data="getTemps(forecast)" color="red" unit="F" />
        <ForecastGraph :data="getPressures(forecast)" color="blue" unit="hPa" />
        <ForecastGraph :data="getHumidities(forecast)" color="orange" unit="%" />
      </tr>
    </tbody>
  </table>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';
import ForecastGraph from './ForecastGraph.vue';
import GoogleMap from './GoogleMap.vue';

export default {
  name: 'Forecasts',
  components: {
    ForecastGraph,
    GoogleMap
  },
  setup() {
    const store = useStore();
    const forecasts = computed(() => store.getters.forecasts);

    const getTemps = (forecast) => {
      return forecast.list.map(day => 1.8 * (day.main.temp - 273) + 32);
    };

    const getPressures = (forecast) => {
      return forecast.list.map(day => day.main.pressure);
    };

    const getHumidities = (forecast) => {
      return forecast.list.map(day => day.main.humidity);
    };

    return {
      forecasts,
      getTemps,
      getPressures,
      getHumidities
    };
  }
};
</script>

<style scoped>
table {
  margin-top: 20px;
}
</style>
