import Chart from "react-apexcharts";

const Line = ({chartInfo, ...otherProps}) => {
    const sampleData ={
          
        series: chartInfo.series,
        options: {
          chart: {
            height: 350,
            type: 'line',
            zoom: {
              enabled: false
            },
            toolbar: {
                show: false,
            }
          },
          colors: ["#4A3AFF", "#ECB22E", "#DB0000", "#0BC2E5"],
          dataLabels: {
            enabled: false
          },
          legend: {
            show: false,
          },
          markers: {
            size: 4,
            colors: '#fff',
            strokeColors: ["#4A3AFF", "#ECB22E", "#DB0000", "#0BC2E5"],
            hover: {
              sizeOffset: 2
            }
          },
          stroke: {
            width: 2
          },
          xaxis: {
            categories: otherProps.categories,
          },
          grid: {
            borderColor: '#E5E5EF',
          }
        },
      
      
    };
    
    return (
        <Chart options={sampleData.options} series={sampleData.series} type="line" height={otherProps.height} />
    )
}

export default Line;