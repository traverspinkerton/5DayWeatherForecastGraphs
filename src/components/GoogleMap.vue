<template>
  <div ref="mapElement" class="map-container"></div>
</template>

<script>
import { ref, onMounted } from 'vue';

export default {
  name: 'GoogleMap',
  props: {
    lat: {
      type: Number,
      required: true
    },
    lon: {
      type: Number,
      required: true
    }
  },
  setup(props) {
    const mapElement = ref(null);

    onMounted(() => {
      if (window.google && window.google.maps) {
        new window.google.maps.Map(mapElement.value, {
          zoom: 12,
          center: {
            lat: props.lat,
            lng: props.lon
          }
        });
      }
    });

    return {
      mapElement
    };
  }
};
</script>

<style scoped>
.map-container {
  height: 150px;
  width: 150px;
}
</style>
