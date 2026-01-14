<template>
  <form @submit.prevent="onFormSubmit">
    <input
      v-model="term"
      placeholder="Enter a city name for 5-day forecast"
      class="form-control"
    />
    <button type="submit" class="btn btn-primary">
      Submit
    </button>
  </form>
</template>

<script>
import { ref } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'SearchBar',
  setup() {
    const store = useStore();
    const term = ref('');

    const onFormSubmit = () => {
      console.log('term:', term.value);
      store.dispatch('fetchWeather', term.value);
      term.value = '';
    };

    return {
      term,
      onFormSubmit
    };
  }
};
</script>

<style scoped>
form {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

input {
  flex: 1;
}

button {
  min-width: 100px;
}
</style>
