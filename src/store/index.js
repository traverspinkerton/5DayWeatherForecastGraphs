import { createStore } from 'vuex';
import axios from 'axios';

const API_KEY = 'a6632c70f58dcab4f02ac7402e233598';
const ROOT_URL = 'https://api.openweathermap.org/data/2.5/forecast?q=';

export default createStore({
  state: {
    forecasts: []
  },
  mutations: {
    ADD_FORECAST(state, forecast) {
      state.forecasts = [forecast, ...state.forecasts];
    }
  },
  actions: {
    async fetchWeather({ commit }, city) {
      const url = `${ROOT_URL}${city},us&appid=${API_KEY}`;
      console.log('city', city);
      console.log('url', url);

      try {
        const response = await axios.get(url);
        commit('ADD_FORECAST', response.data);
      } catch (error) {
        console.error('Error fetching weather:', error);
      }
    }
  },
  getters: {
    forecasts: state => state.forecasts
  }
});
