import Chart from "react-apexcharts";

const Bar = ({chartInfo, ...otherProps}) => {
    const sampleData = {          
        series: chartInfo.series,
        options: {
          chart: {
            type: 'bar',
            height: 300,
            stacked: otherProps.stackedStatus,
            toolbar: {
              show: false
            },
            zoom: {
              enabled: false
            }
          },
          responsive: [{
            breakpoint: 480,
            options: {
              legend: {
                position: 'bottom',
                offsetX: -10,
                offsetY: 0
              }
            }
          }],
          plotOptions: {
            bar: {
              horizontal: false,
              borderRadius: 5,
              borderRadiusApplication: "end",
              borderRadiusWhenStacked: "last",
              columnWidth: '55%',
              endingShape: 'rounded',
              colors: {
                ranges: [{
                    from: 0,
                    to: 0,
                    color: "#DFEAFB"
                }],
                backgroundBarColors: [],
                backgroundBarOpacity: 1,
                backgroundBarRadius: 0,
            },
              dataLabels: {
                enabled: false,
                total: {
                  enabled: false,
                  style: {
                    fontSize: '13px',
                    fontWeight: 900
                  }
                }
              }
            },
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            show: true,
            width: 2,
            colors: ['transparent']
          },
          xaxis: {
            categories: otherProps.categories,
          },
          yaxis: {
            labels: {
                formatter: (value) => { return value+'h' },
            },
          },
          colors: ["#DFEAFB", "#6EA2F1", "#DE76F3", "#0BC2E5", "#E0C19D"],
          legend: {
            position: 'top',
            offsetY: 0
          },
          fill: {
            opacity: 1,
          },
          states: {
            hover: {
              filter: 'none'
            }
          },
        },
      
      
      };
    
    return (
        <Chart options={sampleData.options} series={sampleData.series} type="bar" height={otherProps.height} />
    )
}

export default Bar;