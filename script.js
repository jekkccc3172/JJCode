new Chart(document.getElementById('myChart'), {
  type: 'bar',
  data: {
    labels: ['Jan', 'Feb', 'Mar'],
    datasets: [{
      label: 'Production',
      data: [121, 150, 180]
    }]
  },
  options: {
    plugins: {
      datalabels: {
        color: '#000',
        anchor: 'end',
        align: 'top',
        font: {
          weight: 'bold'
        }
      }
    }
  },
  plugins: [ChartDataLabels]   // 👈 important
});
