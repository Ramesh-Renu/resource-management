import Radial from "./Radial";
import Bar from "./Bar";
import Line from "./Line";

const Charts = ({type, chartInfo, ...otherProps}) => {
    return (        
        (type=='bar') && <Bar chartInfo={chartInfo} {...otherProps} height="300"/> 
        || (type=='radial') && <Radial chartInfo={chartInfo} {...otherProps} />
        || (type=='line') && <Line chartInfo={chartInfo} {...otherProps} />
    )
}
export default Charts;