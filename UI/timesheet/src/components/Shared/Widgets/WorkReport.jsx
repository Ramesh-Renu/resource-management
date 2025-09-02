import { SHORT_DAY_NAMES, WEEKONLY_SHORT_DAY_NAMES } from "../../../core/constants";
import { getUser } from "../../../core/storage.utils";
import Charts from '../Charts';

const WorkReport = () => {
    var chartInfo = null;
    var categories = null;
    var isStacked = true;
    var title = "Work Report";
    if(getUser('type')=="3"){ // HR
        chartInfo = {
            series: [{
                name: 'Presents',
                data: [36,45,30,32,25]
            },{
                name: 'Late Comers',
                data: [20,15,10,27,2]
            }, {
                name: 'Absents',
                data: [5,4,11,15,3]
            }, {
                name: 'WFH',
                data: [2,4,0,2,5]
            }
            ]
        };
        categories=WEEKONLY_SHORT_DAY_NAMES;
        title = "Employee Attendance";
    }else if(getUser('type')=="5"){ // INDIVIDUAL
        chartInfo = {
            series: [{
                name: 'Holiday',
                data: [8,0,0,0,0,0,8]
            },{
                name: 'Sharegraph',
                data: [0, 3, 0, 0, 2, 4, 0]
            }, {
                name: 'RNS',
                data: [0, 4, 0, 0, 3, 2, 0]
            }, {
                name: 'Website Templates',
                data: [0, 0, 8, 0, 3, 1, 0]
            },{
                name: 'Leave',
                data: [0,0,0,8,0,0,0]
            }
            ]
        };
        categories=SHORT_DAY_NAMES;
    }else {
        chartInfo = {
            series: [{
                name: 'Narendran',
                data: [28,4,12,8,4]
            },{
                name: 'Pradeep',
                data: [5,16,8,14,10]
            }, {
                name: 'Stephen',
                data: [16,0,18,30,24]
            }, {
                name: 'Ramesh',
                data: [0,5,8,20,18]
            },{
                name: 'Dawood',
                data: [0,8,16,24,32]
            }
            ]
        };
        categories= ["Reporthub", "Share Graph", "RNS", "Opifex", "Support System"];
        isStacked = false;
        title = "Work Load Report";
    }
    return (
        <div className="workReport">
            <div className="workReport_header">
                <p>{title}</p>
                
            </div>
            <div className="workReport_container mtb-20">
                { getUser('type')==3 && <Charts type="line" chartInfo={chartInfo} categories={categories} height="300" /> }
                { getUser('type')!=3 && <Charts type="bar" chartInfo={chartInfo} categories={categories} stackedStatus={isStacked} height="300"/> }
            </div>
        </div>
    )
}

export default WorkReport;