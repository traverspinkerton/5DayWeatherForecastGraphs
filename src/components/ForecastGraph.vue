<template>
  <td>
    <div class="graph-container">
      <Line :data="chartData" :options="chartOptions" />
      <div class="average">{{ average }} {{ unit }}</div>
    </div>
  </td>
</template>

<script>
import { computed } from 'vue';
import { Line } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default {
  name: 'ForecastGraph',
  components: {
    Line
  },
  props: {
    data: {
      type: Array,
      required: true
    },
    color: {
      type: String,
      default: 'blue'
    },
    unit: {
      type: String,
      default: ''
    }
  },
  setup(props) {
    const average = computed(() => {
      return Math.round(
        props.data.reduce((sum, value) => sum + value, 0) / props.data.length
      );
    });

    const chartData = computed(() => ({
      labels: props.data.map((_, index) => `Day ${index + 1}`),
      datasets: [
        {
          data: props.data,
          borderColor: props.color,
          backgroundColor: 'transparent',
          tension: 0.4,
          pointRadius: 2
        }
      ]
    }));

    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          enabled: true
        }
      },
      scales: {
        x: {
          display: false
        },
        y: {
          display: false
        }
      }
    };

    return {
      average,
      chartData,
      chartOptions
    };
  }
};
</script>

<style scoped>
.graph-container {
  height: 120px;
  width: 180px;
}

.average {
  text-align: center;
  font-weight: bold;
  margin-top: 5px;
}
</style>
