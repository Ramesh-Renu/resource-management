import Chart from "react-apexcharts";

const Radial = ({chartInfo, ...otherProps}) => {
    
    
    const data = {
        series: [chartInfo.values],
        options: {
          chart: {
            type: 'radialBar',
            // offsetY: -20,
            sparkline: {
              enabled: false
            },
          },
          plotOptions: {
            radialBar: {
            //     startAngle: -90,
            //   endAngle: 90,
              hollow: {
                size: "50%"
              },
              track: {
                background: "#DFE9FA",
                strokeWidth: '100%',
                margin: 5, // margin is in pixels
                
              },
              dataLabels: {
                name: {
                  show: false
                },
                value: {
                  offsetY: -2,
                  fontSize: '22px',
                }
              }
            }
          },
          grid: {
            padding: {
              top: 0,
              bottom:0
            }
          },
          fill: {
            type: 'gradient',            
            gradient: {
              type: 'vertical',
            //   shade: 'dark',
              shadeIntensity: 0,
            // //   inverseColors: false,
            //   gradientToColors: ["#3A9854"],
              opacityFrom: 1,
              opacityTo: 1,
              stops: [0,100]
            },
          },
          stroke: {
            lineCap: "round"
          },
          labels: [''],
        },      
    };

    var fillColor = '#FFFFFF';
    if(chartInfo.values <= 25){
        fillColor = '#E30000';
    }else if(chartInfo.values > 25 && chartInfo.values <= 50){
        fillColor = '#E36D00';
    }else if(chartInfo.values > 50 && chartInfo.values <= 100){
        fillColor = '#3A9854';
    }
    if(otherProps.size == "half"){
        data.options.plotOptions.radialBar.startAngle= -90;
        data.options.plotOptions.radialBar.endAngle= 90;
        data.options.fill.colors = [fillColor];
        data.options.plotOptions.radialBar.dataLabels.value.color = fillColor;
        data.options.chart.offsetY = 5;
    }else{
        data.options.fill.colors = [fillColor];
        data.options.plotOptions.radialBar.dataLabels.value.offsetY= -10;
        data.options.plotOptions.radialBar.dataLabels.value.formatter= function() {
            return parseInt(chartInfo.values);
        };
        data.options.chart.offsetY = -5;
        data.options.plotOptions.radialBar.dataLabels.value.fontSize= '14px';
        data.options.plotOptions.radialBar.dataLabels.value.color = '#FFFFFF';

        data.options.plotOptions.radialBar.dataLabels.name.show = true;
        data.options.plotOptions.radialBar.dataLabels.name.offsetY = 40;
        data.options.plotOptions.radialBar.dataLabels.name.position= 'bottom';
        data.options.plotOptions.radialBar.dataLabels.name.fontSize='10px';
        data.options.plotOptions.radialBar.dataLabels.name.color = '#CCD5F9';
        data.options.labels = ["Percentage"]
    }


    return(
        <>
        <Chart options={data.options} series={data.series} type="radialBar" width={otherProps.width} height={otherProps.height}/>
        </>
    );
}

export default Radial;